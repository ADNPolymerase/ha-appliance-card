// The palettes of a diffuser: wood, the default for the shapes that are made
// of it, or the card's colour.
const DIF_WOOD = ["#c98f55", "#a8693a", "#7d4a26", "#e3b07a"];
const DIF_WHITE = ["#ffffff", "#eceef0", "#c9cfd5", "#ffffff"];
const DIF_PAL = { white: DIF_WHITE, grey: ["#b6bbbf", "#9ea4a8", "#7e8488", "#d0d5d8"], black: ["#4a4f55", "#2c3035", "#16191c", "#5c636a"], red: ["#8a3035", "#6d2226", "#4a1518", "#a3434a"] };
function difGrain(clip) {
  let g = "";
  for (let i = 0; i < 9; i++) {
    const x = 26 + i * 8.5, w = 3 + (i % 3) * 2;
    g += `<path d="M${x} 20 C${x + w} 40 ${x - w} 60 ${x + w / 2} 80 S${x - w} 96 ${x} 104" stroke="#7a4522" stroke-width="${(0.6 + (i % 2) * 0.5).toFixed(1)}" fill="none" opacity=".35"/>`;
  }
  return `<g clip-path="url(#${clip})">${g}<ellipse cx="72" cy="66" rx="9" ry="14" fill="none" stroke="#7a4522" stroke-width=".7" opacity=".35"/></g>`;
}
const DIF_PUFFS = (x, y) => `<g class="dif-puffs">${[0, 1, 2, 3].map(() => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4.5"/>`).join("")}</g>`;
const DIF_DROP_BADGE = `<g class="dif-empty"><circle cx="104" cy="16" r="9" fill="#f44336"/><path d="M104 10 Q100 15.5 100 18 A4 4 0 0 0 108 18 Q108 15.5 104 10 Z" fill="#fff"/></g>`;
// A soft shadow on the floor, blurred so it reads as the object standing on
// the floor rather than a grey plate laid under it. footPath takes the outline
// of the footprint itself, for an appliance drawn in three-quarter view.
const shdBlur = (id, b) => `<filter id="${id}" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="${b}"/></filter>`;
const softShadow = (cx, cy, rx, ry, op = .26, b = 1.6) => { const id = `shd-${cx}-${cy}-${rx}`.replace(/\./g, "_"); return `${shdBlur(id, b)}<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${op}" filter="url(#${id})"/>`; };
const footShadow = (d, op = .24, b = 1.6) => { const id = `shdf-${d.length}-${d.slice(1, 12)}`.replace(/[^\w-]/g, "_"); return `${shdBlur(id, b)}<path d="${d}" fill="#000" opacity="${op}" filter="url(#${id})"/>`; };
const DIF_HALO = (cx, cy, rx, ry) => `<ellipse class="dif-halo" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#dif-g-halo)"/>`;
const DIFFUSER_SVGS = {
  drop: (wood, b) => {
    const d = "M56.5 14 H63.5 C63.5 30 71 40 85 50 C100 60 103 79 97 91 Q94 99 85 99 H35 Q26 99 23 91 C17 79 20 60 35 50 C49 40 56.5 30 56.5 14 Z";
    return `<defs><radialGradient id="dif-g-b" cx=".38" cy=".38" r=".75"><stop offset="0" stop-color="${b[3]}"/><stop offset=".55" stop-color="${b[0]}"/><stop offset="1" stop-color="${b[2]}"/></radialGradient><clipPath id="dif-c"><path d="${d}"/></clipPath></defs>
<g transform="translate(12 20) scale(.8)">${DIF_HALO(60, 104, 66, 15)}${softShadow(60, 105.4, 27.2, 4.3, 0.29)}
<rect x="33" y="99" width="7" height="4" rx="1.5" fill="${b[2]}"/><rect x="80" y="99" width="7" height="4" rx="1.5" fill="${b[2]}"/>
<path d="${d}" fill="url(#dif-g-b)"/>${wood ? difGrain("dif-c") : ""}
<path d="M30 60 Q38 50 50 46" stroke="#fff" stroke-width="3" opacity=".25" fill="none" stroke-linecap="round"/>
<path class="dif-band" d="M21 82 Q60 88 99 82 L98.6 84.4 Q60 90.4 21.4 84.4 Z"/>
<rect x="47" y="88" width="12" height="4" rx="2" fill="none" stroke="#f4f4f2" stroke-width=".9"/><rect x="61" y="88" width="12" height="4" rx="2" fill="none" stroke="#f4f4f2" stroke-width=".9"/></g>${DIF_PUFFS(60, 30)}`;
  },
  cone: (wood, b) => `<defs><linearGradient id="dif-g-b" x1="0" x2="1"><stop offset="0" stop-color="${b[2]}"/><stop offset=".35" stop-color="${b[3]}"/><stop offset=".75" stop-color="${b[0]}"/><stop offset="1" stop-color="${b[2]}"/></linearGradient></defs>
<g transform="translate(12 20) scale(.8)">${DIF_HALO(60, 102, 62, 15)}${softShadow(60, 103.4, 25.6, 4.3, 0.29)}
<path d="M30 92 Q60 101 90 92 L91 98 Q60 107 29 98 Z" fill="${wood ? "#a8693a" : b[2]}"/>
<path d="M50 22 Q60 18 70 22 L88 92 Q60 100 32 92 Z" fill="url(#dif-g-b)"/>
<path class="dif-band" d="M40 70 Q60 75 80 70 L83 82 Q60 88 37 82 Z"/>
<ellipse cx="60" cy="21" rx="9" ry="2.6" fill="${b[2]}"/><ellipse cx="60" cy="20.4" rx="3" ry="1" fill="#555"/></g>${DIF_PUFFS(60, 33)}`,
  stone: (wood, b) => {
    const c = wood ? ["#efe9e1", "#d8cfc3", "#b9ad9f"] : [b[3], b[1], b[2]];
    const d = "M60 34 C82 34 92 60 90 80 C88 98 76 104 60 104 C44 104 32 98 30 80 C28 60 38 34 60 34 Z";
    return `<defs><radialGradient id="dif-g-b" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient></defs>
${DIF_HALO(60, 105, 54, 13)}${softShadow(60, 105.4, 24.0, 4.3, 0.29)}
<path class="dif-band" d="M36 102 Q60 108 84 102 L84 104 Q60 110 36 104 Z"/>
<path d="${d}" fill="url(#dif-g-b)"/>
<path d="M41 56 Q46 44 56 40" stroke="#fff" stroke-width="3" opacity=".3" fill="none" stroke-linecap="round"/>
<ellipse cx="60" cy="36" rx="4" ry="1.4" fill="#6d655c"/>${DIF_PUFFS(60, 32)}`;
  },
  flame: (wood, b) => `<defs><linearGradient id="dif-g-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b[3]}"/><stop offset="1" stop-color="${b[2]}"/></linearGradient>
<linearGradient id="dif-g-fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffcc80"/><stop offset=".4" stop-color="#ff9100"/><stop offset=".85" stop-color="#ff6d00" stop-opacity=".5"/><stop offset="1" stop-color="#ff6d00" stop-opacity="0"/></linearGradient></defs>
${DIF_HALO(60, 106, 58, 12)}${softShadow(60, 106.4, 32.0, 4.3, 0.29)}
<g class="dif-fl"><path d="M60 72 C50 62 54 50 58 40 C60 48 66 50 64 40 C74 52 72 64 60 72 Z" fill="url(#dif-g-fl)"/></g>
<g class="dif-fl dif-f2"><path d="M50 72 C44 64 46 56 50 50 C52 58 56 60 55 52 C62 60 60 68 50 72 Z" fill="url(#dif-g-fl)" opacity=".8"/><path d="M70 72 C64 64 66 58 70 52 C72 60 76 62 75 54 C82 62 80 68 70 72 Z" fill="url(#dif-g-fl)" opacity=".8"/></g>
<path d="M22 72 H98 Q102 72 102 76 V100 Q102 104 98 104 H22 Q18 104 18 100 V76 Q18 72 22 72 Z" fill="url(#dif-g-b)"/>
<rect x="40" y="68" width="40" height="6" rx="3" fill="#2b2f34"/>
<circle cx="34" cy="90" r="2.4" fill="none" stroke="${b[2]}" stroke-width=".8"/><circle cx="86" cy="90" r="2.4" fill="none" stroke="${b[2]}" stroke-width=".8"/>
<path class="dif-band" d="M18 98 H102 V100 Q102 104 98 104 H22 Q18 104 18 100 Z"/>`,
  nebulizer: (wood, b) => {
    const base = wood ? ["#c98f55", "#7d4a26"] : [b[0], b[2]];
    return `<defs><linearGradient id="dif-g-b" x1="0" x2="1"><stop offset="0" stop-color="${base[1]}"/><stop offset=".45" stop-color="${base[0]}"/><stop offset="1" stop-color="${base[1]}"/></linearGradient>
<radialGradient id="dif-g-gl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#e3f0f6" stop-opacity=".35"/><stop offset="1" stop-color="#a7c0cc" stop-opacity=".5"/></radialGradient></defs>
${DIF_HALO(60, 106, 52, 12)}${softShadow(60, 106.4, 22.4, 4.3, 0.29)}
<path d="M34 84 H86 L82 104 H38 Z" fill="url(#dif-g-b)"/>
<path d="M57 30 H63 V44 C78 48 84 60 82 70 C80 80 72 84 60 84 C48 84 40 80 38 70 C36 60 42 48 57 44 Z" fill="url(#dif-g-gl)" stroke="#9fb6c2" stroke-width=".8"/>
<path d="M42 74 Q60 78 78 74 C76 80 70 83 60 83 C50 83 44 80 42 74 Z" fill="#e0a64b" opacity=".75"/>
<path class="dif-glass" d="M40 72 Q60 64 80 72 C78 80 70 84 60 84 C50 84 42 80 40 72 Z"/>
<path d="M47 56 Q50 50 56 48" stroke="#fff" stroke-width="2" opacity=".7" fill="none" stroke-linecap="round"/>
<circle cx="60" cy="96" r="2" fill="none" stroke="${base[1]}" stroke-width=".8"/>${DIF_PUFFS(60, 27)}`;
  },
  // A plug-in liquid diffuser (a mosquito repellent): seen from the side, its
  // two pins out to the left, the rocker on top, the refill hanging under it
  // with its wick. The liquid goes when the tank is empty.
  plugin: (wood, b) => `<defs><linearGradient id="dif-g-b" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${b[3]}"/><stop offset=".5" stop-color="${b[0]}"/><stop offset="1" stop-color="${b[2]}"/></linearGradient>
<linearGradient id="dif-g-pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".5" stop-color="#a4aaaf"/><stop offset="1" stop-color="#d9dde0"/></linearGradient>
<linearGradient id="dif-g-gl" x1="0" x2="1"><stop offset="0" stop-color="#a7c0cc" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#a7c0cc" stop-opacity=".45"/></linearGradient></defs>
<path d="M24 47 H47 V51 H24 Q22 51 22 49 Q22 47 24 47 Z" fill="url(#dif-g-pin)"/><path d="M28 58 H47 V62 H28 Q26 62 26 60 Q26 58 28 58 Z" fill="url(#dif-g-pin)"/>
<path d="M57 70 H85 Q88 70 88 74 V95 Q88 102 81 102 H61 Q54 102 54 95 V74 Q54 70 57 70 Z" fill="url(#dif-g-gl)" stroke="#9fb6c2" stroke-width=".8"/>
<path class="dif-liquid" d="M56 82 Q71 84 86 82 V95 Q86 100 80.5 100 H61.5 Q56 100 56 95 Z" fill="#cfe2ea" opacity=".7"/>
<rect x="68" y="66" width="6" height="33" rx="2" fill="#5b4636"/>
<path d="M58 78 V94" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>
<rect x="54" y="66" width="34" height="7" rx="2" fill="${b[2]}"/>
<path d="M51 40 Q53 31 66 30 H81 Q93 31 94 42 L95 60 Q95 69 86 69 H56 Q48 69 48 61 Z" fill="url(#dif-g-b)"/>
<ellipse cx="47.5" cy="54" rx="5" ry="13" fill="${b[3]}" stroke="${b[1]}" stroke-width=".8"/>
<path d="M56 38 Q60 34 68 33" stroke="#fff" stroke-width="2.4" opacity=".35" fill="none" stroke-linecap="round"/>
<rect class="dif-rocker" x="56" y="31.2" width="10" height="3.6" rx="1" transform="rotate(-8 61 33)"/>
<ellipse cx="80" cy="31.4" rx="7" ry="1.8" fill="${b[2]}"/><ellipse cx="80" cy="31" rx="4" ry="1" fill="#3a3530"/>${DIF_PUFFS(80, 26)}`,
};
function diffuserHtml(cls, d) {
  const layout = DIFFUSER_LAYOUTS.includes(d.layout) ? d.layout : "drop";
  const pal = DIF_PAL[d.palette];
  const wood = !pal && ["drop", "flame", "nebulizer"].includes(layout);
  const b = pal || (wood ? DIF_WOOD : layout === "plugin" ? DIF_PAL.grey : DIF_WHITE);
  const flags = ["dif", `dif-l-${layout}`, `dif-m-${d.mode || "unav"}`, d.lit ? "dif-lit" : ""].filter(Boolean).join(" ");
  return `
        <div class="machine ${cls} ${flags}" style="--dif-lc:${d.lightColor || "#ffd180"}"><svg class="dif-svg" viewBox="0 0 120 120">
<defs><radialGradient id="dif-g-halo" r=".5"><stop offset="0" stop-color="var(--dif-lc)" stop-opacity="1"/><stop offset=".45" stop-color="var(--dif-lc)" stop-opacity=".55"/><stop offset="1" stop-color="var(--dif-lc)" stop-opacity="0"/></radialGradient></defs>
${DIFFUSER_SVGS[layout](wood, b)}${DIF_DROP_BADGE}</svg></div>`;
}

// Heat recovery ventilation, read from its fan (or climate, or select) entity:
// on or off, its speed and its preset (boost, away); a bypass or Vallox's
// cell state (heat recovery, cool recovery, bypass, defrosting); a filter in
// days or in percent; four temperatures drawn at the ends of the ducts.
// The units a power and an energy field accept in the editor's lists.
// What a picker lists for a field: a sensor or a number whose unit, or device
// class, says it measures what the field asks for. Any other domain (a climate
// for a temperature, a helper of one's own) is always offered.
const UNIT_FILTERS = {
  power: { re: /^[mkMG]?W$/, dc: [] },
  energy: { re: /^[mkMG]?Wh$/, dc: [] },
  temperature: { re: /^[\u00b0\u00ba]?[CFK]$/, dc: ["temperature"] },
  humidity: { re: /^%$/, dc: ["humidity", "moisture"] },
  percent: { re: /^%$/, dc: ["battery"] },
  voltage: { re: /^[mk]?V$/, dc: ["voltage"] },
  co2: { re: /^ppm$/i, dc: ["carbon_dioxide"] },
  mass: { re: /^(mg|g|kg|lbs?|oz|st)$/, dc: ["weight"] },
  pressure: { re: /^(bar|mbar|psi|[khM]?Pa|mmHg|inHg)$/, dc: ["pressure", "atmospheric_pressure"] },
  rate: { re: /^([kKMGT]i?)?(bit|B)\/s$|^[kMG]?bps$/, dc: ["data_rate"] },
};
const UNIT_FILTERED_DOMAINS = ["sensor", "number"];
// The unit a field asks for, read from its name: the few that measure one
// thing whatever the appliance. A field whose unit varies (a level in % or in
// litres, a time as a duration or a clock time) lists everything.
function fieldUnits(field) {
  if (/temperature|^(nozzle|bed|probe|probe_2)_target_entity$|^probe(_2)?_entity$/.test(field)) return "temperature";
  if (/humidity/.test(field) && field !== "ams_humidity_entity") return "humidity";
  if (field === "soil_moisture_entity") return "humidity";
  if (field === "co2_entity") return "co2";
  if (/energy/.test(field)) return "energy";
  if (/(^|_)power_entity$/.test(field) && !/level/.test(field)) return "power";
  if (field === "poe_entity") return "power";
  if (/voltage/.test(field)) return "voltage";
  if (field === "download_entity" || field === "upload_entity") return "rate";
  if (/_mass_entity$|weight/.test(field)) return "mass";
  if (/pressure/.test(field)) return "pressure";
  if (["battery_entity", "cpu_entity", "memory_entity", "volume_entity", "charge_limit_entity", "reserve_entity", "fat_ratio_entity"].includes(field)) return "percent";
  return "";
}
function unitFilterAccepts(kind, st) {
  const f = UNIT_FILTERS[kind];
  if (!f || !st) return true;
  if (!UNIT_FILTERED_DOMAINS.includes(String(st.entity_id).split(".")[0])) return true;
  const a = st.attributes || {};
  return f.re.test(String(a.unit_of_measurement || "").replace(/\s/g, "")) || f.dc.includes(a.device_class);
}
const HRV_ONLY_FIELDS = ["hrv_layout", "active_mode_entity", "supply_temperature_entity", "extract_temperature_entity", "exhaust_temperature_entity", "bypass_entity", "airflow_entity",
  "supply_fan_entity", "exhaust_fan_entity", "exhaust_airflow_entity", "fan_max_rpm", "exhaust_fan_max_rpm", "humidity_control_entity", "filter_life_full", "high_speed_entity", "speed_entities", "zone_valves", "hrv_floors"];
const HRV_LAYOUTS = ["diagram", "box", "one_duct", "pair", "single", "single_box", "single_basement"];
const HRV_NAME_RE = /(^|[^a-z])(hrv|erv|vmc(?!\d)|wtw|ftx|mvhr|kwl|helios|brink)([^a-z]|$)|(^|[\s.])ventilation|flexit|pluggit|systemair|swegon|thessla|ambientika|double.?flux|heat.?recovery|recuperat|comfoair|comfoconnect|vallox|zehnder|lunos|twinfresh|danfoss.?air|renson|endura|brink.?(flair|renovent)|wohnraumluft/;
const HRV_LABELS = { run: "hrv_run", boost: "hrv_boost", bypass: "hrv_bypass", defrost: "hrv_defrost", filter: "hrv_filter", away: "hrv_away",
  rec: "hrv_recirc", hum: "hrv_humidity", inter: "hrv_inter", off: "ac_off", unav: "ev_offline" };
const HRV_COLORS = { run: "#03a9f4", boost: "#ff9800", bypass: "#26a69a", defrost: "#4fc3f7", filter: "#ff9800", away: "#607d8b",
  rec: "#ff9800", hum: "#1e88e5", inter: "#607d8b",
  off: "var(--disabled-text-color, #9e9e9e)", unav: "var(--disabled-text-color, #9e9e9e)" };
const HRV_LCD = { run: "", boost: "BST", bypass: "BYP", defrost: "DEF", filter: "FIL", away: "AWY", rec: "REC", hum: "HUM", inter: "INT", off: "OFF", unav: "--" };
// A fan read in revolutions per minute turns as fast as its motor: the top
// speed, the owner's or 2000 rpm, spins in 0.6 s, a crawl in 2.6 s (#54).
const HRV_MAX_RPM = 2000;
function hrvPace(rpm, max) {
  if (rpm === null) return "";
  if (rpm <= 0) return "0s";
  return `${(2.6 - 2 * Math.min(1, rpm / (max > 0 ? max : HRV_MAX_RPM))).toFixed(2)}s`;
}
// The modes a select offers, in the words of the integration when it has
// them, and the card's when it does not (Broan's ESPHome: off, min, max, int,
// manual, turbo, humidity, recirculate, smart, ovr).
function hrvModeLabel(hass, st, option) {
  const raw = stripAccents(String(option)).trim().toLowerCase();
  if (st && typeof hass.formatEntityState === "function") {
    try {
      const own = hass.formatEntityState(st, option);
      if (own && own !== option) return own;
    } catch (e) { /* the card's word, then */ }
  }
  if (/^(off|stop|standby)$/.test(raw)) return t(hass, "ac_off");
  if (/^int$|intermit|interval/.test(raw)) return t(hass, "hrv_inter");
  if (/recirc|umluft/.test(raw)) return t(hass, "hrv_recirc");
  if (/^humid|humidity|feucht/.test(raw)) return t(hass, "hrv_humidity");
  return String(option).charAt(0).toUpperCase() + String(option).slice(1);
}
// One entity per speed, in order (#78): a boolean, a switch or a light each,
// as a home-made unit runs its relays. The speed is the one whose entity is
// on, the highest when several are; none on reads no speed.
function hrvSpeedOf(hass, cfg) {
  const ids = entityEntries(cfg.speed_entities, 6).map((e) => e.entity);
  if (ids.length < 2) return null;
  let step = 0;
  ids.forEach((id, i) => {
    const s = stateObj(hass, id);
    if (s && ["on", "true"].includes(String(s.state).toLowerCase())) step = i + 1;
  });
  return { ids, step, count: ids.length };
}
// The mode menu: the options of a select, or the presets of a fan; for a unit
// run by one entity per speed, its speeds.
function hrvModeOptions(hass, cfg) {
  const st = stateObj(hass, cfg.state_entity);
  const sp = hrvSpeedOf(hass, cfg);
  const speeds = sp ? { entity: sp.ids[0], current: sp.step ? String(sp.step) : "", options: sp.ids.map((_, i) => String(i + 1)), dom: "speed", kind: "speed", ids: sp.ids } : null;
  if (!st) return speeds;
  const dom = domainOf(cfg.state_entity);
  const a = st.attributes || {};
  if ((dom === "select" || dom === "input_select") && Array.isArray(a.options) && a.options.length > 1) {
    return { entity: cfg.state_entity, current: st.state, options: a.options.filter((o) => String(o).trim() !== ""), dom };
  }
  if (["fan", "climate"].includes(dom) && Array.isArray(a.preset_modes) && a.preset_modes.length > 1) {
    return { entity: cfg.state_entity, current: a.preset_mode, options: a.preset_modes, dom };
  }
  return speeds;
}
const HRV_PACE = { 1: "2.2s", 2: "1.4s", 3: ".7s" };
function hrvReadOf(hass, cfg, st, norm, powerDerived) {
  const raw = st ? stripAccents(String(st.state)).trim().toLowerCase() : "";
  const a = (st && st.attributes) || {};
  const dom = domainOf(cfg.state_entity);
  if (!powerDerived && (!st || ["unavailable", "unknown", ""].includes(raw))) return { mode: "unav", level: 0 };
  const on = powerDerived ? isActiveState(norm)
    : dom === "climate" ? raw !== "off"
    : dom === "select" || dom === "input_select" ? !AIR_STOP_RE.test(raw)
    : dom === "sensor" ? !AIR_STOP_RE.test(raw)
    : ["on", "true"].includes(raw) || isActiveState(norm);
  if (!on) return { mode: "off", level: 0 };
  const preset = stripAccents(String(dom === "select" || dom === "input_select" ? raw : a.preset_mode || a.fan_mode || "")).toLowerCase();
  // The speed in percent: the fan's own, or a number of its own (Broan).
  const pct = numberOrNull(a.percentage) ?? (cfg.fan_speed_entity ? numericState(hass, cfg.fan_speed_entity) : null);
  // Recirculation closes the outdoor dampers, humidity control runs the unit
  // until the air is dry enough, intermittent runs it part of each hour.
  const recirc = /recirc|umluft/.test(preset);
  const hst = cfg.humidity_control_entity ? stateObj(hass, cfg.humidity_control_entity) : null;
  const humidity = /^humid|humidity|feucht/.test(preset) || (!!hst && ["on", "true"].includes(String(hst.state).toLowerCase()));
  const inter = /^int$|intermit|interval/.test(preset);
  // Each fan at the speed of its motor, when the unit reports it.
  // Each fan up to its own top speed (#54): the exhaust's when it differs,
  // fan_max_rpm otherwise.
  const max = parseFloat(cfg.fan_max_rpm);
  const eMaxOwn = parseFloat(cfg.exhaust_fan_max_rpm);
  const eMax = isFinite(eMaxOwn) && eMaxOwn > 0 ? eMaxOwn : max;
  const sRpm = cfg.supply_fan_entity ? numericState(hass, cfg.supply_fan_entity) : null;
  const eRpm = cfg.exhaust_fan_entity ? numericState(hass, cfg.exhaust_fan_entity) : null;
  const rpms = [sRpm, eRpm].filter((v) => v !== null);
  // Intermittent between two runs: both fans still.
  const paused = inter && rpms.length > 0 && rpms.every((v) => v <= 0);
  const boost = /boost|turbo|max|party|intensiv|fireplace|cheminee|kamin/.test(preset);
  const away = /away|absen|holiday|vacan|urlaub/.test(preset);
  // The bypass: a switch or a binary sensor that is on, a percentage open, or
  // a state that names it; Vallox's cell state also says when it defrosts.
  const bst = cfg.bypass_entity ? stateObj(hass, cfg.bypass_entity) : null;
  const braw = bst ? stripAccents(String(bst.state)).toLowerCase() : "";
  const bnum = bst ? parseFloat(bst.state) : NaN;
  const defrost = /defrost|degivr|abtau|frost/.test(braw) || /defrost|degivr|abtau/.test(raw);
  // A temperature (Renson's activation point) or a lock (Vallox) is no bypass.
  const bUnit = String((bst && bst.attributes && bst.attributes.unit_of_measurement) || "");
  const bNotOne = !!bst && ((bst.attributes || {}).device_class === "temperature" || /\u00b0/.test(bUnit) || /lock/i.test(cfg.bypass_entity));
  const bypass = !defrost && !bNotOne && (["on", "true", "open", "opened", "bypass", "active"].includes(braw) || /bypass|cool.?recovery/.test(braw) || (isFinite(bnum) && bnum > 0));
  // The filter: days or percent left, or a sensor that says it is due.
  let filterDue = false, filterText = "", filterValue = null, filterDays = false;
  const fst = cfg.filter_life_entity ? stateObj(hass, cfg.filter_life_entity) : null;
  if (fst) {
    const fv = parseFloat(fst.state);
    const unit = String((fst.attributes || {}).unit_of_measurement || "").toLowerCase();
    const fAt = (fst.attributes || {}).device_class === "timestamp" || /^\d{4}-\d{2}-\d{2}/.test(String(fst.state)) ? Date.parse(fst.state) : NaN;
    if (isFinite(fAt)) {
      // Vallox gives the date its filter is due.
      const left = Math.ceil((fAt - Date.now()) / 86400000);
      const due = parseFloat(cfg.filter_due_below);
      filterDue = left <= (isFinite(due) ? due : 7);
      filterText = `${left} d`;
      filterValue = left;
      filterDays = true;
    } else if (isFinite(fv) && unit && unit !== "%" && !/^(d|day|days|jours?|tage?|dias?|giorni)$/.test(unit)) {
      // Hours run (Flexit) say nothing of what is left.
      filterText = `${Math.round(fv)} ${unit}`;
    } else if (isFinite(fv) && /since|used|elapsed|depuis/.test(String(cfg.filter_life_entity || ""))) {
      // Days since the filter was reset (Brink) count up: no deadline here.
      filterText = `${Math.round(fv)} ${unit}`;
    } else if (isFinite(fv)) {
      const days = /^(d|day|days|jours?|tage?|dias?|giorni)$/.test(unit);
      const due = parseFloat(cfg.filter_due_below);
      filterDue = fv <= (isFinite(due) ? due : days ? 7 : 10);
      filterText = `${Math.round(fv)}${days ? ` ${unit}` : " %"}`;
      filterValue = fv;
      filterDays = days;
    } else filterDue = ["on", "true", "due", "replace", "dirty"].includes(String(fst.state).toLowerCase());
  }
  const named = presetSpeedOf(preset);
  // A two-speed extract unit: its speed switch on is the high speed, off the
  // low one.
  const hs = cfg.high_speed_entity ? stateObj(hass, cfg.high_speed_entity) : null;
  const speed = hs && !["unavailable", "unknown"].includes(String(hs.state).toLowerCase()) ? (["on", "true"].includes(String(hs.state).toLowerCase()) ? "high" : "low") : null;
  const sp = hrvSpeedOf(hass, cfg);
  const step = sp && sp.step ? sp.step : 0;
  const level = boost ? 3 : step ? Math.max(1, Math.min(3, Math.round(step / sp.count * 3))) : speed ? (speed === "high" ? 3 : 1)
    : pct !== null && pct > 0 ? (pct <= 40 ? 1 : pct <= 75 ? 2 : 3) : named || 2;
  const mode = defrost ? "defrost" : recirc ? "rec" : bypass ? "bypass" : boost ? "boost" : humidity ? "hum" : inter ? "inter"
    : filterDue ? "filter" : away ? "away" : "run";
  return { mode, level, speed, step, steps: sp ? sp.count : 0, stepEntity: step ? sp.ids[step - 1] : "", pct, bypass, defrost, filterDue, filterText, filterValue, filterDays, paused,
    sRpm, eRpm, sPace: hrvPace(sRpm, max), ePace: hrvPace(eRpm, eMax) };
}
function hrvLayoutOf(cfg, st) {
  if (HRV_LAYOUTS.includes(cfg.hrv_layout)) return cfg.hrv_layout;
  const a = (st && st.attributes) || {};
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${a.friendly_name || ""} ${a[DEVICE_ATTR] || ""}`).toLowerCase();
  if (/broan|venmar|vanee|nutone/.test(hay)) return "box";
  if (/lunos.?e2|e\u00b2|twinfresh|pair|paire|decentral|dezentral/.test(hay)) return "pair";
  if (/ego|comfoair.?70|single.?room|monotube|un.?conduit/.test(hay)) return "one_duct";
  if (/simple.?flux|single.?flow|extract|hygro/.test(hay)) return "single";
  return "diagram";
}
const hvLab = (x, y, temp, name, anchor) => `<text class="hv-t" x="${x}" y="${y}" text-anchor="${anchor}">${anchor === "start"
  ? `${temp} <tspan class="hv-n">${name}</tspan>` : `<tspan class="hv-n">${name}</tspan> ${temp}`}</text>`;
// Each fan turns on its own centre: the box of its blades is not centred on
// it, so the turn is set on the drawing's own coordinates.
const hvFan = (x, y, r, cls) => `<circle cx="${x}" cy="${y}" r="${r}" class="hv-fanbody"/><g class="hv-fan${cls ? ` ${cls}` : ""}"><circle cx="${x}" cy="${y}" r="${r}" fill="none"/>${[0, 120, 240].map((d) => `<path d="M${x} ${y} q${(r * 0.45).toFixed(1)} -${(r * 0.85).toFixed(1)} 0 -${(r * 0.85).toFixed(1)} q-${(r * 0.45).toFixed(1)} ${(r * 0.3).toFixed(1)} 0 ${(r * 0.85).toFixed(1)}z" transform="rotate(${d} ${x} ${y})"/>`).join("")}</g>`;
const hvBadges = (h, cx, y) => `<g class="hv-hum"><rect x="${cx - 34}" y="${y}" width="68" height="13" rx="6.5" fill="#1e88e5"/><path d="M${cx - 26} ${y + 2.5} C${cx - 24} ${y + 5.5} ${cx - 22.5} ${y + 7} ${cx - 22.5} ${y + 8.6} a3.5 3.5 0 0 1 -7 0 C${cx - 29.5} ${y + 7} ${cx - 28} ${y + 5.5} ${cx - 26} ${y + 2.5}Z" fill="#fff"/><text class="hv-badge" x="${cx + 4}" y="${y + 9.6}" text-anchor="middle">${h.humText || ""}</text></g>
<g class="hv-int"><rect x="${cx - 20}" y="${y}" width="40" height="13" rx="6.5" fill="#607d8b"/><circle cx="${cx - 12}" cy="${y + 6.5}" r="4" fill="none" stroke="#fff" stroke-width="1.2"/><path d="M${cx - 12} ${y + 4} V${y + 6.5} L${cx - 10} ${y + 7.6}" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/><text class="hv-badge" x="${cx + 4}" y="${y + 9.6}" text-anchor="middle">INT</text></g>`;
// A zone damper (#87): a valve, a cover or a switch, open unless it says it
// is shut. Its circle turns red and its blade crosses the duct when shut.
const hrvZoneOpen = (hass, id) => {
  const s = id ? stateObj(hass, id) : null;
  if (!s) return true;
  const v = String(s.state).toLowerCase();
  if (["closed", "closing", "off", "false"].includes(v)) return false;
  const pos = numberOrNull(s.attributes && s.attributes.current_position);
  return pos === null || pos > 0;
};
const hvDamper = (x, y, vert, z) => {
  if (!z) return "";
  const open = z.open;
  const blade = (vert ? open : !open) ? `M${x} ${y - 5} V${y + 5}` : `M${x - 5} ${y} H${x + 5}`;
  return `<g class="hv-zone${open ? "" : " hv-zshut"}"><circle cx="${x}" cy="${y}" r="6.5" fill="#fff" stroke="${open ? "#43a047" : "#e53935"}" stroke-width="1.6"/><path d="${blade}" stroke="#37474f" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="1.2" fill="#37474f"/></g>`;
};
const HRV_SVGS = {
  diagram: (h) => `<defs><linearGradient id="hv-g-fa" x1="0" x2="1"><stop offset="0" stop-color="#42a5f5"/><stop offset="1" stop-color="#ff9800"/></linearGradient>
<linearGradient id="hv-g-ex" x1="1" x2="0"><stop offset="0" stop-color="#ef5350"/><stop offset="1" stop-color="#78909c"/></linearGradient></defs>
<path d="M10 74 a9 9 0 0 1 4 -17 a11 11 0 0 1 20 3 a8 8 0 0 1 2 14 z" fill="#90caf9"/><path d="M208 64 L220 53 L232 64 V78 H208 Z" fill="#ef9a9a"/>
<rect x="62" y="20" width="112" height="92" rx="8" class="hv-box"/>
<path d="M118 36 L148 66 L118 96 L88 66 Z" fill="#2c3238" stroke="#7b858f"/>
<g class="hv-out"><g class="hv-through"><path class="hv-flow" d="M10 34 H62 C90 34 96 52 118 66 C140 80 146 98 174 98 H226" stroke="url(#hv-g-fa)"/><path class="hv-dash hv-ds" d="M10 34 H62 C90 34 96 52 118 66 C140 80 146 98 174 98 H226"/></g>
<g class="hv-bypass"><path class="hv-flow" d="M10 98 H226" stroke="#42a5f5"/><path class="hv-dash hv-ds" d="M10 98 H226"/></g>
<path class="hv-flow" d="M226 34 H174 C146 34 140 52 118 66 C96 80 90 98 62 98 H10" stroke="url(#hv-g-ex)"/><path class="hv-dash hv-de" d="M226 34 H174 C146 34 140 52 118 66 C96 80 90 98 62 98 H10"/></g>
<g class="hv-rc"><path class="hv-flow" d="M226 34 H170 C128 34 128 98 170 98 H226" stroke="#ff9800"/><path class="hv-dash hv-ds" d="M226 34 H170 C128 34 128 98 170 98 H226"/></g>
<path class="hv-damper" d="M58 27 L66 41 M58 91 L66 105"/>${hvFan(160, 98, 8, "hv-fs")}${hvFan(76, 98, 8, "hv-fe")}
${h.flowS ? `<text class="hv-n hv-cfm hv-cfm-in" x="160" y="85" text-anchor="middle">${h.flowS}</text>` : ""}${h.flowE ? `<text class="hv-n hv-cfm hv-cfm-in" x="76" y="85" text-anchor="middle">${h.flowE}</text>` : ""}
${hvLab(8, 26, h.t.o, "", "start")}${hvLab(228, 118, h.t.s, "", "end")}${hvLab(228, 26, h.t.e, "", "end")}${hvLab(8, 118, h.t.x, "", "start")}
<text class="hv-frost" x="118" y="16" text-anchor="middle">\u2744</text><g class="hv-filt"><circle cx="168" cy="27" r="6"/><text x="168" y="30.5" text-anchor="middle">!</text></g>${hvBadges(h, 118, 4)}`,
  one_duct: (h) => `<defs><linearGradient id="hv-g-fa" gradientUnits="userSpaceOnUse" x1="130" x2="182"><stop offset="0" stop-color="#42a5f5"/><stop offset="1" stop-color="#ff9800"/></linearGradient>
<linearGradient id="hv-g-ex" gradientUnits="userSpaceOnUse" x1="182" x2="130"><stop offset="0" stop-color="#ef5350"/><stop offset="1" stop-color="#78909c"/></linearGradient></defs>
<rect x="56" y="4" width="54" height="124" class="hv-wall"/><path d="M56 4 V128 M110 4 V128" stroke="#b7a68e"/>
<rect x="44" y="47" width="78" height="34" rx="3" class="hv-tube"/><path d="M44 64 H122" stroke="#aab3bb" stroke-width="1.4"/><path d="M44 43 V85 L36 81 V47 Z" fill="#9aa3ad"/>
<rect x="118" y="28" width="78" height="72" rx="7" class="hv-box"/>
<rect x="132" y="50" width="46" height="28" rx="2" fill="#3a4148" stroke="#7b858f"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${136 + i * 4} 51 V77" stroke="#7b858f" stroke-width=".7"/>`).join("")}
${hvFan(188, 56, 6.5, "hv-fs")}${hvFan(126, 72, 6.5, "hv-fe")}
${h.flowS ? `<text class="hv-n hv-cfm hv-cfm-in" x="188" y="47" text-anchor="middle">${h.flowS}</text>` : ""}${h.flowE ? `<text class="hv-n hv-cfm hv-cfm-in" x="126" y="86" text-anchor="middle">${h.flowE}</text>` : ""}
<g class="hv-through"><path class="hv-flow" d="M22 56 H214" stroke="url(#hv-g-fa)"/><path class="hv-dash hv-ds" d="M22 56 H214"/></g>
<g class="hv-bypass"><path class="hv-flow" d="M22 56 H124 C130 56 130 40 140 40 H170 C180 40 180 56 186 56 H214" stroke="#42a5f5"/><path class="hv-dash hv-ds" d="M22 56 H124 C130 56 130 40 140 40 H170 C180 40 180 56 186 56 H214"/></g>
<path class="hv-flow" d="M214 72 H22" stroke="url(#hv-g-ex)"/><path class="hv-dash hv-rev hv-de" d="M22 72 H214"/>
<path d="M214 50 l9 6 -9 6z" fill="#ff9800"/><path d="M22 66 l-9 6 9 6z" fill="#78909c"/>
<rect x="140" y="86" width="32" height="8" rx="1.5" fill="#0e1b2c"/><text class="hv-lcd" x="156" y="92.3" text-anchor="middle">${h.lcd}</text>
<g class="hv-filt"><circle cx="188" cy="34" r="6"/><text x="188" y="37.5" text-anchor="middle">!</text></g><text class="hv-frost" x="156" y="22" text-anchor="middle">\u2744</text>
${hvLab(4, 20, h.t.o, h.n.o, "start")}${hvLab(4, 114, h.t.x, h.n.x, "start")}${hvLab(232, 20, h.t.s, h.n.s, "end")}${hvLab(232, 114, h.t.e, h.n.e, "end")}${hvBadges(h, 157, 104)}`,
  // An extract-only unit: the box in the attic draws the stale air from the
  // kitchen and the bathroom through their ceiling vents and blows it out
  // over the roof, fresh air coming in through the windows' vents.
  single: (h) => `<defs><linearGradient id="hv-g-sx" gradientUnits="userSpaceOnUse" x1="0" y1="104" x2="0" y2="40"><stop offset="0" stop-color="#ff9800"/><stop offset="1" stop-color="#ef5350"/></linearGradient></defs>
