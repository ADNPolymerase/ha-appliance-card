// ---------------------------------------------------------------------------
// What a cycle used, how long the next one should take, and the energy of the
// day, the week and the month, read from what Home Assistant already keeps.
// ---------------------------------------------------------------------------

const OFFLINE_WORDS = ["unknown", "unavailable", "none", ""];
// A history's rows in Home Assistant's short format, as { t, v } in order.
function rowPoints(rows) {
  return (Array.isArray(rows) ? rows : [])
    .map((r) => ({ t: 1000 * Number(r && (r.lc !== undefined ? r.lc : r.lu)), v: parseFloat(r && r.s) }))
    .filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v))
    .sort((a, b) => a.t - b.t);
}

// What a counter gained between two moments, as steps { t, v }: a counter put
// back to zero on the way (a daily one at midnight, one that counts a single
// cycle) starts again from there, and a dip of less than a tenth is noise, as
// Home Assistant's own statistics read it.
function counterSteps(rows, from, to) {
  const pts = rowPoints(rows);
  const steps = [];
  let prev = null;
  pts.forEach((p) => {
    if (p.t > to) return;
    if (prev !== null && p.t > from) {
      if (p.v > prev) steps.push({ t: p.t, v: p.v - prev });
      else if (p.v < prev * 0.9 && p.v > 0) steps.push({ t: p.t, v: p.v });
      else if (p.v >= prev * 0.9) return;
    }
    prev = p.v;
  });
  return steps;
}

// The energy under a power curve between two moments, as steps in kWh: each
// reading holds until the next one.
function powerSteps(rows, from, to, wattsPerUnit) {
  const pts = rowPoints(rows);
  const steps = [];
  pts.forEach((p, i) => {
    const a = Math.max(p.t, from);
    const b = Math.min(i + 1 < pts.length ? pts[i + 1].t : to, to);
    if (b > a && p.v > 0) steps.push({ t: a, v: (p.v * (wattsPerUnit || 1) * (b - a)) / 3.6e9 });
  });
  return steps;
}

// The price of a kWh at a moment: the one in force then for a tariff that
// changes, the one of now where the history has nothing to say.
function priceAt(rows, t, now) {
  let price = now;
  let first = true;
  rowPoints(rows).forEach((p) => {
    if (p.t <= t || first) price = p.v;
    first = false;
  });
  return price;
}

// What the cycle { start, end } used, from the histories read around it. The
// energy meter is asked first, with a few minutes more for one that reports
// late; without one, or when it did not move, the power curve.
const CYCLE_USE_LATE_MS = 5 * 60000;
function cycleUseOf(res, lc, src) {
  const r = res || {};
  const sum = (steps) => steps.reduce((s, x) => s + x.v, 0);
  const late = lc.end + CYCLE_USE_LATE_MS;
  let steps = src.energy ? counterSteps(r[src.energy], lc.start, late).map((x) => ({ t: x.t, v: toKwh(x.v, src.energyUnit || "") })) : [];
  if (!(sum(steps) > 0) && src.power) steps = powerSteps(r[src.power], lc.start, lc.end, src.wattsPerUnit);
  const kwh = sum(steps);
  const water = src.water ? sum(counterSteps(r[src.water], lc.start, late)) : 0;
  return {
    kwh: kwh > 0 ? kwh : null,
    cost: kwh > 0 && src.price !== null && src.price !== undefined ? steps.reduce((s, x) => s + x.v * priceAt(src.priceId ? r[src.priceId] : null, x.t, src.price), 0) : null,
    water: water > 0 ? water : null,
  };
}

// Whether the door was seen open since the cycle ended, from its history: a
// state held at the end counts, a gap does not.
function doorOpenedSince(rows, end, isOpen) {
  let held = false;
  let opened = false;
  (Array.isArray(rows) ? rows : []).forEach((e) => {
    const t = 1000 * Number(e && (e.lc !== undefined ? e.lc : e.lu));
    if (!Number.isFinite(t) || OFFLINE_WORDS.includes(String(e.s).toLowerCase())) return;
    if (t <= end) held = isOpen(e.s);
    else if (isOpen(e.s)) opened = true;
  });
  return held || opened;
}

// A quantity of water: in litres while it is a few, whatever the meter counts in.
function waterText(hass, v, unit) {
  const u = String(unit || "L");
  const m3 = /^m(3|\u00b3)$/i.test(u);
  const val = m3 ? v * 1000 : v;
  return `${netNumber(hass, val, val < 10 ? 1 : 0)}\u00a0${m3 ? "L" : u}`;
}
const kwhAmount = (hass, v) => `${netNumber(hass, v, v < 1 ? 2 : v < 10 ? 1 : 0)}\u00a0kWh`;

// --- How long a cycle should still take ---
const ESTIMATE_TYPES = ["washer", "dryer", "dishwasher"];
// As far back as a recorder keeps its history by default.
const PAST_CYCLES_MS = 10 * 24 * 3600000;
// A machine soaks or drains for minutes drawing nothing: the same cycle.
const PAST_GAP_MIN = 10;
// Shorter than this is a rinse, a spin or a door tried, not a programme.
const PAST_MIN_MS = 10 * 60000;
const STAT_5MIN_MS = 5 * 60000;

