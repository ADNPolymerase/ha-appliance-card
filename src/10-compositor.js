// Movements the browser's compositor plays alone (#170). A loop that runs a
// dash (stroke-dashoffset), or any loop written in SMIL, is drawn again by the
// page 60 times a second; the same movement made of transform and opacity only
// is not. So once a drawing is in place its loops are handed over, each one
// read from the drawing itself: what cannot be said that way keeps playing as
// it was written.

// A SMIL time, in ms; null when it is not a plain one.
function smilMs(v) {
  const m = /^\s*(-?[\d.]+)\s*(ms|s)?\s*$/.exec(String(v));
  return m ? Number(m[1]) * (m[2] === "ms" ? 1 : 1000) : null;
}
const smilList = (v) => String(v || "").split(";").map((x) => x.trim()).filter((x) => x !== "");
// The keyframes of a SMIL loop, from its attributes (get) and those of what it
// moves (base): { frames, duration, delay }, or null.
function smilFrames(get, base, matrix = "") {
  const name = get("attributeName"), type = get("type") || "translate";
  const duration = smilMs(get("dur")), delay = get("begin") ? smilMs(get("begin")) : 0;
  if (get("repeatCount") !== "indefinite" || !duration || delay === null || get("additive") || get("accumulate") || get("by")) return null;
  const vals = get("values") ? smilList(get("values")) : [get("from"), get("to")];
  if (vals.length < 2 || vals.some((v) => !v)) return null;
  const transform = name === "transform", shift = { cx: "X", x: "X", cy: "Y", y: "Y" }[name];
  const fade = name === "opacity" || name === "stroke-opacity";
  if (!transform && !shift && !fade) return null;
  const props = vals.map((v) => {
    const n = v.split(/[\s,]+/).map(Number);
    if (n.some((x) => !Number.isFinite(x))) return null;
    if (fade) return { opacity: n[0] };
    if (shift) {
      const b = base(name);
      return n.length > 1 || !Number.isFinite(b) ? null : { transform: `${matrix}translate${shift}(${+(n[0] - b).toFixed(4)}px)` };
    }
    const [a, b = type === "scale" ? a : 0, c] = n;
    if (type === "translate") return { transform: `translate(${a}px, ${b}px)` };
    if (type === "scale") return { transform: `scale(${a}, ${b})` };
    if (type !== "rotate") return null;
    return { transform: n.length > 2 ? `translate(${b}px, ${c}px) rotate(${a}deg) translate(${-b}px, ${-c}px)` : `rotate(${a}deg)` };
  });
  return props.some((p) => !p) ? null : smilTimed(get, props, duration, delay);
}
// What each value of a loop shows, put on its clock.
function smilTimed(get, props, duration, delay) {
  const mode = get("calcMode") || "linear", step = mode === "discrete", last = props.length - 1;
  if (!["linear", "discrete", "spline"].includes(mode)) return null;
  const times = get("keyTimes") ? smilList(get("keyTimes")).map(Number) : props.map((_, i) => i / (step ? props.length : last));
  const eases = mode === "spline" ? smilList(get("keySplines")).map((s) => `cubic-bezier(${s.split(/[\s,]+/).join(", ")})`) : [];
  if (times.length !== props.length || times[0] !== 0 || times.some((x, i) => !(x >= 0 && x <= 1) || (i && x < times[i - 1]))) return null;
  if (mode === "spline" && eases.length !== last) return null;
  const frames = props.map((p, i) => ({ ...p, offset: times[i], easing: step ? "steps(1, end)" : eases[i] || "linear" }));
  // A value held to the end of the loop.
  if (times[last] < 1) frames.push({ ...props[last], offset: 1, easing: "linear" });
  return { frames, duration, delay };
}
// A shape that grows: drawn at its largest and scaled, a circle or an ellipse
// from its middle, a bar from its corner. nodes: what moves it, [name, get];
// { run, set }, the loop and the attributes to draw it with, or null.
const SMIL_SIZES = { circle: ["r"], ellipse: ["rx", "ry"], rect: ["width", "height", "x", "y"] };
function smilSize(tag, nodes, base, matrix = "") {
  const first = nodes[0][1], v = {};
  for (const [name, get] of nodes) {
    // All of them on one clock.
    if (["dur", "begin", "keyTimes", "calcMode", "repeatCount", "keySplines"].some((k) => get(k) !== first(k)) || get("additive")) return null;
    v[name] = get("values") ? smilList(get("values")).map(Number) : [Number(get("from")), Number(get("to"))];
    if (v[name].some((x) => !Number.isFinite(x)) || v[name].length !== Object.values(v)[0].length) return null;
  }
  const duration = smilMs(first("dur")), delay = first("begin") ? smilMs(first("begin")) : 0;
  if (first("repeatCount") !== "indefinite" || !duration || delay === null) return null;
  const top = (k) => Math.max(...v[k]), part = (k, i) => (v[k] ? +(v[k][i] / top(k)).toFixed(4) : 1), set = {};
  for (const k of ["r", "rx", "ry", "width", "height"]) if (v[k]) { if (!(top(k) > 0)) return null; set[k] = top(k); }
  const at = (k, i) => (v[k] ? v[k][i] : base(k)), x0 = base("cx"), y0 = base("cy");
  if (tag === "rect") { set.x = 0; set.y = 0; }
  const props = Object.values(v)[0].map((_, i) => ({ transform: matrix + (tag === "rect"
    ? `translate(${at("x", i)}px, ${at("y", i)}px) scale(${part("width", i)}, ${part("height", i)})`
    : `translate(${x0}px, ${y0}px) scale(${tag === "circle" ? part("r", i) : `${part("rx", i)}, ${part("ry", i)}`}) translate(${-x0}px, ${-y0}px)`) }));
  const run = smilTimed(first, props, duration, delay);
  return run && { run, set };
}
// A running dash, as copies of the line shifted by a fraction of its pattern
// and shown one after the other, each fading into the next: { shifts, period,
// frames }, the offsets of the copies, the time of one pattern and what each
// copy plays. delta is what the dash runs in duration.
function dashFrames(dash, from, delta, duration) {
  const d = String(dash || "").split(/[\s,]+/).map(parseFloat).filter((x) => Number.isFinite(x));
  const span = d.reduce((a, x) => a + x, 0) * (d.length % 2 ? 2 : 1);
  if (!(span > 0) || !delta || !(duration > 0)) return null;
  const n = Math.min(8, Math.max(4, Math.round(span / 2.2))), way = delta < 0 ? -1 : 1;
  const shifts = [], frames = [];
  for (let i = 0; i < n; i++) {
    shifts.push(+(from + way * span * i / n).toFixed(3));
    frames.push(Array.from({ length: 2 * n + 1 }, (_, j) => {
      const far = Math.abs(j / 2 - i), gap = Math.min(far, n - far);
      // Halfway both copies show, a little over half each: no dip between them.
      return { offset: j / (2 * n), opacity: gap >= 1 ? 0 : gap ? 0.71 : 1 };
    }));
  }
  return { shifts, period: duration * span / Math.abs(delta), frames };
}
const DASH_TAGS = /^(path|line|polyline|polygon|circle|ellipse|rect)$/;
const DASH_LOOK = ["fill", "fillOpacity", "stroke", "strokeWidth", "strokeOpacity", "strokeLinecap", "strokeLinejoin", "strokeDasharray", "transform", "transformBox", "transformOrigin"];
// Puts the copies in the place of the line, which stays with them, hidden, so
// that what comes after it keeps its rank.
function runDash(el, run, at, loops) {
  const look = getComputedStyle(el), g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const keep = {};
  DASH_LOOK.forEach((k) => { keep[k] = look[k]; });
  g.style.opacity = look.opacity;
  const copies = run.shifts.map((shift) => {
    const c = el.cloneNode(false);
    c.removeAttribute("id");
    Object.assign(c.style, keep, { animation: "none", opacity: "0", strokeDashoffset: String(shift) });
    return c;
  });
  el.replaceWith(g);
  el.style.animation = "none";
  el.style.display = "none";
  g.append(el, ...copies);
  copies.forEach((c, i) => {
    const a = c.animate(run.frames[i], { duration: run.period, iterations: Infinity });
    a.startTime = at;
    loops.push(a);
  });
}
const SMIL_FIXED = "defs, clipPath, mask, pattern, linearGradient, radialGradient, symbol, marker, filter";
// Every SMIL loop under root, handed over at once so they stay in step. The
// animations made go into loops: unlike those of a stylesheet they outlive
// their element, and would keep the page busy once it is gone.
function composeSmil(root, loops) {
  if (typeof Element === "undefined" || !Element.prototype.animate || typeof document.timeline === "undefined") return;
  const now = document.timeline.currentTime;
  if (now === null) return;
  const shown = root.getClientRects().length > 0;
  const byEl = new Map();
  root.querySelectorAll("animate, animateTransform, animateMotion").forEach((n) => {
    const el = n.parentNode;
    if (!byEl.has(el)) byEl.set(el, []);
    byEl.get(el).push(n);
  });
  byEl.forEach((nodes, el) => {
    if (!el || !el.style || el.closest(SMIL_FIXED)) return;
    const svg = el.ownerSVGElement;
    const t0 = now - (svg && svg.getCurrentTime ? svg.getCurrentTime() * 1000 : 0);
    const names = nodes.map((n) => n.getAttribute("attributeName"));
    const css = typeof el.getAnimations === "function" ? el.getAnimations().length : 0;
    if (css || names.some((n) => !n)) return;
    const dash = names.length === 1 && names[0] === "stroke-dashoffset" && DASH_TAGS.test(el.localName) ? nodes[0] : null;
    if (dash) {
      const vals = dash.getAttribute("values") ? smilList(dash.getAttribute("values")) : [dash.getAttribute("from"), dash.getAttribute("to")];
      const dur = smilMs(dash.getAttribute("dur"));
      if (vals.length !== 2 || dash.getAttribute("repeatCount") !== "indefinite" || dash.getAttribute("begin") || dash.getAttribute("calcMode")) return;
      const from = Number(vals[0]), run = dashFrames(getComputedStyle(el).strokeDasharray, from, Number(vals[1]) - from, dur);
      if (run) { dash.remove(); runDash(el, run, t0, loops); }
      return;
    }
    // One thing at a time writes on transform, and all of the element's loops
    // go together or stay together.
    const place = ["transform", "x", "y", "cx", "cy"];
    if (new Set(names).size !== names.length) return;
    const sizes = SMIL_SIZES[el.localName] || [], grows = names.some((n) => sizes.includes(n) && n !== "x" && n !== "y");
    const size = nodes.filter((_, i) => grows && sizes.includes(names[i])), rest = nodes.filter((n) => !size.includes(n));
    if (rest.filter((n) => place.includes(n.getAttribute("attributeName"))).length + (grows ? 1 : 0) > 1) return;
    const list = names.some((n) => n !== "transform" && n !== "opacity") && el.transform ? el.transform.baseVal : null;
    const m = list && list.numberOfItems ? list.consolidate().matrix : null;
    const matrix = m ? `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map((v) => +v.toFixed(5)).join(", ")}) ` : "";
    const base = (k) => Number(el.getAttribute(k) || 0), read = (n) => (k) => n.getAttribute(k);
    const runs = rest.map((n) => smilFrames(read(n), base, matrix));
    const grown = grows ? smilSize(el.localName, size.map((n) => [n.getAttribute("attributeName"), read(n)]), base, matrix) : null;
    if (runs.some((r) => !r) || (grows && !grown)) return;
    if (grown) {
      Object.keys(grown.set).forEach((k) => el.setAttribute(k, grown.set[k]));
      runs.push(grown.run);
    }
    nodes.forEach((n) => n.remove());
    runs.forEach((run) => {
      // Before its begin nothing moves yet, as in SMIL.
      const a = el.animate(run.frames, { duration: run.duration, iterations: Infinity });
      a.startTime = t0 + run.delay;
      // In a part of the drawing that is not shown, held (holdHidden).
      if (shown && !el.getClientRects().length) a.pause();
      else loops.push(a);
    });
  });
}
// A dash run by the stylesheet, as it starts.
function composeDash(ev, loops) {
  const el = ev.target;
  if (holdHidden(ev)) return;
  if (!el || !DASH_TAGS.test(el.localName || "") || typeof el.getAnimations !== "function" || el.closest(SMIL_FIXED)) return;
  const all = el.getAnimations(), a = all[0];
  if (all.length !== 1 || !a.effect || a.playState !== "running") return;
  const t = a.effect.getTiming(), k = a.effect.getKeyframes();
  if (t.iterations !== Infinity || k.length !== 2 || !k[1].strokeDashoffset || !/^(normal|reverse)$/.test(t.direction)) return;
  if ([t.easing, k[0].easing].some((e) => e !== "linear")) return;
  if (k.some((f) => Object.keys(f).some((p) => !["strokeDashoffset", "offset", "computedOffset", "easing", "composite"].includes(p)))) return;
  const from = parseFloat(k[0].strokeDashoffset || el.getAttribute("stroke-dashoffset") || 0) || 0, to = parseFloat(k[1].strokeDashoffset);
  const back = t.direction === "reverse", run = dashFrames(getComputedStyle(el).strokeDasharray, back ? to : from, back ? from - to : to - from, t.duration);
  if (run) runDash(el, run, a.startTime + t.delay, loops);
}
// Chrome plays nothing on its own inside an SVG that is zoomed, and the card
// zooms a drawing that has to be larger or smaller than drawn (beside the text,
// in a narrow column, illustration_size). An animated SVG is taken out of that
// zoom and scaled back to the very same place.
function unzoomSvgs(m) {
  if (!m || typeof m.querySelectorAll !== "function" || typeof getComputedStyle !== "function") return;
  const z = m.currentCSSZoom || parseFloat(getComputedStyle(m).zoom) || 1;
  m.querySelectorAll("svg").forEach((svg) => {
    if (svg.ownerSVGElement || !svg.style || typeof svg.getAnimations !== "function") return;
    // Measured afresh, the width of the card may have changed.
    if (svg._hacUnzoomed) Object.assign(svg.style, { zoom: "", scale: "", translate: "", transformOrigin: "" });
    svg._hacUnzoomed = false;
    if (Math.abs(z - 1) < 0.001 || svg.getAnimations().length || !svg.getAnimations({ subtree: true }).length) return;
    const look = getComputedStyle(svg);
    // One that is laid out among others keeps its place there, and one with a
    // transform of its own keeps it.
    if (look.position !== "absolute" || look.transform !== "none" || look.scale !== "none" || look.translate !== "none") return;
    const was = svg.getBoundingClientRect();
    if (!was.width) return;
    Object.assign(svg.style, { zoom: String(1 / z), scale: String(z), transformOrigin: "0 0" });
    const now = svg.getBoundingClientRect();
    // Sized by its parent, it would come out another size: left as it was.
    if (Math.abs(now.width - was.width) > 0.5 || Math.abs(now.height - was.height) > 0.5) {
      Object.assign(svg.style, { zoom: "", scale: "", transformOrigin: "" });
      return;
    }
    svg.style.translate = `${+(was.left - now.left).toFixed(3)}px ${+(was.top - now.top).toFixed(3)}px`;
    // Turned with what holds it, it would land beside its place.
    const there = svg.getBoundingClientRect();
    svg._hacUnzoomed = Math.abs(there.left - was.left) < 0.5 && Math.abs(there.top - was.top) < 0.5;
    if (!svg._hacUnzoomed) Object.assign(svg.style, { zoom: "", scale: "", translate: "", transformOrigin: "" });
  });
}
// Chrome also keeps running, on the page's side, what moves in a part of a
// drawing that is not shown: held there.
function holdHidden(ev) {
  const el = ev.target, card = ev.currentTarget;
  if (!el || !el.ownerSVGElement || typeof el.getAnimations !== "function" || !card || !card.getClientRects().length) return false;
  if (el.getClientRects().length || el.closest(SMIL_FIXED)) return false;
  el.getAnimations().forEach((a) => a.pause());
  return true;
}