<path d="M12 70 L118 10 L224 70 Z" fill="#f5efe6"/><path d="M6 72 L118 8 L230 72" fill="none" stroke="#8d6e63" stroke-width="4" stroke-linejoin="round"/>
<rect x="8" y="70" width="220" height="6" class="hv-wall"/><path d="M10 76 V128 M226 76 V128 M118 76 V128" stroke="#b7a68e" stroke-width="2"/>
<rect x="111" y="2" width="14" height="30" rx="2" class="hv-tube"/><path d="M106 4 H130" stroke="#7b858f" stroke-width="3" stroke-linecap="round"/>
<path d="M62 72 C62 50 78 44 92 44 M174 72 C174 50 158 44 144 44" fill="none" stroke="#c9d0d6" stroke-width="9" stroke-linecap="round"/>
<path d="M62 72 C62 50 78 44 92 44 M174 72 C174 50 158 44 144 44" fill="none" stroke="#e3e7ea" stroke-width="6" stroke-linecap="round"/>
<rect x="88" y="28" width="60" height="32" rx="5" class="hv-box"/>${hvFan(118, 44, 10, "hv-fe")}
<g class="hv-ins"><path class="hv-flow" d="M62 108 V76 C62 56 78 44 92 44" stroke="url(#hv-g-sx)"/><path class="hv-dash hv-de" d="M62 108 V76 C62 56 78 44 92 44"/>
<path class="hv-flow" d="M174 108 V76 C174 56 158 44 144 44" stroke="url(#hv-g-sx)"/><path class="hv-dash hv-de" d="M174 108 V76 C174 56 158 44 144 44"/>
<path class="hv-flow" d="M118 30 V2" stroke="#78909c"/><path class="hv-dash hv-de" d="M118 30 V2"/>
<path class="hv-flow" d="M-6 100 H30" stroke="#42a5f5"/><path class="hv-dash hv-de" d="M-6 100 H30"/><path class="hv-flow" d="M242 100 H206" stroke="#42a5f5"/><path class="hv-dash hv-de" d="M242 100 H206"/></g>
<ellipse cx="62" cy="77" rx="10" ry="2.6" fill="#eceff1" stroke="#90a4ae"/><ellipse cx="174" cy="77" rx="10" ry="2.6" fill="#eceff1" stroke="#90a4ae"/>
<rect x="6" y="95" width="8" height="10" rx="1" fill="#eceff1" stroke="#90a4ae"/><rect x="222" y="95" width="8" height="10" rx="1" fill="#eceff1" stroke="#90a4ae"/>
<g class="hv-filt"><circle cx="146" cy="30" r="6"/><text x="146" y="33.5" text-anchor="middle">!</text></g>
${h.t.o ? hvLab(4, 16, h.t.o, h.n.o, "start") : ""}${h.t.e ? hvLab(232, 16, h.t.e, h.n.e, "end") : ""}${hvBadges(h, 118, 112)}`,
  // The same extract unit drawn alone: its box, the fan behind its grille,
  // the vents' ducts coming in on one side and the outlet on the other.
  single_box: (h) => `<path d="M70 40 L84 28 H180 L166 40 Z" fill="#f7f9fa" stroke="#b9c1c8"/><path d="M166 40 L180 28 V84 L166 96 Z" fill="#cfd6dc" stroke="#b9c1c8"/>
<rect x="70" y="40" width="96" height="56" rx="5" class="hv-box"/>
${[50, 68, 86].map((y) => `<rect x="34" y="${y - 5}" width="38" height="10" rx="2" class="hv-tube"/><path d="M34 ${y - 6} V${y + 6} L30 ${y + 4} V${y - 4} Z" fill="#9aa3ad"/>`).join("")}
<rect x="172" y="44" width="40" height="16" rx="3" class="hv-tube"/><path d="M212 42 V62 L218 59 V45 Z" fill="#9aa3ad"/>
<g>${[50, 68, 86].map((y) => `<path class="hv-flow" d="M14 ${y} H70" stroke="#ff9800"/><path class="hv-dash hv-de" d="M14 ${y} H70"/>`).join("")}
<path class="hv-flow" d="M168 52 H222" stroke="#78909c"/><path class="hv-dash hv-de" d="M168 52 H222"/></g>
<path d="M222 46 l9 6 -9 6z" fill="#78909c"/>${[50, 68, 86].map((y) => `<path d="M6 ${y - 5} l9 5 -9 5z" fill="#ff9800"/>`).join("")}
<circle cx="118" cy="68" r="21" fill="#dfe4e8" stroke="#9aa3ad"/>${hvFan(118, 68, 15, "hv-fe")}
<circle cx="118" cy="68" r="21" fill="none" stroke="#7b858f" stroke-width=".8"/><circle cx="118" cy="68" r="14" fill="none" stroke="#7b858f" stroke-width=".6" opacity=".7"/><path d="M97 68 H139 M118 47 V89" stroke="#7b858f" stroke-width=".6" opacity=".7"/>
<circle class="hv-led" cx="156" cy="88" r="2.4"/>
<g class="hv-filt"><circle cx="160" cy="46" r="6"/><text x="160" y="49.5" text-anchor="middle">!</text></g>
${h.t.e ? hvLab(4, 16, h.t.e, h.n.e, "start") : ""}${h.t.o ? hvLab(232, 16, h.t.o, h.n.o, "end") : ""}${hvBadges(h, 118, 112)}`,
  // An extract unit in the basement (#87): its riser climbs to one ceiling
  // vent per floor, the ducts running in the attic and in the floor slabs, a
  // branch takes the basement's own vent, and the outlet leaves through the
  // basement wall. Each zone damper sits where its "at" says (riser,
  // basement or floor_N, the first two by default on the riser and the
  // basement) and dims what lies behind it when shut.
  single_basement: (h) => {
  const n = Math.min(3, Math.max(1, Math.round(Number(h.floors) || 2)));
  // Each damper sits where its config says: on the riser near the unit (it
  // closes every floor), on the basement branch, or on one floor's branch
  // (floor_0 is the ground floor). The first two default to riser/basement.
  const zones = (h.zones || []).map((z, i) => ({ ...z, at: z.at || (i === 0 ? "riser" : i === 1 ? "basement" : "") }));
  const shut = (at) => zones.some((z) => z.at === at && !z.open);
  const S = 8, B = 94, eave = n === 3 ? 26 : 34;
  const room = (B - eave - S * (n - 1)) / n;
  const ceil = Array.from({ length: n }, (_, i) => eave + i * (room + S));
  const r1 = (v) => Math.round(v * 10) / 10;
  const J = B + S / 2;
  const duct = (d) => `<path d="${d}" fill="none" stroke="#c9d0d6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e3e7ea" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fl = (d, stroke, off) => `<g${off ? ' class="hv-zoff"' : ""}><path class="hv-flow" style="stroke-width:3.6" d="${d}" stroke="${stroke}"/><path class="hv-dash hv-de" style="stroke-width:1.6" d="${d}"/></g>`;
  const runY = ceil.map((c, i) => r1(i === 0 ? c - 5 : c - S / 2));
  // floor index from the ground up: top drawn row i is floor n-1-i
  const riserShut = shut("riser");
  const floorOff = ceil.map((c, i) => riserShut || shut(`floor_${n - 1 - i}`));
  const lowOff = shut("basement");
  const branches = ceil.map((c, i) => `M64 ${c} V${runY[i]} H130`);
  const riserSeg = runY.map((y, i) => `M130 ${y} V${i < n - 1 ? runY[i + 1] : J}`);
  const segOff = runY.map((y, i) => riserShut || floorOff.slice(0, i + 1).every(Boolean));
  const lowP = `M64 ${B + S} V${J} H130`, joint = `M130 ${J} V116 H148`;
  const allOff = segOff[n - 1] && lowOff;
  const slabs = ceil.slice(1).map((c) => `<rect x="14" y="${c - S}" width="184" height="${S}" class="hv-wall"/>`).join("");
  const vents = ceil.map((c) => `<ellipse cx="64" cy="${c + 1.5}" rx="8" ry="2.2" fill="#eceff1" stroke="#90a4ae"/>`).join("");
  const wins = ceil.map((c) => r1(c + room / 2));
  const top = eave - 28;
  const spot = (at) => {
    if (at === "riser") return [130, r1(Math.max(runY[n - 1] + 8, B - 8)), true];
    if (at === "basement") return [106, J, false];
    const m = /^floor_(\d)$/.exec(at || "");
    if (m && Number(m[1]) < n) return [106, runY[n - 1 - Number(m[1])], false];
    return null;
  };
  const dampers = zones.map((z) => { const p = spot(z.at); return p ? hvDamper(p[0], p[1], p[2], z) : ""; }).join("");
  return `<defs><linearGradient id="hv-g-sb" gradientUnits="userSpaceOnUse" x1="64" y1="0" x2="150" y2="0"><stop offset="0" stop-color="#ff9800"/><stop offset="1" stop-color="#ef5350"/></linearGradient></defs>
<path d="M0 118 H16 V132 H0 Z M196 118 H236 V132 H196 Z" fill="#a1887f"/><path d="M0 118 H16 M196 118 H236" stroke="#6d4c41" stroke-width="1.5"/>
<path d="M14 ${eave} L106 ${top + 2} L198 ${eave} Z" fill="#f5efe6"/><path d="M8 ${eave + 2} L106 ${top} L204 ${eave + 2}" fill="none" stroke="#8d6e63" stroke-width="4" stroke-linejoin="round"/>
<rect x="16" y="${eave}" width="180" height="${B - eave}" fill="#fbf8f3"/><rect x="16" y="${B + S}" width="180" height="${126 - B - S}" fill="#eceae6"/>
${slabs}<rect x="14" y="${B}" width="184" height="${S}" class="hv-wall"/><rect x="14" y="126" width="184" height="4" fill="#9e9e9e"/>
<path d="M16 ${eave} V${B} M196 ${eave} V${B}" stroke="#b7a68e" stroke-width="3"/><path d="M16 ${B} V128 M196 ${B} V128" stroke="#9e9e9e" stroke-width="3"/>
${branches.map(duct).join("")}${duct(`M130 ${runY[0]} V${J}`)}${duct(lowP)}${duct(joint)}
<rect x="182" y="106" width="44" height="12" rx="2" class="hv-tube"/><path d="M226 104 V120 L232 117 V107 Z" fill="#9aa3ad"/>
<rect x="148" y="104" width="36" height="22" rx="4" class="hv-box"/>${hvFan(166, 115, 7.5, "hv-fe")}
<g class="hv-ins">
${branches.map((d, i) => fl(d, "url(#hv-g-sb)", floorOff[i])).join("")}${riserSeg.map((d, i) => fl(d, "#ef5350", segOff[i])).join("")}
${wins.map((y, i) => fl(`M-6 ${y} H28`, "#42a5f5", floorOff[i])).join("")}
${fl(lowP, "url(#hv-g-sb)", lowOff)}${fl(joint, "#ef5350", allOff)}${fl("M184 112 H234", "#78909c", allOff)}
</g>
${vents}<ellipse cx="64" cy="${B + S + 1.5}" rx="8" ry="2.2" fill="#eceff1" stroke="#90a4ae"/>
${wins.map((y) => `<rect x="12" y="${y - 4.5}" width="8" height="9" rx="1" fill="#eceff1" stroke="#90a4ae"/>`).join("")}
${dampers}
<circle class="hv-led" cx="178" cy="121" r="2"/>
<g class="hv-filt"><circle cx="184" cy="104" r="6"/><text x="184" y="107.5" text-anchor="middle">!</text></g>
${h.flowE ? `<text class="hv-n hv-cfm" x="234" y="101" text-anchor="end">${h.flowE}</text>` : ""}
${h.t.o ? hvLab(4, 12, h.t.o, h.n.o, "start") : ""}${h.t.e ? hvLab(232, 12, h.t.e, h.n.e, "end") : ""}${hvBadges(h, 106, top + 14)}`;
  },
  pair: (h) => {
    const unit = (cy) => `<rect x="72" y="${cy - 12}" width="92" height="24" rx="3" class="hv-tube"/>${Array.from({ length: 18 }, (_, i) => `<rect x="${104 + (i % 6) * 5}" y="${cy - 7 + Math.floor(i / 6) * 5}" width="4" height="4" fill="#e9dccb" stroke="#bfae96" stroke-width=".5"/>`).join("")}
${hvFan(146, cy, 8.5)}<path d="M72 ${cy - 15} V${cy + 15} L64 ${cy + 12} V${cy - 12} Z" fill="#9aa3ad"/><rect x="164" y="${cy - 16}" width="6" height="32" rx="3" class="hv-box"/>`;
    const inF = (cy) => `<path class="hv-flow" d="M28 ${cy} H118" stroke="#42a5f5"/><path class="hv-flow" d="M118 ${cy} H200" stroke="#ff9800"/><path class="hv-dash" d="M28 ${cy} H200"/><path d="M200 ${cy - 6} l9 6 -9 6z" fill="#ff9800"/>`;
    const outF = (cy) => `<path class="hv-flow" d="M200 ${cy} H118" stroke="#ef5350"/><path class="hv-flow" d="M118 ${cy} H28" stroke="#78909c"/><path class="hv-dash hv-rev" d="M28 ${cy} H200"/><path d="M28 ${cy - 6} l-9 6 9 6z" fill="#78909c"/>`;
    return `<path d="M4 70 a9 9 0 0 1 4 -17 a11 11 0 0 1 20 3 a8 8 0 0 1 2 14 z" fill="#90caf9" opacity=".85"/><path d="M208 60 L220 49 L232 60 V74 H208 Z" fill="#ef9a9a" opacity=".85"/>
<rect x="80" y="4" width="76" height="124" class="hv-wall"/><path d="M80 4 V128 M156 4 V128" stroke="#b7a68e"/>${unit(34)}${unit(98)}
<g class="hv-pa">${inF(34)}${outF(98)}</g><g class="hv-pb">${outF(34)}${inF(98)}</g>
${hvLab(6, 16, h.t.o, "", "start")}${hvLab(230, 16, h.t.s, "", "end")}
<text class="hv-n" x="6" y="126">${h.n.out}</text><text class="hv-n" x="230" y="126" text-anchor="end">${h.n.room}</text>
<g class="hv-filt"><circle cx="118" cy="66" r="6"/><text x="118" y="69.5" text-anchor="middle">!</text></g>${hvBadges(h, 118, 58)}`;
  },
  // A Broan, Venmar or VanEE unit in 3/4, like the other appliances (#54):
  // a sheet-metal box hung by its straps, its four round ports on top, the
  // outside pair in front with their black insulated collars and the house
  // pair behind, the fan of each outgoing port turning inside its collar, and
  // the control panel with its screen on the left side. The four airs are
  // listed on each side: outside on the left, the house on the right.
  box: (h) => {
    const fan = (x, y, r, cls) => `<g transform="translate(${x} ${y}) scale(1 .42)"><g class="hv-fan hv-pfan ${cls}"><circle r="${r}" fill="none"/>${[0, 120, 240].map((d) => `<path d="M0 0 q${(r * 0.45).toFixed(1)} -${(r * 0.85).toFixed(1)} 0 -${(r * 0.85).toFixed(1)} q-${(r * 0.45).toFixed(1)} ${(r * 0.3).toFixed(1)} 0 ${(r * 0.85).toFixed(1)}z" transform="rotate(${d})"/>`).join("")}</g></g>`;
    const port = (x, yb, black, cls) => {
      const r = black ? 13 : 12, ry = r * 0.42, yt = yb - 6;
      return `<path d="M${x - r} ${yt} V${yb} A${r} ${ry} 0 0 0 ${x + r} ${yb} V${yt} Z" class="${black ? "hv-pk" : "hv-pm"}"/>
<ellipse cx="${x}" cy="${yt}" rx="${r}" ry="${ry.toFixed(2)}" class="${black ? "hv-pkr" : "hv-pmr"}"/><ellipse cx="${x}" cy="${yt + 0.4}" rx="${r - 2.6}" ry="${(ry - 1.1).toFixed(2)}" fill="#1c2125"/>${cls ? fan(x, yt + 0.4, r - 4, cls) : ""}`;
    };
    const arrow = (x, from, to, color, dash) => {
      const d = to < from ? -1 : 1;
      return `<path class="hv-flow hv-thin" d="M${x} ${from} V${to - d * 3}" stroke="${color}"/><path class="hv-dash hv-thin" d="M${x} ${from} V${to - d * 3}"/><path d="M${x - 4} ${to - d * 4} L${x} ${to + d * 1.5} L${x + 4} ${to - d * 4}Z" fill="${color}"/>`;
    };
    const lab = (x, y, color, temp, name, flow, anchor) => {
      const end = anchor === "end";
      return `<circle cx="${end ? x + 6 : x - 6}" cy="${y - 3}" r="3" fill="${color}"/><text class="hv-t" x="${x}" y="${y}" text-anchor="${anchor}">${temp || name}</text>
${temp ? `<text class="hv-n" x="${x}" y="${y + 9}" text-anchor="${anchor}">${name}</text>` : ""}${flow ? `<text class="hv-n hv-cfm" x="${x}" y="${y + (temp ? 18 : 9)}" text-anchor="${anchor}">${flow}</text>` : ""}`;
    };
    return `<path d="M64 34 L58 0 M136 34 L142 0 M94 50 L88 0 M166 50 L172 0" class="hv-strap"/>
<path d="M92 50 L62 34 V108 L92 124 Z" class="hv-bs"/><path d="M92 50 H168 L138 34 H62 Z" class="hv-bt"/><rect x="92" y="50" width="76" height="74" class="hv-bf"/>
<path d="M92 50 V124 M92 50 H168" class="hv-edge"/>
<path d="M88 90 L72 81.5 V104.5 L88 113 Z" class="hv-panel"/><path d="M86 92.6 L74 86.2 V94.2 L86 100.6 Z" fill="#0e1b2c"/>
<text class="hv-lcd" transform="matrix(1 .533 0 1 80 95.6)" x="0" y="0" text-anchor="middle">${h.lcd}</text><circle cx="80" cy="103.5" r="1.4" class="hv-led"/>
<rect x="146" y="55" width="18" height="8" rx="1" fill="#1a3a6e"/><path d="M149 59 H161" stroke="#fff" stroke-width="1.3"/>
<rect x="96" y="117" width="13" height="3" rx=".6" fill="#3a4148"/><path d="M97 124 V127 M163 124 V127 M65 108 V111" stroke="#3a4148" stroke-width="3"/>
${port(92, 37.8, false, "")}${port(127, 37.8, false, "hv-fs")}
${port(105, 45.5, true, "")}${port(140, 45.5, true, "hv-fe")}
<g class="hv-through">${arrow(127, 25, 4, "#ff9800", "hv-ds")}</g><g class="hv-bypass">${arrow(127, 25, 4, "#42a5f5", "hv-ds")}</g>${arrow(92, 3, 25, "#ef5350", "hv-de")}
<g class="hv-out">${arrow(108.5, 12, 33, "#42a5f5", "hv-ds")}${arrow(143.5, 33, 12, "#78909c", "hv-de")}</g>
${lab(12, 56, "#42a5f5", h.t.o, h.n.o, "", "start")}${lab(12, 90, "#78909c", h.t.x, h.n.x, h.flowE, "start")}
${lab(224, 56, "#ff9800", h.t.s, h.n.s, h.flowS, "end")}${lab(224, 90, "#ef5350", h.t.e, h.n.e, "", "end")}
<text class="hv-frost" x="130" y="96" text-anchor="middle">\u2744</text><g class="hv-filt"><circle cx="103" cy="61" r="6"/><text x="103" y="64.5" text-anchor="middle">!</text></g>${hvBadges(h, 192, 117)}`;
  },
};
function hrvHtml(cls, h) {
  const layout = HRV_LAYOUTS.includes(h.layout) ? h.layout : "diagram";
  const live = !["off", "unav"].includes(h.mode) && !h.paused;
  const flags = ["hv", `hv-l-${layout}`, `hv-m-${h.mode || "unav"}`, live ? "hv-on" : "", h.bypass ? "hv-by" : "", h.defrost ? "hv-df" : "", h.filterDue ? "hv-fd" : "", h.dark ? "hv-dark" : "",
    h.sPace === "0s" ? "hv-sx" : "", h.ePace === "0s" ? "hv-ex" : "", h.humBadge ? "hv-hb" : ""].filter(Boolean).join(" ");
  const pace = HRV_PACE[h.level] || "1.4s";
  const fans = `${h.sPace && h.sPace !== "0s" ? `;--hv-sp:${h.sPace}` : ""}${h.ePace && h.ePace !== "0s" ? `;--hv-ep:${h.ePace}` : ""}`;
  return `
        <div class="machine ${cls} ${flags}" style="--hv-pace:${pace}${fans}"><svg class="hv-svg" viewBox="0 0 236 132">${HRV_SVGS[layout](h)}</svg></div>`;
}

// A camera, read from its camera entity: idle, streaming or recording, and
// off once it is switched off. A motion sensor, a recording sensor and an
// infrared mode say more when the integration has them, a privacy switch (or
// Netatmo's monitoring attribute) says it is off, and a connectivity sensor
// that it is gone.
const CAMERA_ONLY_FIELDS = ["camera_layout", "motion_entity", "recording_entity", "night_entity", "privacy_entity", "signal_entity", "ring_entity", "spotlight_entity", "siren_entity", "person_entity", "vehicle_detection_entity", "animal_entity", "tracking_entity", "pan_entity", "tilt_entity", "door_release_entity"];
const CAMERA_LAYOUTS = ["indoor", "tube", "outdoor", "dome", "doorbell", "trackmix", "intercom", "intercom_video", "intercom_handset", "intercom_monitor"];
const CAMERA_LABELS = { idle: "cam_idle", live: "cam_live", rec: "cam_rec", motion: "cam_motion", ring: "cam_ring", siren: "cam_siren", off: "cam_off", unav: "ev_offline" };
const CAMERA_COLORS = { idle: "var(--secondary-text-color, #727272)", live: "#03a9f4", rec: "#f44336", motion: "#ff9800", ring: "#03a9f4", siren: "#e53935",
  off: "var(--disabled-text-color, #9e9e9e)", unav: "var(--disabled-text-color, #9e9e9e)" };