// The cycles a plug went through, from its power's five-minute statistics: ten
// days of them are a few thousand rows, where the raw history is a hundred
// thousand. A cycle begins and ends somewhere in its first and last steps, so
// one step is taken off.
function statRuns(rows, threshold, gapMs, now) {
  const runs = [];
  let cur = null;
  (Array.isArray(rows) ? rows : []).slice().sort((a, b) => statStart(a) - statStart(b)).forEach((r) => {
    const t = statStart(r);
    if (!Number.isFinite(t) || !(Number(r.max) >= threshold)) return;
    if (cur && t - cur.end < gapMs) cur.end = t + STAT_5MIN_MS;
    else runs.push(cur = { start: t, end: t + STAT_5MIN_MS });
  });
  return runs.filter((r) => now - r.end >= gapMs).map((r) => ({ start: r.start, end: Math.max(r.start, r.end - STAT_5MIN_MS) }));
}

// The word a programme entity held when a cycle began, or soon after.
function programAt(rows, start) {
  let word = "";
  (Array.isArray(rows) ? rows : []).forEach((e) => {
    const t = 1000 * Number(e && (e.lc !== undefined ? e.lc : e.lu));
    if (t <= start + 2 * 60000 && !OFFLINE_WORDS.includes(String(e.s).toLowerCase())) word = String(e.s);
  });
  return word;
}

// What is left of a cycle under way, from the ones before it: the median of
// those that ran longer than it already has, the same programme's alone once
// there are two of them. Past them all it should end any moment; with fewer
// than two cycles to go by, nothing is said.
function estimateLeft(runs, ranMs, program) {
  let list = (runs || []).filter((r) => r.ms >= PAST_MIN_MS).slice(-10);
  const same = program ? list.filter((r) => r.program === program) : [];
  if (same.length >= 2) list = same;
  if (list.length < 2) return null;
  const longer = list.map((r) => r.ms).filter((ms) => ms > ranMs).sort((a, b) => a - b);
  if (!longer.length) return { ms: 0, over: true };
  const mid = longer.length >> 1;
  const median = longer.length % 2 ? longer[mid] : (longer[mid - 1] + longer[mid]) / 2;
  return { ms: median - ranMs, over: false };
}

// --- The day, the week, the month ---
const USE_PERIODS = ["day", "week", "month"];
const USE_ICONS = { day: "mdi:lightning-bolt", week: "mdi:calendar-week", month: "mdi:calendar-month" };
function usePeriodsOf(cfg) {
  const v = cfg && cfg.energy_periods;
  const list = Array.isArray(v) ? v : typeof v === "string" ? v.split(",") : [];
  const asked = list.map((x) => String(x).trim().toLowerCase());
  return USE_PERIODS.filter((p) => asked.includes(p));
}

// The first day of the week, as the profile says it: its own setting, or the
// language's.
function firstWeekday(hass) {
  const set = hass && hass.locale && hass.locale.first_weekday;
  const at = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].indexOf(set);
  if (at >= 0) return at;
  try {
    const l = new Intl.Locale((hass && hass.locale && hass.locale.language) || (hass && hass.language) || "en");
    const info = typeof l.getWeekInfo === "function" ? l.getWeekInfo() : l.weekInfo;
    if (info && info.firstDay) return info.firstDay % 7;
  } catch (e) { /* Monday, then */ }
  return 1;
}
function usePeriodStart(period, now, weekday) {
  const d = new Date(now);
  const day = period === "month" ? 1 : period === "week" ? d.getDate() - ((d.getDay() - weekday + 7) % 7) : d.getDate();
  return new Date(d.getFullYear(), d.getMonth(), day).getTime();
}

// The use since each start, from hourly statistics, and five-minute ones for
// the hours not written yet: { day: { kwh, cost }, ... }.
function periodUse(starts, hours, minutes, prices, price) {
  const lastHour = hours.reduce((m, r) => Math.max(m, statStart(r)), -Infinity) + 3600000;
  const rows = hours.map((r) => ({ t: statStart(r), v: r.kwh }))
    .concat(minutes.filter((r) => statStart(r) >= lastHour).map((r) => ({ t: statStart(r), v: r.kwh })))
    .filter((r) => Number.isFinite(r.t) && Number.isFinite(r.v));
  const byHour = new Map((prices || []).filter((r) => Number.isFinite(r.mean)).map((r) => [statStart(r), r.mean]));
  const out = {};
  Object.entries(starts).forEach(([p, from]) => {
    let kwh = 0;
    let cost = 0;
    rows.forEach((r) => {
      if (r.t < from) return;
      kwh += r.v;
      const at = byHour.get(Math.floor(r.t / 3600000) * 3600000);
      cost += r.v * (at !== undefined ? at : price || 0);
    });
    out[p] = { kwh, cost: price === null || price === undefined ? null : cost };
  });
  return out;
}