const CAMERA_ON = ["on", "true", "1", "yes", "detected", "recording", "motion", "home"];
function camOn(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  return !!st && CAMERA_ON.includes(String(st.state).toLowerCase());
}
// A doorbell's button: a binary sensor on while it is pressed (Reolink's
// visitor), or an event entity whose state is the time of its last ring (Ring,
// Nest, UniFi Protect), drawn ringing for half a minute after it.
const CAM_RING_MS = 30000;
function camRingAt(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  if (!st) return null;
  if (domainOf(id) === "event") {
    const at = Date.parse(st.state);
    const type = String((st.attributes || {}).event_type || "").toLowerCase();
    return isFinite(at) && (!type || /ring|press|doorbell|single|button/.test(type)) ? at : null;
  }
  const at = Date.parse(st.last_changed);
  return CAMERA_ON.includes(String(st.state).toLowerCase()) ? Date.now() : isFinite(at) ? at : null;
}
function camRinging(hass, id) {
  const at = camRingAt(hass, id);
  if (at === null) return false;
  return domainOf(id) === "event" ? Date.now() - at < CAM_RING_MS : camOn(hass, id);
}
// Motion: an entity that says so, a count above nothing (Frigate's people), or
// an event entity whose state is the time it last saw something (Nest, Ring),
// drawn moving as long as a ring.
function camMotionAt(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  if (!st) return NaN;
  return Date.parse(domainOf(id) === "event" ? st.state : st.last_changed);
}
function camMoving(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  if (!st) return false;
  if (domainOf(id) === "event") return Date.now() - camMotionAt(hass, id) < CAM_RING_MS;
  return camOn(hass, id) || (domainOf(id) === "sensor" && parseFloat(st.state) > 0);
}
function cameraReadOf(hass, cfg, st) {
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  const a = (st && st.attributes) || {};
  const conn = cfg.connectivity_entity ? stateObj(hass, cfg.connectivity_entity) : null;
  const gone = !!conn && ["off", "false", "disconnected", "offline", "unavailable"].includes(String(conn.state).toLowerCase());
  // An intercom without a camera may have nothing but its button: then the
  // state entity is the bell, off at rest and on while it rings (#148).
  const bellOnly = /^intercom/.test(cameraLayoutOf(cfg, st)) && !cfg.ring_entity && CAM_BELL_DOMAINS.includes(domainOf(cfg.state_entity));
  const bell = bellOnly ? cfg.state_entity : cfg.ring_entity;
  let mode;
  if (bellOnly) mode = !st || raw === "unavailable" || gone ? "unav" : camRinging(hass, bell) ? "ring" : "idle";
  else if (!st || ["unavailable", "unknown", "none", ""].includes(raw) || /^offline/.test(raw) || gone) mode = "unav";
  else if (raw === "off" || a.monitoring === false || camOn(hass, cfg.privacy_entity)) mode = "off";
  else if (camOn(hass, cfg.siren_entity)) mode = "siren";
  else if (camRinging(hass, bell)) mode = "ring";
  else if (raw === "recording" || (camOn(hass, cfg.recording_entity) && !/record.?audio/i.test(cfg.recording_entity))) mode = "rec";
  else if (raw === "motion" || camMoving(hass, cfg.motion_entity) || CAM_SMART.some((k) => camOn(hass, cfg[CAM_SMART_FIELDS[k]]))) mode = "motion";
  // Nest and Netatmo always say streaming: nobody is watching for all that.
  else if (raw === "streaming" && !/netatmo|google nest/i.test(String(a.brand || ""))) mode = "live";
  else mode = "idle";
  const live = mode !== "off" && mode !== "unav";
  // What its AI saw (Reolink, UniFi, Frigate): a person first, then a
  // vehicle, then an animal.
  const what = mode === "motion" ? CAM_SMART.find((k) => camOn(hass, cfg[CAM_SMART_FIELDS[k]])) || "" : "";
  return { mode, what, bell, night: live && camOn(hass, cfg.night_entity), spot: live && camOn(hass, cfg.spotlight_entity),
    track: live && camOn(hass, cfg.tracking_entity), pan: camShare(hass, cfg.pan_entity), tilt: camShare(hass, cfg.tilt_entity) };
}
// The domains a doorbell's button comes as.
const CAM_BELL_DOMAINS = ["binary_sensor", "event", "input_boolean"];
// The detections a camera's AI reports, in the order they say most.
const CAM_SMART = ["person", "vehicle", "animal"];
const CAM_SMART_FIELDS = { person: "person_entity", vehicle: "vehicle_detection_entity", animal: "animal_entity" };
// A PTZ position as a share of its range: a number's min and max, else
// degrees (0 to 360), else a percentage.
function camShare(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  const v = st ? numberOrNull(st.state) : null;
  if (v === null) return null;
  const a = st.attributes || {};
  const lo = numberOrNull(a.min), hi = numberOrNull(a.max);
  const [min, max] = lo !== null && hi !== null && hi > lo ? [lo, hi] : v > 100 ? [0, 360] : [0, 100];
  return Math.max(0, Math.min(1, (v - min) / (max - min)));
}
// A camera's own buttons: its spotlight, its siren and its tracking.
function cameraControls(hass, cfg) {
  return [["spotlight", "mdi:spotlight-beam", "cam_line_spotlight"], ["siren", "mdi:alarm-light", "cam_siren"], ["tracking", "mdi:target-account", "cam_line_tracking"], ["door_release", "mdi:door-open", "cam_door_release"]]
    .filter(([k]) => cfg[`${k}_entity`] && stateObj(hass, cfg[`${k}_entity`]) && !READ_ONLY_DOMAINS.includes(domainOf(cfg[`${k}_entity`])))
    .map(([k, icon, label]) => ({ key: `cam_${k}`, entity: cfg[`${k}_entity`], icon, label: t(hass, label), on: camOn(hass, cfg[`${k}_entity`]) }));
}
// The shape: picked, or read from the name, the brand and the model. A
// Netatmo indoor camera is its aluminium tube; the outdoor ones and the
// battery cameras that live on a wall are drawn on their arm.
function cameraLayoutOf(cfg, st) {
  if (CAMERA_LAYOUTS.includes(cfg.camera_layout)) return cfg.camera_layout;
  const a = (st && st.attributes) || {};
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${a.friendly_name || ""} ${a[DEVICE_ATTR] || ""} ${a.brand || ""} ${a.model_name || a.model || ""}`).toLowerCase();
  if (/intercom|interphone|interfon|citofon|gegensprech|portier|door.?station|deurintercom|porteiro|domofon|porttelefon|dorrtelefon|door.?buzzer/.test(hay)) {
    if (/monitor|moniteur|ecran|screen|bildschirm|pantalla|schermo/.test(hay)) return "intercom_monitor";
    if (/handset|combine|hoerer|horer|telefono|cornetta|telephone/.test(hay)) return "intercom_handset";
    return /video|camera/.test(hay) || domainOf(cfg.state_entity) === "camera" ? "intercom_video" : "intercom";
  }
  if (cfg.ring_entity || /doorbell|sonnette|klingel|timbre|campanello|deurbel|campainha|dorrklocka|ringeklokke|dorklokke|dzwonek|zvonek|visitor/.test(hay)) return "doorbell";
  if (/trackmix|dual.?lens|duo.?lens|double.?(optique|objectif)|ptz.*dual|e1.?outdoor/.test(hay)) return "trackmix";
  if (/dome|kuppel|domo|cupola|turret/.test(hay)) return "dome";
  if (/netatmo/.test(hay) && !/presence|outdoor|exterieur|exterior/.test(hay)) return "tube";
  if (/outdoor|exterieur|exterior|aussen|garden|jardin|garage|driveway|porch|terrasse|street|front|back|arriere|avant|entree|portail|gate|spotlight|bullet|presence|arlo/.test(hay)) return "outdoor";
  return "indoor";
}

// The camera, drawn in its colour: the lens, its glint, the blue of a live
// view, an infrared ring that glows red at night, the status light, the REC
// tag and the waves of a motion.
const CAM_DEFS = `<defs>
<linearGradient id="cam-g-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ac-body-hi,#fff)"/><stop offset=".55" style="stop-color:var(--ac-body,#eef1f4)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#c9d0d7)"/></linearGradient>
<linearGradient id="cam-g-shv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ac-body-hi,#fff)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#c9d0d7)"/></linearGradient>
<radialGradient id="cam-g-sph" cx=".38" cy=".32" r=".75"><stop offset="0" style="stop-color:var(--ac-body-hi,#fff)"/><stop offset=".6" style="stop-color:var(--ac-body,#eef1f4)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#c9d0d7)"/></radialGradient>
<radialGradient id="cam-g-glass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#3a4552"/><stop offset=".55" stop-color="#11161c"/><stop offset="1" stop-color="#05070a"/></radialGradient>
<radialGradient id="cam-g-lens" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4f6b8a"/><stop offset=".45" stop-color="#16263a"/><stop offset="1" stop-color="#020407"/></radialGradient>
<linearGradient id="cam-g-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
<radialGradient id="cam-g-glow" r=".5"><stop offset="0" stop-color="#4fc3f7" stop-opacity=".95"/><stop offset="1" stop-color="#4fc3f7" stop-opacity="0"/></radialGradient>
<radialGradient id="cam-g-smoke" cx=".4" cy=".25" r=".85"><stop offset="0" stop-color="#56606b" stop-opacity=".85"/><stop offset=".6" stop-color="#1c2228" stop-opacity=".9"/><stop offset="1" stop-color="#0b0e11" stop-opacity=".95"/></radialGradient>
<linearGradient id="cam-g-al" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="cam-al0"/><stop offset=".32" class="cam-al1"/><stop offset=".7" class="cam-al2"/><stop offset="1" class="cam-al3"/></linearGradient>
<linearGradient id="cam-g-dbglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a323b"/><stop offset=".5" stop-color="#0e1216"/><stop offset="1" stop-color="#05070a"/></linearGradient>
<radialGradient id="cam-g-pir" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#6b737c"/><stop offset="1" stop-color="#1b2026"/></radialGradient>
<linearGradient id="cam-g-blk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#05070a"/><stop offset=".35" stop-color="#2a3138"/><stop offset=".6" stop-color="#0d1014"/><stop offset="1" stop-color="#030405"/></linearGradient>
<filter id="cam-f-soft" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="2.4"/></filter>
<linearGradient id="cam-g-cyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--ac-body-lo,#c9d0d7)"/><stop offset=".3" style="stop-color:var(--ac-body-hi,#fff)"/><stop offset=".7" style="stop-color:var(--ac-body,#eef1f4)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#c9d0d7)"/></linearGradient>
<linearGradient id="cam-g-visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b333c"/><stop offset=".45" stop-color="#0d1115"/><stop offset="1" stop-color="#05070a"/></linearGradient>
<linearGradient id="cam-g-ceil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9d4cb" stop-opacity="0"/><stop offset=".18" stop-color="#e3dfd7"/><stop offset=".82" stop-color="#e3dfd7"/><stop offset="1" stop-color="#d9d4cb" stop-opacity="0"/></linearGradient>
<linearGradient id="cam-g-ceiledge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9b2a6" stop-opacity="0"/><stop offset=".18" stop-color="#c4bdb1"/><stop offset=".82" stop-color="#c4bdb1"/><stop offset="1" stop-color="#b9b2a6" stop-opacity="0"/></linearGradient>
</defs>`;
const CAM_EDGE = 'stroke="rgba(0,0,0,.28)"';
function camLens(x, y, r, irR) {
  const irs = irR ? `<g class="cam-ir">${Array.from({ length: 8 }, (_, i) => {
    const t = (i / 8) * Math.PI * 2;
    return `<circle cx="${(x + Math.cos(t) * irR).toFixed(1)}" cy="${(y + Math.sin(t) * irR).toFixed(1)}" r="1.1"/>`;
  }).join("")}</g>` : "";
  const gx = x - r * 0.35, gy = y - r * 0.38;
  return `${irs}<circle cx="${x}" cy="${y}" r="${r + 1.6}" fill="#05070a"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#cam-g-lens)"/>`
    + `<circle cx="${x}" cy="${y}" r="${(r * 0.42).toFixed(2)}" fill="#03060a"/><circle class="cam-glow" cx="${x}" cy="${y}" r="${(r * 1.9).toFixed(2)}" fill="url(#cam-g-glow)"/>`
    + `<ellipse cx="${gx.toFixed(2)}" cy="${gy.toFixed(2)}" rx="${(r * 0.32).toFixed(2)}" ry="${(r * 0.2).toFixed(2)}" fill="#fff" opacity=".55" transform="rotate(-30 ${gx.toFixed(2)} ${gy.toFixed(2)})"/>`;
}
const camWaves = (x, y) => `<g class="cam-waves" transform="translate(${x} ${y})"><path d="M6 -7 Q11 0 6 7"/><path d="M12 -12 Q20 0 12 12"/><path d="M18 -17 Q29 0 18 17"/></g>`;
const CAM_REC = `<g class="cam-rec"><rect x="4" y="4" width="25" height="11" rx="3" fill="#000" opacity=".55"/><circle cx="9.5" cy="9.5" r="2.4" fill="#ff3b30"/><text x="13.5" y="12.4" font-size="7.5" font-family="Arial, sans-serif" font-weight="700" fill="#fff">REC</text></g>`;
// A soft shadow on the floor or on the wall, blurred rather than a hard ellipse.
const camShadow = (cx, cy, rx, ry, op = .24) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${op}" filter="url(#cam-f-soft)"/>`;
// A door station's metal plate, with its top (the speaker, or a camera),
// the name card, the call button in its ring of light and the badge reader.
const icPlate = (top) => `${camShadow(62, 60, 26, 56, .14)}
<rect x="36" y="4" width="48" height="108" rx="6" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".7"/>
<rect x="38.4" y="7" width="2.6" height="102" rx="1.3" fill="#fff" opacity=".45"/>
<path d="M43 9 H77" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>
${top}
<circle class="cam-led" cx="60" cy="39" r="1.2"/>
<rect x="44" y="44" width="32" height="15" rx="2" fill="#f4f1e6" stroke="rgba(0,0,0,.25)" stroke-width=".5"/>
<path d="M48.5 49.4 H71.5 M48.5 54 H65" stroke="#7b8590" stroke-width="1.3" stroke-linecap="round"/>
<circle class="cam-dbhalo" cx="60" cy="75" r="10"/>
<circle cx="60" cy="75" r="11" fill="#1b2026"/>
<circle class="cam-dbring" cx="60" cy="75" r="9.6"/>
<circle cx="60" cy="75" r="7.8" fill="url(#cam-g-sh)" ${CAM_EDGE} stroke-width=".5"/>
<path d="M60 70.4 q-3.4 0 -3.4 3.6 v2.2 l-1.2 1.6 h9.2 l-1.2 -1.6 v-2.2 q0 -3.6 -3.4 -3.6 Z M58.8 78.6 a1.2 1.2 0 0 0 2.4 0" fill="#7b8590"/>
<rect x="50" y="91" width="20" height="14" rx="3" fill="#2a3037"/>
<path d="M56.6 99.6 a3.4 3.4 0 0 1 6.8 0 M54.6 99.6 a5.4 5.4 0 0 1 10.8 0" stroke="#7b8590" stroke-width=".8" fill="none" stroke-linecap="round"/><circle cx="60" cy="99.6" r="1" fill="#7b8590"/>
<g class="cam-bell"><path d="M90 67 Q95 75 90 83" style="--dx:4px"/><path d="M96 63 Q103 75 96 87" style="--dx:5px"/><path d="M30 67 Q25 75 30 83" style="--dx:-4px"/><path d="M24 63 Q17 75 24 87" style="--dx:-5px"/></g>`;
const CAMERA_SVGS = {
  // A pan-and-tilt camera, after the Tapo C200 or the Ezviz C6: a round head
  // with a black face on a neck and a round foot. Tilted down for privacy.
  indoor: () => `${camShadow(60, 113, 27, 3.6)}
<path d="M35 99 V106 A25 5.6 0 0 0 85 106 V99 Z" fill="url(#cam-g-cyl)" ${CAM_EDGE} stroke-width=".5"/>
<ellipse cx="60" cy="99" rx="25" ry="5.6" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".5"/>
<ellipse cx="60" cy="98.6" rx="16" ry="3.2" fill="#000" opacity=".06"/>
<path d="M52.5 76 V97 A7.5 1.8 0 0 0 67.5 97 V76 Z" fill="url(#cam-g-cyl)" ${CAM_EDGE} stroke-width=".5"/>
<ellipse cx="60" cy="80" rx="9.5" ry="2.6" fill="url(#cam-g-cyl)" ${CAM_EDGE} stroke-width=".5"/>
<circle cx="60" cy="46" r="31" fill="url(#cam-g-sph)" ${CAM_EDGE} stroke-width=".7"/>
<path d="M33 60 Q60 72 87 60" stroke="#000" stroke-width=".6" opacity=".12" fill="none"/>
<g class="cam-on"><rect x="38.5" y="26" width="43" height="41" rx="19" fill="url(#cam-g-visor)"/>
<path d="M44 33 Q50 28.5 60 28.4" stroke="#fff" stroke-width="1.4" opacity=".22" fill="none" stroke-linecap="round"/>
${camLens(60, 45, 7.4, 12.6)}<circle cx="47.6" cy="36.4" r="1.2" fill="#2b3946"/><circle cx="72.4" cy="36.4" r="1.2" fill="#2b3946"/>
<circle class="cam-led" cx="60" cy="61" r="1.5"/></g>
<g class="cam-off"><path d="M41 69 Q60 80 79 69 Q74 76.5 60 77.5 Q46 76.5 41 69 Z" fill="#0d1115"/><path d="M33 40 Q60 33 87 40" fill="none" ${CAM_EDGE} stroke-width=".7"/><circle cx="60" cy="24" r="1.4" fill="rgba(0,0,0,.18)"/></g>
<path d="M38 24 Q46 16 58 15.5" stroke="#fff" stroke-width="2.4" opacity=".55" fill="none" stroke-linecap="round"/>
${camWaves(86, 46)}${CAM_REC}`,
  // The Netatmo indoor camera: a tube of brushed aluminium, a black window
  // at the top with the lens, a light under it.
  tube: () => `${camShadow(60, 108.5, 20, 3.6, .3)}
<path d="M43 16 V104 A17 5 0 0 0 77 104 V16 Z" fill="url(#cam-g-al)"/>
<ellipse cx="60" cy="16" rx="17" ry="5" class="cam-al-top"/><ellipse cx="60" cy="16" rx="15.5" ry="4.2" fill="url(#cam-g-al)" opacity=".8"/>
<path d="M47 22 Q60 26 73 22 V60 Q60 64 47 60 Z" fill="url(#cam-g-blk)"/>
<path d="M50 25 Q56 27 62 27" stroke="#fff" stroke-width="1.2" opacity=".2" fill="none" stroke-linecap="round"/>
<g class="cam-on">${camLens(60, 38, 6.2, 9.5)}</g>
<g class="cam-off"><circle cx="60" cy="38" r="7.8" fill="#2a3037"/><circle cx="60" cy="38" r="5" fill="#1c2127"/></g>
<circle class="cam-led" cx="60" cy="54" r="1.4"/>
<path d="M49 68 V100 M53 68 V102 M67 68 V102 M71 68 V100" stroke="#fff" stroke-width=".5" opacity=".25"/>
${camWaves(74, 38)}${CAM_REC}`,
  // A wall camera, after the Arlo Essential and Pro: a white box with
  // rounded corners, seen three-quarters, its black glass front standing
  // upright with the lens at the top, on a white wall bracket whose stem
  // holds it from below by a ball joint.
  outdoor: () => `${camShadow(17, 92, 7, 16, .18)}
<rect x="9" y="74" width="15" height="36" rx="5" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".6"/>
<rect x="11" y="76" width="2.6" height="32" rx="1.3" fill="#fff" opacity=".55"/>
<circle cx="16.5" cy="79.5" r="1.1" fill="rgba(0,0,0,.28)"/><circle cx="16.5" cy="104.5" r="1.1" fill="rgba(0,0,0,.28)"/>
<path d="M23 92 H52 Q58 92 58 86 V80" style="stroke:var(--ac-body-lo,#c9d0d7)" stroke-width="7.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M23 92 H52 Q58 92 58 86 V80" style="stroke:var(--ac-body,#eef1f4)" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25 90.6 H51" stroke="#fff" stroke-width="1.2" opacity=".7" stroke-linecap="round"/>
${camShadow(64, 78, 26, 3, .18)}
<path d="M66 18 L40 23 Q31 25 31 34 V62 Q31 71 40 72 L66 76 Z" fill="url(#cam-g-sh)" ${CAM_EDGE} stroke-width=".6"/>
<path d="M66 18 L40 23 Q31 25 31 34 V62 Q31 71 40 72 L66 76 Z" fill="#000" opacity=".07"/>
<path d="M40 23 L66 18" stroke="#fff" stroke-width="2" opacity=".75" stroke-linecap="round"/>
<path d="M35 32 V62" stroke="#fff" stroke-width="2.2" opacity=".5" stroke-linecap="round"/>
<path d="M40 72 L66 76" stroke="#000" stroke-width="1.2" opacity=".1"/>
<rect x="62" y="16" width="38" height="61" rx="13" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".7"/>
<rect x="66.5" y="20.5" width="29" height="52" rx="10" fill="url(#cam-g-dbglass)"/>
<path d="M70 26 Q75 22.5 84 22.5" stroke="#fff" stroke-width="1.3" opacity=".22" fill="none" stroke-linecap="round"/>
<g class="cam-on">${camLens(81, 35, 6.2, 0)}<g class="cam-ir"><circle cx="72" cy="35" r="1"/><circle cx="90" cy="35" r="1"/></g></g>
<g class="cam-off"><circle cx="81" cy="35" r="7.6" fill="#2a3037"/><circle cx="81" cy="35" r="4.8" fill="#1c2127"/></g>
<rect x="74" y="50" width="14" height="3.2" rx="1.6" fill="#2c343d"/>
<circle class="cam-led" cx="81" cy="62" r="1.3"/>
<path d="M62.5 48 L60 76" stroke="#000" stroke-width=".6" opacity=".12"/>
<ellipse cx="58" cy="78.5" rx="5" ry="2.4" fill="#000" opacity=".12"/>
<circle cx="58" cy="79" r="4.6" fill="url(#cam-g-sph)" ${CAM_EDGE} stroke-width=".6"/>
${camWaves(96, 46)}${CAM_REC}`,
  // A ceiling dome: the ceiling drawn as a plane fading at its ends, the
  // white base, and the smoked glass with the camera ball behind it.
  dome: () => `<rect x="-8" y="-8" width="136" height="26" fill="url(#cam-g-ceil)"/>
<rect x="-8" y="18" width="136" height="3" fill="url(#cam-g-ceiledge)"/>
${camShadow(60, 21, 56, 3.5, .22)}
<g transform="translate(60 0) scale(1.3) translate(-60 0)">
<path d="M14 15 H106 Q106 27 95 34 H25 Q14 27 14 15 Z" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".7"/>
<path d="M20 18 H100" stroke="#fff" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>
<circle cx="27" cy="22" r="1.3" fill="rgba(0,0,0,.3)"/><circle cx="93" cy="22" r="1.3" fill="rgba(0,0,0,.3)"/>
<rect x="21" y="33" width="78" height="6" rx="2.5" style="fill:var(--ac-body-lo,#c9d0d7)"/>
<path d="M24 39 A36 37 0 0 0 96 39 Z" fill="#0d1115"/>
<g class="cam-on"><circle cx="66" cy="58" r="16" fill="#1a1f25"/><circle cx="66" cy="58" r="16" fill="url(#cam-g-glass)" opacity=".6"/>${camLens(67, 59, 6.8, 11)}</g>
<g class="cam-off"><path d="M33 48 Q60 70 87 48" fill="#2a3037"/><path d="M42 56 Q60 64 78 56" stroke="#3b434c" stroke-width="1.2" fill="none"/></g>
<path d="M24 39 A36 37 0 0 0 96 39 Z" fill="url(#cam-g-smoke)" opacity=".55"/>
<path d="M32 46 Q37 62 52 70" stroke="#fff" stroke-width="2.6" fill="none" opacity=".32" stroke-linecap="round"/>
<path d="M24 39 A36 37 0 0 0 96 39" fill="none" ${CAM_EDGE} stroke-width=".7"/>
<circle class="cam-led" cx="40" cy="50" r="1.3"/>
</g>${camWaves(86, 96)}<g transform="translate(0 92)">${CAM_REC}</g>`,
  // A dual-lens tracking camera, after the Reolink TrackMix: the wall plate
  // on top, the fixed white head, and under it the black globe that turns.
  // Its window holds the two light sensors, the wide and the telephoto
  // lenses side by side, and the two spotlights. On a motion the globe pans.
  trackmix: (c) => `${camShadow(62, 112, 24, 3, .2)}
<rect x="42" y="3" width="36" height="17" rx="2.5" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".6"/>
<path d="M45 5.5 H75" stroke="#fff" stroke-width="1.2" opacity=".7" stroke-linecap="round"/>
<circle cx="48" cy="12" r="1.3" fill="rgba(0,0,0,.3)"/><circle cx="72" cy="12" r="1.3" fill="rgba(0,0,0,.3)"/>
<path d="M30 26 Q30 19 37 19 H83 Q90 19 90 26 V51 Q60 57 30 51 Z" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".7"/>
<path d="M36 23 H84" stroke="#fff" stroke-width="1.6" opacity=".75" stroke-linecap="round"/>
<path d="M34 27 V49" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>
<path d="M30 49 Q60 55 90 49 V51 Q60 57 30 51 Z" fill="#000" opacity=".12"/>
<path d="M33 52 Q60 57.5 87 52 V76 A27 32 0 0 1 33 76 Z" fill="url(#cam-g-blk)" ${CAM_EDGE} stroke-width=".7"/>
<path d="M36 58 V78 Q37 92 46 100" stroke="#fff" stroke-width="1.6" opacity=".16" fill="none" stroke-linecap="round"/>
<g transform="translate(${c && c.pan !== null && c.pan !== undefined ? ((c.pan - .5) * 14).toFixed(1) : 0} ${c && c.tilt !== null && c.tilt !== undefined ? ((c.tilt - .5) * 8).toFixed(1) : 0})"><g class="cam-tmx-pan"><rect x="43" y="57" width="34" height="36" rx="7" fill="url(#cam-g-dbglass)" stroke="#000" stroke-width=".6"/>
<path d="M46 60 Q52 58 60 58" stroke="#fff" stroke-width="1" opacity=".2" fill="none" stroke-linecap="round"/>
<rect x="49" y="60.5" width="22" height="6" rx="3" fill="#1b2128"/><circle cx="54.5" cy="63.5" r="1.6" fill="#3a4550"/><circle cx="65.5" cy="63.5" r="1.6" fill="#3a4550"/>
<rect x="45.5" y="68.5" width="29" height="13" rx="2.5" fill="#12171c"/>
<g class="cam-on">${camLens(53, 75, 4.2, 0)}${camLens(67, 75, 4.2, 0)}<circle class="cam-tmx-spot" cx="54" cy="87" r="3"/><circle class="cam-tmx-spot" cx="66" cy="87" r="3"/></g>
<g class="cam-off"><circle cx="53" cy="75" r="5" fill="#2a3037"/><circle cx="67" cy="75" r="5" fill="#2a3037"/><circle cx="54" cy="87" r="2.6" fill="#2a3037"/><circle cx="66" cy="87" r="2.6" fill="#2a3037"/></g></g></g>
<g transform="translate(${c && c.pan !== null && c.pan !== undefined ? ((c.pan - .5) * 14).toFixed(1) : 0} ${c && c.tilt !== null && c.tilt !== undefined ? ((c.tilt - .5) * 8).toFixed(1) : 0})"><path class="cam-spotcone cam-tmx-beam" d="M49 86 L71 86 L102 124 L18 124 Z" fill="url(#cam-g-cone)"/></g>
<circle class="cam-led" cx="82" cy="58" r="1.2"/>
${camWaves(92, 76)}${CAM_REC}`,
  // A video doorbell on its wall: the lens at the top, the motion sensor, and
  // the button in its ring of light, which beats when someone rings.
  doorbell: () => `${camShadow(62, 62, 22, 58, .14)}
<rect x="40" y="2" width="40" height="114" rx="17" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".7"/>
<path d="M47 8 H73" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>
<rect x="42" y="5" width="3" height="104" rx="1.5" fill="#fff" opacity=".45"/>
<rect x="44" y="12" width="32" height="56" rx="13" fill="url(#cam-g-dbglass)"/>
<g class="cam-on">${camLens(60, 28, 6.6, 10.4)}</g>
<g class="cam-off"><circle cx="60" cy="28" r="7.8" fill="#2a3037"/><circle cx="60" cy="28" r="5" fill="#1c2127"/></g>
<circle class="cam-led" cx="60" cy="42.5" r="1.2"/>
<circle cx="60" cy="54" r="5" fill="url(#cam-g-pir)"/><path d="M56 54 H64 M57 51.5 H63 M57 56.5 H63" stroke="#000" stroke-width=".4" opacity=".4"/>
<path d="M49 18 Q55 14 64 14" stroke="#fff" stroke-width="1.2" opacity=".2" fill="none" stroke-linecap="round"/>
<path d="M53 74 H67 M54.5 77 H65.5" stroke="rgba(0,0,0,.35)" stroke-width="1.1" stroke-linecap="round"/>
<circle class="cam-dbhalo" cx="60" cy="96" r="12"/>
<circle cx="60" cy="96" r="13" fill="#1b2026"/>
<circle class="cam-dbring" cx="60" cy="96" r="11.6"/>
<circle cx="60" cy="96" r="9.6" fill="url(#cam-g-sh)" ${CAM_EDGE} stroke-width=".5"/>
<path d="M60 91.4 q-3.4 0 -3.4 3.6 v2.2 l-1.2 1.6 h9.2 l-1.2 -1.6 v-2.2 q0 -3.6 -3.4 -3.6 Z M58.8 99.6 a1.2 1.2 0 0 0 2.4 0" fill="#7b8590"/>
<g class="cam-bell"><path d="M84 88 Q89 96 84 104" style="--dx:4px"/><path d="M90 84 Q97 96 90 108" style="--dx:5px"/><path d="M36 88 Q31 96 36 104" style="--dx:-4px"/><path d="M30 84 Q23 96 30 108" style="--dx:-5px"/></g>
${camWaves(80, 40)}${CAM_REC}`,
  // An audio door station, after Comelit, Urmet or BTicino: a metal plate
  // on the wall, the speaker's holes at the top, the name card, the call
  // button in its ring of light, which beats when someone rings, and the
  // badge reader under it (#148).
  intercom: () => icPlate(`${[16, 21, 26, 31].map((y, r) => [50, 55, 60, 65, 70].map((x) => `<circle cx="${x + (r % 2 ? 2.5 : 0)}" cy="${y}" r="1.15" fill="#1c2127"/>`).join("")).join("")}`),
  // The same plate with a camera at the top, behind its black glass, and the
  // speaker's slots under it (Comelit, BTicino Linea, Hikvision).
  intercom_video: () => icPlate(`<rect x="45" y="10" width="30" height="26" rx="5" fill="url(#cam-g-dbglass)"/>
<g class="cam-on">${camLens(60, 21, 5.2, 8.6)}</g>
<g class="cam-off"><circle cx="60" cy="21" r="6" fill="#2a3037"/><circle cx="60" cy="21" r="3.8" fill="#1c2127"/></g>
<path d="M52 32 H68" stroke="#3a4148" stroke-width="1.1" stroke-linecap="round"/>`),
  // The handset inside, on the hall wall (Urmet Mini Note, Legrand, Aiphone):
  // its base, the handset in its cradle on its curly cord (its holes face the
  // base, as it hangs), the door key and the light key. It shakes in its
  // cradle while it rings.
  intercom_handset: (c) => `${camShadow(62, 60, 24, 56, .14)}
<rect x="38" y="6" width="44" height="104" rx="9" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".7"/>
<rect x="40.6" y="9" width="2.4" height="98" rx="1.2" fill="#fff" opacity=".45"/>
<path d="M54 92 q-4 3 0 6 q4 3 0 6 q-4 3 0 6" stroke="#9aa3ad" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<path d="M47 12 Q44 12 44 16 V88 Q44 94 50 94 H58 Q64 94 64 88 V80 Q64 76 60 76 H56 V30 H60 Q64 30 64 26 V16 Q64 12 61 12 Z" transform="translate(1.8 2.4)" fill="#000" opacity=".16"/>
<g class="ic-hs">${c && c.mode === "ring" ? `<animateTransform attributeName="transform" type="rotate" values="0 54 94;-2.5 54 94;2.5 54 94;0 54 94" dur=".5s" repeatCount="indefinite"/>` : ""}<path d="M47 12 Q44 12 44 16 V88 Q44 94 50 94 H58 Q64 94 64 88 V80 Q64 76 60 76 H56 V30 H60 Q64 30 64 26 V16 Q64 12 61 12 Z" fill="url(#cam-g-sh)" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>
<path d="M47 15 V90" stroke="#fff" stroke-width="1.4" opacity=".55" stroke-linecap="round"/>
<path d="M58 34 V72" stroke="rgba(0,0,0,.12)" stroke-width="1" stroke-linecap="round"/></g>
<circle class="cam-led" cx="73" cy="20" r="1.2"/>
<rect x="68" y="30" width="10" height="10" rx="2" fill="#e7ebee" ${CAM_EDGE} stroke-width=".5"/><path d="M71 35 a2 2 0 1 1 4 0 a2 2 0 1 1 -4 0 M75 35 H77" stroke="#7b8590" stroke-width=".9" fill="none"/>
<rect x="68" y="44" width="10" height="10" rx="2" fill="#e7ebee" ${CAM_EDGE} stroke-width=".5"/><path d="M73 46.6 q-2.2 0 -2.2 2.2 q0 1.3 1 2 v1 h2.4 v-1 q1 -.7 1 -2 q0 -2.2 -2.2 -2.2 Z" fill="#7b8590"/>
<g class="cam-bell"><path d="M88 52 Q93 60 88 68" style="--dx:4px"/><path d="M94 48 Q101 60 94 72" style="--dx:5px"/><path d="M32 52 Q27 60 32 68" style="--dx:-4px"/><path d="M26 48 Q19 60 26 72" style="--dx:-5px"/></g>`,
  // The video monitor inside (Comelit Mini, BTicino Classe 300, Aiphone): a
  // flat screen on the wall, dark at rest, lit with the visitor while it
  // rings, and its keys down the side.
  intercom_monitor: () => `${camShadow(62, 60, 50, 36, .14)}
<rect x="12" y="24" width="96" height="70" rx="7" fill="url(#cam-g-shv)" ${CAM_EDGE} stroke-width=".7"/>
<path d="M17 26.4 H103" stroke="#fff" stroke-width="1.2" opacity=".6" stroke-linecap="round"/>
<rect x="19" y="31" width="64" height="56" rx="3" fill="#14191e"/>
<g class="ic-screen"><rect x="19" y="31" width="64" height="56" rx="3" fill="#2f5d7a"/><rect x="19" y="72" width="64" height="15" fill="#3c6b4f"/>
<rect x="56" y="38" width="20" height="34" fill="#8a6a4f"/><circle cx="74" cy="56" r="1.1" fill="#d9c08a"/>
<rect x="40.4" y="56" width="7.2" height="11" rx="2" fill="#d4a47e"/>
<path d="M27 87 Q27 65 44 64.5 Q61 65 61 87 Z" fill="#c0392b"/><path d="M40 64.8 L44 70 L48 64.8" fill="#d4a47e"/>
<circle cx="44" cy="52" r="8.5" fill="#e3b892"/><path d="M35.5 50 Q36 41 44 41 Q52 41 52.5 50 Q48 45 44 45.5 Q40 45 35.5 50 Z" fill="#5a3c28"/></g>
<path d="M21 33 L36 33 L24 50 Z" fill="#fff" opacity=".06"/>
<circle class="cam-led" cx="95" cy="32" r="1.2"/>
${[44, 56, 68, 80].map((y, k) => `<circle cx="95" cy="${y}" r="4" fill="#e7ebee" ${CAM_EDGE} stroke-width=".5"/>${k === 0 ? `<path d="M93 ${y} a2 2 0 1 1 4 0" stroke="#7b8590" stroke-width=".9" fill="none"/>` : k === 1 ? `<path d="M93.4 ${y - 1.6} h3.2 v2.2 h-3.2 Z M94.2 ${y + .6} v1" stroke="#7b8590" stroke-width=".8" fill="none"/>` : `<circle cx="95" cy="${y}" r="1" fill="#7b8590"/>`}`).join("")}
<g class="cam-bell"><path d="M114 50 Q118 59 114 68" style="--dx:4px"/><path d="M6 50 Q2 59 6 68" style="--dx:-4px"/></g>`,
};
function cameraHtml(cls, c) {
  const layout = CAMERA_LAYOUTS.includes(c.layout) ? c.layout : "indoor";
  const flags = ["cam", `cam-l-${layout}`, `cam-m-${c.mode || "unav"}`, c.night ? "cam-night" : "", c.dark ? "cam-dark" : "", c.spot ? "cam-spot" : "", c.track ? "cam-track" : ""].filter(Boolean).join(" ");
  // A siren calls on both sides of the camera, in red.
  const siren = `<g class="cam-siren-fx"><path d="M14 30 Q6 44 14 58"/><path d="M8 24 Q-3 44 8 64"/><path d="M106 30 Q114 44 106 58"/><path d="M112 24 Q123 44 112 64"/></g>`;
  return `
        <div class="machine ${cls} ${flags}"><svg class="cam-svg" viewBox="0 -8 120 135">${CAM_DEFS}${CAMERA_SVGS[layout](c)}${siren}</svg></div>`;
}

// A mailbox, read from a mail indicator or a counter, and from the contacts on
// its doors: empty, with mail in it, or one of its doors open. Up to twelve
// letters are drawn in the pile.
const MAILBOX_ONLY_FIELDS = ["mailbox_layout", "mailbox_front", "mail_count_entity", "parcel_count_entity", "mail_present_entity", "front_door_entity", "back_door_entity", "mailbox_color"];
const MAILBOX_LAYOUTS = ["through", "through_3d", "classic"];
const MAILBOX_SIDES = ["left", "right"];
const MAILBOX_MAX_LETTERS = 12;
const MAILBOX_LABELS = { empty: "mb_empty", mail: "mb_mail", front: "mb_front_open", back: "mb_back_open", unav: "ev_offline" };
const MAILBOX_COLORS = { empty: "var(--secondary-text-color, #727272)", mail: "#ffa000", front: "#03a9f4", back: "#03a9f4",
  unav: "var(--disabled-text-color, #9e9e9e)" };
const MAILBOX_ON = ["on", "true", "1", "yes", "open", "opened", "detected", "mail", "full"];
// How long a letter takes to arrive, and a door to swing open.
const MAILBOX_ARRIVE_MS = 2200;
const MAILBOX_SWING_MS = 700;
const MAILBOX_NAME_RE = /mail.?box|(^|[._])mail_usps|letter.?box|boite.?aux.?lettres|(^|[\s._])bal([\s._]|$)|briefkasten|buzon|brievenbus|postkasse|brevlada|skrzynka|cassetta.?postale|caixa.?de.?correio|schranka/;
function mailboxOpen(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  return !!st && MAILBOX_ON.includes(String(st.state).toLowerCase());
}
function mailboxReadOf(hass, cfg, st) {
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  if (!st || ["unavailable", "unknown", "none", ""].includes(raw)) return { mode: "unav", count: null, present: false, front: false, back: false };
  // Without a state entity of its own, st is one of its counters, not a count of letters.
  const own = cfg.state_entity ? numberOrNull(st.state) : null;
  const counted = cfg.mail_count_entity ? numericState(hass, cfg.mail_count_entity) : own;
  const count = counted === null ? null : Math.max(0, Math.round(counted));
  // Parcels counted apart from the letters (HACF #232).
  const pc = cfg.parcel_count_entity ? numericState(hass, cfg.parcel_count_entity) : null;
  const parcels = pc === null ? null : Math.max(0, Math.round(pc));
  // An entity saying whether mail is inside (HACF): on when it arrives, off
  // once collected, whatever a counter of the day still says.
  const flag = cfg.mail_present_entity ? stateObj(hass, cfg.mail_present_entity) : null;
  const flagged = flag && !HA_OFFLINE_STATES.includes(String(flag.state).toLowerCase());
  const present = flagged ? MAILBOX_ON.includes(String(flag.state).trim().toLowerCase())
    : (count !== null && count > 0) || (parcels !== null && parcels > 0) || (cfg.state_entity && MAILBOX_ON.includes(raw)) || (own !== null && own > 0);
  const front = mailboxOpen(hass, cfg.front_door_entity);
  const back = mailboxOpen(hass, cfg.back_door_entity);
  const mode = back ? "back" : front ? "front" : present ? "mail" : "empty";
  return { mode, count, parcels, present, front, back };
}
// Seen from the side through its wall when it has a door on each face, from
// the front otherwise.
function mailboxLayoutOf(cfg) {
  if (MAILBOX_LAYOUTS.includes(cfg.mailbox_layout)) return cfg.mailbox_layout;
  return cfg.back_door_entity ? "through" : "classic";
}

const MB_DEFS = `<defs>
<linearGradient id="mb-g-shv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ac-body-hi,#fff)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#c9d0d7)"/></linearGradient>
<linearGradient id="mb-g-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ac-body-hi,#fff)"/><stop offset=".55" style="stop-color:var(--ac-body,#eef1f4)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#c9d0d7)"/></linearGradient>
<linearGradient id="mb-g-stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a89f92"/><stop offset=".5" stop-color="#cbc3b6"/><stop offset="1" stop-color="#9c9386"/></linearGradient>
<linearGradient id="mb-g-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4249"/><stop offset="1" stop-color="#5b646d"/></linearGradient>
<linearGradient id="mb-g-day" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></linearGradient>
<linearGradient id="mb-g-dayl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></linearGradient>
<linearGradient id="mb-g-dayt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></linearGradient>
<clipPath id="mb-clip-slot"><rect x="0" y="-8" width="120" height="40"/></clipPath>
</defs>`;
const MB_EDGE = 'stroke="rgba(0,0,0,.28)"';
const MB_BODY = "url(#mb-g-shv)";
const MB_ROT = [-3, 2, -1, 4, -2, 1, 3, -4, 2, -1, 0, 3];
const MB_JIT = [0, 2, -1, 1, -2, 0, 2, 1, -1, 0, -2, 1];
const mbEnvelope = (x, y, r, w = 22, h = 9) => `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="#fff" stroke="#c7ccd2" stroke-width=".5"/><path d="M${x} ${y} L${x + w / 2} ${y + h * 0.55} L${x + w} ${y}" fill="none" stroke="#c7ccd2" stroke-width=".6"/></g>`;
// The pile, three letters a layer. The one just received starts at the slot
// (sx, sy) and travels to its place.
function mbLetters(n, x0, step, floor, newIdx, sx, sy) {
  let out = "";
  for (let i = 0; i < Math.min(n, MAILBOX_MAX_LETTERS); i++) {
    const x = x0 + (i % 3) * step + MB_JIT[i], y = floor - 10 - Math.floor(i / 3) * 6.5 + (i % 2);
    out += `<g class="mb-letter${i + 1 === newIdx ? " mb-new" : ""}" style="--dx:${sx - x}px;--dy:${sy - y}px">${mbEnvelope(x, y, MB_ROT[i])}</g>`;
  }
  return out;
}
// A parcel: a cardboard box with its tape and its label.
const mbParcel = (x, y, w, h) => `<g class="mb-parcel"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="#c89a62" stroke="#8d6a3e" stroke-width=".5"/><rect x="${x + w * .44}" y="${y}" width="${w * .12}" height="${h}" fill="#e6c995" opacity=".85"/><rect x="${x + w * .1}" y="${y + h * .55}" width="${w * .26}" height="${h * .25}" fill="#fff" opacity=".9"/></g>`;
// One or two parcels on the floor of the box, behind the letters.
const mbParcels = (n, spots) => (n > 0 ? spots.slice(0, Math.min(n, spots.length)).map((s) => mbParcel(...s)).join("") : "");
const mbParcelBadge = (n, big) => {
  const txt = String(n), w = txt.length > 1 ? 30 : 25;
  if (big) return `<g transform="translate(${(118 - (4 + w) * 1.8).toFixed(1)} 9) scale(1.8)">${mbParcelBadge(n)}</g>`;
  return `<g class="mb-badge mb-pbadge"><rect x="4" y="20" width="${w}" height="12" rx="6" fill="#8d6a3e"/><rect x="8" y="23" width="9" height="6.5" rx=".6" fill="#e6c995"/><path d="M12.5 23 V29.5" stroke="#8d6a3e" stroke-width=".9"/><text x="19.5" y="29.4" font-size="8" font-family="Arial, sans-serif" font-weight="700" fill="#fff">${txt}</text></g>`;
};
const mbBadge = (n, big) => {
  const txt = n === null || n === undefined ? "" : String(n);
  const w = txt ? (txt.length > 1 ? 30 : 25) : 17;
  // On the box in three-quarter view, larger and in the free corner above
  // its roof, so the count reads at card size (HACF).
  if (big) return `<g transform="translate(${(118 - (4 + w) * 1.8).toFixed(1)} -16) scale(1.8)">${mbBadge(n)}</g>`;
  return `<g class="mb-badge"><rect x="4" y="6" width="${w}" height="12" rx="6" fill="#ffa000"/><rect x="8" y="9" width="9" height="6" rx="1" fill="#fff"/><path d="M8 9 l4.5 3 l4.5 -3" fill="none" stroke="#ffa000" stroke-width=".9"/>${txt ? `<text x="19.5" y="15.4" font-size="8" font-family="Arial, sans-serif" font-weight="700" fill="#fff">${txt}</text>` : ""}</g>`;
};
// More than twelve: some no longer fit, and end up on the ground.
const mbSpill = (spots) => `<g>${spots.map(([x, y, r]) => `<g class="mb-spill">${mbEnvelope(x, y, r)}</g>`).join("")}</g>`;
// A through-wall mailbox in three-quarter view (HACF), in the colours they
// come in.
// A through-wall mailbox seen in three-quarter view, after the Decayeux
// boxes: the street door in front with its letter flap, its lock and its
// name plate, the box running back to the house door at the rear.
// Front face 18..54 x 44..102, depth vector (32, -14).
const MB3_PAL = {
  anthracite: ["#5b6168", "#474c52", "#383c41", "#2e3236"],
  white: ["#ffffff", "#eef0f1", "#d6dadd", "#c3c8cc"],
  grey: ["#c9cdd1", "#aeb3b8", "#959ba1", "#80868c"],
  green: ["#3f6b4d", "#335a40", "#284a34", "#1f3c2a"],
  brown: ["#6d5546", "#5b4639", "#4a392e", "#3d2f26"],
};
function mbThrough3d(c) {
  const id = (n) => `mb3-${n}`;
  const P = MB3_PAL[c.color] || MB3_PAL.anthracite;
  const [hi, face, side, edge] = P;
  const light = c.color === "white" || c.color === "grey";
  const ink = light ? "rgba(0,0,0,.35)" : "rgba(0,0,0,.55)";
  const sheen = light ? ".7" : ".22";
  const dx = 30, dy = -13;
  const F = { x0: 14, x1: 62, y0: 48, y1: 100 };
  const pt = (u, v, w) => [F.x0 + u + dx * w, F.y0 + v + dy * w]; // u across, v down, w depth 0..1
  const pp = (...ps) => ps.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
  const W = F.x1 - F.x0, H = F.y1 - F.y0;
  // Letters on the floor, three a row, stacked when there are many.
  // The letters lie flat on the floor, in two piles near the door, each
  // envelope seen in the same perspective as the box, the pile rising.
  const env = (u, w, lift, r) => {
    const k = .34, ew = 17;
    const [x, y] = pt(u, H - lift, w);
    const a = [x, y], b = [x + ew, y], cc = [x + ew + dx * k, y + dy * k], d = [x + dx * k, y + dy * k];
    const m = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const tip = m(m(a, b, .5), m(d, cc, .5), .55);
    return `<g class="mb-letter" transform="rotate(${r} ${x + ew / 2} ${y - 2})"><path d="M${pp(a, b, cc, d)} Z" fill="#fff" stroke="#b9c0c6" stroke-width=".35"/><path d="M${pp(d, tip, cc)}" fill="none" stroke="#c7ccd2" stroke-width=".4"/><path d="M${pp(a, b)}" stroke="#d5dade" stroke-width=".9"/></g>`;
  };
  const letters = Array.from({ length: Math.min(12, c.drawn || 0) }, (_, i) => {
    const pile = i % 2, layer = Math.floor(i / 2);
    return env(4 + pile * 22 + [0, 1, -1, 2, -2, 1][layer], .1 + pile * .08, 1.2 + layer * 1.5, [-4, 5, 3, -6, -2, 4, 6, -3, 2, -5, -1, 3][i]);
  }).join("");
  // The street door's face: the flap under its lip, the lock, the plate.
  const doorFace = (tr) => `<g transform="${tr}">
<rect x="0" y="0" width="${W}" height="${H}" rx="1.4" fill="url(#${id("fd")})" stroke="${ink}" stroke-width=".5"/>
<path d="M1.2 1.2 H${W - 1.2}" stroke="#fff" stroke-opacity="${sheen}" stroke-width=".7"/>
<rect x="${W * .2}" y="${H * .08}" width="${W * .68}" height="${H * .19}" rx="1" fill="url(#${id("fl")})" stroke="${ink}" stroke-width=".45"/>
<path d="M${W * .21} ${H * .265} H${W * .48} Q${W * .54} ${H * .23} ${W * .6} ${H * .265} H${W * .87}" fill="none" stroke="${ink}" stroke-width=".55"/>
<path d="M${W * .21} ${H * .095} H${W * .87}" stroke="#fff" stroke-opacity="${sheen}" stroke-width=".7"/>
<circle cx="${W * .1}" cy="${H * .175}" r="2" fill="url(#${id("lk")})" stroke="#6d757d" stroke-width=".35"/><rect x="${W * .1 - .35}" y="${H * .175 - 1.1}" width=".7" height="2.2" rx=".3" fill="#4a5158"/>
<rect x="${W * .55}" y="${H * .46}" width="${W * .3}" height="${H * .09}" rx=".4" fill="#f4f6f7" stroke="#aeb5bb" stroke-width=".35"/><path d="M${W * .58} ${H * .49} H${W * .82} M${W * .58} ${H * .52} H${W * .74}" stroke="#c7ccd2" stroke-width=".4"/>
<ellipse cx="${W * .5}" cy="${H - 5}" rx="2" ry="1.1" fill="none" stroke="${ink}" stroke-width=".35"/>
</g>`;
  // The front opening's inside: the left wall, the floor, the back wall.
  const inside = `<g clip-path="url(#${id("op")})">
<rect x="${F.x0}" y="${F.y0}" width="${W}" height="${H}" fill="#1b1f23"/>
<path d="M${pp(pt(0, 0, 1), pt(W, 0, 1), pt(W, H, 1), pt(0, H, 1))} Z" fill="${c.back ? "url(#" + id("day") + ")" : "#30363c"}"/>
<path d="M${pp(pt(0, 0, 0), pt(0, 0, 1), pt(0, H, 1), pt(0, H, 0))} Z" fill="url(#${id("iw")})"/>
<path d="M${pp(pt(0, H, 0), pt(W, H, 0), pt(W, H, 1), pt(0, H, 1))} Z" fill="url(#${id("if")})"/>
<path d="M${pp(pt(0, 0, 1), pt(0, H, 1), pt(W, H, 1))}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".5"/>
${c.parcels > 0 ? `<g class="mb-parcel"><path d="M${pp(pt(W * .46, H - 13, .32), pt(W * .92, H - 13, .32), pt(W * .92, H - 13, .78), pt(W * .46, H - 13, .78))} Z" fill="#e0b47e" stroke="#8d6a3e" stroke-width=".4"/>${mbParcel(pt(W * .46, H - 13, .32)[0], pt(W * .46, H - 13, .32)[1], W * .46, 13)}</g>` : ""}
${letters}
<path d="M${pp(pt(0, 0, 0), pt(W, 0, 0), pt(W, H, 0))}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="1.6"/></g>`;
  // The street door, shut or open on its left hinge.
  const th = 55 * Math.PI / 180, du = [dx, dy].map((v) => v / Math.hypot(dx, dy));
  const ex = W * (Math.cos(th) - du[0] * Math.sin(th)), ey = -W * du[1] * Math.sin(th);
  const frontDoor = c.front
    ? `<g class="mb-swing hl">${doorFace(`matrix(${(ex / W).toFixed(3)} ${(ey / W).toFixed(3)} 0 1 ${F.x0} ${F.y0})`)}</g>`
    : doorFace(`translate(${F.x0} ${F.y0})`);
  // The house door at the back, opening outwards to the right.
  const th2 = 65 * Math.PI / 180;
  const bx = F.x1 + dx, by = F.y0 + dy;
  const rx = -W * Math.cos(th2) + W * du[0] * Math.sin(th2), ry = W * du[1] * Math.sin(th2);
  const backDoor = c.back
    ? `<g class="mb-swing hr"><path d="M${bx} ${by} L${(bx + rx).toFixed(1)} ${(by + ry).toFixed(1)} L${(bx + rx).toFixed(1)} ${(by + ry + H).toFixed(1)} L${bx} ${by + H} Z" fill="url(#${id("bd")})" stroke="${ink}" stroke-width=".5"/>
<circle cx="${(bx + rx * .82).toFixed(1)}" cy="${(by + ry * .82 + H * .4).toFixed(1)}" r="1.6" fill="url(#${id("lk")})" stroke="#6d757d" stroke-width=".35"/></g>`
    : `<path d="M${bx - .2} ${by + 3} V${by + H - 3}" stroke="${ink}" stroke-width=".6"/><circle cx="${bx - 1.6}" cy="${by + H * .42}" r="1.1" fill="url(#${id("lk")})"/>`;
  const jam = c.over ? `<g transform="translate(${F.x0 + W * .42} ${F.y0 + H * .33}) rotate(-7)"><rect x="0" y="-6" width="12" height="7.5" rx=".6" fill="#fff" stroke="#c7ccd2" stroke-width=".4"/><path d="M0 -6 L6 -2.2 L12 -6" fill="none" stroke="#c7ccd2" stroke-width=".45"/></g>` : "";
  return `<defs>
<linearGradient id="${id("fd")}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${face}"/><stop offset="1" stop-color="${side}"/></linearGradient>
<linearGradient id="${id("fl")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${face}"/></linearGradient>
<linearGradient id="${id("sd")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${side}"/><stop offset="1" stop-color="${edge}"/></linearGradient>
<linearGradient id="${id("tp")}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${face}"/></linearGradient>
<linearGradient id="${id("bd")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${side}"/><stop offset="1" stop-color="${hi}"/></linearGradient>
<radialGradient id="${id("lk")}" cx=".35" cy=".35"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#8f979e"/></radialGradient>
<linearGradient id="${id("day")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#e6dcb8"/></linearGradient>
<linearGradient id="${id("iw")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a636c"/><stop offset="1" stop-color="#2c3238"/></linearGradient>
<linearGradient id="${id("if")}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6c757e"/><stop offset="1" stop-color="#3b4249"/></linearGradient>
<filter id="${id("sh")}" x="-20%" y="-80%" width="140%" height="260%"><feGaussianBlur stdDeviation="1.6"/></filter>
<filter id="${id("sc")}" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation=".7"/></filter>
<clipPath id="${id("op")}"><rect x="${F.x0}" y="${F.y0}" width="${W}" height="${H}"/></clipPath>
<clipPath id="${id("sl")}"><rect x="0" y="-10" width="120" height="${F.y0 + 10 + H * .08}"/></clipPath>
</defs>
<path d="M${pp([F.x0 - 1.5, F.y1 + 1.6], [F.x1 + 2.5, F.y1 + 2.2], [F.x1 + dx + 4, F.y1 + dy + 1.6], [F.x0 + dx, F.y1 + dy])} Z" fill="#000" opacity=".5" filter="url(#${id("sh")})"/>
<path d="M${pp([F.x0, F.y1 + .6], [F.x1, F.y1 + .6], [F.x1 + dx, F.y1 + dy + .6])}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="1.8" stroke-linejoin="round" filter="url(#${id("sc")})"/>
<path d="M${pp(pt(W, 0, 0), pt(W, 0, 1), pt(W, H, 1), pt(W, H, 0))} Z" fill="url(#${id("sd")})" stroke="${ink}" stroke-width=".5"/>
<path d="M${pp(pt(0, 0, 0), pt(0, 0, 1), pt(W, 0, 1), pt(W, 0, 0))} Z" fill="url(#${id("tp")})" stroke="${ink}" stroke-width=".5"/>
<path d="M${pp(pt(W - .8, 1, 0), pt(W - .8, 1, 1))}" stroke="#fff" stroke-opacity="${sheen}" stroke-width=".5"/>
<path d="M${pp(pt(.8, .5, .03), pt(W - 1, .5, .03), pt(W - 1, .5, .97))}" fill="none" stroke="#fff" stroke-opacity="${sheen}" stroke-width=".5"/>
${backDoor}
${c.front ? inside : ""}
${c.front ? `<rect x="${F.x0 + .4}" y="${F.y0 + .4}" width="${W - .8}" height="${H - .8}" fill="none" stroke="${side}" stroke-width=".9"/>` : ""}
${frontDoor}
<g clip-path="url(#${id("sl")})"><g class="mb-post"><g transform="translate(${F.x0 + W * .4} ${F.y0 - 6})"><rect x="0" y="0" width="14" height="10" rx=".6" fill="#fff" stroke="#c7ccd2" stroke-width=".4"/><path d="M0 0 L7 5 L14 0" fill="none" stroke="#c7ccd2" stroke-width=".45"/></g></g></g>
${jam}`;
}
const MAILBOX_COLORS_3D = Object.keys(MB3_PAL);
const MB_SVGS = {
  // Drawn a size up and without the street and house words: the box
  // explains itself, and fills the frame (HACF).
  through_3d: (c) => `<g transform="translate(-13.4 -24.9) scale(1.25)">${mbThrough3d(c)}</g>`,
  // Through a pillar, seen from the side: the street door on the left, the
  // house door on the right. A door hinged on a vertical edge shows its face
  // as it opens.
  through: (c) => {
    const front = c.front
      ? `<g class="mb-swing hl"><path d="M24 34 L7 38.5 V77.5 L24 82 Z" fill="url(#mb-g-sh)" ${MB_EDGE} stroke-width=".6"/><path d="M10 43 V73" stroke="#fff" stroke-width="1.1" opacity=".5"/><path d="M21.4 40.2 L8.6 43.6 V47.6 L21.4 44.2 Z" style="fill:var(--ac-body-lo,#c9d0d7)" ${MB_EDGE} stroke-width=".4"/><path d="M20.6 41.1 L9.4 44.1 V46.5 L20.6 43.5 Z" fill="#151a20"/><path d="M20.6 41.1 L9.4 44.1 V45.6 L20.6 42.6 Z" fill="url(#mb-g-sh)" ${MB_EDGE} stroke-width=".3"/><path d="M20.2 41.5 L9.8 44.3" stroke="#fff" stroke-width=".4" opacity=".6"/><circle cx="10.6" cy="61" r="1.3" fill="#7b8590"/><rect x="10.25" y="61" width=".7" height="2.2" fill="#7b8590"/></g>`
      : `<rect x="22" y="34" width="5" height="48" rx="1" fill="${MB_BODY}" ${MB_EDGE} stroke-width=".6"/><rect x="20.4" y="44" width="1.8" height="10" rx=".9" fill="#7b8590"/><path d="M22 36.4 L16.6 37.8 V40 H22 Z" fill="${MB_BODY}" ${MB_EDGE} stroke-width=".5"/><rect x="16.6" y="40" width="5.4" height="1.2" fill="#151a20"/>`;
    const back = c.back
      ? `<g class="mb-swing hr"><path d="M96 34 L113 38.5 V77.5 L96 82 Z" fill="url(#mb-g-sh)" ${MB_EDGE} stroke-width=".6"/><circle cx="109" cy="58" r="1.5" fill="#7b8590"/><rect x="108.6" y="58" width=".8" height="2.4" fill="#7b8590"/></g>`
      : `<rect x="93" y="34" width="5" height="48" rx="1" fill="${MB_BODY}" ${MB_EDGE} stroke-width=".6"/><circle cx="99" cy="58" r="1.6" fill="#7b8590"/><rect x="98.6" y="58" width=".8" height="2.6" fill="#7b8590"/>`;
    const box = `${softShadow(60, 123.4, 35.2, 3.8, 0.22)}
<rect x="46" y="-8" width="28" height="134" fill="url(#mb-g-stone)"/>
<path d="M46 6 H74 M46 22 H74 M46 96 H74 M46 112 H74 M60 -8 V6 M54 6 V22 M66 22 V34 M58 82 V96 M64 96 V112 M56 112 V126" stroke="#8d8477" stroke-width=".6" opacity=".7"/>
<rect x="26" y="34" width="68" height="48" rx="2" fill="url(#mb-g-in)"/>
<rect class="mb-light" x="60" y="36" width="33" height="44" fill="url(#mb-g-day)"/>
<rect class="mb-light-f" x="27" y="36" width="33" height="44" fill="url(#mb-g-dayl)"/>
<rect x="46" y="34" width="28" height="48" fill="#000" opacity=".18"/>
${mbParcels(c.parcels, [[67, 66, 22, 15], [71, 52, 17, 13]])}${mbLetters(c.drawn, 28, 21, 81, c.newIdx, -6, 36)}
<rect x="24" y="30" width="72" height="5" rx="1.5" fill="${MB_BODY}" ${MB_EDGE} stroke-width=".6"/>
<rect x="24" y="81" width="72" height="4" rx="1" style="fill:var(--ac-body-lo,#c9d0d7)" ${MB_EDGE} stroke-width=".5"/>
${front}${back}
${c.over ? `<g class="mb-jam">${mbEnvelope(6, 33, -12, 20, 8)}</g>${mbSpill([[2, 113, -8], [16, 116, 6], [30, 112, -3]])}` : ""}`;
    const right = c.side === "right";
    const lbl = (x, text) => `<text x="${x}" y="100" font-size="7" font-family="Arial, sans-serif" class="mb-lbl" text-anchor="middle">${esc(text || "")}</text>`;
    return `${right ? `<g transform="translate(120 0) scale(-1 1)">${box}</g>` : box}
${lbl(34, right ? c.house : c.street)}${lbl(86, right ? c.street : c.house)}`;
  },
  // A box on a post, seen from the front: a slot under a visor, a window, a
  // name plate and a lock on its door.
  classic: (c) => {
    const door = c.front
      ? `<g class="mb-swing hl"><path d="M30 40 L12 45 V89 L30 94 Z" fill="${MB_BODY}" ${MB_EDGE} stroke-width=".6"/><path d="M15 50 V84" stroke="#fff" stroke-width="1.2" opacity=".5"/></g>`
      : `<rect x="30" y="40" width="60" height="54" rx="3" fill="url(#mb-g-sh)" ${MB_EDGE} stroke-width=".6"/>
<rect x="40" y="46" width="40" height="10" rx="2" fill="#151a20"/>
<g class="mb-glass">${c.drawn > 0 ? '<rect x="43" y="50" width="16" height="6" fill="#fff"/>' : ""}${c.drawn > 4 ? '<rect x="57" y="49" width="18" height="7" fill="#f4f1e8"/>' : ""}${c.drawn > 8 ? '<rect x="50" y="47" width="14" height="9" fill="#fff" transform="rotate(-6 57 51)"/>' : ""}${c.parcels > 0 ? '<rect x="62" y="50" width="15" height="6" fill="#c89a62"/>' : ""}</g>
<path d="M41 47.5 H58" stroke="#fff" stroke-width=".8" opacity=".3"/>
<rect x="44" y="62" width="32" height="8" rx="1" fill="#c8a24e"/><path d="M48 66 H72" stroke="#8a6d2a" stroke-width=".8"/>
<circle cx="82" cy="80" r="2.2" fill="#7b8590"/><rect x="81.4" y="80" width="1.2" height="3.4" fill="#7b8590"/>`;
    return `${softShadow(60, 123.4, 17.6, 3.4, 0.25)}
<rect x="55" y="98" width="10" height="27" fill="#8f979f"/><rect x="55" y="98" width="3" height="27" fill="#fff" opacity=".25"/>
<rect x="24" y="18" width="72" height="82" rx="5" fill="${MB_BODY}" ${MB_EDGE} stroke-width=".7"/>
<rect x="30" y="40" width="60" height="54" rx="3" fill="url(#mb-g-in)"/>
${mbParcels(c.parcels, [[64, 79, 24, 15], [67, 66, 19, 13]])}${mbLetters(c.drawn, 31, 19, 94, 0, 0, 0)}
<rect class="mb-light-f" x="30" y="40" width="60" height="36" fill="url(#mb-g-dayt)"/>
${door}
<rect x="20" y="12" width="80" height="9" rx="3" fill="${MB_BODY}" ${MB_EDGE} stroke-width=".7"/><path d="M24 14 H96" stroke="#fff" stroke-width="1.4" opacity=".7"/>
<rect x="36" y="29.6" width="48" height="3.4" rx="1" fill="#151a20"/>
<g clip-path="url(#mb-clip-slot)"><g class="mb-post"><rect x="47" y="21" width="26" height="10" rx="1" fill="#fff" stroke="#c7ccd2" stroke-width=".5"/><path d="M47 21 L60 27 L73 21" fill="none" stroke="#c7ccd2" stroke-width=".6"/></g></g>
<path d="M34 30 L36.4 24.6 H83.6 L86 30 Z" fill="url(#mb-g-sh)" ${MB_EDGE} stroke-width=".5"/><path d="M37 25.6 H83" stroke="#fff" stroke-width=".8" opacity=".6"/>
${c.over ? `<g class="mb-jam">${mbEnvelope(40, 18, -14, 18, 10)}${mbEnvelope(54, 16, 4, 18, 11)}${mbEnvelope(66, 19, 16, 17, 9)}</g>${mbSpill([[22, 114, -6], [72, 116, 8], [86, 112, -4]])}` : ""}`;
  },
};
function mailboxHtml(cls, c) {
  const layout = MAILBOX_LAYOUTS.includes(c.layout) ? c.layout : "classic";
  const flags = ["mb", `mb-l-${layout}`, `mb-m-${c.mode || "unav"}`, c.present ? "mb-mail" : "", c.front ? "mb-front" : "", c.back ? "mb-back" : "",
    c.arrive !== null && c.arrive !== undefined ? "mb-arrive" : "", c.swingF ? "mb-swing-f" : "", c.swingB ? "mb-swing-b" : ""].filter(Boolean).join(" ");
  // A redraw while a letter is on its way resumes it where it was.
  const ago = c.arrive ? `--mb-ago:${(-c.arrive / 1000).toFixed(2)}s` : "";
  return `
        <div class="machine ${cls} ${flags}" style="${ago}"><svg class="mb-svg" viewBox="0 -8 120 135">${MB_DEFS}${MB_SVGS[layout](c)}${c.present && !(c.parcels > 0 && !c.count) ? mbBadge(c.count, layout === "through_3d") : ""}${c.present && c.parcels > 0 ? mbParcelBadge(c.parcels, layout === "through_3d") : ""}</svg></div>`;
}

// A lamp, read from its light entity: on or off, how bright, in what colour,
// and whether an effect runs. A switch or a helper only says on or off, and
// the lamp is drawn in the warm white of a bulb.
const LAMP_ONLY_FIELDS = ["lamp_layout", "candle_color", "curtain_color", "shade_color", "stair_material", "stair_wall", "sofa_color", "cabinet_doors", "cabinet_light", "cabinet_color", "spots", "timer_entity", "motion_entity", "light_color", "scene_entity", "diy_scene_entity", "music_entity", "laser_entity", "rotation_entity", "sound_entity", "sound_volume_entity"];
// The sofa a strip lights from under (#146): its frame and its cushions.
const SOFA_COLORS = {
  grey: ["#8a94a0", "#66707b", "#9aa4b0", "#7a8490", "#66707b"],
  beige: ["#cdbb9e", "#a8957a", "#dccbb0", "#bba98d", "#a08d72"],
  brown: ["#9a5b34", "#6f3d1f", "#ad6a3f", "#86502c", "#6a3a1d"],
  anthracite: ["#4a5058", "#30353b", "#5a6169", "#40464d", "#2c3136"],
};
const SOFA_COLOR_NAMES = Object.keys(SOFA_COLORS);
// A pendant's shade (HACF #264): green enamel, or black, white, grey, blue,
// yellow or red. [shade, light, shade].
const SHADE_COLORS = {
  green: ["#2f6b5a", "#5fa98f", "#245446"], black: ["#1f2327", "#4f565d", "#15181b"], white: ["#cfd5da", "#ffffff", "#b5bdc4"],
  grey: ["#6f777e", "#aeb5bb", "#555c63"], blue: ["#1d4c8f", "#4f8fd9", "#163b70"], yellow: ["#c99a00", "#ffd84d", "#9a7600"], red: ["#8e1f1f", "#d84343", "#6d1616"],
};
// A bathroom mirror cabinet: its body, [light, dark, edge], its doors, and
// where its light sits.
const CABINET_COLORS = {
  grey: ["#a9b1ba", "#868f99", "#747d87"], oak: ["#dcb98a", "#c39a66", "#a9824f"], brown: ["#8f6543", "#6d4a2f", "#573a24"],
  white: ["#fbfcfd", "#e3e7eb", "#b9c1c9"], black: ["#3a3f45", "#23272b", "#15181b"],
};
const CABINET_COLOR_NAMES = Object.keys(CABINET_COLORS);
const CABINET_LIGHTS = ["top", "frame"];
const CABINET_DOORS = [1, 2, 3];
const cabinetLightOf = (cfg) => (CABINET_LIGHTS.includes(cfg.cabinet_light) ? cfg.cabinet_light : "top");
const cabinetDoorsOf = (cfg) => (CABINET_DOORS.includes(Number(cfg.cabinet_doors)) ? Number(cfg.cabinet_doors) : 2);
// Left out, a framed cabinet is oak and the others are grey.
const cabinetColorOf = (cfg) => (CABINET_COLOR_NAMES.includes(cfg.cabinet_color) ? cfg.cabinet_color : cabinetLightOf(cfg) === "frame" ? "oak" : "grey");
const LAMP_LAYOUTS = ["barrel_bar", "bulb", "bedside", "floor", "floor_tree", "light_bar", "light_bar_table", "torch", "pendant", "ceiling", "ceiling_panel", "ceiling_ring", "strip", "strip_cove", "strip_plinth", "strip_baseboard", "strip_slats", "strip_sofa", "strip_tv", "spot", "spot_track", "spot_surface", "spot_updown", "panels", "desk", "wall", "wall_lantern", "wall_porch", "wall_globe", "mirror_cabinet", "candle", "tealight", "star_projector", "star_ball", "star_drum", "star_astronaut", "stair", "stair_under", "garden_spot", "garden_tree", "flood", "flood_pir", "bollard", "string", "curtain", "icicle", "festoon", "squares", "hue_bulb", "hue_go", "hue_go_table", "hue_bloom", "hue_iris", "hue_play", "hue_twilight", "hue_calla", "hue_lily", "hue_welcome", "hue_being", "ikea_donut", "ikea_donut_wall"];
// The classic Philips Hue lamps, drawn after the real ones. Their finish:
// white or black, a gold Iris, an aluminium Being. [side, light, side, edge].
const HUE_LAYOUTS = ["hue_bulb", "hue_go", "hue_go_table", "hue_bloom", "hue_iris", "hue_play", "hue_twilight", "hue_calla", "hue_lily", "hue_welcome", "hue_being"];
// Product names, the same in every language.
const HUE_NAMES = { hue_bulb: "Philips Hue E27", hue_go: "Philips Hue Go", hue_go_table: "Philips Hue Go Table", hue_bloom: "Philips Hue Bloom", hue_iris: "Philips Hue Iris", hue_play: "Philips Hue Play", hue_twilight: "Philips Hue Twilight", hue_calla: "Philips Hue Calla", hue_lily: "Philips Hue Lily", hue_welcome: "Philips Hue Welcome / Discover", hue_being: "Philips Hue Being", ikea_donut: "IKEA VARMBLIXT Donut" };
const HUE_FINISH = { white: ["#cdd4da", "#ffffff", "#b9c2ca", "#aab3bb"], black: ["#1d2023", "#4c535a", "#121416", "#0c0d0f"], gold: ["#a97c22", "#f6dc93", "#8d6418", "#7a5714"], silver: ["#848d96", "#f1f4f6", "#737c85", "#69727b"] };
const HUE_FINISHES = { hue_go_table: ["white", "black"], hue_bloom: ["white", "black"], hue_iris: ["white", "black", "gold"], hue_play: ["black", "white"], hue_twilight: ["white", "black"], hue_being: ["white", "black", "silver"], star_projector: ["black", "white"], star_ball: ["black", "white"], star_drum: ["black", "white"] };
// The star projectors (#181), after the real ones: Govee's tilted head and its
// ball, the drum of Tuya and BlissLights, the astronaut.
const STAR_LAYOUTS = ["star_projector", "star_ball", "star_drum", "star_astronaut"];
const hueFinishOf = (layout, shade) => { const f = HUE_FINISHES[layout]; return !f ? null : f.includes(shade) ? shade : f[0]; };
const LAMP_SPOTS = [1, 2, 3, 4, 5];
// The layouts drawn with as many spots as the light has.
const LAMP_SPOT_ROWS = ["spot", "spot_track", "spot_surface", "pendant", "floor_tree", "stair", "candle", "tealight"];
// LED candles (#179): their wax or their cup, by name or as #rrggbb.
const CANDLE_COLORS = { ivory: "#f0e4c8", white: "#f7f7f4", taupe: "#a8998a", silver: "#c3c9ce", grey: "#8b9298", anthracite: "#4a4f55", black: "#2b2e32", red: "#a92a2a", green: "#4d6b4a" };
const LAMP_LABELS = { on: "lamp_on", off: "lamp_off", unav: "ev_offline" };
// A barrel bar is open or closed, not on or off.
const BAR_LABELS = { on: "bar_open", off: "bar_closed", unav: "ev_offline" };
const CURTAIN_COLORS = ["grey", "beige", "red", "blue", "green", "black"];
const LAMP_COLORS = { on: "#ffa000", off: "var(--disabled-text-color, #9e9e9e)", unav: "var(--disabled-text-color, #9e9e9e)" };
const LAMP_WARM = [255, 197, 107];
// WLED calls the absence of an effect "Solid", other integrations "None".
const LAMP_NO_EFFECT = ["", "none", "off", "solid", "null", "normal"];
// Kelvin to RGB, Tanner Helland's fit of the black body: close enough for a
// drawing, and it gives the 2700 K of a bulb the amber it has.
function kelvinRgb(k) {
  const t = Math.min(40000, Math.max(1000, k)) / 100;
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return [r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))));
}
function hsRgb(h, s) {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return Math.round(255 * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return [f(5), f(3), f(1)];
}
// A colour set as "#2f6bff", "#26f" or [47, 107, 255]; anything else is none.
function lampColorOf(v) {
  if (Array.isArray(v) && v.length === 3 && v.every((n) => Number.isFinite(Number(n)))) return v.map((n) => Math.max(0, Math.min(255, Math.round(Number(n)))));
  const m = String(v || "").trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
// Whether a lamp shows a colour of its own, not only white: its colour mode
// says so, else its colour is far enough from white.
function lampHasColour(a, rgb) {
  const mode = String(a.color_mode || "").toLowerCase();
  if (["color_temp", "white", "brightness", "onoff"].includes(mode)) return false;
  if (!rgb) return false;
  const hi = Math.max(...rgb), lo = Math.min(...rgb);
  if (hi <= 0) return false;
  // Warm and cold whites are not colours when no colour mode says otherwise.
  const sat = (hi - lo) / hi;
  return ["rgb", "rgbw", "rgbww", "hs", "xy"].includes(mode) ? sat >= .15 : sat >= .15 && !numberOrNull(a.color_temp_kelvin);
}
function lampReadOf(hass, cfg, st) {
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  const a = (st && st.attributes) || {};
  let mode;
  if (!st || ["unavailable", "unknown", "none", ""].includes(raw)) mode = "unav";
  else mode = ["on", "true", "1", "home", "open"].includes(raw) ? "on" : "off";
  const on = mode === "on";
  const bri = numberOrNull(a.brightness);
  const pct = on && bri !== null ? Math.max(1, Math.round(bri / 2.55)) : null;
  const kelvin = on && a.color_mode === "color_temp" ? numberOrNull(a.color_temp_kelvin) : null;
  let rgb = null;
  if (Array.isArray(a.rgb_color) && a.rgb_color.length === 3 && a.rgb_color.every((v) => isFinite(Number(v)))) rgb = a.rgb_color.map(Number);
  else if (kelvin) rgb = kelvinRgb(kelvin);
  else if (Array.isArray(a.hs_color) && a.hs_color.length === 2) rgb = hsRgb(Number(a.hs_color[0]) || 0, Number(a.hs_color[1]) || 0);
  else if (numberOrNull(a.color_temp_kelvin)) rgb = kelvinRgb(numberOrNull(a.color_temp_kelvin));
  // The colour set (HACF #209) for a lamp that tells none, a bulb on a smart
  // plug, and for one that only tells white (HACF #262): a dimmer or a strip
  // in white or colour temperature mode. A lamp set to a real colour keeps it.
  const own = lampColorOf(cfg && cfg.light_color);
  if (own && !lampHasColour(a, rgb)) rgb = own;
  const effect = on && typeof a.effect === "string" && !LAMP_NO_EFFECT.includes(a.effect.trim().toLowerCase()) ? a.effect : null;
  return { mode, pct, kelvin, effect, rgb: rgb || LAMP_WARM };
}
// A Philips Hue lamp by its own name, as the Hue bridge gives the model or as
// the owner named it. Iris, Lily and Go are also first names and words: they
// count next to "hue" only.
function hueLayoutOf(hay) {
  const named = (w) => new RegExp(`(^|[^a-z])hue[^a-z0-9]+(white[^a-z0-9]+|colou?r[^a-z0-9]+|and[^a-z0-9]+|ambiance[^a-z0-9]+|portable[^a-z0-9]+)*(${w})([^a-z]|$)`).test(hay);
  if (named("go")) return /portable.?table|(^|[^a-z])table|tisch|tafel|mesa|tavolo/.test(hay) ? "hue_go_table" : "hue_go";
  if (named("bloom")) return "hue_bloom";
  if (named("iris")) return "hue_iris";
  if (named("twilight")) return "hue_twilight";
  // The bridge calls the Being a "Hue ambiance ceiling".
  if (named("being") || /(^|[^a-z])hue ((white|colou?r|ambiance|and|&) )*ceiling/.test(hay)) return "hue_being";
  if (named("calla")) return "hue_calla";
  if (named("lily")) return "hue_lily";
  // The big floodlight: the bridge only calls it "Hue outdoor wall", its model
  // number says which (17436 the white Welcome, 17435 the colour Discover).
  if (named("welcome|discover") || /(^|[^0-9])1743[56]30p7/.test(hay)) return "hue_welcome";
  // The Play bars, not the Play gradient strip, its tube or the sync box.
  if (named("play") && !/strip|ruban|streifen|gradient|tube|sync|box/.test(hay)) return "hue_play";
  return null;
}
// The shape: picked, or read from the name and the model. A light strip, a
// set of panels, a bedside or a desk lamp, a garden spotlight or a small
// garden post, a pendant, recessed spots, a lamp on a wall outside; a plain
// bulb otherwise.
function lampLayoutOf(cfg, st) {
  if (LAMP_LAYOUTS.includes(cfg.lamp_layout)) return cfg.lamp_layout;
  const a = (st && st.attributes) || {};
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${a.friendly_name || ""} ${a[DEVICE_ATTR] || ""} ${a.model || ""}`).toLowerCase();
  // A wine barrel made into a bar (HACF #200).
  if (/barrique|barrel|tonneau|tonneaux|(^|[^a-z])fass(bar)?([^a-z]|$)|barril|botte.?bar|(^|[^a-z])vat([^a-z]|$)|wijnvat|beczk/.test(hay)) return "barrel_bar";
  const hue = hueLayoutOf(hay);
  if (hue) return hue;
  // The IKEA VARMBLIXT donut (#192), on a table or hung on the wall. The
  // VARMBLIXT pendants are not donuts.
  if (/do(ugh)?nut|varmblixt/.test(hay) && !/pendant|suspension|pendel|hange|colgante|sospensione/.test(hay)) {
    return /(^|[^a-z])(wall|wand|mur(al|ale)?|pared|parete|parede|vagg|vegg|vaeg|sciana|stena|fali|duvar)([^a-z]|$)/.test(hay) ? "ikea_donut_wall" : "ikea_donut";
  }
  // A bathroom mirror cabinet with its own light, whatever that light is.
  if (/(mirror|medicine).?cabinet|spiegel.?(schrank|kast)|(armoire|placard).{0,14}miroir|armoire.?de.?toilette|(armario|armadi(o|etto)).{0,8}(espejo|espelho|specchio)|spegelskap|speilskap|spejlskab|szafka.{0,4}lustr|zrcadlov.{0,3}skrin|tukros.?szekreny|aynali.?dolap/.test(hay)) return "mirror_cabinet";
  // A star projector (#181), not a planetarium's lamp nor a floodlight.
  if (/(^|[^a-z])(star(ry|s)?|galax(y|ie|ia)|nebula|nebuleuse|aurora|night.?sky|stern(en|enhimmel)?|sterren(hemel)?|gwiazd)([^a-z]|.?light.?|.?licht.?)?(projector|projecteur|projektor|proyector|proiettore|projetor|beamer)/.test(hay)
    || /(projecteur|proyector|proiettore|projetor|projektor|lampe|lampara|lampada).{0,4}([^a-z])(etoiles?|ciel.?etoile|galaxies?|galaxias?|galassia|estrellas|estrelas|stelle|gwiazd|nebuleuse|aurore)([^a-z]|$)/.test(hay)
    || /sternenhimmel|sterrenhemel|stjernehimmel|stjarnhimmel|(^|[^a-z0-9])h609[0-9a-f]([^a-z0-9]|$)/.test(hay)
    || /(^|[^a-z])(astronaut[ea]?|spaceman|kosmonaut|cosmonaute?)([^a-z]|$)|blisslight|(^|[^a-z])sky.?lite([^a-z]|$)/.test(hay)) {
    if (/astronaut|spaceman|[ck]osmonaut/.test(hay)) return "star_astronaut";
    if (/h6093|aurora|aurore/.test(hay)) return "star_ball";
    return /tuya|bliss|sky.?lite|laser/.test(hay) ? "star_drum" : "star_projector";
  }
  // LED candles, not the bulbs shaped like a flame (Hue white candle, E14).
  if (!/(^|[^a-z])hue([^a-z]|$)|e1[24]|bulb|ampoule|kerzenlampe|candelabr|tradfri/.test(hay)) {
    if (/tea.?light|teelicht|chauffe.?plat|lumignon|(^|[^a-z])lumin[oi]([^a-z]|$)|theelicht|waxinelicht|varmeljus|fyrfadslys|(^|[^a-z])telys|podgrzewacz|teamecses|cajov.{0,4}svick/.test(hay)) return "tealight";
    if (/candle|bougie|kerze|candela|(^|[^a-z])velas?([^a-z]|$)|kaars|blockljus|stearinljus|kubbelys|bloklys|swiec|(^|[^a-z])svick|gyertya/.test(hay)) return "candle";
  }
  // Stairs (#144): lights under each tread's nose, or small lights in the
  // wall above the steps.
  const stairWord = /stair|escalier|treppe|(^|[^a-z])stufe|escalera|escalon|peldan|(^|[^a-z])scala([^a-z]|$)|scalin|gradin|(^|[^a-z])trap([^a-z]|$)|trapver|trappa|trappe|traplicht|schod|step.?light|stepl/;
  if (stairWord.test(hay)) {
    return /under|sous|unter|bajo|sotto|onder|nosing|nez|strip|ruban|bandeau|streifen|(^|[^a-z])tira|striscia|ledstrip|ledlist/.test(hay) ? "stair_under" : "stair";
  }
  // A slim LED light bar standing by a wall (Hue Signe, corner lamps,
  // #153): on a table or a sideboard when named so, on the floor otherwise.
  if (/(^|[^a-z])signe([^a-z]|$)|light.?bar|led.?(bar|column|colonne)|colonne.?(lumineuse|led)|lichts(ae|a)ule|light.?column|corner.?(floor.?)?lamp|lampadaire.?d.?angle|eckleuchte|lampara.?(de.?)?esquina|(^|[^a-z])lyra([^a-z]|$)/.test(hay)) {
    return /table|tisch|tavolo|mesa|tafel|(^|[^a-z])bord([^a-z]|$)|desk|bureau|commode|sideboard|buffet|enfilade|(^|[^a-z])play([^a-z]|$)/.test(hay) ? "light_bar_table" : "light_bar";
  }
  // A LED under a TV board (#161), when the board itself is named: a strip
  // just named after the TV is more often behind it.
  if (/strip|ruban|bandeau|streifen|(^|[^a-z])tira|striscia|wled|govee|neon|gradient|(^|[^a-z])leds?([^a-z]|$)/.test(hay)
    && /lowboard|(^|[^a-z])tv.?(board|stand|unit|cabinet|bench|console|table|mo(e)?bel|bank|schrank|kast|meubel|mobel)|(meuble|banc|mueble|mobile|movel).{0,4}tv([^a-z]|$)|(under|sous|unter|unterm|sotto|onder|bajo).{0,10}[^a-z](tv|fernseher|tele|television)([^a-z]|$)/.test(hay)) return "strip_tv";
  // A strip, and where it runs: in a ceiling cove, behind wall slats, along
  // the skirting board, under a kitchen plinth, or under a shelf.
  if (/strip|ruban|bandeau|streifen|(^|[^a-z])tira|striscia|wled|govee|neon|gradient/.test(hay)) {
    if (/(^|[^a-z])(al)?cove([^a-z]|$)|ceiling|plafond|decke|voute|techo|soffitto|sufit|strop|plafon/.test(hay)) return "strip_cove";
    if (/slat|lamel|latten|tasseau|listell|liston|ripas|(vagg|vegg|vaeg)ribb/.test(hay)) return "strip_slats";
    if (/skirting|baseboard|plinthe|fu(ss|\u00df)leiste|sockelleiste|battiscopa|rodapie|(^|[^a-z])plint([^a-z]|$)|floor|(^|[^a-z])(sol|boden|vloer|suelo|pavimento)([^a-z]|$)/.test(hay)) return "strip_baseboard";
    // Under a sofa, lighting the floor around it (#146).
    if (/sofa|couch|canape|divan|settee|bankstel|soffa|kanap|pohovk|sohva/.test(hay)) return "strip_sofa";
    if (/plinth|kick|socle|sockel|zoccolo|zocalo|island|ilot|kookeiland|keukenplint/.test(hay)) return "strip_plinth";
    return "strip";
  }
  // A flat LED panel in the ceiling, not a Nanoleaf's.
  if (!/nanoleaf|shapes|canvas|hexagon|triangle/.test(hay) && /led.?pa(nn?e(e|l|au))|panneau.?led|(ceiling|plafon|decke|techo|soffitto|sufit).{0,14}pan(n?e|el)|pan(n?e|el).{0,14}(ceiling|plafon|decke)/.test(hay)) return "ceiling_panel";
  if (/nanoleaf|panel|panneau|shapes|canvas|hexagon|triangle/.test(hay)) return "panels";
  if (/chevet|bedside|night.?stand|nachttisch|mesita|comodino|nachtkastje/.test(hay)) return "bedside";
  if (/desk|bureau|schreibtisch|escritorio|scrivania/.test(hay)) return "desk";
  // String lights (Twinkly and the like), then the garden.
  if (/curtain|rideau|vorhang|cortina|tenda.?lumin|gordijn|gardin|kurtyna|zaves/.test(hay)) return "curtain";
  if (/icicle|stalactit|eisregen|caramban|stalattit|ijspegel|istapp|istap|sopl|rampouch/.test(hay)) return "icicle";
  if (/festoon|guinguette|bulb.?string|partylicht|prikkabel|partyslinga/.test(hay)) return "festoon";
  if (/twinkly.{0,12}(square|matri)|pixel.?(square|panel|matri)|(^|[^a-z])matri(x|ce)/.test(hay)) return "squares";
  if (/twinkly|guirlande|fairy|string.?light|lichterkette|guirnalda|ghirlanda|lichtsnoer|ljusslinga|lysslynge|lyskaede|girlanda|lampki/.test(hay)) return "string";
  // In the garden: a spotlight on its spike, or a small post along a path.
  if (/(spot|projecteur|projector|strahler|foco|faretto|uplight|piquet|spike).{0,24}(^|[^a-z])(arbres?|trees?|baum|arbol|albero|boom|trad|drzewo?)([^a-z]|$)|(^|[^a-z])(arbres?|trees?|baum|arbol|albero|boom)[^a-z].{0,16}(spot|uplight|eclair|light|licht)/.test(hay)) return "garden_tree";
  if (/garden.?spot|spike|piquet|spiess|erdspie|(spot|projecteur|projector|strahler|foco|faretto).{0,14}(jardin|garden|exterieur|outdoor|garten|giardino|tuin)/.test(hay)) return "garden_spot";
  if (/bollard|borne|potelet|path.?light|pollerleuchte|wegeleuchte|baliza|paletto|tuinpaal|lampadaire.{0,6}(de.?)?jardin|(petit|mini).?lampadaire|garden.?(post|lamp)/.test(hay)) return "bollard";
  // A floodlight on the house wall (a Deckenfluter is a torchiere, a
  // videoprojecteur a screen).
  if (/(flood|(?<!decken)fluter|flutlicht|projecteur|proiettore|proyector|schijnwerper|strahler).{0,24}(pir|detect|motion|mouvement|bewegung|sensor|capteur|movimiento|movimento)|(pir|bewegungsmelder).{0,16}(flood|fluter|projecteur|strahler)/.test(hay)) return "flood_pir";
  if (/flood|(?<!decken)fluter|flutlicht|schijnwerper|(^|[^o])projecteur|proiettore|proyector|projetor|stralkastare|lyskaster|naswietlacz/.test(hay)) return "flood";
  // A floor lamp with several heads up its pole: a tree, or a floor lamp
  // named for its spots, arms or heads.
  if (/tree.?(floor.?)?lamp|lampadaire.?arbre|baumleuchte|(lampadaire|floor|stehlampe|stehleuchte|piantana|vloerlamp|lampara.?de.?pie|golvlampa|gulvlampe).{0,16}([2-5].?(arm|bras|spot|tete|kopf|flammig|lichts|luci|luces|head|light)|spots|strahler|tree|arbre|faretti|focos)/.test(hay)) return "floor_tree";
  if (/halogen|torch|uplight|deckenfluter/.test(hay)) return "torch";
  if (/lampadaire|floor|stehlampe|piantana|vloerlamp|(^|[^a-z])arc([^a-z]|$)/.test(hay)) return "floor";
  // Spots, and how they hang: on a track, in cans on the ceiling, or in a
  // cylinder on a wall lighting up and down; recessed otherwise.
  if (/(^|[^a-z])spots?([^a-z]|$)|gu10|downlight|einbau|aufbau|faretti|encastr|track.?light|(^|[^a-z])up.?down([^a-z]|$)/.test(hay)) {
    if (/track|(^|[^a-z])rail|schiene|binario|carril|(^|[^a-z])riel/.test(hay)) return "spot_track";
    if (/up.?down|haut.?bas|auf.?ab|arriba.?abajo|su.?giu|op.?neer|(^|[^a-z])(wall|mur|wand|pared|parete|muur)([^a-z]|$)/.test(hay)) return "spot_updown";
    if (/surface|saillie|aufbau|superficie|plafone|opbouw|(^|[^a-z])cans?([^a-z]|$)/.test(hay)) return "spot_surface";
    return "spot";
  }
  if (/suspension|pendant|pendel|hanging|lustre|chandelier|colgante|sospensione|hanglamp/.test(hay)) return "pendant";
  // The light fixed on the ceiling: a ring when named so, a dome otherwise.
  if (/ceiling|plafon|decke|techo|soffitto|sufit|stropni|mennyezet|taklamp|loftlamp/.test(hay)) {
    return /(^|[^a-z])ring([^a-z]|$)|ring.?(leuchte|lamp|light)|halo(?!gen)|anneau|anillo|anello/.test(hay) ? "ceiling_ring" : "ceiling";
  }
  // A gallery lantern (HACF #282), the classic coach light.
  if (/galerie|gallery|coach.?(light|lamp)|carriage.?(light|lamp)|lanterne.?(de.?)?(galerie|classique)|kutscherleuchte|farol/.test(hay)) return "wall_lantern";
  if (/applique|lantern|wandleuchte|aplique|outdoor|exterieur|garden|jardin|terrasse|porch|facade|(^|[^a-z])wall([^a-z]|$)/.test(hay)) return "wall";
  // The Hue bridge calls its bulbs "Hue white lamp" or "Hue color lamp".
  return /(^|[^a-z])hue ((white|colou?r|ambiance|essential|and|&) )*(lamp|bulb)/.test(hay) ? "hue_bulb" : "bulb";
}
// Spots: as many as picked, or as the group has lights, up to five.
function lampSpotsOf(cfg, st) {
  const n = parseInt(cfg.spots, 10);
  if (LAMP_SPOTS.includes(n)) return n;
  const members = st && Array.isArray(st.attributes.entity_id) ? st.attributes.entity_id.length : 0;
  return members ? Math.min(5, members) : null;
}

// The lamp, drawn in the light's colour: its halo, the cone it throws, and
// segments that change hue when an effect runs.
const lpHalo = (id) => `<radialGradient id="lp-${id}" cx=".5" cy=".5" r=".5"><stop offset="0" class="lp-stop"/><stop offset="1" class="lp-stop" stop-opacity="0"/></radialGradient>`;
const lpBeam = (id) => `<linearGradient id="lp-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>`;
// Where n spots sit across the drawing, centred, `gap` apart for each count.
const lpSpotRow = (c, gap) => {
  const n = LAMP_SPOTS.includes(c.spots) ? c.spots : 1;
  return Array.from({ length: n }, (_, i) => 48 + (i - (n - 1) / 2) * gap[n]);
};
const lpMetal = (id, a = "#6f7882", b = "#e8ecf0") => `<linearGradient id="lp-${id}" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>`;
// A wine barrel turned into a bar (HACF #200): staves and black hoops, an
// arched opening. Its light on, the bar is open: the lit shelf with the
// glasses stored upside down, a carafe and a shaker above, bottles below.
// Off, a plain curtain hangs over the opening, in the colour chosen.
function lpBarrelBar(c) {
  const n = (v) => +v.toFixed(2);
  let N = 0;
  const id = () => `lp-bb${++N}`;
  const open = c.mode === "on", lit = c.mode === "on";
  const lc = `rgb(${(Array.isArray(c.rgb) ? c.rgb : LAMP_WARM).join(",")})`;
  const CUR = { grey: ["#6b7078", "#8a9099", "#565b62"], beige: ["#b9a888", "#d6c7a8", "#a08f70"], red: ["#7a1f27", "#9e2d36", "#5c151b"], blue: ["#2c3e66", "#3e5585", "#1f2d4d"], green: ["#3d5a3a", "#527a4e", "#2c432a"], black: ["#26282c", "#383b40", "#1b1c1f"] };
  const [cm, ch, cl] = CUR[c.curtain] || CUR.grey;
  const wood = id(), inside = id(), light = id(), soft = id(), curtain = id(), clip = id(), top = id();
  // The barrel's outline: bulging in the middle.
  const L = (y) => n(20 - 6 * Math.sin(Math.PI * (y - 4) / 116)), R = (y) => n(100 + 6 * Math.sin(Math.PI * (y - 4) / 116));
  const outline = `M${L(8)} 8 Q${L(8) - 6} 62 ${L(118)} 118 Q60 126 ${R(118)} 118 Q${R(8) + 6} 62 ${R(8)} 8 Z`;
  const hoop = (y, w = 4) => `<path d="M${n(L(y) - .4)} ${y} Q60 ${n(y + 7)} ${n(R(y) + .4)} ${y} V${n(y + w)} Q60 ${n(y + w + 7)} ${n(L(y) - .4)} ${n(y + w)} Z" fill="#1d1e21"/><path d="M${n(L(y) - .4)} ${y} Q60 ${n(y + 7)} ${n(R(y) + .4)} ${y}" stroke="#55585e" stroke-width=".5" fill="none"/>`;
  const staves = Array.from({ length: 9 }, (_, i) => { const x = 26 + i * 8.5; return `<path d="M${x} 9 Q${n(x + (x - 60) * .12)} 62 ${x} 119" stroke="#5a3a1c" stroke-width=".5" fill="none" opacity=".55"/>`; }).join("");
  // The opening: an arch cut through the front staves.
  const ox0 = 32, ox1 = 88, oy0 = 34, oy1 = 104;
  const arch = `M${ox0} ${oy1} V${oy0 + 6} Q${ox0} ${oy0} ${ox0 + 6} ${oy0} H${ox1 - 6} Q${ox1} ${oy0} ${ox1} ${oy0 + 6} V${oy1} Q60 ${oy1 + 5} ${ox0} ${oy1} Z`;
  // The top shelf as in the photo: cocktail glasses stored upside down, a
  // carafe, a shaker, tumblers.
  const martini = (x, y, sc = 1) => { const w = 3.6 * sc, h = 5 * sc, st = 4.6 * sc, f = 2.2 * sc;
    return `<path d="M${n(x - w)} ${y} L${x} ${n(y - h)} L${n(x + w)} ${y} Z" fill="#e8f1f8" fill-opacity=".35" stroke="#b9c6d0" stroke-width=".35"/><path d="M${n(x - w)} ${y} Q${x} ${n(y + .9 * sc)} ${n(x + w)} ${y}" fill="none" stroke="#d6e0e7" stroke-width=".35"/><path d="M${x} ${n(y - h)} V${n(y - h - st)}" stroke="#c9d4dc" stroke-width=".5"/><ellipse cx="${x}" cy="${n(y - h - st)}" rx="${f}" ry="${n(.7 * sc)}" fill="#e8f1f8" fill-opacity=".6" stroke="#b9c6d0" stroke-width=".3"/><path d="M${n(x - w + .8)} ${n(y - .6)} L${n(x - .6)} ${n(y - h + 1)}" stroke="#fff" stroke-width=".35" opacity=".7"/>`; };
  const glasses = [37, 45.5, 54].map((x) => martini(x, 63, 1)).join("")
    + `<path d="M60 63 V54.5 Q60 52.6 61.4 51.8 V49.8 H65.4 V51.8 Q66.8 52.6 66.8 54.5 V63 Z" fill="#e3edf5" fill-opacity=".45" stroke="#aebcc8" stroke-width=".35"/><rect x="61" y="56.4" width="4.8" height="3" fill="#e9d35a" opacity=".9"/><rect x="61.8" y="57.8" width="3.2" height="1.4" fill="#c62828"/>`
    + `<path d="M69.2 63 V53 L70 50 H74.6 L75.4 53 V63 Z" fill="#c4ccd4"/><path d="M70 50 Q72.3 47.4 74.6 50 Z" fill="#aeb7c0"/><rect x="70.6" y="47" width="3.4" height="1.6" rx=".6" fill="#9aa3ad"/><path d="M70.4 53.4 V62" stroke="#fff" stroke-width=".6" opacity=".55"/>`;
  const bottleCols = ["#7a3b1d", "#2e6b2e", "#c9a227", "#e8eef2", "#5a2a14", "#9b1d1d", "#2c5f2d", "#d97b1a", "#3b3b3b"];
  const bottles = bottleCols.map((col, i) => { const x = 37 + i * 5.6, h = 16 + ((i * 7) % 9), y = 99 - h;
    return `<rect x="${n(x - 2.1)}" y="${y + 5}" width="4.2" height="${h - 5}" rx="1" fill="${col}" opacity=".92"/><rect x="${n(x - .8)}" y="${y}" width="1.6" height="5.4" fill="${col}"/><rect x="${n(x - .9)}" y="${y - .9}" width="1.8" height="1.2" fill="#2a2a2a"/>${i % 2 ? `<rect x="${n(x - 1.6)}" y="${y + 9}" width="3.2" height="4" fill="#f3e6c4" opacity=".85"/>` : ""}<rect x="${n(x - 1.6)}" y="${y + 6}" width=".7" height="${h - 8}" fill="#fff" opacity=".25"/>`; }).join("");
  const interior = `<clipPath id="${clip}"><path d="${arch}"/></clipPath><g clip-path="url(#${clip})">
<rect x="${ox0}" y="${oy0}" width="${ox1 - ox0}" height="${oy1 - oy0 + 6}" fill="url(#${inside})"/>
<path d="M${ox0} 64 H${ox1} L${ox1 - 3} 67 H${ox0 + 3} Z" fill="#b98a52"/><rect x="${ox0}" y="63" width="${ox1 - ox0}" height="1.4" fill="#d8ad74"/>
${glasses}${bottles}
${lit ? `<rect x="${ox0 + 2}" y="${oy0}" width="${ox1 - ox0 - 4}" height="1.6" fill="#fff6d8"/><path d="M${ox0 + 4} ${oy0 + 1} H${ox1 - 4} L${ox1} ${oy1} H${ox0} Z" fill="url(#${light})"/><path d="M${ox0 + 4} 65 H${ox1 - 4} L${ox1} ${oy1} H${ox0} Z" fill="url(#${light})" opacity=".7"/>` : `<rect x="${ox0}" y="${oy0}" width="${ox1 - ox0}" height="${oy1 - oy0 + 6}" fill="#000" opacity=".45"/>`}
</g>`;
  // The curtain: dark cloth, gathered at the top, its white dot pattern.
  const folds = Array.from({ length: 7 }, (_, i) => { const x = ox0 + 2 + i * 8; return `<path d="M${x} ${oy0 - 2} Q${x + 2.5} 70 ${x - 1} ${oy1 + 4}" stroke="#000" stroke-width="1.4" opacity=".22" fill="none"/>`; }).join("");
  const _unused = Array.from({ length: 26 }, (_, i) => { const a = i * 0.21 - 2.6, r = 18 + (i % 4) * 7; return `<path d="M52 44 L${n(52 + Math.cos(a) * r)} ${n(44 + Math.sin(a) * r * 1.2 + 20)}" stroke="#fff" stroke-width=".25" opacity=".55"/><circle cx="${n(52 + Math.cos(a) * r)}" cy="${n(44 + Math.sin(a) * r * 1.2 + 20)}" r=".7" fill="#fff" opacity=".8"/>`; }).join("");
  const curt = `<g clip-path="url(#${clip}c)"><path d="M${ox0 - 2} ${oy0 - 3} H${ox1 + 2} V${oy1 + 4} Q${ox1 - 6} ${oy1 + 9} ${ox1 - 14} ${oy1 + 6} Q60 ${oy1 + 10} ${ox0 + 10} ${oy1 + 7} Q${ox0 + 2} ${oy1 + 9} ${ox0 - 2} ${oy1 + 4} Z" fill="url(#${curtain})"/>${folds}<path d="M${ox0 - 2} ${oy0 - 3} H${ox1 + 2} V${oy0} H${ox0 - 2} Z" fill="${cl}"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${n(ox0 + 1 + i * 6.1)}" cy="${oy0 - 1.5}" r=".9" fill="#c9ced6"/>`).join("")}</g>
<clipPath id="${clip}c"><path d="M${ox0 - 2} ${oy0 - 3} H${ox1 + 2} V${oy1 + 12} H${ox0 - 2} Z"/></clipPath>`;
  return `<defs><linearGradient id="${wood}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4320"/><stop offset=".3" stop-color="#a87341"/><stop offset=".6" stop-color="#9a6838"/><stop offset="1" stop-color="#5a3818"/></linearGradient>
<linearGradient id="${inside}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2614"/><stop offset="1" stop-color="#1e140b"/></linearGradient>
<linearGradient id="${light}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lc}" stop-opacity=".55"/><stop offset="1" stop-color="${lc}" stop-opacity="0"/></linearGradient>
<linearGradient id="${curtain}" x1="0" y1="0" x2="1" y2="0">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<stop offset="${n(i / 8)}" stop-color="${i % 2 ? ch : cm}"/>`).join("")}<stop offset="1" stop-color="${cl}"/></linearGradient>
<linearGradient id="${top}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4e27"/><stop offset=".5" stop-color="#b07c48"/><stop offset="1" stop-color="#6b4320"/></linearGradient>
<filter id="${soft}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter></defs>
<ellipse cx="60" cy="122" rx="46" ry="3.4" fill="#000" opacity=".2" filter="url(#${soft})"/>
${lit && open ? `<ellipse cx="60" cy="116" rx="30" ry="5" fill="${lc}" opacity=".35" filter="url(#${soft})"/>` : ""}
<path d="${outline}" fill="url(#${wood})"/>${staves}
<ellipse cx="60" cy="8" rx="${n(R(8) - 60)}" ry="5.4" fill="url(#${top})" stroke="#3a2614" stroke-width=".6"/><ellipse cx="60" cy="8" rx="${n(R(8) - 63)}" ry="4" fill="none" stroke="#5a3a1c" stroke-width=".5"/>
${hoop(10, 3.6)}${hoop(22)}
<path d="${arch}" fill="none" stroke="#3a2614" stroke-width="2.4"/>
${open ? interior : `<path d="${arch}" fill="#1a1208"/>`}
${!open ? curt : ""}
${hoop(108)}${hoop(116, 3)}
${lit && open ? `<path d="${arch}" fill="none" stroke="#ffe7a0" stroke-width=".8" opacity=".6"/>` : ""}`;
}
// The light bar (#153): y0 the top of the rod, y1 where its foot stands.
function lpLightBar(c, table) {
  const y0 = table ? 40 : 8, y1 = table ? 70 : 87, h = y1 - 3 - y0, n = table ? 6 : 12, seg = h / n;
  const wash = Array.from({ length: n }, (_, i) => `<ellipse class="lp-seg lp-lit" cx="48" cy="${(y0 + seg * (i + 0.5)).toFixed(1)}" rx="${table ? 15 : 19}" ry="${(seg * 1.3).toFixed(1)}" opacity=".3"/>`).join("");
  const leds = Array.from({ length: n }, (_, i) => `<rect class="lp-seg lp-lit" x="47.3" y="${(y0 + 1 + seg * i).toFixed(1)}" width="1.4" height="${(seg - 0.8).toFixed(1)}" rx=".5"/>`).join("");
  const furniture = table
    ? `<rect x="14" y="70" width="68" height="4" rx="1" fill="#a87b4f"/><rect x="18" y="74" width="60" height="16" fill="#8d6640"/><path d="M48 74 V90" stroke="#6f4f30" stroke-width=".8"/><circle cx="44" cy="82" r=".9" fill="#d8c3a5"/><circle cx="52" cy="82" r=".9" fill="#d8c3a5"/><rect x="22" y="90" width="3" height="4" fill="#5a3f26"/><rect x="71" y="90" width="3" height="4" fill="#5a3f26"/><rect x="64" y="60" width="9" height="10" rx="1.5" fill="#5f8fa8"/><path d="M66 60 Q68.5 52 71 60" fill="none" stroke="#4f7a5c" stroke-width="1.2"/>`
    : "";
  return `<defs>${lpHalo("gH")}${lpMetal("gM", "#8b949d", "#f4f6f8")}</defs>
<ellipse class="lp-halo" cx="48" cy="${(y0 + h / 2).toFixed(1)}" rx="${table ? 26 : 34}" ry="${(h / 2 + 10).toFixed(1)}" fill="url(#lp-gH)"/>
<g class="lp-wash">${wash}</g>
${furniture}
${softShadow(48, y1 + 0.4, table ? 7 : 9, 2.2, 0.3)}
<ellipse class="lp-wash lp-lit" cx="48" cy="${y1}" rx="${table ? 14 : 22}" ry="2.2" opacity=".55"/>
<rect x="46.2" y="${y0}" width="3.6" height="${y1 - 2 - y0}" rx="1.4" fill="url(#lp-gM)"/>
<g>${leds}</g>
<path d="M${table ? 41 : 39} ${y1 - 1} Q48 ${y1 - 3.4} ${table ? 55 : 57} ${y1 - 1} Q48 ${y1 + 1.6} ${table ? 41 : 39} ${y1 - 1} Z" fill="#c5ccd3" stroke="#8f98a2" stroke-width=".5"/>`;
}
const LAMP_SVGS = {
  barrel_bar: (c) => `<g transform="translate(0 2) scale(.8)">${lpBarrelBar(c)}</g>`,
  bulb: () => `<defs>${lpHalo("bH")}
<radialGradient id="lp-bG" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#fff"/><stop offset=".45" class="lp-stop"/><stop offset="1" class="lp-stop" stop-opacity=".75"/></radialGradient>${lpMetal("bM")}</defs>
<circle class="lp-halo" cx="48" cy="38" r="44" fill="url(#lp-bH)"/>
<path d="M48 12 C63 12 72 23 72 36 C72 46 65 51 61 58 Q59 61 59 64 H37 Q37 61 35 58 C31 51 24 46 24 36 C24 23 33 12 48 12 Z" fill="url(#lp-bG)" stroke="#c5ccd3" stroke-width=".7"/>
<path d="M36 22 Q40 17 46 16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
<rect x="37" y="64" width="22" height="5" rx="1.2" fill="#e9edf0" stroke="#c5ccd3" stroke-width=".6"/>
<path d="M38 69 H58 L57 81 Q57 84 54 84 H42 Q39 84 39 81 Z" fill="url(#lp-bM)"/>
<path d="M38.4 72 L57.6 70.6 M38.6 75.4 L57.4 74 M38.8 78.8 L57.2 77.4" stroke="#7c858f" stroke-width="1"/>
<path d="M44 84 H52 L50.5 88 H45.5 Z" fill="#3a4047"/>`,
  bedside: () => `<defs>${lpHalo("cH")}${lpBeam("cB")}
<linearGradient id="lp-cS" x1="0" x2="1"><stop offset="0" stop-color="#d8cdbb"/><stop offset=".5" stop-color="#f7f1e6"/><stop offset="1" stop-color="#cfc3af"/></linearGradient>
<radialGradient id="lp-cL" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" class="lp-stop"/></radialGradient>
<linearGradient id="lp-cV" x1="0" x2="1"><stop offset="0" stop-color="#3f6f8f"/><stop offset=".45" stop-color="#7fb2cf"/><stop offset="1" stop-color="#2f5670"/></linearGradient></defs>
<circle class="lp-halo" cx="48" cy="34" r="42" fill="url(#lp-cH)"/>
<path class="lp-beam" d="M22 50 L8 86 H88 L74 50 Z" fill="url(#lp-cB)"/>
<path d="M14 86 H82" stroke="#8a6d52" stroke-width="3" stroke-linecap="round"/>
${softShadow(48, 83.4, 10.4, 2.8, 0.32)}
<path d="M41 56 C33 60 33 76 40 82 H56 C63 76 63 60 55 56 Z" fill="url(#lp-cV)"/>
<path d="M30 18 H66 L76 50 H20 Z" fill="url(#lp-cS)" stroke="#bdb09a" stroke-width=".7"/>
<path class="lp-wash" d="M30 18 H66 L76 50 H20 Z" fill="url(#lp-cL)"/>
<ellipse cx="48" cy="50" rx="28" ry="2.6" fill="#fff" opacity=".55"/>
<ellipse class="lp-lit" cx="48" cy="50" rx="24" ry="1.8" opacity=".9"/>
<rect x="46.4" y="51.2" width="3.2" height="5.8" fill="#b89a5e"/>`,
  floor: () => `<defs>${lpHalo("fH")}${lpBeam("fB")}${lpMetal("fM", "#8b949d", "#f4f6f8")}
<linearGradient id="lp-fD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4148"/><stop offset="1" stop-color="#1e2226"/></linearGradient></defs>
<circle class="lp-halo" cx="70" cy="36" r="36" fill="url(#lp-fH)"/>
<path class="lp-beam" d="M60 34 L46 88 H94 L80 34 Z" fill="url(#lp-fB)"/>
<path d="M22 84 C18 40 30 10 60 12 C68 12.5 70 18 70 24" fill="none" stroke="url(#lp-fM)" stroke-width="2.6" stroke-linecap="round"/>
${softShadow(22, 86.4, 9.6, 3.8, 0.32)}
<path d="M12 84 Q12 80 22 80 Q32 80 32 84 Q32 87 22 87 Q12 87 12 84 Z" fill="#2b3036"/>
<path d="M58 34 C58 25 63 22 70 22 C77 22 82 25 82 34 Z" fill="url(#lp-fD)"/>
<ellipse class="lp-lit" cx="70" cy="34" rx="12" ry="2.2"/>`,
  torch: () => `<defs>${lpHalo("tH")}
<linearGradient id="lp-tU" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>
${lpMetal("tM", "#8b949d", "#f4f6f8")}${lpMetal("tB", "#7c858f", "#e3e7eb")}</defs>
<path class="lp-beam" d="M35 16 L14 0 H82 L61 16 Z" fill="url(#lp-tU)"/>
<circle class="lp-halo" cx="48" cy="18" r="26" fill="url(#lp-tH)"/>
<rect x="46.8" y="22" width="2.4" height="62" rx="1.2" fill="url(#lp-tM)"/>
<rect x="45.4" y="52" width="5.2" height="7" rx="1.6" fill="#3a4047"/>
<circle cx="48" cy="55.5" r="1.3" fill="#8f98a2"/>
${softShadow(48, 87.4, 11.2, 3.4, 0.29)}
<path d="M36 86 Q36 83 48 83 Q60 83 60 86 Q60 88.4 48 88.4 Q36 88.4 36 86 Z" fill="#2b3036"/>
<path d="M34 15 H62 L52 23 H44 Z" fill="url(#lp-tB)" stroke="#8f98a2" stroke-width=".6" stroke-linejoin="round"/>
<ellipse class="lp-lit" cx="48" cy="15" rx="14" ry="1.8"/>`,
  // A slim LED light bar standing near a wall (Hue Signe, #153): an
  // aluminium rod on a round foot, its light thrown on the wall behind,
  // tall on the floor or short on a sideboard. An effect walks down its
  // segments like a gradient.
  light_bar: (c) => lpLightBar(c, false),
  light_bar_table: (c) => lpLightBar(c, true),
  // A tree floor lamp: adjustable heads up one pole, turning side to side.
  floor_tree: (c) => {
    const n = LAMP_SPOTS.includes(c.spots) ? c.spots : 3;
    const step = { 1: 0, 2: 16, 3: 14, 4: 12, 5: 10.5 }[n];
    const k = { 1: 1, 2: 1, 3: 0.95, 4: 0.82, 5: 0.72 }[n];
    const heads = Array.from({ length: n }, (_, i) => [i % 2 ? -1 : 1, 14 + i * step]);
    return `<defs>${lpBeam("eB")}${lpHalo("eH")}${lpMetal("eM", "#1e2226", "#4a525b")}</defs>
${heads.map(([d, y]) => `<g transform="translate(${48 + d * 7} ${y}) rotate(${-d * 35})${k < 1 ? ` scale(${k})` : ""}">
<circle class="lp-halo" cy="13" r="11" fill="url(#lp-eH)"/>
<path class="lp-beam" d="M-5.5 13 L-11 38 H11 L5.5 13 Z" fill="url(#lp-eB)"/></g>`).join("")}
<rect x="46.8" y="8" width="2.4" height="76" rx="1.2" fill="#2b3036"/>
${softShadow(48, 87.4, 11.2, 3.4, 0.29)}
<path d="M36 86 Q36 83 48 83 Q60 83 60 86 Q60 88.4 48 88.4 Q36 88.4 36 86 Z" fill="#2b3036"/>
${heads.map(([d, y]) => `<path d="M48 ${y} H${48 + d * 7}" stroke="#c5ccd3" stroke-width="1.8"/>
<g transform="translate(${48 + d * 7} ${y}) rotate(${-d * 35})${k < 1 ? ` scale(${k})` : ""}">
<rect x="-2" y="-1" width="4" height="4" rx="1" fill="#2b3036"/>
<path d="M-3 3 C-3.4 6 -7 8.5 -7 13 H7 C7 8.5 3.4 6 3 3 Z" fill="url(#lp-eM)"/>
<ellipse cy="13" rx="7" ry="1.9" fill="#c9a24a"/>
<ellipse class="lp-lit" cy="13" rx="4.2" ry="1.2"/></g>`).join("")}`;
  },
  // One pendant, or as many as the spots count, smaller, side by side.
  pendant: (c) => {
    const xs = lpSpotRow(c, { 1: 0, 2: 42, 3: 30, 4: 23, 5: 18 });
    const k = { 1: 1, 2: 0.62, 3: 0.46, 4: 0.38, 5: 0.31 }[xs.length];
    const sh = SHADE_COLORS[c.shade] || SHADE_COLORS.green;
    return `<defs>${lpHalo("pH")}${lpBeam("pB")}
<linearGradient id="lp-pD" x1="0" x2="1"><stop offset="0" stop-color="${sh[0]}"/><stop offset=".45" stop-color="${sh[1]}"/><stop offset="1" stop-color="${sh[2]}"/></linearGradient></defs>
<path d="M${xs.length > 1 ? 6 : 18} 4 H${xs.length > 1 ? 90 : 78}" stroke="#b9c1c9" stroke-width="3" stroke-linecap="round"/>
${xs.map((x) => `<rect x="${x - 6}" y="4" width="12" height="3" rx="1" fill="#8f98a2"/>
<circle class="lp-halo" cx="${x}" cy="50" r="${40 * k}" fill="url(#lp-pH)"/>
<path class="lp-beam" d="M${x - 20 * k} 50 L${x - 38 * k} 92 H${x + 38 * k} L${x + 20 * k} 50 Z" fill="url(#lp-pB)"/>
${k < 1 ? `<path d="M${x} 7 V${(50 - 24 * k).toFixed(1)}" stroke="#3a4047" stroke-width="1"/>\n` : ""}<g${k < 1 ? ` transform="translate(${(x - 48 * k).toFixed(1)} ${(50 - 50 * k).toFixed(1)}) scale(${k})"` : ""}>
<path d="M48 7 V26" stroke="#3a4047" stroke-width="1"/>
<rect x="45" y="26" width="6" height="5" rx="1" fill="#3a4047"/>
<path d="M45 31 C34 33 27 41 26 50 H70 C69 41 62 33 51 31 Z" fill="url(#lp-pD)"/>
<path d="M26 50 Q48 53.4 70 50" fill="none" class="lp-litS" stroke-width="1.2" opacity=".9"/>
<path d="M42.6 50.4 Q48 54 53.4 50.4 Z" class="lp-lit"/>
<path d="M45 51.2 Q48 52.6 51 51.2" fill="none" stroke="#fff" stroke-width=".8" opacity=".8"/></g>`).join("")}`;
  },
  strip: () => `<defs>${lpBeam("sB")}
<linearGradient id="lp-sW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99a6b"/><stop offset="1" stop-color="#8d6640"/></linearGradient></defs>
<path class="lp-beam" d="M10 46 L2 90 H94 L86 46 Z" fill="url(#lp-sB)"/>
<rect x="8" y="38" width="80" height="8" rx="1.5" fill="url(#lp-sW)"/>
<rect x="20" y="24" width="10" height="14" rx="1" fill="#7c858f"/><rect x="32" y="20" width="8" height="18" rx="1" fill="#a85a3a"/><rect x="62" y="28" width="16" height="10" rx="2" fill="#4f7a96"/>
<g>${Array.from({ length: 12 }, (_, i) => `<rect class="lp-seg lp-lit" x="${10 + i * 6.4}" y="46" width="5.4" height="2.2" rx="1"/>`).join("")}</g>
<g class="lp-wash">${Array.from({ length: 12 }, (_, i) => `<ellipse class="lp-seg lp-lit" cx="${(12.7 + i * 6.4).toFixed(1)}" cy="55" rx="5" ry="7" opacity=".35"/>`).join("")}</g>`,
  // A strip hidden on top of a bulkhead, washing the ceiling above it.
  strip_cove: () => `<defs><linearGradient id="lp-uU" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>
<linearGradient id="lp-uB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f4"/><stop offset="1" stop-color="#cfd6dd"/></linearGradient></defs>
<path class="lp-beam" d="M8 34 L0 6 H96 L88 34 Z" fill="url(#lp-uU)"/>
<g class="lp-wash">${Array.from({ length: 12 }, (_, i) => `<ellipse class="lp-seg lp-lit" cx="${(12.7 + i * 6.4).toFixed(1)}" cy="22" rx="5" ry="12" opacity=".35"/>`).join("")}</g>
<path d="M0 36 H96 V46 H0 Z" fill="url(#lp-uB)"/><path d="M0 36 H96" stroke="#b9c1c9" stroke-width=".8"/>
<g>${Array.from({ length: 12 }, (_, i) => `<rect class="lp-seg lp-lit" x="${10 + i * 6.4}" y="33.6" width="5.4" height="2.4" rx="1"/>`).join("")}</g>
${[24, 48, 72].map((x) => `<ellipse cx="${x}" cy="46.6" rx="3.4" ry="1" fill="#9aa3ad"/>`).join("")}
<rect x="30" y="56" width="36" height="22" rx="1.5" fill="#2b3036" stroke="#8f98a2" stroke-width=".8"/>
<rect x="22" y="84" width="52" height="6" rx="1.2" fill="#8d6640"/>`,
  // A strip along the floor at the foot of a wall, washing it upwards.
  strip_baseboard: () => `<defs><linearGradient id="lp-fU" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient></defs>
<path class="lp-beam" d="M6 80 L0 14 H96 L90 80 Z" fill="url(#lp-fU)"/>
<g class="lp-wash">${Array.from({ length: 12 }, (_, i) => `<ellipse class="lp-seg lp-lit" cx="${(12.7 + i * 6.4).toFixed(1)}" cy="68" rx="5" ry="11" opacity=".3"/>`).join("")}</g>
<rect x="30" y="26" width="36" height="24" rx="1" fill="#8d6640"/><rect x="33" y="29" width="30" height="18" fill="#dfe6ec"/><path d="M33 47 L42 37 L48 43 L54 36 L63 47 Z" fill="#7fa58a"/>
<rect x="2" y="81" width="92" height="3.4" rx=".8" fill="#9aa3ad"/>
<g>${Array.from({ length: 13 }, (_, i) => `<rect class="lp-seg lp-lit" x="${6 + i * 6.6}" y="79.4" width="5.6" height="2" rx="1"/>`).join("")}</g>
<ellipse class="lp-wash lp-lit" cx="48" cy="86" rx="44" ry="2.6" opacity=".5"/>`,
  // A strip under a kitchen cabinet's kick, lighting the floor in front.
  strip_plinth: () => `<defs>${lpBeam("kB")}${lpHalo("kH")}
<linearGradient id="lp-kC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset="1" stop-color="#d5dbe1"/></linearGradient></defs>
<rect x="6" y="14" width="84" height="5" rx="1" fill="#f7f8f9" stroke="#b9c1c9" stroke-width=".6"/>
<rect x="9" y="19" width="78" height="44" fill="url(#lp-kC)" stroke="#b9c1c9" stroke-width=".6"/>
<path d="M28.5 19 V63 M48 19 V63 M67.5 19 V63" stroke="#b9c1c9" stroke-width=".7"/>
${[19, 38, 58, 77].map((x) => `<rect x="${x - 4}" y="23" width="8" height="1.6" rx=".8" fill="#8f98a2"/>`).join("")}
<rect x="14" y="63" width="68" height="9" fill="#7c858f"/>
<ellipse class="lp-halo" cx="48" cy="80" rx="50" ry="12" fill="url(#lp-kH)"/>
<path class="lp-beam" d="M14 65 L0 96 H96 L82 65 Z" fill="url(#lp-kB)"/>
<g>${Array.from({ length: 11 }, (_, i) => `<rect class="lp-seg lp-lit" x="${14.2 + i * 6.2}" y="63" width="5.4" height="2" rx="1"/>`).join("")}</g>`,
  // A two-seater sofa, a strip run along the underside of its frame washing
  // the floor all round it (#146).
  strip_sofa: (c) => {
    const [f0, f1, k0, k1, ln] = SOFA_COLORS[c && c.sofaColor] || SOFA_COLORS.grey;
    return `<defs>${lpHalo("cH")}
<linearGradient id="lp-cF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f0}"/><stop offset="1" stop-color="${f1}"/></linearGradient>
<linearGradient id="lp-cK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k0}"/><stop offset="1" stop-color="${k1}"/></linearGradient></defs>
${softShadow(48, 76.6, 40, 3.2, 0.3)}
<ellipse class="lp-halo" cx="48" cy="80" rx="52" ry="13" fill="url(#lp-cH)"/>
<g class="lp-wash">${Array.from({ length: 11 }, (_, i) => `<ellipse class="lp-seg lp-lit" cx="${(17 + i * 6.2).toFixed(1)}" cy="79" rx="5.4" ry="4.2" opacity=".4"/>`).join("")}</g>
<rect x="15" y="70" width="2.4" height="6" rx=".6" fill="#3a3f45"/><rect x="78.6" y="70" width="2.4" height="6" rx=".6" fill="#3a3f45"/>
<path d="M20 26 Q20 22 24 22 H72 Q76 22 76 26 V52 H20 Z" fill="url(#lp-cF)"/>
<rect x="22.5" y="25" width="25" height="26" rx="4" fill="url(#lp-cK)"/><rect x="48.5" y="25" width="25" height="26" rx="4" fill="url(#lp-cK)"/>
<rect x="18" y="49" width="60" height="10" rx="3" fill="url(#lp-cK)" stroke="${ln}" stroke-width=".5"/>
<path d="M48 49.6 V58.4" stroke="${ln}" stroke-width=".7"/>
<rect x="10" y="38" width="12" height="32" rx="4" fill="url(#lp-cF)"/><rect x="74" y="38" width="12" height="32" rx="4" fill="url(#lp-cF)"/>
<rect x="18" y="59" width="60" height="11" fill="url(#lp-cF)"/>
<g>${Array.from({ length: 11 }, (_, i) => `<rect class="lp-seg lp-lit" x="${(14.4 + i * 6.2).toFixed(1)}" y="70" width="5.2" height="1.6" rx=".8"/>`).join("")}</g>`;
  },
  // A TV on its floating wooden board, a strip run under the board, lighting
  // the wall and the floor below it (#161).
  strip_tv: () => `<defs>${lpHalo("tvH")}
<linearGradient id="lp-tvW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6c43"/><stop offset="1" stop-color="#75502f"/></linearGradient>
<linearGradient id="lp-tvG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#39414b"/><stop offset=".5" stop-color="#1c2128"/><stop offset="1" stop-color="#11151a"/></linearGradient></defs>
${softShadow(48, 84.6, 38, 2.2, 0.16)}
<ellipse class="lp-halo" cx="48" cy="75" rx="52" ry="17" fill="url(#lp-tvH)"/>
<ellipse class="lp-halo" cx="48" cy="88" rx="46" ry="8" fill="url(#lp-tvH)"/>
<g class="lp-wash">${Array.from({ length: 11 }, (_, i) => `<ellipse class="lp-seg lp-lit" cx="${(17 + i * 6.2).toFixed(1)}" cy="75" rx="10" ry="3" opacity=".2"/>`).join("")}</g>
<path d="M32 55 L28.6 60.4 M64 55 L67.4 60.4" stroke="#6d7680" stroke-width="2" stroke-linecap="round"/>
<rect x="21" y="24" width="54" height="32.6" rx="1.8" fill="#7b848e"/><rect x="21.7" y="24.7" width="52.6" height="31.2" rx="1.3" fill="#14181c"/>
<rect x="22.8" y="25.8" width="50.4" height="28.6" rx=".7" fill="url(#lp-tvG)"/>
<path d="M22.8 25.8 H46 L34 54.4 H22.8 Z" fill="#fff" opacity=".06"/>
<rect x="9" y="60" width="78" height="12" rx="1.2" fill="url(#lp-tvW)"/>
<rect x="8" y="59.6" width="80" height="2.2" rx=".9" fill="#b58357"/>
<path d="M35 62.4 V71.4 M61 62.4 V71.4" stroke="#5a3d23" stroke-width=".7"/>
<path d="M12 66 Q18 64.8 24 66 T33 66 M38 68.6 Q45 67.4 51 68.6 T59 68.4 M64 65.6 Q70 64.6 76 65.8 T84 65.6" fill="none" stroke="#5a3d23" stroke-width=".4" opacity=".55"/>
<path d="M9 71.2 H87" stroke="#4a311c" stroke-width="1" opacity=".7"/>
<g>${Array.from({ length: 12 }, (_, i) => `<rect class="lp-seg lp-lit" x="${(10.8 + i * 6.2).toFixed(1)}" y="72" width="6.25" height="1.6" rx=".3"/>`).join("")}</g>`,
  // Wooden slats on a wall, a strip running up behind each one's edge.
  strip_slats: () => `<defs><linearGradient id="lp-vG" x1="0" x2="1"><stop offset="0" class="lp-stop" stop-opacity="0"/><stop offset=".5" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>
<linearGradient id="lp-vW" x1="0" x2="1"><stop offset="0" stop-color="#b98757"/><stop offset=".5" stop-color="#d2a271"/><stop offset="1" stop-color="#8d6640"/></linearGradient></defs>
${[[6, 14, 82], [24, 6, 74], [42, 18, 90], [60, 4, 70], [78, 12, 84]].map(([x, y0, y1]) => `<rect class="lp-halo" x="${x - 8}" y="${y0 - 4}" width="26" height="${y1 - y0 + 8}" rx="10" fill="url(#lp-vG)"/>`).join("")}
${[[6, 14, 82], [24, 6, 74], [42, 18, 90], [60, 4, 70], [78, 12, 84]].map(([x, y0, y1]) => `<rect x="${x}" y="${y0}" width="8" height="${y1 - y0}" rx=".8" fill="url(#lp-vW)"/><path d="M${x + 3} ${y0 + 4} V${y1 - 6}" stroke="#7a5534" stroke-width=".4" opacity=".6"/>`).join("")}
<g>${[[6, 14, 82], [24, 6, 74], [42, 18, 90], [60, 4, 70], [78, 12, 84]].flatMap(([x, y0, y1]) => Array.from({ length: Math.floor((y1 - y0 - 4) / 6.4) }, (_, i) => `<rect class="lp-seg lp-lit" x="${x + 8}" y="${(y0 + 2 + i * 6.4).toFixed(1)}" width="1.4" height="5.4" rx=".7"/>`)).join("")}</g>`,
  // One spot alone throws a wider cone, several share the ceiling.
  spot: (c) => {
    const xs = lpSpotRow(c, { 1: 0, 2: 32, 3: 27, 4: 22, 5: 18 });
    const w = { 1: 26, 2: 17, 3: 15, 4: 12, 5: 10 }[xs.length];
    return `<defs>${lpBeam("gB")}</defs>
<rect x="0" y="6" width="96" height="10" class="lp-ceiling"/>
<path d="M0 16 H96" stroke="#c5ccd3" stroke-width=".8"/>
${xs.map((x) => `<path class="lp-beam" d="M${x - 5} 16 L${x - w} 90 H${x + w} L${x + 5} 16 Z" fill="url(#lp-gB)"/>
<ellipse cx="${x}" cy="16" rx="7" ry="2.4" fill="#aab3bc"/>
<ellipse class="lp-lit" cx="${x}" cy="16.6" rx="4.4" ry="1.5"/>`).join("")}`;
  },
  panels: () => `<defs>${lpHalo("nH")}</defs>
<circle class="lp-halo" cx="48" cy="48" r="46" fill="url(#lp-nH)"/>
${[["24,58 36,37 48,58", 0], ["36,37 48,58 60,37", 1], ["48,58 60,37 72,58", 2], ["36,37 48,16 60,37", 3], ["48,58 60,79 72,58", 4], ["24,58 36,79 48,58", 5]]
    .map(([p, i]) => `<polygon class="lp-seg lp-lit" points="${p}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" style="filter:hue-rotate(${i * 14 - 35}deg)"/>`).join("")}`,
  desk: () => `<defs>${lpBeam("dB")}${lpMetal("dM", "#3a4047", "#7c858f")}</defs>
<path class="lp-beam" d="M61 37 L50 86 H92 L81 37 Z" fill="url(#lp-dB)"/>
<path d="M6 86 H92" stroke="#8a6d52" stroke-width="3" stroke-linecap="round"/>
<path d="M14 84 Q14 80 22 80 Q30 80 30 84 Z" fill="#2b3036"/>
<path d="M22 80 L34 46 L66 27" fill="none" stroke="url(#lp-dM)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="34" cy="46" r="2.6" fill="#3a4047"/>
<path d="M61 37 C61 29 65 24.5 71 24.5 C77 24.5 81 29 81 37 Z" fill="#2b3036"/>
<circle cx="66" cy="27" r="2.3" fill="#3a4047"/>
<ellipse class="lp-lit" cx="71" cy="37" rx="10" ry="1.8"/>`,
  // Small lights in the wall above the steps, each lighting its tread.
  stair: (c) => {
    const { W, dx, dy, t, x } = LP_STAIR;
    const lit = lpStairLit(c);
    let lamps = "";
    for (const i of lit) {
      // On the wall, halfway along the tread, before the next riser.
      const lx = x(i) + dx / 2, ly = t(i) + dy / 2 - 11;
      lamps += `<ellipse class="lp-halo" cx="${lx + 2}" cy="${ly + 8}" rx="11" ry="10" fill="url(#lp-sH)"/>`;
      lamps += `<path class="lp-beam" d="M${lx - 1.8} ${ly + 4.2} L${lx + 3.4} ${ly + 4.2} L${lx + 17} ${t(i) + dy * 0.4} L${lx - 1} ${t(i) + dy * 0.4} Z" fill="url(#lp-sB)"/>`;
      lamps += `<path d="M${lx - 2} ${ly} L${lx + 2.6} ${ly - 0.6} L${lx + 3.6} ${ly + 4.2} L${lx - 2} ${ly + 4.6} Z" fill="#2b3036"/><path d="M${lx + 2.6} ${ly - 0.6} L${lx + 4} ${ly} L${lx + 4.6} ${ly + 4} L${lx + 3.6} ${ly + 4.2} Z" fill="#454c54"/>`;
      lamps += `<path class="lp-litS" d="M${lx - 1.6} ${ly + 4.5} L${lx + 3.4} ${ly + 4.1}" stroke-width=".9" stroke-linecap="round"/>`;
    }
    const pools = (i) => (lit.includes(i) ? `<ellipse class="lp-halo" cx="${x(i) + 9 + dx * 0.5}" cy="${t(i) + dy * 0.5}" rx="11" ry="3.2" fill="url(#lp-sH)"/>` : "");
    return `<defs>${lpHalo("sH")}${lpBeam("sB")}</defs>${lpStairs(pools, c)}${lamps}`;
  },
  // A strip under each tread's nose, washing the riser below it and the
  // back of the step underneath.
  stair_under: (c) => {
    const { W, H, dx, t, x } = LP_STAIR;
    const under = (i) => `<rect class="lp-halo" x="${x(i)}" y="${t(i) + 1.8}" width="${W}" height="${H - 1.8}" fill="url(#lp-uS)"/>`
      + `<path class="lp-litS" d="M${x(i) + 0.6} ${t(i) + 2.3} H${x(i) + W - 0.6}" stroke-width="1.1" stroke-linecap="round"/>`
      + `<ellipse class="lp-halo" cx="${x(i) + W / 2 - dx * 0.2}" cy="${t(i) + H + 1.2}" rx="${W / 2 + 1}" ry="2.6" fill="url(#lp-uH)"/>`;
    return `<defs>${lpBeam("uS")}${lpHalo("uH")}</defs>${lpStairs(under, c)}`;
  },
  wall: () => `<defs>${lpHalo("oH")}
<radialGradient id="lp-oG" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff"/><stop offset="1" class="lp-stop"/></radialGradient></defs>
<rect x="0" y="4" width="34" height="88" fill="#d7c6ad"/>
<path d="M0 22 H34 M0 40 H34 M0 58 H34 M0 76 H34 M14 4 V22 M24 22 V40 M10 40 V58 M22 58 V76 M12 76 V92" stroke="#c2ae92" stroke-width=".8"/>
<circle class="lp-halo" cx="56" cy="50" r="38" fill="url(#lp-oH)"/>
<path d="M34 40 H46" stroke="#2b3036" stroke-width="3"/>
<path d="M44 28 L56 20 L68 28 Z" fill="#2b3036"/>
<rect x="46" y="28" width="20" height="34" fill="url(#lp-oG)" stroke="#2b3036" stroke-width="2"/>
<path d="M56 28 V62 M46 45 H66" stroke="#2b3036" stroke-width="1.2"/>
<path d="M44 62 H68 L64 68 H48 Z" fill="#2b3036"/>`,
};
// Stairs (#144) in 3/4, as seen from below: five wooden steps climbing away
// to the right along the wall on their left. Each riser faces us, each tread
// is seen from above, the stairs' right side is the darker wood.
const LP_STAIR = { N: 5, W: 30, dx: 10, dy: -5, H: 12, x: (i) => 10 + i * 10, t: (i) => 90 - i * 17 };
// What the steps are made of: tread, its edge, riser, nose, grain (none on
// painted or poured steps) and the stairs' side.
const STAIR_MATERIALS = {
  oak: ["#dcb07f", "#c79563", "#b98757", "#c99662", "#a6774b", "#8d6640"],
  walnut: ["#8a5a3b", "#6f452b", "#6b4329", "#7a4e32", "#55331f", "#4a2c1a"],
  white: ["#f4f5f6", "#d5dadf", "#e4e8eb", "#eceff1", "", "#c9cfd5"],
  concrete: ["#b7b4ae", "#9d9a94", "#a3a09a", "#aeaba5", "", "#85827d"],
  black: ["#3a3d41", "#24272a", "#2c2f33", "#34373b", "", "#1f2124"],
};
const STAIR_MATERIAL_NAMES = Object.keys(STAIR_MATERIALS);
function lpStairs(extra, c) {
  const { N, W, dx, dy, H, x, t } = LP_STAIR;
  const [tread, edge, riser, nose, grain, sideC] = STAIR_MATERIALS[(c && c.stairMaterial) || "oak"] || STAIR_MATERIALS.oak;
  // A dark grey wall, the way step lights are usually seen, unless
  // stair_wall is off: then the stairs stand on the card's own background,
  // like the other drawings (HACF #243).
  let h = c && c.stairWall === false ? ""
    : `<defs><linearGradient id="lp-sW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f5b57"/><stop offset="1" stop-color="#46423f"/></linearGradient></defs>`
    + `<rect x="0" y="-6" width="96" height="108" fill="url(#lp-sW)"/>`;
  // The right side, a sawtooth down to the bottom of the card (no floor band,
  // the stairs simply run out of the picture).
  let side = `M${x(0) + W} 102 L${x(0) + W} ${t(0)}`;
  for (let i = 0; i < N; i++) side += ` L${x(i) + W + dx} ${t(i) + dy}${i < N - 1 ? ` L${x(i + 1) + W} ${t(i + 1)}` : ""}`;
  h += `<path class="lp-st-side" d="${side} L${x(N - 1) + W + dx} ${102 + N * dy} Z" fill="${sideC}"/>`;
  for (let i = N - 1; i >= 0; i--) {
    h += `<polygon points="${x(i)},${t(i)} ${x(i) + W},${t(i)} ${x(i) + W + dx},${t(i) + dy} ${x(i) + dx},${t(i) + dy}" fill="${tread}" stroke="${edge}" stroke-width=".4"/>`;
    h += `<rect x="${x(i)}" y="${t(i)}" width="${W}" height="${H}" fill="${riser}"/><rect x="${x(i) - 0.6}" y="${t(i)}" width="${W + 0.6}" height="1.8" fill="${nose}"/>`;
    if (grain) h += `<path d="M${x(i) + 3} ${t(i) + 5} H${x(i) + W - 4} M${x(i) + 6} ${t(i) + 8.6} H${x(i) + W - 2}" stroke="${grain}" stroke-width=".4" opacity=".7"/>`;
    if (extra) h += extra(i);
  }
  // Where the stairs meet the wall.
  h += `<path d="M${x(0)} 102 L${x(0)} ${t(0)}${Array.from({ length: N }, (_, i) => ` L${x(i) + dx} ${t(i) + dy}${i < N - 1 ? ` L${x(i + 1)} ${t(i + 1)}` : ""}`).join("")}" fill="none" stroke="rgba(0,0,0,.18)" stroke-width=".8"/>`;
  return h;
}
// Which steps get a light when there are fewer lights than steps.
function lpStairLit(c) {
  const n = LAMP_SPOTS.includes(c.spots) ? c.spots : 3;
  const { N } = LP_STAIR;
  return n === 1 ? [2] : Array.from({ length: n }, (_, k) => Math.round(k * (N - 1) / (n - 1)));
}
// A gallery lantern (HACF #282): the classic black coach light on its wall,
// six curved panes of glass under a pagoda roof and its finial, standing on
// an arm that curls out of a scalloped plate, a knob under it.
LAMP_SVGS.wall_lantern = () => {
  const k = "#23272c", hi = "#4a525b";
  return `<defs>${lpHalo("gH")}
<radialGradient id="lp-gG" cx=".5" cy=".55" r=".62"><stop offset="0" stop-color="#fff"/><stop offset=".55" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity=".55"/></radialGradient>
<linearGradient id="lp-gP" x1="0" x2="1"><stop offset="0" stop-color="#3a4047"/><stop offset=".5" stop-color="#1b1e22"/><stop offset="1" stop-color="#0f1113"/></linearGradient></defs>
<rect x="0" y="0" width="28" height="98" fill="#d7c6ad"/>
<path d="M0 18 H28 M0 36 H28 M0 54 H28 M0 72 H28 M0 90 H28 M12 0 V18 M20 18 V36 M8 36 V54 M18 54 V72 M10 72 V90 M22 90 V98" stroke="#c2ae92" stroke-width=".8"/>
<circle class="lp-halo" cx="60" cy="46" r="40" fill="url(#lp-gH)"/>
<path d="M28 60 Q33 60 35 64 Q38 66 37 70 Q39 74 37 78 Q38 82 35 84 Q33 88 28 88 Z" fill="url(#lp-gP)"/>
<path d="M30 64 Q34 66 34 74 Q34 82 30 84" fill="none" stroke="${hi}" stroke-width=".7"/>
<path d="M36 75 H50 Q59 75 59.6 68" fill="none" stroke="${k}" stroke-width="3.2" stroke-linecap="round"/>
<path d="M38 79 Q46 82 52 78" fill="none" stroke="${k}" stroke-width="1.6" stroke-linecap="round"/>
<path d="M57.6 68 H62.4 V82 H57.6 Z" fill="${k}"/>
<ellipse cx="60" cy="83" rx="3.6" ry="1.4" fill="${k}"/><ellipse cx="60" cy="87" rx="2.6" ry="3" fill="${k}"/><path d="M60 90 L58.6 94 Q60 96 61.4 94 Z" fill="${k}"/>
<path d="M50 61 H70 L66.6 67 H53.4 Z" fill="${k}"/><path d="M50 61 H70" stroke="${hi}" stroke-width=".6"/>
<path d="M45 31 Q43.2 46 49 61 H71 Q76.8 46 75 31 Z" fill="url(#lp-gG)"/>
<path d="M45 31 Q43.2 46 49 61 L54 61 Q51 46 52.4 31 Z M75 31 Q76.8 46 71 61 L66 61 Q69 46 67.6 31 Z" fill="#000" opacity=".22"/>
<ellipse class="lp-lit" cx="60" cy="48" rx="3.4" ry="5"/><path d="M58.4 53 H61.6 V57 H58.4 Z" fill="#c9c2b4"/>
<path d="M45 31 Q43.2 46 49 61 M52.4 31 Q51 46 54 61 M67.6 31 Q69 46 66 61 M75 31 Q76.8 46 71 61" fill="none" stroke="${k}" stroke-width="1.6" stroke-linecap="round"/>
<path d="M46 38 Q46.4 50 50 58" fill="none" stroke="#fff" stroke-width=".9" opacity=".55" stroke-linecap="round"/>
<path d="M41 27 H79 V31.6 H41 Z" fill="${k}"/><path d="M41 27 H79" stroke="${hi}" stroke-width=".7"/><path d="M43 31.6 H77" stroke="#000" stroke-width="1" opacity=".35"/>
<path d="M40 27 Q50 25.6 54.6 16.4 H65.4 Q70 25.6 80 27 Z" fill="${k}"/>
<path d="M56 18 Q53 24 46 26.4 M64 18 Q67 24 74 26.4" fill="none" stroke="${hi}" stroke-width=".7"/>
<path d="M55 14.2 H65 L65.4 16.6 H54.6 Z" fill="${k}"/>
<circle cx="60" cy="11.6" r="2.4" fill="${k}"/><path d="M58.2 10.4 Q60 0 61.8 10.4 Z" fill="${k}"/>`;
};
// A porch light (HACF #288): a black square arm coming out of the wall just
// under the ceiling, towards us, its outer half an open frame whose two long
// inner sides are opal and lit. Seen from below, as one stands under it. All
// of it hangs on three directions: U out of the wall, V along it, Z down.
LAMP_SVGS.wall_porch = () => {
  const O = [18, 47], U = [52, -25], V = [17, 6.4], Z = 13;
  const p = (u, v, z) => `${(O[0] + U[0] * u + V[0] * v).toFixed(1)} ${(O[1] + U[1] * u + V[1] * v + Z * z).toFixed(1)}`;
  const face = (...pts) => `M${pts.map((q) => p(...q)).join(" L")} Z`;
  // Where the ceiling meets the wall: along V, a little above the arm.
  const top = (x) => (O[1] - 4 + (x - O[0]) * V[1] / V[0]).toFixed(1);
  const win = face([.4, .13, 1], [.95, .13, 1], [.95, .87, 1], [.4, .87, 1]);
  return `<defs>${lpHalo("pH")}
<linearGradient id="lp-pS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f45"/><stop offset="1" stop-color="#202327"/></linearGradient>
<linearGradient id="lp-pB" x1="0" y1="0" x2=".1" y2="1"><stop offset="0" class="lp-stop" stop-opacity=".9"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>
<linearGradient id="lp-pO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="lp-stop"/><stop offset="1" stop-color="#fff"/></linearGradient>
<clipPath id="lp-pC"><path d="${win}"/></clipPath><clipPath id="lp-pR"><rect x="0" y="-6" width="96" height="108" rx="9"/></clipPath></defs>
<g clip-path="url(#lp-pR)"><path d="M0 -6 H96 V${top(96)} L0 ${top(0)} Z" fill="#eceae6"/>
<path d="M0 ${top(0)} L96 ${top(96)} V102 H0 Z" fill="#cfc5b6"/>
<path d="M0 ${top(0)} L96 ${top(96)}" stroke="#a99f90" stroke-width=".8"/>
<ellipse class="lp-halo" cx="56" cy="38" rx="40" ry="36" fill="url(#lp-pH)"/>
<path class="lp-beam" d="M${p(.4, .13, 1)} L${p(.95, .87, 1)} L96 60 V102 H14 Z" fill="url(#lp-pB)"/></g>
<path d="M${p(0, 1, 1)} L${p(0, 0, 1)} L${p(0, 0, 0)} l-3 3.4 V66 Z" fill="#000" opacity=".16"/>
<path d="${face([0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1])}" fill="url(#lp-pS)"/>
<path d="${face([1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1])}" fill="#17191c"/>
<path d="${face([0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1])}" fill="#2a2e33"/>
<g clip-path="url(#lp-pC)"><path d="${win}" class="lp-lit"/><path d="${win}" fill="url(#lp-pO)" opacity=".8"/>
<path d="${face([.4, .13, 0], [.4, .87, 0], [.4, .87, 1], [.4, .13, 1])}" fill="#0f1113"/></g>
<path d="${win}" fill="none" stroke="#0d0f11" stroke-width=".9" stroke-linejoin="round"/>
<path d="M${p(0, 0, 0)} L${p(1, 0, 0)} L${p(1, 1, 0)}" fill="none" stroke="#5b636b" stroke-width=".6" stroke-linejoin="round"/>
<path d="M${p(0, 0, 1)} L${p(1, 0, 1)} L${p(1, 1, 1)}" fill="none" stroke="#4a5158" stroke-width=".5" stroke-linejoin="round"/>
<circle cx="${p(.06, 0, .5).split(" ")[0]}" cy="${p(.06, 0, .5).split(" ")[1]}" r=".8" fill="#8b939b"/>`;
};
// A globe on the wall (HACF #288): an opal ball held by a tilted brass cup,
// on a short arm out of its round brass plate, the switch on the plate. The
// wall is behind, seen three-quarter: the whole disc stands in front of it,
// its thickness and its shadow on the far side.
LAMP_SVGS.wall_globe = () => `<defs>${lpHalo("wbH")}
<linearGradient id="lp-wbW" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#ded6ca"/><stop offset="1" stop-color="#c3b8a8"/></linearGradient>
<linearGradient id="lp-wbP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dc9c"/><stop offset=".5" stop-color="#c39a4e"/><stop offset="1" stop-color="#96702f"/></linearGradient>
<linearGradient id="lp-wbR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a355"/><stop offset=".5" stop-color="#8a6527"/><stop offset="1" stop-color="#5c4015"/></linearGradient>
<linearGradient id="lp-wbC" x1="0" x2="1"><stop offset="0" stop-color="#7d5a22"/><stop offset=".3" stop-color="#f0d692"/><stop offset=".6" stop-color="#b58a40"/><stop offset="1" stop-color="#6f4f1d"/></linearGradient>
<radialGradient id="lp-wbG" cx=".42" cy=".42" r=".62"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="lp-wbS" cx=".4" cy=".36" r=".68"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient>
<clipPath id="lp-wbK"><rect x="0" y="-6" width="96" height="108" rx="9"/></clipPath></defs>
<g clip-path="url(#lp-wbK)"><rect x="0" y="-6" width="96" height="108" fill="url(#lp-wbW)"/>
<ellipse class="lp-halo" cx="36" cy="54" rx="50" ry="50" fill="url(#lp-wbH)"/>
<path d="M74 29 L82 31 A14 23 0 0 1 82 77 L74 74 Z" fill="#000" opacity=".09"/><path d="M74 29 L79 30 A14 22.4 0 0 1 79 74.8 L74 74 Z" fill="#000" opacity=".14"/></g>
<path d="M63 28 H72 A14 22 0 0 1 72 72 H63 Z" fill="url(#lp-wbR)"/>
<ellipse cx="63" cy="50" rx="14" ry="22" fill="url(#lp-wbP)" stroke="#7d5a22" stroke-width=".5"/>
<ellipse cx="63" cy="50" rx="12.4" ry="19.8" fill="none" stroke="#f6e3ad" stroke-width=".5" opacity=".75"/>
<ellipse cx="62" cy="64.4" rx="2.3" ry="2.7" fill="#7d5a22"/><ellipse cx="61.6" cy="64.1" rx="1.5" ry="1.8" fill="#f0d692"/>
<ellipse cx="63.6" cy="39.4" rx="3" ry="3.9" fill="#7d5a22"/>
<path d="M48 34.6 L63 39" stroke="#8a6527" stroke-width="4.2" stroke-linecap="round"/><path d="M48 33.5 L62.6 37.8" stroke="#f0d692" stroke-width="1.1" stroke-linecap="round"/>
<circle class="lp-lit" cx="29" cy="58" r="22"/><circle cx="29" cy="58" r="22" fill="url(#lp-wbG)"/><circle cx="29" cy="58" r="22" fill="url(#lp-wbS)"/>
<ellipse cx="18.6" cy="49" rx="4" ry="6.4" fill="#fff" opacity=".5" transform="rotate(38 18.6 49)"/>
<g transform="rotate(23 29 58)"><path d="M20.4 18 V38 A8.6 2.6 0 0 0 37.6 38 V18 Z" fill="url(#lp-wbC)"/><ellipse cx="29" cy="18" rx="8.6" ry="2.4" fill="#e3c27a" stroke="#8a6527" stroke-width=".4"/><path d="M20.4 36.4 A8.6 2.6 0 0 0 37.6 36.4" fill="none" stroke="#5c4015" stroke-width=".6"/></g>`;
// A strip of lawn for the garden lights.
const lpGrass = () => `<path d="M0 84 Q48 80 96 84 V94 H0 Z" fill="#6f9e4a"/>
<path d="M0 86 Q48 82.4 96 86" fill="none" stroke="#8bbd5c" stroke-width="1"/>
${Array.from({ length: 16 }, (_, i) => `<path d="M${3 + i * 6} 85 l1.2 -3.6 l1.2 3.6" fill="none" stroke="#4f7d33" stroke-width=".9" stroke-linejoin="round"/>`).join("")}`;
// A bathroom mirror cabinet over its basin, with one to three mirrored doors
// and a strip under the box lighting the basin. Its other light is a band
// across the top of the doors ("top"), or a thin one on the inside of a frame
// standing proud of the mirror, up both sides and along the top, with an open
// shelf below ("frame").
LAMP_SVGS.mirror_cabinet = (c) => {
  const frame = c.cabinetLight === "frame", n = c.cabinetDoors || 2;
  const [k0, k1, ke] = CABINET_COLORS[c.cabinetColor] || CABINET_COLORS.grey;
  const w = { 1: 42, 2: frame ? 66 : 60, 3: 78 }[n], x = 48 - w / 2;
  const y = frame ? -1 : 10, h = frame ? 65 : 52;
  // The frame's thickness, then the band of light on its inner face.
  const e = frame ? 2.4 : 1.4, b = frame ? 1.3 : 0;
  const sh = frame ? 9 : 0;
  const gx = x + e + b, gw = w - 2 * (e + b), gy = y + e + b, gh = h - 2 * e - b - sh;
  const dw = (gw - (n - 1) * 0.8) / n;
  const row = (x0, len, yy, k, t) => Array.from({ length: k }, (_, i) => `<rect class="lp-seg lp-lit" x="${(x0 + i * len / k).toFixed(1)}" y="${yy.toFixed(1)}" width="${(len / k - 0.5).toFixed(1)}" height="${t}"/>`).join("");
  const col = (xx, y0, len, k, t) => Array.from({ length: k }, (_, i) => `<rect class="lp-seg lp-lit" x="${xx.toFixed(1)}" y="${(y0 + i * len / k).toFixed(1)}" width="${t}" height="${(len / k + 0.1).toFixed(1)}"/>`).join("");
  const f = (v) => +v.toFixed(2);
  const side = (id, a, z) => `<linearGradient id="lp-${id}" x1="${a}" x2="${z}"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>`;
  const doors = Array.from({ length: n }, (_, i) => {
    const dx = gx + i * (dw + 0.8), s = gh / 50;
    return `<rect x="${dx.toFixed(1)}" y="${gy.toFixed(1)}" width="${dw.toFixed(1)}" height="${gh.toFixed(1)}" rx=".6" fill="url(#lp-mG)"/>
<path d="M${(dx + dw * .2).toFixed(1)} ${(gy + 46 * s).toFixed(1)} L${(dx + dw * .66).toFixed(1)} ${(gy + 12 * s).toFixed(1)} h3.4 L${(dx + dw * .2 + 3.4).toFixed(1)} ${(gy + 46 * s).toFixed(1)} Z" fill="#fff" opacity=".22"/>
<path d="M${(dx + dw * .44).toFixed(1)} ${(gy + 46 * s).toFixed(1)} L${(dx + dw * .82).toFixed(1)} ${(gy + 18 * s).toFixed(1)} h1.4 L${(dx + dw * .44 + 1.4).toFixed(1)} ${(gy + 46 * s).toFixed(1)} Z" fill="#fff" opacity=".16"/>
${frame ? "" : `<rect class="lp-beam" x="${dx.toFixed(1)}" y="${(gy + 6).toFixed(1)}" width="${dw.toFixed(1)}" height="${(gh - 16).toFixed(1)}" fill="url(#lp-mD)"/>
<g>${row(dx + 1.6, dw - 2.7, gy + 2.4, 3, 3.8)}</g>`}`;
  }).join("");
  return `<defs>${lpHalo("mH")}${lpBeam("mB")}${lpBeam("mD")}${side("mL", 0, 1)}${side("mR", 1, 0)}
<linearGradient id="lp-mG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9d6df"/><stop offset=".5" stop-color="#a9bac6"/><stop offset="1" stop-color="#8b9eac"/></linearGradient>
<linearGradient id="lp-mC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k0}"/><stop offset="1" stop-color="${k1}"/></linearGradient>
<linearGradient id="lp-mW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfdfe"/><stop offset="1" stop-color="#d5dbe1"/></linearGradient></defs>
<ellipse class="lp-halo" cx="48" cy="${Math.max(33, y + h / 2)}" rx="${Math.min(48, w * .8)}" ry="39" fill="url(#lp-mH)"/>
<path class="lp-beam" d="M${f(x + 3)} ${f(y + h)} L${f(x - 5)} 84 H${f(x + w + 5)} L${f(x + w - 3)} ${f(y + h)} Z" fill="url(#lp-mB)"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${frame ? .8 : 1.4}" fill="url(#lp-mC)" stroke="${ke}" stroke-width=".6"/>
${doors}
${frame ? `<rect x="${f(gx)}" y="${f(y + h - e - sh)}" width="${f(gw)}" height="${sh}" fill="${ke}"/>
<rect x="${f(gx + 4)}" y="${f(y + h - e - 6)}" width="3" height="6" rx=".6" fill="#4f7a96"/><rect x="${f(gx + 4.7)}" y="${f(y + h - e - 7.2)}" width="1.6" height="1.4" fill="#dfe6ec"/>
<rect x="${f(gx + 8.4)}" y="${f(y + h - e - 4.2)}" width="4" height="4.2" rx=".6" fill="#f1f3f5"/>
<path d="M${f(gx + gw - 9)} ${f(y + h - e - 3.4)} h4.6 l-.6 3.4 h-3.4 Z" fill="#a85a3a"/><circle cx="${f(gx + gw - 6.7)}" cy="${f(y + h - e - 5)}" r="2" fill="#6f9e4a"/>` : ""}
${frame ? `<rect class="lp-beam" x="${f(gx)}" y="${f(gy)}" width="${f(gw)}" height="16" fill="url(#lp-mD)"/>
<rect class="lp-beam" x="${f(gx)}" y="${f(gy)}" width="11" height="${f(h - 2 * e - b)}" fill="url(#lp-mL)"/>
<rect class="lp-beam" x="${f(gx + gw - 11)}" y="${f(gy)}" width="11" height="${f(h - 2 * e - b)}" fill="url(#lp-mR)"/>
<g>${Array.from({ length: 4 * n }, (_, i) => `<rect class="lp-seg lp-lit" x="${(x + e + i * (w - 2 * e) / (4 * n)).toFixed(2)}" y="${f(y + e)}" width="${((w - 2 * e) / (4 * n) + 0.05).toFixed(2)}" height="${b}"/>`).join("")}</g>
<g>${col(x + e, y + e, h - 2 * e, 8, b)}${col(x + w - e - b, y + e, h - 2 * e, 8, b)}</g>` : ""}
<g>${row(x + 4, w - 8, y + h, 4 * n, 1.5)}</g>
<path d="M46.4 84 V77.4 Q46.4 74.6 49.2 74.6 H54.6 V77 H49.6 Q48.8 77 48.8 78 V84 Z" fill="#7c858f"/>
<rect x="41.6" y="80.8" width="3" height="3.2" rx=".6" fill="#7c858f"/>
<path d="M20 84 H76 Q75 96 64 97 H32 Q21 96 20 84 Z" fill="url(#lp-mW)" stroke="#b9c1c9" stroke-width=".6"/>
<rect x="17" y="83" width="62" height="3" rx="1.5" fill="#fdfdfe" stroke="#b9c1c9" stroke-width=".6"/>`;
};
// A spotlight on its spike in the grass, washing a shrub from below.
LAMP_SVGS.garden_spot = () => `<defs>${lpHalo("zH")}
<linearGradient id="lp-zB" x1="0" y1="1" x2=".8" y2="0"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>
<radialGradient id="lp-zW" cx=".35" cy=".85" r=".8"><stop offset="0" class="lp-stop" stop-opacity=".85"/><stop offset="1" class="lp-stop" stop-opacity="0"/></radialGradient>
<radialGradient id="lp-zG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4f8a3a"/><stop offset="1" stop-color="#2c5a22"/></radialGradient>
${lpMetal("zM", "#2b3036", "#6f7882")}</defs>
<path d="M62 84 V58" stroke="#6b4a2e" stroke-width="3.4" stroke-linecap="round"/>
<path d="M62 70 L54 62 M62 66 L70 58" stroke="#6b4a2e" stroke-width="1.8" stroke-linecap="round"/>
<path d="M36 46 C30 32 40 14 56 14 C66 8 82 14 84 28 C94 34 92 54 80 60 C72 66 50 66 42 60 C34 58 32 52 36 46 Z" fill="url(#lp-zG)"/>
<path d="M44 30 q4 -6 10 -6 M66 22 q6 -2 10 4 M76 44 q6 2 6 8" fill="none" stroke="#6fae54" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
<path class="lp-wash" d="M36 46 C30 32 40 14 56 14 C66 8 82 14 84 28 C94 34 92 54 80 60 C72 66 50 66 42 60 C34 58 32 52 36 46 Z" fill="url(#lp-zW)"/>
<path class="lp-beam" d="M30 56 L38 64 L94 26 L60 2 Z" fill="url(#lp-zB)"/>
${lpGrass()}
<path d="M24.6 74 L24.6 90 L23.4 94 L22.2 90 L22.2 74 Z" fill="#2b3036"/>
<circle cx="23.4" cy="74" r="2.6" fill="#3a4047"/>
<g transform="rotate(42 23.4 72)"><rect x="17.4" y="56" width="12" height="16" rx="2.4" fill="url(#lp-zM)"/>
<path d="M17.4 59 H29.4 M17.4 62 H29.4 M17.4 65 H29.4" stroke="#1e2226" stroke-width=".6"/>
<ellipse cx="23.4" cy="56" rx="6.6" ry="2.2" fill="#1e2226"/>
<ellipse class="lp-lit" cx="23.4" cy="56" rx="5" ry="1.6"/></g>
<circle class="lp-halo" cx="34.4" cy="59.4" r="11" fill="url(#lp-zH)"/>`;
// A floodlight on the house wall, the common rectangular kind seen from the
// side: a slim black slab on its bracket, fins along its top, its glass
// facing the ground and a wide beam falling from it.
LAMP_SVGS.flood = () => `<defs>
<linearGradient id="lp-dB" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity=".1"/></linearGradient>
<linearGradient id="lp-dM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525b"/><stop offset="1" stop-color="#1e2226"/></linearGradient></defs>
<rect x="0" y="0" width="22" height="90" class="lp-wall"/>
<path d="M22 0 V90" stroke="#8a929b" stroke-width="1"/>
<path class="lp-beam" d="M33.9 27.3 L69.8 10.2 L96 38 V90 H24 Z" fill="url(#lp-dB)"/>
<rect x="22" y="15" width="3" height="12" rx=".8" fill="#2b3036"/>
<path d="M25 21 H31" stroke="#2b3036" stroke-width="2.6"/>
<g transform="rotate(-20 31 22.4)">${Array.from({ length: 9 }, (_, i) => { const x = 31 + i * 4.6, y = 18.7 - i * .4; return `<path d="M${x} ${y} v-3.4" stroke="#2b3036" stroke-width="1.5" stroke-linecap="round"/>`; }).join("")}
<path d="M28 19 L71 15.4 L71 21.6 L28 25.4 Z" fill="url(#lp-dM)"/>
<path d="M28 25.4 L71 21.6 L72.6 24.6 L30.8 28.8 Z" fill="#1e2226"/>
<path class="lp-lit" d="M30.4 25.9 L70.4 22.3 L71.6 24.2 L32 28 Z"/></g>
<circle cx="31" cy="22.4" r="1.5" fill="#3a4047"/>`;
// A floodlight with its motion sensor (HACF #171), the common LED kind seen
// from the front: a flat slab of LEDs on its bracket, and under it the
// sensor's dome on its own small arm. A motion lights the dome red and sends
// waves out of it.
LAMP_SVGS.flood_pir = () => `<defs>
<linearGradient id="lp-fB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="lp-stop" stop-opacity=".9"/><stop offset="1" class="lp-stop" stop-opacity=".06"/></linearGradient>
<linearGradient id="lp-fM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525b"/><stop offset="1" stop-color="#1e2226"/></linearGradient>
<radialGradient id="lp-fD" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d0d6"/></radialGradient>
<pattern id="lp-fL" width="3.4" height="3.4" patternUnits="userSpaceOnUse"><circle cx="1.7" cy="1.7" r=".75" fill="#fff8e1" opacity=".9"/></pattern></defs>
<g transform="translate(-12 -4) scale(1.25)"><path class="lp-beam" d="M24 40 L72 40 L96 90 H0 Z" fill="url(#lp-fB)"/>
<rect x="44" y="4" width="8" height="5" rx="1" fill="#2b3036"/><path d="M48 9 V14" stroke="#2b3036" stroke-width="2.4"/>
<path d="M30 14 Q27 14 27 18 V22 M66 14 Q69 14 69 18 V22" stroke="#2b3036" stroke-width="2" fill="none"/>
<rect x="24" y="14" width="48" height="27" rx="2.4" fill="url(#lp-fM)"/>
<rect x="27.4" y="17" width="41.2" height="20.6" rx="1.2" class="lp-lit"/>
<rect x="27.4" y="17" width="41.2" height="20.6" rx="1.2" fill="url(#lp-fL)" opacity=".55"/>
<path d="M28 18 L46 18 L32 36 L28 36 Z" fill="#fff" opacity=".12"/>
<path d="M48 41 V45" stroke="#2b3036" stroke-width="2.2"/>
<rect x="41" y="45" width="14" height="9" rx="2" fill="url(#lp-fM)"/>
<path d="M43 54 A5 5 0 0 0 53 54 Z" fill="url(#lp-fD)" stroke="#8f979e" stroke-width=".5"/>
<path class="lp-pir" d="M43 54 A5 5 0 0 0 53 54 Z"/>
<g class="lp-pirw"><path d="M38 60 Q48 66 58 60" fill="none" stroke="#ff5252" stroke-width="1.4" stroke-linecap="round"/><path d="M34 65 Q48 73 62 65" fill="none" stroke="#ff5252" stroke-width="1.4" stroke-linecap="round" opacity=".6"/></g></g>`;
// A spotlight at the foot of a tree, lighting its trunk and its crown from
// below (HACF #171): the light climbs the bark and catches the leaves.
LAMP_SVGS.garden_tree = () => `<defs>
<linearGradient id="lp-tB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>
<radialGradient id="lp-tW" cx=".5" cy=".9" r=".75"><stop offset="0" class="lp-stop" stop-opacity=".9"/><stop offset="1" class="lp-stop" stop-opacity="0"/></radialGradient>
<radialGradient id="lp-tG" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#4a8236"/><stop offset="1" stop-color="#27511f"/></radialGradient>
<linearGradient id="lp-tK" x1="0" x2="1"><stop offset="0" stop-color="#4a3322"/><stop offset=".5" stop-color="#7a5636"/><stop offset="1" stop-color="#3c2a1c"/></linearGradient>
${lpMetal("tM", "#2b3036", "#6f7882")}</defs>
<path d="M14 34 C6 22 16 4 34 6 C42 -2 62 -2 68 6 C84 4 94 18 86 32 C94 42 84 56 70 52 C62 60 34 60 26 52 C12 54 6 42 14 34 Z" fill="url(#lp-tG)"/>
<path d="M24 20 q6 -6 12 -4 M56 10 q8 -2 12 4 M74 34 q6 2 6 8 M20 40 q2 6 8 8" fill="none" stroke="#6aa64f" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
<path class="lp-wash" d="M14 34 C6 22 16 4 34 6 C42 -2 62 -2 68 6 C84 4 94 18 86 32 C94 42 84 56 70 52 C62 60 34 60 26 52 C12 54 6 42 14 34 Z" fill="url(#lp-tW)"/>
<path d="M44 86 C46 74 44 62 42 50 L36 40 M46 56 L58 42 M47 66 L56 58" stroke="url(#lp-tK)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M40 86 C43 72 42 60 40 48 L50 48 C50 60 50 72 54 86 Z" fill="url(#lp-tK)"/>
<path class="lp-wash" d="M40 86 C43 72 42 60 40 48 L50 48 C50 60 50 72 54 86 Z" fill="url(#lp-tB)"/>
<path class="lp-beam" d="M30.6 62.4 L36.4 65.4 L70 10 L38 3 Z" fill="url(#lp-tB)"/>
${lpGrass()}
<path d="M30 76 L30 90 L28.8 94 L27.6 90 L27.6 76 Z" fill="#2b3036"/>
<g transform="rotate(22 28.8 76)"><rect x="24" y="64" width="9.6" height="12" rx="2" fill="url(#lp-tM)"/>
<ellipse cx="28.8" cy="64" rx="5.4" ry="1.8" fill="#1e2226"/><ellipse class="lp-lit" cx="28.8" cy="64" rx="4" ry="1.3"/></g>`;
// Ceiling lights, the one fixed on most ceilings. A flush dome of opal glass.
LAMP_SVGS.ceiling = () => `<defs>${lpBeam("cB")}${lpHalo("cH")}
<radialGradient id="lp-cG" cx=".5" cy=".15" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".6" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="6" width="96" height="10" class="lp-ceiling"/>
<path d="M0 16 H96" stroke="#c5ccd3" stroke-width=".8"/>
<path class="lp-beam" d="M28 26 L6 90 H90 L68 26 Z" fill="url(#lp-cB)"/>
<ellipse class="lp-halo" cx="48" cy="24" rx="30" ry="14" fill="url(#lp-cH)"/>
<rect x="24" y="16" width="48" height="3" rx="1" fill="#e8ecf0" stroke="#aab2bb" stroke-width=".6"/>
<path class="lp-lit" d="M26 19 Q26 33 48 33 Q70 33 70 19 Z"/>
<path d="M26 19 Q26 33 48 33 Q70 33 70 19 Z" fill="url(#lp-cG)"/>`;
// A flat LED panel, flush with the ceiling, lighting the room evenly.
LAMP_SVGS.ceiling_panel = () => `<defs>${lpBeam("nB")}</defs>
<rect x="0" y="6" width="96" height="10" class="lp-ceiling"/>
<path d="M0 16 H96" stroke="#c5ccd3" stroke-width=".8"/>
<path class="lp-beam" d="M16 20 L2 90 H94 L80 20 Z" fill="url(#lp-nB)"/>
<rect x="14" y="16" width="68" height="3.4" rx=".8" fill="#e8ecf0" stroke="#aab2bb" stroke-width=".6"/>
<rect class="lp-lit" x="16" y="18.6" width="64" height="2.6" rx=".6"/>`;
// A ring: a slim LED halo hung on two wires, lighting down from its circle.
LAMP_SVGS.ceiling_ring = () => `<defs>${lpBeam("rB")}${lpHalo("rH")}</defs>
<rect x="0" y="6" width="96" height="10" class="lp-ceiling"/>
<path d="M0 16 H96" stroke="#c5ccd3" stroke-width=".8"/>
<path class="lp-beam" d="M20 32 L4 90 H92 L76 32 Z" fill="url(#lp-rB)"/>
<ellipse class="lp-halo" cx="48" cy="30" rx="36" ry="12" fill="url(#lp-rH)"/>
<path d="M26 16 V29 M70 16 V29" stroke="#8a929b" stroke-width=".6"/>
<ellipse cx="48" cy="30" rx="28" ry="5.6" fill="none" stroke="#2b3036" stroke-width="3.4"/>
<ellipse class="lp-litS" cx="48" cy="31" rx="28" ry="5.6" fill="none" stroke-width="2"/>`;
// Spots on a track: heads hung from a rail, each aimed its own way.
LAMP_SVGS.spot_track = (c) => {
  const xs = lpSpotRow(c, { 1: 0, 2: 30, 3: 22, 4: 19, 5: 16 });
  const n = xs.length, tilt = { 1: 0, 2: 8, 3: 13.5, 4: 10, 5: 8 }[n], w = { 1: 16, 2: 13, 3: 13, 4: 10, 5: 8 }[n];
  const heads = xs.map((x, i) => [x, n > 1 ? (tilt * (1 - (2 * i) / (n - 1))).toFixed(1) : 0]);
  return `<defs>${lpBeam("kB")}${lpMetal("kM", "#1e2226", "#5a636d")}</defs>
<rect x="0" y="6" width="96" height="10" class="lp-ceiling"/>
<path d="M0 16 H96" stroke="#c5ccd3" stroke-width=".8"/>
${heads.map(([x, a]) => `<g transform="rotate(${a} ${x} 23)">
<path class="lp-beam" d="M${x - 4} 37 L${x - w} 88 H${x + w} L${x + 4} 37 Z" fill="url(#lp-kB)"/></g>`).join("")}
<rect x="6" y="16" width="84" height="4" rx="1" fill="#2b3036"/>
${heads.map(([x, a]) => `<path d="M${x} 20 V23" stroke="#2b3036" stroke-width="2.2"/>
<g transform="rotate(${a} ${x} 23)"><circle cx="${x}" cy="23" r="1.8" fill="#3a4047"/>
<rect x="${x - 5}" y="24" width="10" height="13" rx="1.6" fill="url(#lp-kM)"/>
<ellipse class="lp-lit" cx="${x}" cy="37" rx="4" ry="1.3"/></g>`).join("")}`;
};
// Cans mounted on the ceiling.
LAMP_SVGS.spot_surface = (c) => {
  const xs = lpSpotRow(c, { 1: 0, 2: 36, 3: 28, 4: 22, 5: 18 });
  const w = { 1: 20, 2: 16, 3: 13, 4: 11, 5: 10 }[xs.length];
  return `<defs>${lpBeam("uB")}${lpMetal("uM", "#1e2226", "#5a636d")}</defs>
<rect x="0" y="6" width="96" height="10" class="lp-ceiling"/>
<path d="M0 16 H96" stroke="#c5ccd3" stroke-width=".8"/>
${xs.map((x) => `<path class="lp-beam" d="M${x - 5} 36 L${x - w} 90 H${x + w} L${x + 5} 36 Z" fill="url(#lp-uB)"/>`).join("")}
${xs.map((x) => `<rect x="${x - 8}" y="16" width="16" height="2" fill="#1e2226"/>
<rect x="${x - 7}" y="18" width="14" height="18" fill="url(#lp-uM)"/>
<ellipse class="lp-lit" cx="${x}" cy="36" rx="5.4" ry="1.4"/>`).join("")}`;
};
// A cylinder on a wall, throwing one beam up and one down.
LAMP_SVGS.spot_updown = () => `<defs>${lpBeam("vB")}${lpMetal("vM", "#1e2226", "#5a636d")}
<linearGradient id="lp-vU" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient></defs>
<path class="lp-beam" d="M43 35 L30 0 H66 L53 35 Z" fill="url(#lp-vU)"/>
<path class="lp-beam" d="M43 61 L30 94 H66 L53 61 Z" fill="url(#lp-vB)"/>
<rect x="44" y="44" width="8" height="8" fill="#1e2226"/>
<rect x="41" y="35" width="14" height="26" rx="2" fill="url(#lp-vM)"/>
<ellipse class="lp-lit" cx="48" cy="35" rx="5.4" ry="1.3"/>
<ellipse class="lp-lit" cx="48" cy="61" rx="5.4" ry="1.3"/>`;
// String lights in two swags between three hooks, Twinkly style: the bulbs
// twinkle while on, and with an effect each takes its own hue.
LAMP_SVGS.string = () => {
  const swag = (x0, x1, sag) => (u) => {
    const x = x0 + (x1 - x0) * u;
    return [x, 18 + sag * 4 * u * (1 - u)];
  };
  const pts = [];
  for (const [x0, x1, sag] of [[6, 48, 50], [48, 90, 44]]) {
    const f = swag(x0, x1, sag);
    for (let i = 1; i < 8; i++) pts.push(f(i / 8));
  }
  const wire = (x0, x1, sag) => `M${x0} 18 Q${(x0 + x1) / 2} ${18 + sag * 2} ${x1} 18`;
  return `<defs>${lpHalo("wH")}</defs>
<path d="${wire(6, 48, 50)} ${wire(48, 90, 44)}" fill="none" stroke="#2f3a2f" stroke-width="1"/>
${[6, 48, 90].map((x) => `<circle cx="${x}" cy="18" r="1.8" fill="#8f98a2"/>`).join("")}
<g>${pts.map(([x, y], i) => `<rect x="${(x - .9).toFixed(1)}" y="${(y - .4).toFixed(1)}" width="1.8" height="1.8" fill="#2f3a2f"/>${lpTwBulb(x, y, i, 2.3)}`).join("")}</g>`;
};
// One small twinkling bulb on a wire, with its own hue for effects.
const lpTwBulb = (x, y, i, r = 1.8) => `<g class="lp-seg lp-tw" style="filter:hue-rotate(${(i * 47) % 360}deg)"><circle class="lp-halo" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="${(r * 3.2).toFixed(1)}" fill="url(#lp-wH)"/>
<ellipse class="lp-lit" cx="${x.toFixed(1)}" cy="${(y + 2.6).toFixed(1)}" rx="${r}" ry="${(r * 1.4).toFixed(1)}"/></g>`;
// A light curtain in a window: wires hanging from a rod.
LAMP_SVGS.curtain = () => {
  const xs = [14, 26, 38, 50, 62, 74, 86];
  let i = 0;
  return `<defs>${lpHalo("wH")}</defs>
<rect x="4" y="8" width="88" height="82" rx="2" fill="#2a3a4c" stroke="#d7dce1" stroke-width="2.4"/>
<path d="M48 8 V90 M4 49 H92" stroke="#d7dce1" stroke-width="1.6"/>
<path d="M4 12 H92" stroke="#8f98a2" stroke-width="2" stroke-linecap="round"/>
${xs.map((x) => `<path d="M${x} 12 V84" stroke="#3b4a3b" stroke-width=".6"/>`).join("")}
<g>${xs.map((x, k) => Array.from({ length: 8 }, (_, j) => lpTwBulb(x, 15 + j * 9 + (k % 2) * 4, i++, 1.5)).join("")).join("")}</g>`;
};
// Icicle lights under a gutter: drops of uneven lengths.
LAMP_SVGS.icicle = () => {
  const lens = [3, 5, 2, 4, 6, 3, 5, 2, 4, 3, 5];
  let i = 0;
  return `<defs>${lpHalo("wH")}</defs>
<path d="M-2 4 L48 -4 L98 4 V12 H-2 Z" fill="#8a4b38"/>
<rect x="0" y="11" width="96" height="4" rx="1.4" fill="#b9c1c9"/>
<path d="M2 16 H94" stroke="#2f3a2f" stroke-width=".9"/>
${lens.map((n, k) => { const x = 6 + k * 8.4; return `<path d="M${x.toFixed(1)} 16 V${16 + n * 8}" stroke="#2f3a2f" stroke-width=".6"/>`; }).join("")}
<g>${lens.map((n, k) => Array.from({ length: n }, (_, j) => lpTwBulb(6 + k * 8.4, 16 + j * 8, i++, 1.5)).join("")).join("")}</g>`;
};
// Festoon lights: big round bulbs on two swags, as over a terrace.
LAMP_SVGS.festoon = () => {
  const pts = [];
  for (const [x0, x1, sag] of [[4, 48, 34], [48, 92, 30]]) {
    for (let k = 1; k < 4; k++) { const u = k / 4; pts.push([x0 + (x1 - x0) * u, 12 + sag * 4 * u * (1 - u)]); }
  }
  return `<defs>${lpHalo("wH")}
<radialGradient id="lp-fG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".5" class="lp-stop"/><stop offset="1" class="lp-stop" stop-opacity=".8"/></radialGradient></defs>
<path d="M4 12 Q26 80 48 12 Q70 72 92 12" fill="none" stroke="#2b3036" stroke-width="1.4"/>
${[4, 48, 92].map((x) => `<circle cx="${x}" cy="12" r="2.2" fill="#8f98a2"/>`).join("")}
<g>${pts.map(([x, y], i) => `<g class="lp-seg lp-tw" style="filter:hue-rotate(${(i * 47) % 360}deg)"><circle class="lp-halo" cx="${x.toFixed(1)}" cy="${(y + 12).toFixed(1)}" r="16" fill="url(#lp-wH)"/>
<rect x="${(x - 2.4).toFixed(1)}" y="${y.toFixed(1)}" width="4.8" height="5" rx=".9" fill="#2b3036"/>
<circle cx="${x.toFixed(1)}" cy="${(y + 11.4).toFixed(1)}" r="6.8" fill="url(#lp-fG)" stroke="#c5ccd3" stroke-width=".5"/>
<path d="M${(x - 3.2).toFixed(1)} ${(y + 8.4).toFixed(1)} q1.2 -2.2 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".8"/></g>`).join("")}</g>`;
};
// Pixel squares on a wall, Twinkly Squares style: each pixel its own hue.
LAMP_SVGS.squares = () => {
  const tile = (tx, ty, k) => `<rect x="${tx}" y="${ty}" width="34" height="34" rx="2" fill="#1e2226"/>
${Array.from({ length: 36 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6); return `<rect class="lp-seg lp-px lp-lit" x="${tx + 2.4 + c * 5}" y="${ty + 2.4 + r * 5}" width="4" height="4" rx=".6" style="filter:hue-rotate(${((c + r + k * 3) * 22) % 360}deg)"/>`; }).join("")}`;
  return `<defs>${lpHalo("qH")}</defs>
<circle class="lp-halo" cx="48" cy="48" r="46" fill="url(#lp-qH)"/>
<g>${tile(12, 12, 0)}${tile(50, 12, 1)}</g><g>${tile(12, 50, 2)}${tile(50, 50, 3)}</g>`;
};
// A small garden post along a path: its glass head lights the stones.
LAMP_SVGS.bollard = () => `<defs>${lpHalo("yH")}
<radialGradient id="lp-yG" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#fff"/><stop offset="1" class="lp-stop"/></radialGradient>
<radialGradient id="lp-yP" cx=".5" cy=".5" r=".5"><stop offset="0" class="lp-stop" stop-opacity=".8"/><stop offset="1" class="lp-stop" stop-opacity="0"/></radialGradient>
${lpMetal("yM", "#2b3036", "#5d6670")}</defs>
${lpGrass()}
<path d="M30 94 C38 88 58 88 66 94 Z" fill="#b8b2a6"/>
<ellipse cx="40" cy="91" rx="5" ry="1.6" fill="#cfc9bd"/><ellipse cx="54" cy="90.4" rx="4.4" ry="1.4" fill="#cfc9bd"/>
<ellipse class="lp-wash" cx="48" cy="88" rx="36" ry="7" fill="url(#lp-yP)"/>
<circle class="lp-halo" cx="48" cy="38" r="30" fill="url(#lp-yH)"/>
<ellipse cx="48" cy="87" rx="9" ry="2" fill="#000" opacity=".22"/>
<rect x="44" y="46" width="8" height="40" rx="1" fill="url(#lp-yM)"/>
<path d="M41 86 H55 L53 82 H43 Z" fill="#2b3036"/>
<rect x="41" y="44" width="14" height="3" rx="1" fill="#2b3036"/>
<rect x="40" y="29" width="16" height="15" rx="1.5" fill="url(#lp-yG)" stroke="#2b3036" stroke-width="1.4"/>
<path d="M44.6 29 V44 M51.4 29 V44" stroke="#2b3036" stroke-width=".9"/>
<path d="M36 29 Q48 20 60 29 Z" fill="#2b3036"/>
<rect x="46.6" y="20.4" width="2.8" height="3" rx="1" fill="#2b3036"/>`;
const lpHueBody = (id, f) => `<linearGradient id="lp-${id}" x1="0" x2="1"><stop offset="0" stop-color="${f[0]}"/><stop offset=".4" stop-color="${f[1]}"/><stop offset="1" stop-color="${f[2]}"/></linearGradient>`;
// The oak top the table lamps stand on.
const lpHueTable = () => `<rect x="5" y="86" width="86" height="4.4" rx="1.2" fill="#a87b4f"/><rect x="5" y="86" width="86" height="1.2" rx=".6" fill="#c99a6b"/>`;
// The A60 bulb: a wide milky cap over a white tapered body, upright.
LAMP_SVGS.hue_bulb = () => `<defs>${lpHalo("haH")}${lpBeam("haW")}${lpMetal("haM")}${lpHueBody("haB", ["#d3d9de", "#ffffff", "#bcc5cc"])}
<radialGradient id="lp-haG" cx=".5" cy=".62" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".35" class="lp-stop" stop-opacity=".75"/><stop offset="1" class="lp-stop"/></radialGradient></defs>
<circle class="lp-halo" cx="48" cy="34" r="40" fill="url(#lp-haH)"/>
<path d="M26.6 32 C24 22 26.4 11.4 36 10 Q48 8.4 60 10 C69.6 11.4 72 22 69.4 32 Z" fill="#fff"/>
<path d="M26.6 32 C24 22 26.4 11.4 36 10 Q48 8.4 60 10 C69.6 11.4 72 22 69.4 32 Z" fill="url(#lp-haG)" stroke="#c5ccd3" stroke-width=".5"/>
<path d="M31 24 C31 17.6 33.4 14.6 38.6 13.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"/>
<path d="M26.6 32 Q48 34.4 69.4 32 C67.4 45 59 51 58 66 Q57.8 69.4 55 69.4 H41 Q38.2 69.4 38 66 C37 51 28.6 45 26.6 32 Z" fill="url(#lp-haB)" stroke="#b9c2ca" stroke-width=".5"/>
<path class="lp-wash" d="M26.6 32 Q48 34.4 69.4 32 C68 41 63.6 46 61 52 H35 C32.4 46 28 41 26.6 32 Z" fill="url(#lp-haW)"/>
<text x="48" y="57" font-size="7.4" font-weight="300" letter-spacing=".5" text-anchor="middle" fill="#8f9aa4" ${NT_FONT}>hue</text>
<path d="M39.4 69.4 H56.6 L56 83 Q55.8 85 53.6 85.4 H42.4 Q40.2 85 40 83 Z" fill="url(#lp-haM)"/>
<path d="M39.2 73 L56.8 71.4 M39.4 77 L56.6 75.4 M39.8 81 L56.4 79.4" stroke="#7c858f" stroke-width="1.1"/>
<path d="M43.6 85.4 H52.4 L50.4 89 H45.6 Z" fill="#3a4047"/>`;
// Hue Go: a milky half sphere that glows all through, leaning on its side.
LAMP_SVGS.hue_go = () => `<defs>${lpHalo("hgH")}
<radialGradient id="lp-hgS" cx=".5" cy=".1" r=".95"><stop offset="0" stop-color="#fff"/><stop offset=".3" class="lp-stop" stop-opacity=".72"/><stop offset="1" class="lp-stop"/></radialGradient>
<radialGradient id="lp-hgF" cx=".5" cy=".5" r=".58"><stop offset="0" stop-color="#fff"/><stop offset=".4" class="lp-stop" stop-opacity=".45"/><stop offset="1" class="lp-stop" stop-opacity=".9"/></radialGradient>
<linearGradient id="lp-hgD" x1="0" y1="0" x2=".2" y2="1"><stop offset=".35" stop-color="#1b2430" stop-opacity="0"/><stop offset="1" stop-color="#1b2430" stop-opacity=".3"/></linearGradient></defs>
<circle class="lp-halo" cx="48" cy="50" r="46" fill="url(#lp-hgH)"/>
${lpHueTable()}
<ellipse class="lp-wash lp-lit" cx="50" cy="87" rx="38" ry="2.4" opacity=".6"/>
${softShadow(52, 86.2, 19, 2, 0.3)}
<g transform="translate(51 53) rotate(-40)">
<path d="M-32 0 C-32 18 -18 32.6 0 32.6 C18 32.6 32 18 32 0 Z" fill="#fff"/>
<path d="M-32 0 C-32 18 -18 32.6 0 32.6 C18 32.6 32 18 32 0 Z" fill="url(#lp-hgS)"/>
<path d="M-32 0 C-32 18 -18 32.6 0 32.6 C18 32.6 32 18 32 0 Z" fill="url(#lp-hgD)"/>
<ellipse rx="32" ry="17" fill="#fff" stroke="#e3e8ec" stroke-width="1.4"/>
<ellipse rx="30.4" ry="15.6" fill="url(#lp-hgF)"/>
<path d="M-25 -6.4 Q-14 -13.2 2 -13.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>`;
// IKEA VARMBLIXT, the frosted glass donut by Sabine Marcelis (#192): lying on
// a table, seen from a little above, all of its glass lit.
LAMP_SVGS.ikea_donut = () => {
  const body = "M7 62.6 C7 47 25 38.4 48 38.4 C71 38.4 89 47 89 62.6 C89 75.6 79 83.2 66.5 85 Q48 87.4 29.5 85 C17 83.2 7 75.6 7 62.6 Z";
  return `<defs>${lpHalo("ikH")}
<radialGradient id="lp-ikG" cx=".5" cy=".5" r=".56" gradientTransform="translate(0 .08)"><stop offset="0" class="lp-stop" stop-opacity=".42"/><stop offset=".55" class="lp-stop" stop-opacity=".55"/><stop offset=".86" class="lp-stop" stop-opacity=".88"/><stop offset="1" class="lp-stop"/></radialGradient>
<linearGradient id="lp-ikD" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#1b2430" stop-opacity="0"/><stop offset="1" stop-color="#1b2430" stop-opacity=".15"/></linearGradient>
<radialGradient id="lp-ikF" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#1b2430" stop-opacity=".13"/><stop offset="1" stop-color="#1b2430" stop-opacity="0"/></radialGradient>
<linearGradient id="lp-ikC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".4" stop-color="#1b2430" stop-opacity=".08"/><stop offset="1" stop-color="#1b2430" stop-opacity=".34"/></linearGradient>
<linearGradient id="lp-ikL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<circle class="lp-halo" cx="48" cy="54" r="47" fill="url(#lp-ikH)"/>
${lpHueTable()}
<ellipse class="lp-wash lp-lit" cx="48" cy="87" rx="42" ry="2.4" opacity=".7"/>
${softShadow(48, 86.4, 29, 1.7, 0.34)}
<path d="M24 83.4 Q48 88.6 72 83.4 L70 86 Q48 88.8 26 86 Z" fill="#b9c1c9"/>
<path d="${body}" fill="#fff"/><path d="${body}" fill="url(#lp-ikG)"/><path d="${body}" fill="url(#lp-ikD)"/>
<ellipse cx="48" cy="47.6" rx="25" ry="8.6" fill="url(#lp-ikF)"/>
<path d="M34 47.4 C35 43.6 41 42.4 48 42.4 C55 42.4 61 43.6 62 47.4 C61 51.6 55 53.6 48 53.6 C41 53.6 35 51.6 34 47.4 Z" class="lp-lit"/>
<path d="M34 47.4 C35 43.6 41 42.4 48 42.4 C55 42.4 61 43.6 62 47.4 C61 51.6 55 53.6 48 53.6 C41 53.6 35 51.6 34 47.4 Z" fill="url(#lp-ikC)"/>
<path d="M33.6 49.4 C37 53 42 54.4 48 54.4 C54 54.4 59 53 62.4 49.4" fill="none" stroke="url(#lp-ikL)" stroke-width="1.5" stroke-linecap="round"/>`;
};
// The same donut hung on the wall, face on, its cord running down.
LAMP_SVGS.ikea_donut_wall = () => `<defs>${lpHalo("iwH")}
<radialGradient id="lp-iwG" cx=".5" cy=".5" r=".5"><stop offset=".12" class="lp-stop"/><stop offset=".34" class="lp-stop" stop-opacity=".62"/><stop offset=".62" class="lp-stop" stop-opacity=".4"/><stop offset="1" class="lp-stop"/></radialGradient>
<linearGradient id="lp-iwD" x1=".2" y1="0" x2=".8" y2="1"><stop offset=".45" stop-color="#1b2430" stop-opacity="0"/><stop offset="1" stop-color="#1b2430" stop-opacity=".16"/></linearGradient></defs>
<circle class="lp-halo" cx="48" cy="42" r="48" fill="url(#lp-iwH)"/>
<path d="M48 74 V95" stroke="#cfd5da" stroke-width="1.3" stroke-linecap="round"/>
${softShadow(49.4, 45, 34, 33.4, 0.2)}
<circle cx="48" cy="42" r="34.6" fill="#fff"/><circle cx="48" cy="42" r="34.6" fill="url(#lp-iwG)"/><circle cx="48" cy="42" r="34.6" fill="url(#lp-iwD)" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>
<circle cx="48" cy="42" r="6.4" class="lp-lit"/><circle cx="48" cy="42" r="6.4" fill="#1b2430" opacity=".16"/>
<path d="M42.2 44.6 A6.4 6.4 0 0 0 53.8 44.6" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".65"/>
<path d="M42.2 39.4 A6.4 6.4 0 0 1 53.8 39.4" fill="none" stroke="#1b2430" stroke-width="1" stroke-linecap="round" opacity=".18"/>
<path d="M20.6 29.6 C25 20.8 34 15 44 14.2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>`;
// Hue Go as a cordless table lamp: a shade, a stem with its grip, a foot.
LAMP_SVGS.hue_go_table = (c) => {
  const f = HUE_FINISH[hueFinishOf("hue_go_table", c.shade)];
  return `<defs>${lpHalo("htH")}${lpBeam("htB")}${lpHueBody("htM", f)}</defs>
<circle class="lp-halo" cx="48" cy="42" r="36" fill="url(#lp-htH)"/>
<path class="lp-beam" d="M29 37 L14 86 H82 L67 37 Z" fill="url(#lp-htB)"/>
${lpHueTable()}
<ellipse class="lp-wash lp-lit" cx="48" cy="86.6" rx="32" ry="1.8" opacity=".7"/>
${softShadow(48, 86.2, 17, 1.8, 0.3)}
<path d="M30.6 82.6 Q30.6 79.6 48 79.4 Q65.4 79.6 65.4 82.6 Q63 86.4 48 86.4 Q33 86.4 30.6 82.6 Z" fill="url(#lp-htM)" stroke="${f[3]}" stroke-width=".5"/>
<ellipse class="lp-wash lp-lit" cx="48" cy="81.4" rx="15" ry="1.5" opacity=".6"/>
<rect x="46.2" y="36" width="3.6" height="45" fill="url(#lp-htM)" stroke="${f[3]}" stroke-width=".3"/>
<rect x="45.2" y="44" width="5.6" height="14" rx="1" fill="#8d9f98"/><rect x="46.2" y="44" width="1.4" height="14" fill="#b4c3bd"/>
<path d="M35.4 9 Q48 6.6 60.6 9 L68 34.4 Q48 38.4 28 34.4 Z" fill="url(#lp-htM)" stroke="${f[3]}" stroke-width=".5"/>
<ellipse cx="48" cy="9" rx="12.6" ry="1.7" fill="${f[1]}" opacity=".75"/>
<path d="M28 34.4 Q48 38.4 68 34.4 L68.5 36.9 Q48 41.4 27.5 36.9 Z" class="lp-lit" stroke="#fff" stroke-opacity=".6" stroke-width=".4"/>`;
};
// Hue Bloom: a dish leaning on its foot, its face washing the wall.
LAMP_SVGS.hue_bloom = (c) => {
  const f = HUE_FINISH[hueFinishOf("hue_bloom", c.shade)];
  return `<defs>${lpHalo("hbH")}${lpHueBody("hbM", f)}<linearGradient id="lp-hbS" x1="0" y1=".2" x2="1" y2=".7"><stop offset="0" stop-color="${f[0]}"/><stop offset=".3" stop-color="${f[1]}"/><stop offset=".75" stop-color="${f[2]}"/><stop offset="1" stop-color="${f[3]}"/></linearGradient>
<radialGradient id="lp-hbF" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#fff"/><stop offset=".3" class="lp-stop" stop-opacity=".45"/><stop offset=".62" class="lp-stop"/><stop offset="1" class="lp-stop"/></radialGradient></defs>
<circle class="lp-halo" cx="60" cy="36" r="36" fill="url(#lp-hbH)"/>
${lpHueTable()}
<path d="M28 84.4 C20 86 13 82 3 84.8" fill="none" stroke="${f[3]}" stroke-width="1.2"/>
${softShadow(52, 86, 24, 1.9, 0.32)}
<path d="M32.4 66 L23.6 83.4 Q22.8 85.2 25.4 85.8 Q34.6 87.2 43 85.8 Q45.2 85.4 46 83.6 L50 78 Z" fill="url(#lp-hbS)" stroke="${f[3]}" stroke-width=".5" stroke-linejoin="round"/>
<path d="M23.4 84 Q34 87 45.4 84.4" fill="none" stroke="${f[3]}" stroke-opacity=".7" stroke-width=".6"/>
<g transform="translate(55 58) rotate(39)">
<path d="M-34 0 C-34 12 -20 24 0 24 C20 24 34 12 34 0 Z" fill="url(#lp-hbM)" stroke="${f[3]}" stroke-width=".5"/>
<ellipse rx="34" ry="16.4" fill="${f[1]}" stroke="${f[3]}" stroke-width=".6"/>
<ellipse rx="31.6" ry="14.8" fill="#fff"/><ellipse rx="31.6" ry="14.8" fill="url(#lp-hbF)"/>
<ellipse rx="24.4" ry="11" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="1.6"/>
<ellipse rx="23.4" ry="10.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".7"/></g>`;
};
// Hue Iris: a clear glass globe under a wide ring, on a stem inside it.
LAMP_SVGS.hue_iris = (c) => {
  const f = HUE_FINISH[hueFinishOf("hue_iris", c.shade)];
  return `<defs>${lpHalo("hiH")}${lpHueBody("hiM", f)}
<radialGradient id="lp-hiF" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#fff"/><stop offset=".45" class="lp-stop" stop-opacity=".55"/><stop offset="1" class="lp-stop"/></radialGradient>
<linearGradient id="lp-hiG" x1="0" x2="1"><stop offset="0" stop-color="${f[2]}" stop-opacity=".42"/><stop offset=".45" stop-color="${f[1]}" stop-opacity=".16"/><stop offset="1" stop-color="${f[2]}" stop-opacity=".46"/></linearGradient></defs>
<circle class="lp-halo" cx="57" cy="32" r="38" fill="url(#lp-hiH)"/>
${lpHueTable()}
<path d="M34 84.4 C24 86.4 16 80.6 3 84.4" fill="none" stroke="#2b3036" stroke-width="1.3"/>
${softShadow(46, 86, 20, 1.9, 0.3)}
<g transform="translate(51 46) rotate(23)">
<path d="M-33 4 C-33 24 -19 38.4 0 38.4 C19 38.4 33 24 33 4 Z" fill="url(#lp-hiG)"/>
<path class="lp-wash lp-lit" d="M-33 4 C-33 24 -19 38.4 0 38.4 C19 38.4 33 24 33 4 Z" opacity=".42"/>
<path d="M-2.6 8 H2.6 L3 29 Q4.4 34 8 36.4 Q0 39.4 -8 36.4 Q-4.4 34 -3 29 Z" fill="url(#lp-hiM)" stroke="${f[3]}" stroke-width=".4"/>
<path d="M-33 4 C-33 24 -19 38.4 0 38.4 C19 38.4 33 24 33 4" fill="none" stroke="${f[3]}" stroke-opacity=".75" stroke-width=".8"/>
<path d="M-27 14 C-25 24 -18 31 -10 34" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
<path d="M27.6 14 C26.6 18.6 24.6 22.6 22 25.6" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>
<path d="M-30.6 -14 L-33.4 3 C-30 11.6 -16 16.4 0 16.4 C16 16.4 30 11.6 33.4 3 L30.6 -14 Z" fill="url(#lp-hiM)" stroke="${f[3]}" stroke-width=".5"/>
<ellipse cy="-14" rx="30.6" ry="13" fill="#fff" stroke="${f[0]}" stroke-width="1.2"/>
<ellipse cy="-14" rx="28.6" ry="11.6" fill="url(#lp-hiF)"/>
<ellipse cy="-14" rx="18.6" ry="7.6" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".9"/></g>`;
};
// Hue Play: two bars standing either side of the TV, washing the wall.
LAMP_SVGS.hue_play = (c) => {
  const f = HUE_FINISH[hueFinishOf("hue_play", c.shade)];
  const bar = (x, d) => `${softShadow(x, 76.2, 5.6, 1.2, 0.35)}
<path d="M${x - 5} 75 H${x + 5} L${x + 4} 77 H${x - 4} Z" fill="${f[3]}"/>
<rect class="lp-seg lp-lit" x="${x + (d < 0 ? -4.4 : 1.8)}" y="38" width="2.6" height="36" rx="1.3"/>
<rect x="${x - 3}" y="37" width="6" height="38.6" rx="2.4" fill="url(#lp-hpM)" stroke="${f[3]}" stroke-width=".4"/>`;
  return `<defs>${lpHalo("hpH")}${lpHueBody("hpM", f)}
<linearGradient id="lp-hpT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2e3b52"/><stop offset=".5" stop-color="#161b24"/><stop offset="1" stop-color="#0d1016"/></linearGradient></defs>
<g class="lp-seg"><ellipse class="lp-halo" cx="22" cy="40" rx="22" ry="44" fill="url(#lp-hpH)"/></g>
<g class="lp-seg"><ellipse class="lp-halo" cx="74" cy="40" rx="22" ry="44" fill="url(#lp-hpH)"/></g>
<rect x="2" y="77" width="92" height="3.6" rx="1" fill="#a87b4f"/><rect x="5" y="80.6" width="86" height="11" fill="#8d6640"/><path d="M33.6 80.6 V91.6 M62.4 80.6 V91.6" stroke="#6f4f30" stroke-width=".8"/><rect x="9" y="91.6" width="3" height="4" fill="#5a3f26"/><rect x="84" y="91.6" width="3" height="4" fill="#5a3f26"/>
<g class="lp-seg"><ellipse class="lp-wash lp-lit" cx="14" cy="77.6" rx="13" ry="1.4"/><ellipse class="lp-wash lp-lit" cx="82" cy="77.6" rx="13" ry="1.4"/></g>
<path d="M44 70 H52 L53 75 H43 Z" fill="#23272c"/><rect x="36" y="75" width="24" height="2" rx="1" fill="#2b3036"/>
<rect x="22" y="35" width="52" height="36" rx="1.6" fill="#15181c"/><rect x="23.2" y="36.2" width="49.6" height="33.2" rx=".8" fill="url(#lp-hpT)"/>
<path d="M23.2 36.2 H47 L34 69.4 H23.2 Z" fill="#fff" opacity=".06"/>
${bar(14, -1)}${bar(82, 1)}`;
};
// Hue Twilight: the bedside lamp, a tapered body on a wooden foot under a
// tilted cap, lighting the book and glowing on the wall behind.
LAMP_SVGS.hue_twilight = (c) => {
  const f = HUE_FINISH[hueFinishOf("hue_twilight", c.shade)];
  return `<defs>${lpHalo("hwH")}${lpHueBody("hwM", f)}
<linearGradient id="lp-hwB" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset="1" class="lp-stop" stop-opacity="0"/></linearGradient>
<linearGradient id="lp-hwW" x1="0" x2="1"><stop offset="0" stop-color="#a8703f"/><stop offset=".4" stop-color="#d9a56e"/><stop offset="1" stop-color="#98622f"/></linearGradient>
<radialGradient id="lp-hwF" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff"/><stop offset="1" class="lp-stop"/></radialGradient></defs>
<ellipse class="lp-halo" cx="36" cy="54" rx="36" ry="40" fill="url(#lp-hwH)"/>
<circle class="lp-halo" cx="58" cy="42" r="30" fill="url(#lp-hwH)"/>
<path class="lp-beam" d="M40 42 L48 86 H92 L66 33 Z" fill="url(#lp-hwB)"/>
${lpHueTable()}
<rect x="66" y="82.6" width="20" height="3.4" rx=".8" fill="#8e2f2f"/><rect x="67" y="83.3" width="18.4" height="2" fill="#f1ead9"/>
${softShadow(42, 86.2, 17, 1.8, 0.3)}
<path d="M36.6 36 H50.4 C51 54 54.4 66 56.4 80.6 H30.6 C32.6 66 36 54 36.6 36 Z" fill="url(#lp-hwM)" stroke="${f[3]}" stroke-width=".5"/>
<path d="M30.5 80.6 H56.5 L57 85.2 Q57 86.2 56 86.2 H31 Q30 86.2 30 85.2 Z" fill="url(#lp-hwW)"/>
<g transform="translate(48 34) rotate(-16)">
<path d="M-23 6 C-24 -6 -17.4 -24.6 -2 -25 C13.4 -25.4 23 -9 23 6 Z" fill="url(#lp-hwM)" stroke="${f[3]}" stroke-width=".5"/>
<ellipse cy="6" rx="23" ry="7.4" fill="${f[2]}"/>
<ellipse cy="6.4" rx="21.4" ry="6.3" fill="url(#lp-hwF)"/></g>`;
};
// Hue Calla: a short black post along the path, its milky lens near the top.
LAMP_SVGS.hue_calla = () => `<defs>${lpHalo("hcH")}${lpHueBody("hcM", ["#1a1c1f", "#50575e", "#0f1113"])}
<linearGradient id="lp-hcL" x1="0" x2="1"><stop offset="0" class="lp-stop"/><stop offset=".42" stop-color="#fff"/><stop offset="1" class="lp-stop"/></linearGradient>
<radialGradient id="lp-hcP" cx=".5" cy=".5" r=".5"><stop offset="0" class="lp-stop" stop-opacity=".85"/><stop offset="1" class="lp-stop" stop-opacity="0"/></radialGradient></defs>
${lpGrass()}
<path d="M54 94 C56 88 82 84 92 84.4 L96 88 V94 Z" fill="#b8b2a6"/><ellipse cx="70" cy="90" rx="5.4" ry="1.5" fill="#cfc9bd"/><ellipse cx="84" cy="87.4" rx="4.4" ry="1.2" fill="#cfc9bd"/>
<ellipse class="lp-wash" cx="46" cy="88" rx="46" ry="9" fill="url(#lp-hcP)"/>
<ellipse class="lp-halo" cx="44" cy="33" rx="40" ry="28" fill="url(#lp-hcH)"/>
${softShadow(44, 88, 15, 2, 0.32)}
<path d="M30 42 H58 V86 Q44 90.4 30 86 Z" fill="url(#lp-hcM)"/>
<path d="M30.6 25 H57.4 V42 Q44 46.4 30.6 42 Z" fill="url(#lp-hcL)"/>
<path d="M30 41.6 Q44 46 58 41.6 V43.6 Q44 48 30 43.6 Z" fill="#0f1113"/>
<path d="M30 18.6 H58 V25 Q44 29.4 30 25 Z" fill="url(#lp-hcM)"/>
<ellipse cx="44" cy="18.6" rx="14" ry="3.4" fill="#3b4147"/><ellipse cx="44" cy="18.4" rx="12.4" ry="2.7" fill="#2a2e33"/>
<path d="M26 89 l1.4 -8 l1.6 8 M60 89 l1.6 -9 l1.4 9" fill="none" stroke="#4f7d33" stroke-width="1.2" stroke-linejoin="round"/>`;
// Hue Lily: a black spot with its hood, on a spike, lighting tall grasses.
LAMP_SVGS.hue_lily = () => {
  const blades = [[58, 88, 46, 20], [62, 88, 56, 10], [66, 88, 66, 4], [70, 88, 76, 10], [74, 88, 86, 18], [56, 88, 40, 36], [76, 88, 92, 34], [64, 88, 61, 22], [69, 88, 72, 24], [72, 88, 81, 40], [60, 88, 50, 44]];
  const blade = ([x, y, tx, ty], cls, col) => { const mx = x + (tx - x) * 0.18, my = ty + (y - ty) * 0.35; return `<path${cls} d="M${x - 1.6} ${y} Q${(mx - 1.6).toFixed(1)} ${my.toFixed(1)} ${tx} ${ty} Q${(mx + 1.8).toFixed(1)} ${my.toFixed(1)} ${x + 1.6} ${y} Z"${col}/>`; };
  return `<defs>${lpHalo("hlH")}${lpHueBody("hlM", ["#24272b", "#5c646c", "#121416"])}
<radialGradient id="lp-hlB" gradientUnits="userSpaceOnUse" cx="36" cy="60" r="62"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset=".9" class="lp-stop" stop-opacity="0"/></radialGradient>
<linearGradient id="lp-hlW" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="lp-stop" stop-opacity="1"/><stop offset="1" class="lp-stop" stop-opacity=".35"/></linearGradient></defs>
<path class="lp-beam" d="M31 55 L41 65 L96 34 V-6 H66 Z" fill="url(#lp-hlB)"/>
${blades.map((b, i) => blade(b, "", ` fill="${["#3f7030", "#548a3e", "#2f5a26"][i % 3]}"`)).join("")}
<g class="lp-wash">${blades.map((b) => blade(b, "", ` fill="url(#lp-hlW)"`)).join("")}</g>
${lpGrass()}
<path d="M20.6 78 H25.4 L24.4 92 L23 96 L21.6 92 Z" fill="#1d2023"/>
<path d="M18.6 70 Q18 79.4 23 79.4 Q28 79.4 27.4 70" fill="none" stroke="#33383d" stroke-width="2.6"/>
<g transform="translate(23 69) rotate(45)"><rect x="-7.4" y="-11" width="14.8" height="23" rx="2.2" fill="url(#lp-hlM)"/>
<path d="M-7.4 3 H7.4 M-7.4 6 H7.4 M-7.4 9 H7.4" stroke="#0f1113" stroke-width=".7"/>
<path d="M-7.8 -10 L-8.4 -18 Q0 -13.6 8.4 -14 L7.8 -10 Z" fill="#1a1c1f"/>
<ellipse cy="-11" rx="7.4" ry="2.8" fill="#0f1113"/><ellipse class="lp-lit" cy="-11" rx="6" ry="2.1"/></g>
<circle cx="23" cy="70" r="1.7" fill="#0f1113"/>
<circle class="lp-halo" cx="31" cy="61" r="13" fill="url(#lp-hlH)"/>`;
};
// Hue Welcome and Discover: the big floodlight on the house wall, a black
// block and a wide tilted slab, its whole face a grooved milky panel. Its
// light is diffuse: a soft glow all around, no beam, and lit, the grooves
// melt into the panel.
LAMP_SVGS.hue_welcome = (c) => {
  const at = (u, v) => { const l = [32.5 - 8 * v, 12.6 + 41.6 * v], r = [85 - 15.6 * v, 23 + 36.4 * v]; return `${(l[0] + (r[0] - l[0]) * u).toFixed(1)} ${(l[1] + (r[1] - l[1]) * u).toFixed(1)}`; };
  const groove = (k) => `<path d="M${at(k, k)} L${at(1 - k, k)} L${at(1 - k, 1 - k)} L${at(k, 1 - k)} Z" fill="none" stroke="#4a4f55" stroke-opacity=".14" stroke-width=".5" stroke-linejoin="round"/>`;
  return `<defs>
<radialGradient id="lp-hvB" cx=".5" cy=".5" r=".5"><stop offset="0" class="lp-stop" stop-opacity=".9"/><stop offset=".35" class="lp-stop" stop-opacity=".55"/><stop offset=".7" class="lp-stop" stop-opacity=".16"/><stop offset="1" class="lp-stop" stop-opacity="0"/></radialGradient>
<linearGradient id="lp-hvK" x1="0" x2="1"><stop offset="0" stop-color="#1a1c1f"/><stop offset=".3" stop-color="#3a4046"/><stop offset=".42" stop-color="#24282c"/><stop offset="1" stop-color="#16181a"/></linearGradient>
<linearGradient id="lp-hvS" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#565e66"/><stop offset=".2" stop-color="#2a2e33"/><stop offset="1" stop-color="#121416"/></linearGradient>
<radialGradient id="lp-hvF" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".92"/><stop offset=".7" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></radialGradient></defs>
<ellipse class="lp-halo" cx="49" cy="56" rx="47" ry="46" fill="url(#lp-hvB)"/>
<ellipse class="lp-beam" cx="50" cy="48" rx="46" ry="54" fill="url(#lp-hvB)"/>
<path d="M12 25.6 Q12 23 14.6 22.8 L25 22 V60 L14.4 60.4 Q12 60.4 12 58 Z" fill="#2f3439"/><path d="M25 22 L46 24 V58.6 Q46 60.6 44 60.8 L25 62.4 Z" fill="url(#lp-hvK)"/><path d="M14.4 60.4 L25 60 L46 59.4 L44 61.4 L24 63 Z" fill="#0f1113"/>
<path d="M29.6 9.4 Q30.4 8.4 32 8.7 L83.6 19 Q87 19.8 86.2 22.8 L71.4 59.4 Q70.6 61.4 68.2 61.2 L22.4 56.4 Q18.6 55.8 19.4 52.2 L27.8 12.4 Q28.2 10.4 29.6 9.4 Z" fill="url(#lp-hvS)"/>
<path d="M34.6 12.8 L83 22.2 Q85.2 22.8 84.4 24.8 L70.6 57.8 Q69.8 59.6 67.8 59.4 L26.6 55.2 Q24.2 54.8 24.6 52.4 L32 14.6 Q32.5 12.4 34.6 12.8 Z" class="lp-lit"/>
<path d="M34.6 12.8 L83 22.2 Q85.2 22.8 84.4 24.8 L70.6 57.8 Q69.8 59.6 67.8 59.4 L26.6 55.2 Q24.2 54.8 24.6 52.4 L32 14.6 Q32.5 12.4 34.6 12.8 Z" fill="url(#lp-hvF)"/>
<ellipse class="lp-beam" cx="54" cy="36" rx="42" ry="34" fill="url(#lp-hvB)" style="mix-blend-mode:screen"/>
${c.mode === "on" ? "" : [0.06, 0.12, 0.18, 0.24, 0.3, 0.36, 0.42].map(groove).join("")}`;
};
// Hue Being: the round ceiling light seen from below, a lit slot around its
// rim, a wide milky ring under it and a plain disc in the middle.
LAMP_SVGS.hue_being = (c) => {
  const f = HUE_FINISH[hueFinishOf("hue_being", c.shade)];
  const band = (y0, y1, rx, ry) => `M${48 - rx} ${y0} A${rx} ${ry} 0 0 1 ${48 + rx} ${y0} V${y1} A${rx} ${ry} 0 0 1 ${48 - rx} ${y1} Z`;
  return `<defs>${lpHueBody("hyM", f)}
<radialGradient id="lp-hyH" cx=".5" cy=".5" r=".5"><stop offset=".35" class="lp-stop" stop-opacity=".85"/><stop offset=".7" class="lp-stop" stop-opacity=".22"/><stop offset="1" class="lp-stop" stop-opacity="0"/></radialGradient>
<radialGradient id="lp-hyF" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#fff"/><stop offset=".8" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity=".15"/></radialGradient>
<linearGradient id="lp-hyL" x1="0" x2="1"><stop offset="0" class="lp-stop"/><stop offset=".45" stop-color="#fff"/><stop offset="1" class="lp-stop"/></linearGradient></defs>
<ellipse class="lp-halo" cx="48" cy="34" rx="48" ry="34" fill="url(#lp-hyH)"/>
<ellipse class="lp-wash" cx="48" cy="60" rx="46" ry="40" fill="url(#lp-hyH)"/>
<ellipse cx="48" cy="26" rx="33" ry="8.6" fill="#1b1f24" opacity=".35"/>
<path d="${band(29, 36, 41.4, 14.2)}" fill="url(#lp-hyM)" stroke="${f[3]}" stroke-width=".4"/>
<path d="${band(34.2, 40, 39.6, 13.6)}" fill="url(#lp-hyL)"/>
<path d="${band(38.8, 43.6, 42, 14.4)}" fill="url(#lp-hyM)" stroke="${f[3]}" stroke-width=".4"/>
<ellipse cx="48" cy="43.6" rx="42" ry="14.4" fill="url(#lp-hyM)" stroke="${f[3]}" stroke-width=".5"/>
<ellipse class="lp-lit" cx="48" cy="43.9" rx="39" ry="12.8"/><ellipse cx="48" cy="43.9" rx="39" ry="12.8" fill="url(#lp-hyF)"/>
<ellipse cx="48" cy="44.6" rx="22.6" ry="7" fill="#000" opacity=".12"/>
<ellipse cx="48" cy="44" rx="22" ry="6.7" fill="url(#lp-hyM)" stroke="${f[3]}" stroke-opacity=".6" stroke-width=".4"/>`;
};
// LED candles (#179): pillars of wax with a flame tip that moves in the hollow
// of their top, one or a group of several heights. Lit, the wax glows from the
// top down; off, the tip is a bit of pale plastic.
const candleTone = (hex, by) => {
  const [r, g, b] = lampColorOf(hex);
  return `rgb(${[r, g, b].map((v) => Math.round(by < 0 ? v * (1 + by) : v + (255 - v) * by)).join(",")})`;
};
const candleHex = (color, first) => CANDLE_COLORS[color] || (lampColorOf(color) ? `#${lampColorOf(color).map((v) => v.toString(16).padStart(2, "0")).join("")}` : CANDLE_COLORS[first]);
// The flame, its foot at x, y and h high; each keeps its own time.
const candleFlame = (x, y, h, i) => { const w = h * .3; return `<g transform="translate(${x} ${y.toFixed(1)})"><g class="cdl-f" style="--d:-${(i * .73).toFixed(2)}s"><path class="cdl-tip" d="M0 0 C${(-w * 1.25).toFixed(1)} 0 ${(-w * 1.15).toFixed(1)} ${(-h * .42).toFixed(1)} 0 ${-h} C${(w * 1.15).toFixed(1)} ${(-h * .42).toFixed(1)} ${(w * 1.25).toFixed(1)} 0 0 0 Z"/><path class="cdl-core" d="M0 ${(-h * .05).toFixed(1)} C${(-w * .75).toFixed(1)} ${(-h * .06).toFixed(1)} ${(-w * .6).toFixed(1)} ${(-h * .3).toFixed(1)} 0 ${(-h * .6).toFixed(1)} C${(w * .6).toFixed(1)} ${(-h * .3).toFixed(1)} ${(w * .75).toFixed(1)} ${(-h * .06).toFixed(1)} 0 ${(-h * .05).toFixed(1)} Z"/></g></g>`; };
const candleDefs = (col) => `<defs>${lpHalo("cdH")}<linearGradient id="lp-cdB" x1="0" x2="1"><stop offset="0" stop-color="${candleTone(col, -.2)}"/><stop offset=".28" stop-color="${candleTone(col, .3)}"/><stop offset=".62" stop-color="${col}"/><stop offset="1" stop-color="${candleTone(col, -.3)}"/></linearGradient>
<linearGradient id="lp-cdW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="lp-stop" stop-opacity=".95"/><stop offset=".75" class="lp-stop" stop-opacity="0"/></linearGradient></defs>`;
LAMP_SVGS.candle = (c) => {
  const col = candleHex(c.candle, "ivory"), n = LAMP_SPOTS.includes(c.spots) ? c.spots : 1;
  const set = [[[48, 91, 19, 50]], [[34, 87, 15, 56], [64, 93, 15, 36]], [[50, 83, 13.5, 60], [27, 90, 13.5, 43], [67, 94, 13.5, 28]],
    [[37, 81, 11.5, 62], [62, 83, 11.5, 50], [24, 93, 11.5, 37], [52, 95, 11.5, 26]], [[48, 80, 10.5, 58], [26, 83, 10.5, 50], [70, 83, 10.5, 45], [37, 94, 10.5, 33], [60, 95, 10.5, 24]]][n - 1];
  return candleDefs(col) + set.map(([x, y, r, h], i) => {
    const ry = r * .3, top = y - h, fh = Math.max(11, r * .95), side = `M${x - r} ${top} V${y} A${r} ${ry} 0 0 0 ${x + r} ${y} V${top} Z`;
    return `<ellipse cx="${x + 1.5}" cy="${y + ry * .5}" rx="${r * 1.18}" ry="${ry * 1.05}" fill="#000" opacity=".16"/><ellipse class="lp-wash" cx="${x}" cy="${y + ry * .4}" rx="${r * 1.9}" ry="${ry * 1.7}" fill="url(#lp-cdH)"/>
<path d="${side}" fill="url(#lp-cdB)"/><g class="cdl-g" style="--d:-${(i * .73).toFixed(2)}s"><path class="lp-halo" d="${side}" fill="url(#lp-cdW)"/></g>
<ellipse cx="${x}" cy="${top}" rx="${r}" ry="${ry}" fill="${candleTone(col, .38)}"/><ellipse cx="${x}" cy="${top + ry * .12}" rx="${r * .8}" ry="${ry * .74}" fill="${candleTone(col, -.16)}"/><ellipse class="lp-halo" cx="${x}" cy="${top + ry * .12}" rx="${r * .8}" ry="${ry * .74}" fill="var(--lc)"/>
<g class="cdl-g" style="--d:-${(i * .73).toFixed(2)}s"><circle class="lp-beam" cx="${x}" cy="${top - fh * .4}" r="${(r * 1.05 + 9).toFixed(1)}" fill="url(#lp-cdH)"/></g>${candleFlame(x, top + ry * .45, fh, i)}`;
  }).join("");
};
// LED tealights: a small low cup, its wax and the same moving tip.
LAMP_SVGS.tealight = (c) => {
  const col = candleHex(c.candle, "white"), n = LAMP_SPOTS.includes(c.spots) ? c.spots : 1;
  const set = [[[48, 80, 25]], [[29, 74, 18], [66, 86, 18]], [[29, 72, 16.5], [68, 72, 16.5], [48, 90, 16.5]], [[29, 66, 15], [67, 66, 15], [29, 90, 15], [67, 90, 15]], [[24, 62, 13], [72, 62, 13], [48, 76, 13], [24, 91, 13], [72, 91, 13]]][n - 1];
  return candleDefs(col) + set.map(([x, y, r], i) => {
    const ry = r * .34, h = r * .62, top = y - h, b = r * .92, fh = r * .82;
    const cup = `M${x - r} ${top.toFixed(1)} L${(x - b).toFixed(1)} ${y} A${b.toFixed(1)} ${(ry * .92).toFixed(1)} 0 0 0 ${(x + b).toFixed(1)} ${y} L${x + r} ${top.toFixed(1)} Z`;
    return `<ellipse cx="${x + 1.5}" cy="${(y + ry * .5).toFixed(1)}" rx="${(r * 1.12).toFixed(1)}" ry="${ry.toFixed(1)}" fill="#000" opacity=".16"/><ellipse class="lp-wash" cx="${x}" cy="${(y + ry * .3).toFixed(1)}" rx="${(r * 1.75).toFixed(1)}" ry="${(ry * 1.9).toFixed(1)}" fill="url(#lp-cdH)"/>
<path d="${cup}" fill="url(#lp-cdB)" stroke="${candleTone(col, -.28)}" stroke-width=".5"/>
<ellipse cx="${x}" cy="${top.toFixed(1)}" rx="${r}" ry="${ry.toFixed(1)}" fill="${candleTone(col, .45)}" stroke="${candleTone(col, -.22)}" stroke-width=".5"/><ellipse cx="${x}" cy="${(top + .6).toFixed(1)}" rx="${(r * .86).toFixed(1)}" ry="${(ry * .82).toFixed(1)}" fill="#efe6d2"/><ellipse class="lp-halo" cx="${x}" cy="${(top + .6).toFixed(1)}" rx="${(r * .86).toFixed(1)}" ry="${(ry * .82).toFixed(1)}" fill="var(--lc)"/>
<g class="cdl-g" style="--d:-${(i * .73).toFixed(2)}s"><circle class="lp-beam" cx="${x}" cy="${(top - fh * .4).toFixed(1)}" r="${(r * 1.05 + 5).toFixed(1)}" fill="url(#lp-cdH)"/></g>${candleFlame(x, top + ry * .3, fh, i)}`;
  }).join("");
};
// A star projector (#181), after Govee's: a tilted head in a yoke on a round
// foot, its nebula and its stars on the ceiling. A lamp in one colour gives
// shades of it, an effect several colours that take turns.
const rgbHsl = (rgb) => {
  const [r, g, b] = rgb.map((v) => v / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo, l = (hi + lo) / 2;
  const h = !d ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
};
const STAR_BLUE = [70, 120, 255];
// The colours of the clouds: three for the first layer, three for the second.
function nebulaColors(rgb, fx) {
  const own = rgb && rgb !== LAMP_WARM ? rgb : STAR_BLUE;
  let [h, sat] = rgbHsl(own);
  const white = sat < .2;
  if (white && fx) { [h, sat] = rgbHsl(STAR_BLUE); }
  const at = (deg, l, k = 1) => `hsl(${Math.round((h + deg + 360) % 360)} ${Math.round((white && !fx ? sat * .6 : Math.max(.7, sat)) * 100 * k)}% ${l}%)`;
  return fx ? [[at(0, 55), at(-55, 52), at(70, 58)], [at(150, 52), at(95, 55), at(-90, 56)]]
    : [[at(0, 55), at(-16, 48), at(14, 60)], [at(8, 52), at(-22, 58), at(0, 66)]];
}
// The wisps of a cloud, always the same ones: [x, y, rx, ry, turn, colour];
// an aurora's are long and all lean the same way.
const nebulaOf = (aurora) => [0, 1].map((layer) => {
  let n = 7 + layer * 58;
  const rnd = () => { n = (n * 16807) % 2147483647; return (n % 10000) / 10000; };
  for (let i = 0; i < 9; i++) rnd();
  const wisp = (rx, ry, spread) => { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * spread, x = 48 + Math.cos(a) * d * 58, y = 14 + Math.sin(a) * d * 27, k = .6 + rnd() * .8, h = .6 + rnd() * .8, turn = rnd();
    return (aurora ? [x, y, rx * k * 1.7, ry * h * .8, -58 + (x - 48) * .25 + turn * 14, Math.floor(rnd() * 3)] : [x, y, rx * k, ry * h, (x - 48) * .4 - 22 + turn * 40, Math.floor(rnd() * 3)]).map((v) => +v.toFixed(1)); };
  return { clouds: Array.from({ length: 9 }, () => wisp(20, 12, .8)), wisps: Array.from({ length: 34 }, () => wisp(10, 3.8, .92)), sparks: Array.from({ length: 13 }, () => wisp(8, 2.6, .7)) };
});
const NEBULA = nebulaOf(false);
const AURORA = nebulaOf(true);
const STARS = Array.from({ length: 36 }, (_, i) => { const a = i * 2.39996, d = Math.sqrt((i + .6) / 36); return [48 + Math.cos(a) * d * 54, 15 + Math.sin(a) * d * 27, [.75, .45, .6, .4][i % 4]].map((v) => +v.toFixed(1)); });
// Each body in the pixels of the photo it was drawn from, `at` sets it on the
// table; `lens` is where its light comes from and `fan` what it covers above.
const gxGrille = (cx, cy, xs, ys) => xs.map((x) => ys.map((y) => (Math.abs(x) === xs[xs.length - 1] && y ? "" : `<circle cx="${cx + x + (y ? 5 : 0)}" cy="${cy + y}" r="1.8" fill="#51607a"/>`)).join("")).join("");
const STAR_BODIES = {
  // Govee H6095.
  star_projector: { lens: [44.5, 58.3, 4.2], fan: [2, 94], shadow: [43, 14], at: "translate(-7.4 9.8) scale(.111)", svg: (m, rim) => `
<path d="M545 560 C590 640 560 745 450 768" fill="none" stroke="${m[5]}" stroke-width="17"/>
<path d="M334 785 V800 A116 18 0 0 0 566 800 V785 Z" fill="${m[2]}"/><ellipse cx="450" cy="785" rx="116" ry="18" fill="url(#gx-f)"/>
<path d="M352 498 C338 530 325 560 322 600 C322 640 345 680 368 728 C376 746 400 752 440 754 L500 750 C522 748 536 726 548 700 C566 660 582 622 588 566 Z" fill="url(#gx-l)"/>
<path d="M396 418 C372 440 356 480 345 518 C390 560 430 612 500 634 C545 646 576 636 582 622 C590 590 592 560 588 536 C584 506 560 484 540 462 C520 440 494 416 470 406 C440 396 414 402 396 418 Z" fill="url(#gx-b)"/>
<path class="gx-on" d="M345 518 C356 480 372 440 396 418 C414 402 440 396 470 406 C494 416 520 440 540 462 C560 484 584 506 588 536 C592 560 590 590 582 622" fill="none" stroke="${rim}" stroke-width="5" opacity=".9"/>
<path d="M402 428 C408 408 446 402 474 414 C502 428 526 456 552 484 C572 504 584 528 574 546 C560 560 520 556 494 538 C462 514 434 494 414 468 C402 452 398 440 402 428 Z" fill="${m[5]}"/>
<path d="M407 430 C414 412 446 408 472 419 C498 432 522 460 547 487 C566 508 576 527 568 540 C556 552 522 549 498 532 C466 508 438 489 419 464 C408 450 404 439 407 430 Z" fill="url(#gx-f)"/>
<g transform="rotate(20 464 440)"><ellipse cx="464" cy="440" rx="47" ry="25" fill="${m[5]}" stroke="${m[0]}" stroke-width="3"/><ellipse cx="464" cy="441" rx="40" ry="20" fill="#26313f"/><ellipse cx="458" cy="437" rx="17" ry="8" fill="#5a6d86" opacity=".7"/><ellipse class="gx-on" cx="464" cy="441" rx="40" ry="20" fill="url(#gx-lens)"/></g>
<g transform="rotate(20 515 508)"><ellipse cx="515" cy="508" rx="36" ry="19" fill="${m[5]}"/><ellipse cx="515" cy="509" rx="32" ry="16" fill="#1a2230"/>${gxGrille(515, 509, [-20, -10, 0, 10, 20], [-7, 0, 7])}</g>
<ellipse cx="545" cy="542" rx="5" ry="3" fill="${m[0]}" opacity=".7"/>
<path d="M360 582 C346 640 352 730 450 770" fill="none" stroke="${m[5]}" stroke-width="25" stroke-linecap="round"/><path d="M360 582 C346 640 352 730 450 768" fill="none" stroke="${m[4]}" stroke-width="18" stroke-linecap="round"/><path d="M355 590 C344 644 354 716 430 754" fill="none" stroke="${m[0]}" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>
<circle cx="360" cy="580" r="10" fill="${m[3]}" stroke="${m[0]}" stroke-width="2"/>` },
  // Govee H6093: a ball cut flat, between two arms.
  star_ball: { lens: [42.5, 63.4, 5.2], fan: [2, 92], shadow: [46.5, 15.5], aurora: true, at: "translate(18 51) scale(.134)", svg: (m, rim) => `
<path d="M103 205 H145 V312 H103 Z" fill="${m[5]}"/><path d="M103 205 H118 V335 H103 Z" fill="${m[4]}"/>
<path d="M97 337 V346 A110 33 0 0 0 317 346 V337 Z" fill="${m[2]}"/><ellipse cx="207" cy="337" rx="110" ry="33" fill="url(#gx-f)"/><ellipse cx="215" cy="327" rx="72" ry="17" fill="#000" opacity=".3"/>
<path d="M236 48 C288 62 314 112 312 170 C308 236 268 284 216 284 C164 284 112 250 101 200 Z" fill="url(#gx-ball)"/>
<g transform="rotate(-48 167 126)"><ellipse cx="167" cy="126" rx="103" ry="56" fill="${m[2]}"/><ellipse cx="167" cy="123" rx="100" ry="53" fill="url(#gx-b)"/><ellipse class="gx-on" cx="167" cy="123" rx="101" ry="54" fill="none" stroke="${rim}" stroke-width="4" opacity=".9"/></g>
<g transform="rotate(-48 181 93)"><ellipse cx="181" cy="93" rx="47" ry="38" fill="${m[5]}" stroke="${m[0]}" stroke-width="2.5"/><ellipse cx="181" cy="93" rx="41" ry="32" fill="#22303f"/><ellipse cx="172" cy="84" rx="18" ry="11" fill="#6b80a0" opacity=".6"/><ellipse class="gx-on" cx="181" cy="93" rx="41" ry="32" fill="url(#gx-lens)"/></g>
<g transform="rotate(-48 146 163)"><ellipse cx="146" cy="163" rx="22" ry="17" fill="${m[5]}"/><ellipse cx="146" cy="163" rx="19" ry="14" fill="#7d858e"/></g>
<path d="M281 200 C281 172 312 168 312 196 V346 L281 357 Z" fill="${m[3]}" stroke="${m[5]}" stroke-width="2"/><path d="M287 212 V351 M293 212 V349 M299 212 V347 M305 212 V345" stroke="${m[0]}" stroke-width="1.6" opacity=".55"/><circle cx="297" cy="191" r="9" fill="${m[5]}" stroke="${m[0]}" stroke-width="2"/>` },
  // The drum of Tuya's and BlissLights' projectors, standing on its edge.
  star_drum: { lens: [51.5, 77, 5], fan: [26, 100], shadow: [39.5, 17], at: "translate(11.2 57.4) scale(.143)", svg: (m, rim) => `
<path d="M128 270 H262 L274 292 H122 Z" fill="${m[5]}"/>
<path d="M160 21 H232 C286 26 319 84 319 152 C319 222 286 280 232 284 H160 Z" fill="url(#gx-drum)"/>
<path class="gx-on" d="M160 21 H232 C286 26 319 84 319 152" fill="none" stroke="${rim}" stroke-width="4" opacity=".9"/>
<path d="M240 44 L270 50 L284 82 L252 80 Z" fill="#0d1218" stroke="${m[5]}" stroke-width="3"/><circle cx="263" cy="65" r="9" fill="#3a4758"/><circle class="gx-on" cx="263" cy="65" r="8" fill="#7dffb0"/>
<ellipse cx="280" cy="132" rx="33" ry="42" fill="#0d1218" stroke="${m[5]}" stroke-width="3"/><ellipse cx="276" cy="132" rx="26" ry="34" fill="url(#gx-glass)"/><ellipse class="gx-on" cx="276" cy="132" rx="26" ry="34" fill="url(#gx-lens)"/>
<g transform="rotate(4 153 152)"><ellipse cx="153" cy="152" rx="85" ry="131" fill="${m[0]}"/><ellipse cx="151" cy="152" rx="82" ry="128" fill="url(#gx-face)"/></g>
<ellipse cx="146" cy="153" rx="46" ry="74" fill="none" stroke="${m[0]}" stroke-width="5"/><ellipse class="gx-on" cx="146" cy="153" rx="46" ry="74" fill="none" stroke="${rim}" stroke-width="5"/><ellipse cx="146" cy="155" rx="13" ry="21" fill="${m[3]}" stroke="${m[0]}" stroke-width="3"/>` },
  // The astronaut: the light comes out of its visor.
  star_astronaut: { lens: [44.5, 61.2, 3.4], fan: [26, 100], shadow: [40, 13], front: true, at: "translate(.8 49.8) scale(.141)", svg: (m, rim) => `
<path d="M198 334 C205 312 240 306 275 306 C320 306 350 314 354 334 C352 350 312 356 276 356 C236 356 200 350 198 334 Z" fill="#8c9298"/><path d="M198 334 C205 312 240 306 275 306 C320 306 350 314 354 334 C340 344 312 346 276 346 C236 346 212 344 198 334 Z" fill="#b4babf"/><ellipse cx="226" cy="329" rx="10" ry="4" fill="#8c9298"/><ellipse cx="333" cy="330" rx="8" ry="3.4" fill="#8c9298"/>
<path d="M186 74 C160 104 172 150 200 196" fill="none" stroke="#aeb6bd" stroke-width="9" stroke-linecap="round"/><path d="M186 74 C160 104 172 150 200 196" fill="none" stroke="#eef1f3" stroke-width="5" stroke-linecap="round"/>
<rect x="192" y="164" width="40" height="86" rx="9" fill="#cfd5da" stroke="#aeb6bd" stroke-width="2"/>
<path d="M232 236 H274 L270 318 H226 C224 300 230 270 232 236 Z" fill="url(#gx-suit)"/><path d="M280 236 H322 C326 268 330 296 330 318 H284 Z" fill="url(#gx-suit)"/>
<path d="M222 304 H272 V322 H218 C216 314 218 308 222 304 Z M282 304 H330 C336 310 337 316 336 322 H282 Z" fill="#f7f9fa" stroke="#b9c1c8" stroke-width="2"/><rect x="236" y="266" width="24" height="20" rx="4" fill="#d9b25f"/><rect x="298" y="266" width="24" height="20" rx="4" fill="#d9b25f"/>
<path d="M222 160 C240 146 306 146 322 160 C330 190 332 222 326 250 C300 260 248 260 226 250 C218 220 216 190 222 160 Z" fill="url(#gx-suit)" stroke="#b9c1c8" stroke-width="1.6"/>
<rect x="258" y="184" width="50" height="32" rx="4" fill="#e4e8eb" stroke="#aeb6bd" stroke-width="2"/><path d="M264 192 H284 M264 200 H278 M264 208 H290" stroke="#98a2ab" stroke-width="3"/><circle cx="299" cy="194" r="3.6" fill="#e05656"/><circle cx="299" cy="206" r="3.6" fill="#4b8fe0"/>
<path d="M230 166 C212 178 206 206 210 232" fill="none" stroke="#b9c1c8" stroke-width="29" stroke-linecap="round"/><path d="M230 166 C212 178 206 206 210 232" fill="none" stroke="#f3f5f7" stroke-width="25" stroke-linecap="round"/><path d="M199 216 L222 212" stroke="#d9b25f" stroke-width="7"/>
<path d="M318 168 C340 184 352 172 353 146" fill="none" stroke="#b9c1c8" stroke-width="27" stroke-linecap="round"/><path d="M318 168 C340 184 352 172 353 146" fill="none" stroke="#f3f5f7" stroke-width="23" stroke-linecap="round"/>
<circle cx="268" cy="78" r="76" fill="url(#gx-helm)" stroke="#b9c1c8" stroke-width="1.6"/>
<g transform="rotate(-12 200 62)"><rect x="180" y="34" width="38" height="58" rx="10" fill="#f0f3f5" stroke="#aeb6bd" stroke-width="2.4"/><circle cx="190" cy="44" r="2.6" fill="#98a2ab"/><circle cx="208" cy="44" r="2.6" fill="#98a2ab"/><circle cx="190" cy="82" r="2.6" fill="#98a2ab"/><circle cx="208" cy="82" r="2.6" fill="#98a2ab"/></g>
<g transform="rotate(8 298 80)"><ellipse cx="297" cy="80" rx="56" ry="52" fill="#dfe4e8" stroke="#aeb6bd" stroke-width="2"/><ellipse cx="300" cy="80" rx="49" ry="45" fill="url(#gx-visor)"/><path d="M268 58 C278 44 300 40 316 46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/><ellipse class="gx-on" cx="306" cy="76" rx="29" ry="27" fill="url(#gx-lens)"/></g>
<path class="gx-on" d="M208 34 C236 0 292 -10 328 32" fill="none" stroke="${rim}" stroke-width="4" opacity=".9"/>` },
};
function starSvg(layout, c) {
  const b = STAR_BODIES[layout], w = hueFinishOf(layout, c.shade) === "white";
  const m = w ? ["#ffffff", "#dfe4e9", "#a9b2bb", "#c6cdd4", "#eef1f4", "#8d97a1"] : ["#5a626c", "#30363d", "#14171b", "#1f2328", "#3d444c", "#0b0d0f"];
  const fx = !!c.fx, cols = nebulaColors(c.rgb, fx), sky = b.aurora ? AURORA : NEBULA, main = cols[0][0], light = cols[0][2];
  const soft = (id, col, a) => `<radialGradient id="gx-${id}"><stop offset="0" stop-color="${col}" stop-opacity="${a}"/><stop offset=".45" stop-color="${col}" stop-opacity="${(a * .62).toFixed(2)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
  const lin = (id, set, to = 'x1="0" y1="0" x2="1" y2="1"') => `<linearGradient id="gx-${id}" ${to}>${set.map((col, i) => `<stop offset="${(i / (set.length - 1)).toFixed(2)}" stop-color="${col}"/>`).join("")}</linearGradient>`;
  const el = (p, id) => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[3]}" transform="rotate(${p[4]} ${p[0]} ${p[1]})" fill="url(#gx-${id})"/>`;
  const layer = (i) => `<g class="gx-n gx-n${i}"><g class="gx-d">${sky[i].clouds.map((p) => el(p, `c${i}${p[5]}`)).join("")}${sky[i].wisps.map((p) => el(p, `w${i}${p[5]}`)).join("")}${sky[i].sparks.map((p) => el(p, "s")).join("")}</g></g>`;
  // Its light: a soft cone and four rays, from the lens to the ceiling.
  const [lx, ly, lr] = b.lens, [f0, f1] = b.fan, span = f1 - f0;
  const ray = (a0, a1) => `M${(lx + lr * (a0 * 2 - 1)).toFixed(1)} ${ly} L${(f0 + span * a0).toFixed(1)} 2 L${(f0 + span * a1).toFixed(1)} 2 L${(lx + lr * (a1 * 2 - 1)).toFixed(1)} ${ly} Z`;
  const rays = `<g class="gx-rays"><path d="${ray(0, 1)}" fill="url(#gx-ray)" opacity=".38"/><path d="${ray(.04, .17)} ${ray(.29, .39)} ${ray(.53, .66)} ${ray(.8, .93)}" fill="url(#gx-ray)" opacity=".7"/></g>`;
  const body = `<ellipse cx="${b.shadow[0]}" cy="98.8" rx="${b.shadow[1]}" ry="1.9" fill="#000" opacity=".25"/><g transform="${b.at}">${b.svg(m, light)}</g>`;
  return `<defs>${cols.map((set, i) => set.map((col, j) => soft(`c${i}${j}`, col, .78) + soft(`w${i}${j}`, col, .8)).join("")).join("")}${soft("s", "#fff", .62)}
<linearGradient id="gx-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b22"/><stop offset=".34" stop-color="#0c1233"/><stop offset=".9" stop-color="#141b40"/></linearGradient><radialGradient id="gx-wall" cx=".5" cy=".2" r=".85"><stop offset="0" stop-color="${main}" stop-opacity=".55"/><stop offset=".6" stop-color="${main}" stop-opacity=".28"/><stop offset="1" stop-color="${main}" stop-opacity=".08"/></radialGradient>
<linearGradient id="gx-ray" gradientUnits="userSpaceOnUse" x1="${lx}" y1="${ly}" x2="${lx}" y2="8">${b.front ? `<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".07"` : `<stop offset="0"`} stop-color="#fff" stop-opacity=".9"/><stop offset=".22" stop-color="${light}" stop-opacity=".62"/><stop offset="1" stop-color="${main}" stop-opacity="0"/></linearGradient>
${lin("b", [m[2], m[0], m[1], m[2]], 'x1="0" y1=".2" x2="1" y2=".5"')}${lin("l", [m[2], m[4], m[3], m[2]], 'x1="0" y1="0" x2="1" y2=".25"')}${lin("f", [m[4], m[3]])}${lin("drum", [m[1], m[4], m[2]], 'x1="0" y1="0" x2="1" y2=".6"')}${lin("face", [m[4], m[1], m[3]])}${lin("suit", ["#ffffff", "#eceff2", "#c3cad0"])}
<radialGradient id="gx-ball" cx=".62" cy=".3" r=".8"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></radialGradient><radialGradient id="gx-helm" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e9edf0"/><stop offset="1" stop-color="#b3bbc2"/></radialGradient><radialGradient id="gx-visor" cx=".6" cy=".4" r=".8"><stop offset="0" stop-color="#39424d"/><stop offset=".6" stop-color="#12161b"/><stop offset="1" stop-color="#050607"/></radialGradient><radialGradient id="gx-glass" cx=".4" cy=".35"><stop offset="0" stop-color="#eef3f7"/><stop offset=".6" stop-color="#8794a1"/><stop offset="1" stop-color="#39434e"/></radialGradient>
<radialGradient id="gx-lens" cx=".45" cy=".5"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="${light}"/><stop offset="1" stop-color="${main}"/></radialGradient></defs>
<g class="gx-room"><rect y="-6" width="96" height="108" fill="url(#gx-room)"/><rect y="-6" width="96" height="108" fill="url(#gx-wall)"/><path d="M0 91 H96 V102 H0 Z" fill="#060919" opacity=".6"/><path d="M0 91 H96" stroke="${light}" stroke-width=".5" opacity=".45"/></g>
<g class="gx-sky" style="--gx:${c.pace || 1}">${layer(0)}${layer(1)}<g class="gx-d gx-stars">${c.laser === false ? "" : STARS.map(([x, y, r], i) => `<circle class="lp-tw" cx="${x}" cy="${y}" r="${r}" fill="${i % 5 === 2 ? "#a8ffc4" : "#fff"}"/>`).join("")}</g></g>
${b.front ? body + rays : rays + body}`;
}
LAMP_SVGS.star_projector = (c) => starSvg("star_projector", c);
LAMP_SVGS.star_ball = (c) => starSvg("star_ball", c);
LAMP_SVGS.star_drum = (c) => starSvg("star_drum", c);
LAMP_SVGS.star_astronaut = (c) => starSvg("star_astronaut", c);
function lampHtml(cls, c) {
  const layout = LAMP_LAYOUTS.includes(c.layout) ? c.layout : "bulb";
  const flags = ["lp", `lp-l-${layout}`, `lp-m-${c.mode || "unav"}`, c.fx ? "lp-fx" : "", c.motion ? "lp-motion" : "", c.music ? "lp-music" : ""].filter(Boolean).join(" ");
  const rgb = Array.isArray(c.rgb) ? c.rgb : LAMP_WARM;
  // Dimmed down to a quarter, never out: a lamp at 1 % is still a lit lamp.
  const level = c.pct === null || c.pct === undefined ? 1 : 0.25 + 0.75 * Math.min(100, Math.max(0, c.pct)) / 100;
  return `
        <div class="machine ${cls} ${flags}" style="--lc:rgb(${rgb.join(",")});--lb:${level.toFixed(2)}"><svg class="lp-svg${STAR_LAYOUTS.includes(layout) ? " gx-svg" : ""}" viewBox="0 -6 96 108">${LAMP_SVGS[layout](c)}</svg></div>`;
}

