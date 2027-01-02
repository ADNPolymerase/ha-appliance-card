// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The screen drawing and its CSS, loaded by the card the first time it shows one.
export default function defineDrawing(deps) {
// A page still running the card of an earlier release: an arrow to reload.
if (!deps || deps.__v !== "5.52.2") return { draw: () => '<div class="machine" style="display:flex;align-items:center;justify-content:center;font-size:28px;opacity:.5">\u21bb</div>', css: "" };
let { ARC_BUTTONS, ARC_COLORS, BATTERY_LAYOUTS, BBQ_LAYOUTS, BLANKET_COLORS, CABINET_COLORS, CAMERA_LAYOUTS, CANDLE_COLORS, CHARGER_MODES, CO2_ALERT, CO2_COLORS, CO2_WARN, CONVECTOR_LAYOUTS, DIFFUSER_LAYOUTS, DOOR_TRANS_S, EV_FLOW_DEFAULT, FT_FLAVORS, FW_LIGHTS, GAS_COLORS, HRV_LAYOUTS, LAMP_LAYOUTS, LAMP_SPOTS, LAMP_WARM, LAPTOP_COLORS, MAILBOX_LAYOUTS, MAILBOX_MAX_LETTERS, MB3_PAL, MOWER_COLORS, MW_DISHES, NETATMO_COLORS, NET_LAYOUTS, OVEN_DISHES, RACK_TRANS_S, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_LAYOUTS, SCREEN_LAYOUTS, SCREEN_LIT, SCREEN_TABLETS, SHADE_COLORS, SHELTER_COLORS, SOFA_COLORS, SOLAR_LAYOUTS, STAIR_MATERIALS, STAR_LAYOUTS, T, TANK_COLORS, TOASTER_LAYOUTS, TOOL_PACK_COLORS, TREE_PALETTES, TV_LIFT_LAYOUTS, VACUUM_COLORS, VEHICLE_COLORS, co2LevelOf, cvF, esc, hueFinishOf, lampColorOf, ntPhotoArea, ntTint, numberOrNull, photoH, t, thsColor, zoneColumns } = deps;
// [top of the drawing, its height, how much larger it is drawn].
const SCREEN_BANDS = { tv_feet: [28, 66, 2], tv_stand: [26, 68, 2], tv_wall: [25, 62, 2], projector: [0, 87, 1.8], computer: [24, 62, 1.6], laptop: [24, 64, 1.6],
  tablet_wall: [26, 59, 2], tablet_frame: [26, 59, 2], tablet_portrait: [24, 64, 2], mirror: [0, 100, 1.4] };
// A box with rounded corners in three-quarter view, its depth going up and
// to the right at 45 degrees: the top and the side are the rounded outline
// swept back, so a rounded corner stays rounded on every face. They meet at
// the corner's 45 degree point, where the curve turns from one to the other.
function ntRoundBox(x0, y0, w, h, d, r, front, side, top, stroke = "") {
  const x1 = x0 + w, y1 = y0 + h, k = r * Math.SQRT1_2;
  const n = (v) => +v.toFixed(2);
  const B = (x, y) => `${n(x + d)} ${n(y - d)}`, F = (x, y) => `${n(x)} ${n(y)}`;
  const A = (sw, pt) => r ? `A${r} ${r} 0 0 ${sw} ${pt}` : `L${pt}`;
  const tl = [x0 + r - k, y0 + r - k], tr = [x1 - r + k, y0 + r - k], br = [x1 - r + k, y1 - r + k];
  const topFace = `M${F(...tl)} ${A(1, F(x0 + r, y0))} L${F(x1 - r, y0)} ${A(1, F(...tr))} L${B(...tr)} ${A(0, B(x1 - r, y0))} L${B(x0 + r, y0)} ${A(0, B(...tl))} Z`;
  const sideFace = `M${F(...tr)} ${A(1, F(x1, y0 + r))} L${F(x1, y1 - r)} ${A(1, F(...br))} L${B(...br)} ${A(0, B(x1, y1 - r))} L${B(x1, y0 + r)} ${A(0, B(...tr))} Z`;
  const frontFace = `M${F(x0 + r, y0)} H${n(x1 - r)} ${A(1, F(x1, y0 + r))} V${n(y1 - r)} ${A(1, F(x1 - r, y1))} H${n(x0 + r)} ${A(1, F(x0, y1 - r))} V${n(y0 + r)} ${A(1, F(x0 + r, y0))} Z`;
  return `<path d="${topFace}" fill="${top}"/><path d="${sideFace}" fill="${side}"/>
<path d="${frontFace}" fill="${front}"${stroke ? ` stroke="${stroke}" stroke-width=".7"` : ""}/>`;
}
// How wide the drawing is then, in px: as tall as the others, 240 px at most.
const photoBoxStyle = (ph) => photoH(ph) >= 134.9 ? "" : ` style="--ph-w: ${Math.round(Math.min(240, 108 * 120 / ph.h))}px; --ph-r: ${+(120 / ph.h).toFixed(4)}"`;
const photoBoxClass = (ph) => photoH(ph) >= 134.9 ? "" : " ph-wide";
// The pictures a lit screen can show. The logo's three animations share one
// delay, so it reaches a corner exactly when the flash and the confetti go
// off: the two bounces take 4.1 s and 2.9 s, and they meet at an end together
// every 118.9 s. Starting 30 s in, the first corner is a minute and a half
// away rather than right away.
const SCREEN_CODE_COLORS = ["#c792ea", "#82aaff", "#ffcb6b", "#c3e88d", "#89ddff", "#f78c6c"];
function screenPictureHtml(img, sc = {}) {
  const at = (x, y, w, h) => `left: ${x}%; top: ${y}%; width: ${w}%; height: ${h}%`;
  switch (img) {
    case "dashboard":
      return `<div class="si-dash"><i></i><i></i><i></i><i></i><i></i><i></i></div>`;
    case "saver":
      return `<div class="si-saver"><b>${esc(sc.clock || "")}<small>${esc(sc.date || "")}</small></b></div>`;
    case "aquarium":
      return `<div class="si-aquarium"><span class="sand"></span>`
        + `<span class="weed" style="left: 12%"></span><span class="weed" style="left: 17%; height: 28%; animation-delay: calc(-1s + var(--anim-offset, 0s))"></span><span class="weed" style="left: 80%; height: 34%; animation-delay: calc(-2s + var(--anim-offset, 0s))"></span>`
        + `<span class="fish" style="top: 28%; --f: #ff9800; --sw: 6s"></span><span class="fish" style="top: 52%; --f: #ffeb3b; --sw: 8.5s; animation-delay: calc(-4s + var(--anim-offset, 0s))"></span>`
        + `<span class="fish" style="top: 40%; --f: #f06292; --sw: 7s; animation-delay: calc(-2s + var(--anim-offset, 0s)); width: 9%; height: 9%"></span>`
        + `<span class="bub" style="left: 20%"></span><span class="bub" style="left: 22%; animation-delay: calc(-1.4s + var(--anim-offset, 0s))"></span><span class="bub" style="left: 84%; animation-delay: calc(-0.7s + var(--anim-offset, 0s))"></span></div>`;
    case "bars":
      return `<div class="si-bars"><b></b></div>`;
    case "football":
      return `<div class="si-football"><span class="crowd"></span><span class="lines"></span><span class="goal l"></span><span class="goal r"></span>`
        + [["#e53935", 52, -0.4], ["#e53935", 66, -1.6], ["#e53935", 44, -2.6], ["#1e88e5", 58, -0.9], ["#1e88e5", 70, -2.1], ["#1e88e5", 46, -3]]
          .map(([k, y, d]) => `<span class="pl" style="--k: ${k}; top: ${y}%; animation-delay: calc(${d}s + var(--anim-offset, 0s))"></span>`).join("")
        + `<span class="ball"></span><span class="score">2-1</span></div>`;
    case "space":
      return `<div class="si-space"><b></b><i></i></div>`;
    case "bounce":
      return `<div class="si-bounce"><span class="logo" style="animation-delay: calc(-30s + var(--anim-offset, 0s))">HA</span><span class="flash" style="animation-delay: calc(-30s + var(--anim-offset, 0s))"></span>`
        + [["#ef5350", 8], ["#ffee58", 22], ["#66bb6a", 36], ["#42a5f5", 50], ["#ab47bc", 64], ["#ffa726", 78], ["#26c6da", 90]]
          .map(([c, x], k) => `<span class="bit" style="--c: ${c}; left: ${x}%; top: ${-12 - (k % 3) * 9}%; animation-delay: calc(-30s + var(--anim-offset, 0s))"></span>`).join("")
        + `</div>`;
    case "desktop":
      return `<div class="si-desktop"><i style="${at(10, 14, 45, 48)}"></i><i class="mv" style="${at(40, 32, 48, 46)}"></i><u></u></div>`;
    case "code": {
      let rows = "";
      for (let k = 0; k < 24; k++) {
        rows += `<i style="--c: ${SCREEN_CODE_COLORS[(k * 7) % 6]}; --w: ${20 + ((k * 37) % 55)}%; --x: ${[0, 8, 8, 16, 8, 0][k % 6]}%"></i>`;
      }
      return `<div class="si-code"><div class="lines">${rows}${rows}</div></div>`;
    }
    case "pong":
      return `<div class="si-pong"><span class="score">3 2</span><span class="pad" style="left: 4%"></span><span class="pad r" style="right: 4%"></span><span class="ball"></span></div>`;
    case "home":
      return `<div class="si-home"><u></u>`
        + [["#e50914", 4, 30, "f"], ["#1db954", 28, 30], ["#0f79af", 52, 30], ["#ff0000", 76, 30], ["#f5c518", 4, 60], ["#7b1fa2", 28, 60], ["#00a8e1", 52, 60], ["#ff6d00", 76, 60]]
          .map(([c, x, y, f]) => `<i${f ? ' class="f"' : ""} style="--c: ${c}; left: ${x}%; top: ${y}%"></i>`).join("")
        + `</div>`;
    default:
      return `<div class="si-sunset"><b></b><i></i></div>`;
  }
}
const SCREEN_BADGE = (cls, d) => `<span class="scr-badge ${cls}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="rgba(0,0,0,.55)"/><path fill="#fff" d="${d}"/></svg></span>`;
const SCREEN_BADGES = SCREEN_BADGE("play", "M9 7v10l8-5z") + SCREEN_BADGE("pause", "M8 7h3v10H8zM13 7h3v10h-3z")
  + SCREEN_BADGE("mute", "M5 10v4h3l4 3V7L8 10zM14.6 9.7l1-1 2.4 2.4 2.4-2.4 1 1-2.4 2.4 2.4 2.4-1 1-2.4-2.4-2.4 2.4-1-1 2.4-2.4z");
function laptopKeys(classic) {
  const xl = (y) => 16 - 10 * (y - 68.4) / 14 + 1.6;
  const xr = (y) => 80 + 10 * (y - 68.4) / 14 - 1.6;
  const T = classic ? 17.8 : 14;
  const at = (y, u) => xl(y) + (xr(y) - xl(y)) * u / T;
  const rows = [[69.7, 71.0], [71.2, 72.6], [72.8, 74.2], [74.4, 75.8], [76.0, 77.4]];
  const pad = classic ? [0.6, 1.07, 1.07, 1.06] : [];
  const cells = [];
  rows.forEach(([y0, y1], r) => {
    const keys = (r === 4 ? [1, 1, 1, 1.2, 5.6, 1.2, 1, 1, 1] : Array(14).fill(1)).concat(pad);
    let u = 0;
    for (const [i, w] of keys.entries()) {
      // The gap before the keypad is a gap, not a key.
      if (classic && i === keys.length - 4) { u += w; continue; }
      const a = u + 0.12, b = u + w - 0.12;
      cells.push(`${at(y0, a).toFixed(2)},${y0} ${at(y0, b).toFixed(2)},${y0} ${at(y1, b).toFixed(2)},${y1} ${at(y1, a).toFixed(2)},${y1}`);
      u += w;
    }
  });
  return `<svg class="lap-keys" viewBox="0 0 96 106" aria-hidden="true">${cells.map((c) => `<polygon points="${c}"/>`).join("")}</svg>`;
}
// A smart mirror (HACF #264; MagicMirror\u00b2 and its like): a black frame
// round two-way glass. Lit, the screen behind it writes in white on the
// dark glass, MagicMirror's way: the clock and the date, the weather, the
// next appointments and a greeting, the rest of it a mirror; off, a mirror.
let mirN = 0;
function mirrorSvg(sc, lit) {
  const id = (k) => `mir${++mirN}${k}`;
  const fr = id("f"), gl = id("g"), rf = id("r"), sh = id("s");
  const x0 = 20, y0 = 6, w = 56, h = 88, gx = x0 + 3, gy = y0 + 3, gw = w - 6, gh = h - 6;
  const F = "font-family=\"system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif\"";
  const wx = sc.weather ? weatherGlyph(sc.weather.cond, gx + gw - 10, gy + 7) : "";
  const ui = !lit ? "" : `<text x="${gx + 3}" y="${gy + 11}" font-size="9.4" font-weight="300" fill="#fff" ${F}>${esc(sc.clock || "")}</text>
<text x="${gx + 3}" y="${gy + 15.6}" font-size="2.6" fill="#b0b6bb" ${F}>${esc(sc.date || "")}</text>
${wx}${sc.weather && sc.weather.temp ? `<text x="${gx + gw - 3}" y="${gy + 17}" font-size="4.4" font-weight="300" fill="#fff" text-anchor="end" ${F}>${esc(sc.weather.temp)}</text>` : ""}
${[0, 1, 2, 3].map((i) => `<rect x="${gx + 3}" y="${gy + 21.6 + i * 3.6}" width="2" height="2" rx=".4" fill="none" stroke="#9aa0a6" stroke-width=".35"/><rect x="${gx + 6.4}" y="${gy + 22.1 + i * 3.6}" width="${[16, 12, 18, 10][i]}" height="1" rx=".5" fill="#fff" opacity="${(.85 - i * .17).toFixed(2)}"/><rect x="${gx + gw - 9}" y="${gy + 22.1 + i * 3.6}" width="6" height="1" rx=".5" fill="#9aa0a6" opacity="${(.8 - i * .15).toFixed(2)}"/>`).join("")}
<rect x="${gx + gw / 2 - 14}" y="${gy + gh * .62}" width="28" height="1.8" rx=".9" fill="#fff" opacity=".92"/><rect x="${gx + gw / 2 - 9}" y="${gy + gh * .62 + 3.4}" width="18" height="1.4" rx=".7" fill="#fff" opacity=".6"/>
<rect x="${gx + 6}" y="${gy + gh - 7}" width="${gw - 12}" height=".9" rx=".45" fill="#9aa0a6" opacity=".7"/><rect x="${gx + 10}" y="${gy + gh - 4.8}" width="${gw - 20}" height=".9" rx=".45" fill="#9aa0a6" opacity=".45"/>`;
  return `<svg class="mir-svg" viewBox="0 0 96 100" style="position: absolute; left: 0; top: 0; width: 96px; height: 100px; overflow: visible" aria-hidden="true"><defs>
<linearGradient id="${fr}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b4046"/><stop offset=".5" stop-color="#16181b"/><stop offset="1" stop-color="#2c3035"/></linearGradient>
<linearGradient id="${gl}" x1="0" y1="0" x2="1" y2="1">${lit ? `<stop offset="0" stop-color="#20262c"/><stop offset=".55" stop-color="#0d1013"/><stop offset="1" stop-color="#1a1f24"/>` : `<stop offset="0" stop-color="#dde4ea"/><stop offset=".45" stop-color="#b3c0ca"/><stop offset="1" stop-color="#8d9ba6"/>`}</linearGradient>
<linearGradient id="${rf}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="${lit ? ".07" : ".45"}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="${sh}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
<rect x="${x0 + 2}" y="${y0 + 3}" width="${w}" height="${h}" rx="2" fill="#000" opacity=".25" filter="url(#${sh})"/>
<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="2" fill="url(#${fr})"/>
<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#${gl})"/>
${lit ? "" : `<rect x="${gx + 8}" y="${gy + 14}" width="18" height="26" fill="#fff" opacity=".22"/><path d="M${gx + 17} ${gy + 14} V${gy + 40} M${gx + 8} ${gy + 27} H${gx + 26}" stroke="#8d9ba6" stroke-width=".7" opacity=".6"/><path d="M${gx} ${gy + gh - 18} H${gx + gw}" stroke="#7b8892" stroke-width=".5" opacity=".5"/>`}
${ui}
<polygon points="${gx + 6},${gy} ${gx + 20},${gy} ${gx + 4},${gy + gh} ${gx},${gy + gh}" fill="url(#${rf})" opacity="${lit ? 1 : .9}"/>
<polygon points="${gx + 26},${gy} ${gx + 31},${gy} ${gx + 15},${gy + gh} ${gx + 10},${gy + gh}" fill="#fff" opacity="${lit ? ".03" : ".18"}"/>
<path d="M${x0 + .6} ${y0 + .6} H${x0 + w - .6}" stroke="#fff" stroke-opacity=".25" stroke-width=".6"/></svg>`;
}
// A weather condition's small white glyph, MagicMirror's way.
function weatherGlyph(cond, cx, cy) {
  const sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width=".6"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const t = a * Math.PI / 180; return `<path d="M${(x + Math.cos(t) * (r + 1)).toFixed(2)} ${(y + Math.sin(t) * (r + 1)).toFixed(2)} L${(x + Math.cos(t) * (r + 2.2)).toFixed(2)} ${(y + Math.sin(t) * (r + 2.2)).toFixed(2)}" stroke="#fff" stroke-width=".55" stroke-linecap="round"/>`; }).join("")}`;
  const cloud = (x, y) => `<path d="M${x - 4} ${y + 2} h8 a2.2 2.2 0 0 0 0 -4.4 a3 3 0 0 0 -5.6 -.8 a2.4 2.4 0 0 0 -2.4 5.2 Z" fill="#0d1013" stroke="#fff" stroke-width=".6" stroke-linejoin="round"/>`;
  if (/clear.?night|night/.test(cond)) return `<path d="M${cx + 1.5} ${cy - 3} a3.4 3.4 0 1 0 2.6 5.6 a3 3 0 0 1 -2.6 -5.6 Z" fill="none" stroke="#fff" stroke-width=".6"/>`;
  if (/sunny|clear/.test(cond)) return sun(cx, cy, 2.2);
  if (/partly/.test(cond)) return sun(cx - 1.4, cy - 1.4, 1.6) + cloud(cx + 1, cy + 1);
  const drops = /rain|pour|hail/.test(cond) ? [-2, 0, 2].map((d) => `<path d="M${cx + d} ${cy + 3.4} l-.6 1.6" stroke="#fff" stroke-width=".55" stroke-linecap="round"/>`).join("")
    : /snow/.test(cond) ? [-2, 0, 2].map((d) => `<circle cx="${cx + d}" cy="${cy + 4.2}" r=".45" fill="#fff"/>`).join("")
      : /lightning/.test(cond) ? `<path d="M${cx} ${cy + 2.6} l-1 2 h1.4 l-.8 1.8" stroke="#fff" stroke-width=".55" fill="none"/>` : "";
  return cloud(cx, cy) + drops;
}
// A projector's motorised screen (HACF #264; Elite Screens Spectrum, Celexon,
// Lumene): its case under the ceiling, the canvas down as far as the cover
// is, its black drop and borders round the white picture area, its weighted
// bar and pull tab. The picture is the projector's, so it stays where it
// lands and shows only on what of the canvas is down. Moving, the canvas
// sways the way it goes and an arrow says which.
function projScreenHtml(ps, glassInner) {
  const H = 49, top = 4.4, d = Math.max(0, Math.min(1, Number(ps.down) || 0));
  const r = (v) => Math.round(v * 100) / 100;
  const yb = top + H * d;
  const vis = Math.max(0, Math.min(H - 8, yb - 2 - (top + 6)));
  const mv = ps.moving === "closing" ? " pscr-dn" : ps.moving === "opening" ? " pscr-up" : "";
  const arrow = !mv ? "" : `<svg class="pscr-arrow" viewBox="-7 -7 14 14" style="left: 84px; top: 7px"><circle r="7" fill="#1e88e5"/><path d="${ps.moving === "opening" ? "M-3.4 1.6 L0 -2 L3.4 1.6" : "M-3.4 -1.6 L0 2 L3.4 -1.6"}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `<div class="pscr${mv}">`
    + `<div class="pscr-clip" style="left: 2px; top: ${top}px; width: 92px; height: ${H}px"><div class="pscr-fab" style="left: 0; top: ${r(H * d - H)}px; width: 92px; height: ${H}px"><div class="pscr-white"></div></div></div>`
    + `<div class="pscr-pic" style="left: 4px; top: ${r(top + 6)}px; width: 88px; height: ${r(vis)}px"><div class="pscr-picin" style="height: ${H - 8}px">${glassInner}</div></div>`
    + `<div class="pscr-bar" style="left: 1px; top: ${r(yb - 1.4)}px; width: 94px; height: 2.6px"></div><div class="pscr-tab" style="left: 44px; top: ${r(yb + 1)}px; width: 8px; height: 1.8px"></div>`
    + `<div class="pscr-case" style="left: 0; top: 0; width: 96px; height: ${top + .2}px"></div>${arrow}</div>`;
}
// A television in its motorised lift cabinet (HACF #264; Touchstone, Nexus
// 21, a motorised column in a sideboard): the wooden cabinet in three
// quarters, its lid's slot, and the TV on its column, out of the slot as far
// as the cover is open and hidden in the cabinet when closed. What the TV
// plays shows on what of it is out. Moving, it bobs the way it goes and an
// arrow says which.
function tvLiftHtml(lift, tvInner) {
  const up = Math.max(0, Math.min(1, Number(lift.up) || 0));
  const r = (v) => Math.round(v * 100) / 100;
  const x0 = 4, w = 82, y0 = 84, h = 24, d = 8, slot = y0 - d / 2, sx = d / 2;
  const k = 0.8, cx = (x0 + sx) + w / 2;
  const tvX = cx - 48 * k, tvTop = 31.8 + 48.7 * (1 - up), tvBot = tvTop + 54 * k;
  const mv = lift.moving === "opening" ? " tvl-up" : lift.moving === "closing" ? " tvl-dn" : "";
  const arrow = !mv ? "" : `<svg class="tvl-arrow" viewBox="-7 -7 14 14" style="left: 84px; top: 30px"><circle r="7" fill="#1e88e5"/><path d="${lift.moving === "opening" ? "M-3.4 1.6 L0 -2 L3.4 1.6" : "M-3.4 -1.6 L0 2 L3.4 -1.6"}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const cab = `<svg class="tvl-cab" viewBox="0 70 96 42" style="left: 0; top: 70px; width: 96px; height: 42px"><defs>`
    + `<linearGradient id="tvlwf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a87d5a"/><stop offset="1" stop-color="#805837"/></linearGradient>`
    + `<linearGradient id="tvlws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#755032"/><stop offset="1" stop-color="#5e4028"/></linearGradient>`
    + `<linearGradient id="tvlwt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b59072"/><stop offset="1" stop-color="#9e6e47"/></linearGradient></defs>`
    + ntRoundBox(x0, y0, w, h, d, 1.2, "url(#tvlwf)", "url(#tvlws)", "url(#tvlwt)")
    + `<path d="M${x0 + 5 + sx} ${slot} H${x0 + w - 5 + sx}" stroke="${up > 0 ? "#050607" : "#65462c"}" stroke-width="${up > 0 ? 2.2 : .6}" stroke-linecap="round"/>`
    + `<path d="M${r(x0 + w / 3)} ${y0 + 2} V${y0 + h - 2} M${r(x0 + 2 * w / 3)} ${y0 + 2} V${y0 + h - 2}" stroke="#5e4028" stroke-width=".6"/>`
    + `<path d="M${x0 + 2} ${y0 + h / 2} H${r(x0 + w / 3 - 2)} M${r(x0 + w / 3 + 2)} ${y0 + h / 2} H${r(x0 + 2 * w / 3 - 2)} M${r(x0 + 2 * w / 3 + 2)} ${y0 + h / 2} H${x0 + w - 2}" stroke="#6d4b2f" stroke-width=".5"/>`
    + [1, 3, 5].map((i) => `<rect x="${r(x0 + i * w / 6 - 3.5)}" y="${y0 + 5}" width="7" height="1.3" rx=".65" fill="#4e3622"/>`).join("")
    + `<rect x="${x0 + 3}" y="${y0 + h}" width="4" height="2.6" fill="#563b25"/><rect x="${x0 + w - 7}" y="${y0 + h}" width="4" height="2.6" fill="#563b25"/></svg>`;
  return `<div class="tvl${mv}">${cab}`
    + `<div class="tvl-clip" style="left: 0; top: 0; width: 96px; height: ${slot}px"><div class="tvl-move">`
    + `<div class="tvl-pole" style="left: ${r(cx - 2.5)}px; top: ${r(tvBot - 1)}px; width: 5px; height: ${r(Math.max(0, slot - tvBot + 2))}px"></div>`
    + `<div class="tvl-tv" style="left: ${r(tvX)}px; top: ${r(tvTop)}px; transform: scale(${k})">${tvInner}</div></div></div>${arrow}</div>`;
}
function screenHtml(cls, sc) {
  const layout = SCREEN_LAYOUTS.includes(sc.layout) ? sc.layout : "tv_feet";
  const mode = sc.mode || "off";
  const box = (c, x, y, w, h, extra = "") => `<div class="${c}" style="left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px${extra}"></div>`;
  const tablet = SCREEN_TABLETS.includes(layout);
  const picture = mode === "saver" ? screenPictureHtml("saver", sc)
    : mode === "home" ? screenPictureHtml(tablet ? "dashboard" : "home")
      : sc.cover ? `<img class="scr-cover" src="${esc(sc.cover)}" alt="">`
        : screenPictureHtml(sc.image);
  const glassInner = `<div class="scr-pic">${SCREEN_LIT.includes(mode) ? picture : ""}</div>${mode === "locked" ? '<div class="scr-lock"></div>' : ""}${SCREEN_BADGES}`;
  const tv = (y) => `${box("scr-bezel", 1, y, 94, 54)}<div class="scr-glass" style="left: 3px; top: ${y + 2}px; width: 90px; height: 49px">${glassInner}</div>`
    + box("scr-led", 46.8, y + 51.8, 2.4, 2.4);
  let body;
  if (sc.lift && TV_LIFT_LAYOUTS.includes(layout)) body = box("tvl-shadow", 2, 106, 94, 5) + tvLiftHtml(sc.lift, tv(0));
  else if (layout === "tv_stand") body = tv(28) + box("scr-neck", 44, 82, 8, 7) + box("scr-base", 28, 88, 40, 5);
  else if (layout === "tv_wall") body = box("scr-shade", 3, 31, 92, 54) + tv(27);
  else if (layout === "projector") {
    body = (sc.pscreen ? projScreenHtml(sc.pscreen, glassInner) : box("scr-rod", 10, 0, 1, 3) + box("scr-rod", 85, 0, 1, 3)
      + `<div class="scr-wall" style="left: 1px; top: 3px; width: 94px; height: 50px">${glassInner}</div>`)
      + box("scr-beam", 1, 53, 94, 18) + box("scr-body", 24, 69, 48, 15) + box("scr-vent", 56, 73, 12, 7)
      + box("scr-lens", 46, 70, 11, 11) + box("scr-led", 29, 73, 2.4, 2.4) + box("scr-feet", 28, 84, 4, 2) + box("scr-feet", 64, 84, 4, 2);
  } else if (layout === "computer") {
    body = box("scr-bezel", 2, 26, 64, 42) + `<div class="scr-glass" style="left: 5px; top: 29px; width: 58px; height: 35px">${glassInner}</div>`
      + box("scr-neck", 30, 68, 8, 13) + box("scr-base", 20, 80, 28, 4) + box("scr-tower", 72, 34, 20, 50)
      + box("scr-slot", 75, 40, 14, 1.5) + box("scr-slot", 75, 44, 14, 1.5) + box("scr-led", 80.8, 76, 2.4, 2.4);
  } else if (layout === "laptop") {
    // A laptop open on the desk: its lid upright with the screen, the
    // keyboard and the trackpad on the deck seen from above, a light on the
    // front edge, and its cable while it charges.
    // The classic one: a thicker bezel and base, the keypad, the trackpad
    // off centre with its two buttons, a sticker on the palm rest.
    const classic = sc.laptopStyle === "classic";
    body = box("lap-shadow", 4, 82, 88, 6) + box("scr-bezel lap-lid", 16, 26, 64, 41)
      + (classic ? `<div class="scr-glass" style="left: 20px; top: 29.5px; width: 56px; height: 33.5px">${glassInner}</div>` + box("lap-brand", 45, 64.6, 6, 0.9)
        : `<div class="scr-glass" style="left: 19px; top: 29px; width: 58px; height: 35.5px">${glassInner}</div>`)
      + box("lap-cam", 47.4, 27.1, 1.2, 1.2) + box("lap-hinge", 16, 67, 64, 1.6)
      + box("lap-deck", 6, 68.4, 84, 14) + laptopKeys(classic)
      + (classic ? box("lap-pad", 33, 77.9, 17, 2.7) + box("lap-btns", 32.6, 80.7, 17.8, 1.1) + box("lap-sticker", 70, 78.6, 4.4, 2.6)
          + box("lap-edge", 6, 82.4, 84, 3.4) + box("scr-led", 10, 83.3, 1.6, 1) + box("scr-led", 13, 83.3, 1.6, 1) + box("lap-vent", 66, 83.4, 14, 1.2)
        : box("lap-pad", 38, 77.9, 20, 3.6) + box("lap-edge", 6, 82.4, 84, 2.4) + box("lap-notch", 42, 82.4, 12, 0.9) + box("scr-led", 12, 82.9, 2, 1.2))
      + (sc.charging ? box("lap-cable", 90, 79, 6, 1.4) + `<svg class="tab-bolt" viewBox="0 0 10 14" style="left: 88px; top: 71px"><path d="M6 0 0 8h4l-1 6 6-8H5z"/></svg>` : "");
  } else if (tablet) {
    // A wall tablet, drawn on its patch of wall (#62): flat on its mount, in
    // a wooden frame like a picture, or upright with a light bar on top. Its
    // front camera lights when it sees someone, and its cable only hangs
    // from it while it charges.
    const glass = (x, y, w, h) => `<div class="scr-glass tab-glass" style="left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px">${glassInner}</div>`;
    const bolt = (x, y) => (sc.charging ? `<svg class="tab-bolt" viewBox="0 0 10 14" style="left: ${x}px; top: ${y}px"><path d="M6 0 0 8h4l-1 6 6-8H5z"/></svg>` : "");
    if (layout === "tablet_frame") {
      body = box("tab-wallbg", 4, 26, 88, 59) + box("tab-shadow", 13, 34, 74, 49) + box("tab-wood", 11, 30, 74, 50) + box("tab-mat", 15, 34, 66, 42)
        + glass(19, 37.5, 58, 35) + box("tab-cam", 47.25, 35.25, 1.5, 1.5) + (sc.charging ? box("tab-cable", 47.5, 80, 1.25, 5) : "") + bolt(50, 79);
    } else if (layout === "tablet_portrait") {
      body = box("tab-wallbg", 18, 24, 60, 64) + box("tab-shadow", 35, 31, 30, 50) + box("tab-body light", 33, 28, 30, 51)
        + box("tab-lightbar", 40, 29, 16, 1.25) + glass(35, 32, 26, 43) + box("tab-cam", 47.25, 76.5, 1.5, 1.5)
        + (sc.charging ? box("tab-cable", 47.5, 79, 1.25, 9) : "") + bolt(50, 80);
    } else {
      body = box("tab-wallbg", 4, 26, 88, 59) + box("tab-shadow", 17, 37, 66, 42) + box("tab-body", 15, 33, 66, 43)
        + glass(18.5, 36.5, 59, 36) + box("tab-cam", 47.5, 34.25, 1.5, 1.5) + (sc.charging ? box("tab-cable", 47.5, 76, 1.25, 9) : "") + bolt(50, 77);
    }
  } else if (layout === "mirror") body = mirrorSvg(sc, SCREEN_LIT.includes(mode));
  else body = tv(30) + box("scr-foot l", 12, 84, 3, 8) + box("scr-foot r", 81, 84, 3, 8);
  const lit = SCREEN_LIT.includes(mode) ? " scr-lit" : "";
  // A television is wider than it is tall, and a computer too with its
  // tower, so in the box every other appliance fits in they came out small.
  // They are drawn larger, in a box cut to their own height, and so is the
  // projector's screen, as large as a television's.
  const band = sc.lift && TV_LIFT_LAYOUTS.includes(layout) ? [28, 85, 2] : SCREEN_BANDS[layout];
  const px = (v) => Math.round(v * 10) / 10;
  // On a narrow card, a phone's two columns, the drawing shrinks to the
  // width there is: --scr-fit, set by the card from that width, never above 1.
  const fit = "var(--scr-fit, 1)";
  const inner = band
    ? `<div class="scr-zoom" style="left: 0; top: calc(${px(-band[0] * band[2])}px * ${fit}); transform: scale(calc(${band[2]} * ${fit}))">${body}</div>`
    : body;
  const size = band
    ? ` data-fit-w="${px(96 * band[2])}" style="width: calc(${px(96 * band[2])}px * ${fit}); height: calc(${px(band[1] * band[2])}px * ${fit})"`
    : "";
  return `
        <div class="machine ${cls} scr-${layout} mode-${mode}${lit}${layout === "laptop" ? ` lap-st-${sc.laptopStyle === "classic" ? "classic" : "thin"}` : ""}${layout === "laptop" && LAPTOP_COLORS[sc.color] ? ` lap-${sc.color}` : ""}${sc.muted ? " muted" : ""}${tablet ? " tablet" : ""}${sc.charging ? " charging" : ""}${sc.seen ? " seen" : ""}${sc.tower ? ` tw-${sc.tower}` : ""}"${size}>${inner}</div>`;
}

// Your own photo for the types drawn in HTML (HACF #165): the photo in the
// same box as ntPhoto's, cut to its crop, what moves drawn over it in SVG.
function photoSvg(ph, over) {
  const href = esc(ph.href), H = photoH(ph);
  let img;
  if (!ph.crop) img = `<image href="${href}" x="0" y="-10" width="120" height="${H}" preserveAspectRatio="xMidYMid slice"/>`;
  else {
    const [cx, cy, cw, ch] = ph.crop, f = (n) => +n.toFixed(2);
    img = `<image href="${href}" x="${f(-cx / cw * 120)}" y="${f(-10 - cy / ch * H)}" width="${f(12000 / cw)}" height="${f(H * 100 / ch)}" preserveAspectRatio="none"/>`;
  }
  return `<svg class="ph-svg" viewBox="0 -10 120 ${H}" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%"><defs><clipPath id="php-c"><rect x="0" y="-10" width="120" height="${H}" rx="7"/></clipPath></defs>
<g clip-path="url(#php-c)"><rect x="0" y="-10" width="120" height="${H}" fill="#808080" opacity=".18"/><g class="ph-img">${img}</g>${over}</g>
<rect x=".3" y="-9.7" width="119.4" height="${+(H - .6).toFixed(2)}" rx="7" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".6"/></svg>`;
}
function screenPhotoHtml(cls, sc, ph) {
  const mode = sc.mode || "off", lit = SCREEN_LIT.includes(mode), a = ph.areas[0];
  const tablet = SCREEN_TABLETS.includes(sc.layout);
  const picture = mode === "saver" ? screenPictureHtml("saver", sc)
    : mode === "home" ? screenPictureHtml(tablet ? "dashboard" : "home")
      : sc.cover ? `<img class="scr-cover" src="${esc(sc.cover)}" alt="">`
        : screenPictureHtml(sc.image);
  return `
        <div class="machine ${cls} ph-machine mode-${mode}${lit ? " scr-lit" : ""}${photoBoxClass(ph)}"${photoBoxStyle(ph)}>${photoSvg(ph, "")}<div class="scr-glass" style="left: ${a[0]}%; top: ${a[1]}%; width: ${a[2]}%; height: ${a[3]}%; background: ${lit ? "#000" : "transparent"}${lit ? "; box-shadow: 0 0 8px rgba(150, 190, 255, .45)" : ""}"><div class="scr-pic">${lit ? picture : ""}</div>${mode === "locked" ? '<div class="scr-lock"></div>' : ""}</div></div>`;
}

return {
draw: (cls, ctx) => (ctx.photo ? screenPhotoHtml(cls, ctx.screen || {}, ctx.photo) : screenHtml(cls, ctx.screen || {})),
css: () => `
        .scr-zoom { position: absolute; width: 96px; height: 108px; transform-origin: 0 0; }
        .scr-bezel, .scr-glass, .scr-led, .scr-foot, .scr-neck, .scr-base, .scr-shade, .scr-wall, .scr-rod, .scr-beam,
        .scr-body, .scr-lens, .scr-vent, .scr-feet, .scr-tower, .scr-slot { position: absolute; }
        .lap-shadow, .lap-cam, .lap-hinge, .lap-deck, .lap-keys, .lap-pad, .lap-edge, .lap-notch, .lap-cable, .lap-brand, .lap-btns, .lap-sticker, .lap-vent { position: absolute; }
        .lap-brand { border-radius: 0.5px; background: rgba(255, 255, 255, 0.28); }
        .lap-btns { clip-path: polygon(0 0, 100% 0, 101% 100%, -1% 100%); background: linear-gradient(90deg, rgba(0, 0, 0, 0.16) 0 49%, transparent 49% 51%, rgba(0, 0, 0, 0.16) 51%); }
        .lap-sticker { border-radius: 0.4px; background: linear-gradient(135deg, #1e88e5, #0d47a1); box-shadow: inset 0 0 0 0.3px rgba(255, 255, 255, 0.5); }
        .lap-vent { background: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.35) 0 0.8px, transparent 0.8px 1.6px); }
        .scr-laptop.lap-st-classic .lap-lid { border-radius: 2px 2px 0 0; background: linear-gradient(180deg, #2c3035, #191c20); }
        .lap-lid { border-radius: 3px 3px 0 0; }
        .lap-cam { border-radius: 50%; background: #0c0e11; box-shadow: 0 0 0 0.4px rgba(255, 255, 255, 0.2); }
        .lap-hinge { background: linear-gradient(180deg, #2a2e33, #7d848b); }
        .lap-deck { clip-path: polygon(11.9% 0, 88.1% 0, 100% 100%, 0 100%); background: linear-gradient(180deg, var(--ac-body-hi, #eef0f2), var(--ac-body, #c9ced4)); }
        .lap-keys { position: absolute; left: 0; top: 0; width: 96px; height: 106px; overflow: visible; fill: #23272c; }
        .scr-laptop .lap-lid { background: linear-gradient(180deg, #3a3f45, #1d2125 60%, #121518); }
        .lap-pad { clip-path: polygon(4% 0, 96% 0, 100% 100%, 0 100%); background: rgba(0, 0, 0, 0.1); box-shadow: inset 0 0 0 0.4px rgba(0, 0, 0, 0.18); }
        .lap-edge { border-radius: 0 0 3px 3px; background: linear-gradient(180deg, var(--ac-body, #c9ced4), var(--ac-body-lo, #8e959c)); }
        .lap-notch { border-radius: 0 0 3px 3px; background: rgba(0, 0, 0, 0.22); }
        .machine.lap-silver { --ac-body: #c9ced4; --ac-body-hi: #eef0f2; --ac-body-lo: #8e959c; }
        .machine.lap-space_grey { --ac-body: #7d8187; --ac-body-hi: #a3a7ac; --ac-body-lo: #55595e; }
        .machine.lap-midnight { --ac-body: #2e3440; --ac-body-hi: #4a5263; --ac-body-lo: #1b1f27; }
        .machine.lap-gold { --ac-body: #e3cfae; --ac-body-hi: #f6ead6; --ac-body-lo: #b89f78; }
        .machine.lap-rose { --ac-body: #e6c3bb; --ac-body-hi: #f6e1dc; --ac-body-lo: #b9918a; }
        .machine.lap-black { --ac-body: #3a3f45; --ac-body-hi: #575d64; --ac-body-lo: #202428; }
        .machine.lap-midnight .lap-keys, .machine.lap-space_grey .lap-keys, .machine.lap-black .lap-keys { fill: #15181c; }
        .lap-shadow { border-radius: 50%; background: radial-gradient(ellipse at 50% 40%, rgba(0, 0, 0, 0.22), transparent 70%); }
        .lap-cable { border-radius: 1px; background: #2b2f34; }
        .scr-laptop .scr-led { border-radius: 0.6px; }
        .scr-laptop .tab-bolt { position: absolute; width: 6px; height: 8.4px; }
        .scr-bezel {
          border-radius: 2px; background: linear-gradient(180deg, var(--ac-body-hi, #515860), var(--ac-body, #3b4045) 50%, var(--ac-body-lo, #22262a));
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.25), 0 2px 4px rgba(0, 0, 0, 0.18);
        }
        .scr-glass { border-radius: 1.5px; overflow: hidden; background: linear-gradient(155deg, #2a2f36 0%, #0c0e11 55%, #16191d 100%); }
        .scr-glass::after, .scr-wall::after {
          content: ""; position: absolute; inset: 0; z-index: 5; pointer-events: none;
          background: linear-gradient(120deg, rgba(255, 255, 255, 0.13) 0 22%, transparent 22% 100%);
        }
        .scr-wall::after { display: none; }
        .scr-pic { position: absolute; inset: 0; opacity: 0; transition: opacity 0.4s; overflow: hidden; }
        .scr-pic > * { position: absolute; inset: 0; overflow: hidden; container-type: size; }
        .machine.scr-lit .scr-pic { opacity: 1; }
        .machine.mode-paused .scr-pic *, .machine.mode-paused .scr-pic *::before { animation-play-state: paused; }
        .scr-cover { object-fit: cover; width: 100%; height: 100%; }
        .scr-led { width: 2.4px; height: 2.4px; border-radius: 50%; background: #3a3f46; }
        .machine.mode-standby .scr-led { background: #ff3b30; box-shadow: 0 0 3px #ff3b30; }
        .machine.scr-lit .scr-led { background: transparent; }
        .machine.scr-laptop.mode-standby .scr-led, .machine.scr-computer.mode-standby .scr-led { background: #ffb300; box-shadow: 0 0 3px #ffb300; animation: scr-breathe 2.4s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .machine.scr-computer.scr-lit .scr-led, .machine.scr-laptop.scr-lit .scr-led { background: #e3f2fd; box-shadow: 0 0 3px #90caf9; }
        .machine.scr-laptop.charging:not(.scr-lit) .scr-led { background: #ffb300; box-shadow: 0 0 3px #ffb300; }
        .machine.scr-computer.tw-on .scr-led { background: #e3f2fd; box-shadow: 0 0 3px #90caf9; animation-name: none; }
        .machine.scr-computer.tw-off .scr-led { background: #3a3f46; box-shadow: none; animation-name: none; }
        .scr-badge { position: absolute; z-index: 6; right: 4%; bottom: 6%; width: 16%; max-width: 9px; opacity: 0.9; display: none; }
        .scr-badge svg { display: block; width: 100%; height: auto; }
        .machine.mode-playing .scr-badge.play, .machine.mode-paused .scr-badge.pause, .machine.scr-lit.muted .scr-badge.mute { display: block; }
        .machine.muted .scr-badge.play { display: none !important; }
        .machine.mode-paused .scr-badge.pause { right: auto; bottom: auto; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 22%; max-width: 12px; }
        .scr-lock { position: absolute; inset: 0; z-index: 4; background: linear-gradient(160deg, #263238, #37474f); }
        .scr-lock::before {
          content: ""; position: absolute; left: 50%; top: 26%; width: 14%; height: 20%; transform: translateX(-50%); box-sizing: border-box;
          border: 1.5px solid #cfd8dc; border-bottom: none; border-radius: 50% 50% 0 0;
        }
        .scr-lock::after { content: ""; position: absolute; left: 50%; top: 44%; width: 22%; height: 26%; transform: translateX(-50%); background: #cfd8dc; border-radius: 1px; }
        .scr-foot { border-radius: 1px; background: linear-gradient(180deg, var(--ac-body-hi, #515860), var(--ac-body-lo, #22262a)); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25); }
        .scr-foot.l { transform: skewX(-28deg); } .scr-foot.r { transform: skewX(28deg); }
        .scr-neck { background: linear-gradient(90deg, var(--ac-body-lo, #22262a), var(--ac-body, #3b4045), var(--ac-body-lo, #22262a)); }
        .scr-base { border-radius: 50%; background: radial-gradient(ellipse at 50% 30%, var(--ac-body-hi, #515860), var(--ac-body-lo, #22262a)); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3); }
        .scr-computer .scr-base { border-radius: 2px; background: linear-gradient(180deg, var(--ac-body-hi, #515860), var(--ac-body-lo, #22262a)); }
        .scr-shade { border-radius: 4px; background: rgba(0, 0, 0, 0.1); filter: blur(2.5px); }
        .scr-wall { overflow: hidden; border-radius: 1px; background: #f6f7f9; box-shadow: inset 0 0 0 1px #d4d9df, 0 1px 2px rgba(0, 0, 0, 0.12); }
        .scr-rod { background: #9aa2ab; }
        /* A projector's motorised screen (HACF #264). */
        .pscr { position: absolute; left: 0; top: 0; width: 96px; height: 60px; }
        .pscr-clip, .pscr-fab, .pscr-pic, .pscr-bar, .pscr-tab, .pscr-case, .pscr-arrow { position: absolute; }
        .pscr-clip, .pscr-pic { overflow: hidden; }
        .pscr-fab { background: #16181b; }
        .pscr-white { position: absolute; left: 2px; right: 2px; top: 6px; bottom: 2px; background: linear-gradient(135deg, #ffffff, #f2f3f5 60%, #e2e5e8); box-shadow: inset 0 0.6px 0 rgba(0, 0, 0, 0.25); }
        .pscr-picin { position: absolute; left: 0; top: 0; width: 100%; }
        .pscr-bar { border-radius: 1.3px; background: linear-gradient(180deg, #4a5057, #16181b); box-shadow: 0 0.6px 1px rgba(0, 0, 0, 0.3); }
        .pscr-tab { border-radius: 0.9px; background: #2a2e33; }
        .pscr-case { border-radius: 2.3px; background: linear-gradient(180deg, #ffffff, #e9ebee 55%, #bfc4ca); box-shadow: inset 0 0 0 0.4px #a9afb6, 0 1px 1.5px rgba(0, 0, 0, 0.18); }
        .pscr-case::after { content: ""; position: absolute; left: 2px; right: 2px; bottom: 0; height: 0.8px; background: #2a2e33; }
        .pscr-arrow { width: 8px; height: 8px; overflow: visible; }
        .pscr.pscr-dn .pscr-fab, .pscr.pscr-dn .pscr-bar, .pscr.pscr-dn .pscr-tab { animation: pscr-dn 1.6s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .pscr.pscr-up .pscr-fab, .pscr.pscr-up .pscr-bar, .pscr.pscr-up .pscr-tab { animation: pscr-up 1.6s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        @keyframes pscr-dn { 0%, 100% { transform: none; } 50% { transform: translateY(2.2px); } }
        @keyframes pscr-up { 0%, 100% { transform: none; } 50% { transform: translateY(-2.2px); } }
        /* A television in its motorised lift cabinet (HACF #264). */
        .tvl { position: absolute; left: 0; top: 0; width: 96px; height: 112px; }
        .tvl-cab, .tvl-clip, .tvl-move, .tvl-pole, .tvl-tv, .tvl-arrow, .tvl-shadow { position: absolute; }
        .tvl-cab, .tvl-arrow { overflow: visible; }
        .tvl-clip { overflow: hidden; }
        .tvl-move { left: 0; top: 0; width: 96px; height: 100%; }
        .tvl-tv { width: 96px; height: 56px; transform-origin: 0 0; }
        .tvl-pole { background: linear-gradient(90deg, #1b1e22, #3a3f46 45%, #15171a); }
        .tvl-shadow { border-radius: 50%; background: rgba(0, 0, 0, 0.16); filter: blur(2px); }
        .tvl-arrow { width: 8px; height: 8px; }
        .tvl.tvl-up .tvl-move { animation: tvl-up 1.6s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .tvl.tvl-dn .tvl-move { animation: tvl-dn 1.6s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        @keyframes tvl-up { 0%, 100% { transform: none; } 50% { transform: translateY(-1.6px); } }
        @keyframes tvl-dn { 0%, 100% { transform: none; } 50% { transform: translateY(1.6px); } }
        .scr-beam { opacity: 0; transition: opacity 0.4s; clip-path: polygon(0 0, 100% 0, 57% 100%, 51% 100%); background: linear-gradient(0deg, rgba(255, 250, 230, 0.85), rgba(255, 250, 230, 0.12)); }
        .machine.scr-lit .scr-beam { opacity: 0.9; }
        .scr-body {
          border-radius: 4px 4px 3px 3px; background: linear-gradient(180deg, var(--ac-body-hi, #515860), var(--ac-body, #3b4045) 45%, var(--ac-body-lo, #22262a));
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18), 0 2px 3px rgba(0, 0, 0, 0.12);
        }
        .scr-lens { border-radius: 50%; background: radial-gradient(circle at 40% 38%, #5d6670, #15181c 70%); box-shadow: 0 0 0 1.5px var(--ac-body-lo, #22262a), inset 0 0 0 1px #000; }
        .machine.scr-lit .scr-lens { background: radial-gradient(circle at 50% 50%, #fffbe8 0 30%, #ffe7a3 55%, #8d7a4a 80%); box-shadow: 0 0 0 1.5px var(--ac-body-lo, #22262a), 0 0 6px #ffe7a3; }
        .scr-vent { opacity: 0.6; background: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.35) 0 1px, transparent 1px 3px); }
        .scr-feet { border-radius: 0 0 1px 1px; background: #2b2f34; }
        .scr-tower { border-radius: 2px; background: linear-gradient(90deg, var(--ac-body-lo, #22262a), var(--ac-body, #3b4045) 30%, var(--ac-body-hi, #515860) 60%, var(--ac-body-lo, #22262a)); }
        .scr-slot { border-radius: 0.5px; background: rgba(0, 0, 0, 0.35); }
        /* A wall tablet (#62), on its patch of wall. */
        .tab-wallbg, .tab-shadow, .tab-body, .tab-wood, .tab-mat, .tab-lightbar, .tab-cam, .tab-cable, .tab-bolt { position: absolute; }
        .tab-wallbg { border-radius: 4px; background: linear-gradient(180deg, rgba(127, 127, 127, 0.1), rgba(127, 127, 127, 0.2)); }
        .tab-shadow { border-radius: 3px; background: rgba(0, 0, 0, 0.18); filter: blur(2px); }
        .tab-body { border-radius: 4.5px; background: linear-gradient(145deg, #3a3f46, #1d2126); }
        .tab-body.light { border-radius: 4px; background: linear-gradient(145deg, #f4f5f6, #c9ced3); box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.08); }
        .tab-wood { border-radius: 2px; background: linear-gradient(135deg, #c98f55, #8d5a30); box-shadow: inset 0 0 0 0.75px rgba(0, 0, 0, 0.18); }
        .tab-mat { background: #f6f3ee; box-shadow: inset 0 0.5px 1.5px rgba(0, 0, 0, 0.25); }
        .machine.tablet .tab-glass { background: #121519; }
        .tab-lightbar { border-radius: 1px; background: #b9bfc5; }
        .machine.tablet.scr-lit .tab-lightbar { background: #43a047; box-shadow: 0 0 2.5px rgba(67, 160, 71, 0.8); }
        .machine.tablet.seen .tab-lightbar { background: #29b6f6; box-shadow: 0 0 2.5px rgba(41, 182, 246, 0.9); }
        .tab-cam { border-radius: 50%; background: #3a4048; }
        .machine.tablet.seen .tab-cam { background: #29b6f6; box-shadow: 0 0 2px 0.5px rgba(41, 182, 246, 0.8); animation: tab-blink 1.2s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .tab-cable { border-radius: 1px; background: #cfd3d7; }
        .tab-bolt { width: 5px; height: 7px; fill: var(--success-color, #43a047); }
        .si-dash { box-sizing: border-box; background: #f3f4f6; padding: 9% 6% 6%; display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 1fr; gap: 5%; }
        .scr-tablet_portrait .si-dash { grid-template-columns: repeat(2, 1fr); }
        .si-dash::before { content: ""; position: absolute; left: 6%; right: 6%; top: 3%; height: 3%; border-radius: 1px; background: #039be5; }
        .si-dash i { position: relative; border-radius: 1px; background: #fff; box-shadow: 0 0 0 0.25px #d5d9de; }
        .si-dash i::after { content: ""; position: absolute; left: 14%; top: 22%; width: 26%; height: 26%; border-radius: 50%; background: var(--c, #ffb300); }
        .si-dash i:nth-child(2) { --c: #43a047; } .si-dash i:nth-child(3) { --c: #1e88e5; } .si-dash i:nth-child(4) { --c: #8e24aa; }
        .si-dash i:nth-child(5) { --c: #e53935; } .si-dash i:nth-child(6) { --c: #00897b; }
        .si-dash i:nth-child(2)::after { animation: tab-blink 2.4s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .si-saver { background: radial-gradient(circle at 30% 30%, #18263a, #06080c 70%); }
        .si-saver b {
          position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%); white-space: nowrap; line-height: 1.1;
          color: #cfe3ff; font-weight: 300; font-size: 9px; letter-spacing: 0.02em; animation: tab-drift 9s ease-in-out infinite; animation-delay: var(--anim-offset, 0s);
        }
        .scr-tablet_portrait .si-saver b { font-size: 6.5px; }
        .si-saver b small { display: block; font-size: 0.42em; text-align: center; color: #7f97b5; letter-spacing: 0.04em; }
        @keyframes tab-blink { 50% { opacity: 0.25; } }
        @keyframes tab-drift { 0%, 100% { translate: -6cqw 0; } 50% { translate: 6cqw 0; } }

        /* The pictures. */
        .si-sunset::before { content: ""; position: absolute; left: 0; top: 0; width: 300%; height: 300%; background: linear-gradient(115deg, #1e3c72, #2a7fba 25%, #f4a261 50%, #e76f51 70%, #264653); animation: scr-drift 9s ease-in-out infinite alternate; animation-delay: var(--anim-offset, 0s); }
        .si-sunset b { position: absolute; width: 16%; aspect-ratio: 1; border-radius: 50%; left: 58%; top: 24%; background: #ffe9a8; box-shadow: 0 0 8px #ffd166; }
        .si-sunset i { position: absolute; left: -10%; width: 120%; bottom: -30%; height: 62%; border-radius: 50%; background: #1d3b2a; opacity: 0.9; }
        .si-aquarium { background: linear-gradient(180deg, #4fc3f7, #0277bd 70%, #01579b); }
        .si-aquarium .sand { position: absolute; left: 0; right: 0; bottom: 0; height: 14%; background: #e0c38c; border-radius: 40% 60% 0 0 / 100% 100% 0 0; }
        .si-aquarium .weed { position: absolute; bottom: 8%; width: 3%; height: 40%; border-radius: 50% 50% 0 0; background: #2e7d32; transform-origin: bottom; animation: scr-sway 3s ease-in-out infinite alternate; animation-delay: var(--anim-offset, 0s); }
        .si-aquarium .fish { position: absolute; left: 0; width: 13%; height: 12%; border-radius: 50%; background: var(--f); animation: scr-swim var(--sw) linear infinite; animation-delay: var(--anim-offset, 0s); }
        .si-aquarium .fish::after { content: ""; position: absolute; left: -30%; top: 10%; width: 40%; height: 80%; background: var(--f); clip-path: polygon(0 0, 100% 50%, 0 100%); }
        .si-aquarium .fish::before { content: ""; position: absolute; right: 18%; top: 28%; width: 12%; aspect-ratio: 1; border-radius: 50%; background: #111; }
        .si-aquarium .bub { position: absolute; bottom: 10%; width: 3%; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.7); animation: scr-rise 3s ease-in infinite; animation-delay: var(--anim-offset, 0s); }
        .si-bars { background: linear-gradient(90deg, #c0c0c0 0 14.3%, #c0c000 0 28.6%, #00c0c0 0 42.9%, #00c000 0 57.2%, #c000c0 0 71.5%, #c00000 0 85.8%, #0000c0 0); }
        .si-bars::before {
          content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 22%;
          background: linear-gradient(90deg, #0000c0 0 14.3%, #131313 0 28.6%, #c000c0 0 42.9%, #131313 0 57.2%, #00c0c0 0 71.5%, #131313 0 85.8%, #c0c0c0 0);
        }
        .si-bars b { position: absolute; left: 50%; top: 40%; width: 30%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; border: 1px solid #fff; box-shadow: 0 0 0 1px #000; }
        /* The match as television shows it: the stand full, the pitch mown in
           stripes, a goal at each end and two teams after the ball. */
        .si-football { background: repeating-linear-gradient(180deg, #43a047 0 9%, #388e3c 9% 18%); }
        .si-football .crowd {
          position: absolute; left: 0; right: 0; top: 0; height: 22%; background-color: #263238;
          background-image: radial-gradient(circle, #ef5350 0 0.7px, transparent 0.9px), radial-gradient(circle, #ffee58 0 0.7px, transparent 0.9px), radial-gradient(circle, #e0e0e0 0 0.7px, transparent 0.9px), radial-gradient(circle, #42a5f5 0 0.7px, transparent 0.9px);
          background-size: 4px 3px, 5px 3px, 3px 4px, 6px 3px; background-position: 0 0, 2px 1px, 1px 2px, 3px 0;
        }
        .si-football .lines { position: absolute; left: 6%; right: 6%; top: 30%; bottom: 8%; border: 1px solid rgba(255, 255, 255, 0.8); }
        .si-football .lines::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; border-left: 1px solid rgba(255, 255, 255, 0.8); }
        .si-football .lines::after { content: ""; position: absolute; left: 50%; top: 50%; width: 20%; height: 44%; transform: translate(-50%, -50%); border: 1px solid rgba(255, 255, 255, 0.8); border-radius: 50%; }
        .si-football .goal { position: absolute; top: 48%; width: 4%; height: 24%; border: 1px solid #fff; background: repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.35) 0 1px, transparent 1px 2px); }
        .si-football .goal.l { left: 2%; border-right: none; } .si-football .goal.r { right: 2%; border-left: none; }
        .si-football .pl { position: absolute; left: 0; width: 3.4%; height: 13%; border-radius: 1px 1px 0.5px 0.5px; background: linear-gradient(180deg, transparent 0 30%, var(--k) 30% 72%, #f5f5f5 72% 84%, #222 84%); animation: scr-chase 3.4s ease-in-out infinite alternate; animation-delay: var(--anim-offset, 0s); }
        .si-football .pl::before { content: ""; position: absolute; left: 12%; top: 0; width: 76%; height: 30%; border-radius: 50%; background: #f1c27d; }
        .si-football .ball { position: absolute; left: 0; top: 0; width: 3.6%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #222 0 22%, #fff 26%); box-shadow: 0 0 0 0.4px #222; animation: scr-chase 3.4s ease-in-out infinite alternate, scr-hop 0.85s ease-in-out infinite alternate; animation-delay: var(--anim-offset, 0s); }
        .si-football .score { position: absolute; left: 3%; top: 3%; padding: 0 1.5px; background: #111; color: #fff; font: 700 4.5px/1.4 Arial, sans-serif; border-left: 2px solid #e53935; }
        .si-space {
          background: radial-gradient(circle at 20% 30%, #fff 0 0.6%, transparent 0.8%), radial-gradient(circle at 70% 20%, #fff 0 0.5%, transparent 0.7%), radial-gradient(circle at 85% 70%, #fff 0 0.6%, transparent 0.8%),
            radial-gradient(circle at 40% 80%, #fff 0 0.4%, transparent 0.6%), radial-gradient(circle at 55% 45%, #fff 0 0.4%, transparent 0.6%), radial-gradient(circle at 10% 75%, #fff 0 0.5%, transparent 0.7%), linear-gradient(160deg, #0b1030, #1a0f3a);
        }
        .si-space b { position: absolute; right: 8%; top: 18%; width: 26%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #ffcc80, #e65100); }
        .si-space b::after { content: ""; position: absolute; left: -30%; right: -30%; top: 42%; height: 16%; border: 1px solid rgba(255, 224, 178, 0.8); border-radius: 50%; transform: rotate(-15deg); }
        .si-space i { position: absolute; left: 0; top: 0; transform: rotate(55deg); width: 5%; height: 16%; border-radius: 50% 50% 15% 15%; background: #eceff1; animation: scr-fly 5s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .si-space i::after { content: ""; position: absolute; left: 20%; right: 20%; top: 100%; height: 60%; border-radius: 0 0 50% 50%; background: linear-gradient(#ffeb3b, #ff5722 60%, transparent); }
        /* The old screensaver of a DVD player: the logo bounces off the
           edges, and once in about two minutes it lands right in a corner. */
        .si-bounce { background: #050505; }
        .si-bounce .logo {
          position: absolute; left: 0; top: 0; width: 14px; height: 9px; box-sizing: border-box; display: flex; align-items: center; justify-content: center;
          font: 900 6px/1 Arial, sans-serif; letter-spacing: -0.3px; border-radius: 2px; color: #03a9f4; border: 1px solid currentColor;
          animation: scr-bx 4.1s linear infinite alternate, scr-by 2.9s linear infinite alternate, scr-hue 5.4s steps(6) infinite, scr-pop 118.9s linear infinite; animation-delay: var(--anim-offset, 0s);
        }
        .si-bounce .flash { position: absolute; inset: 0; z-index: 2; background: #fff; opacity: 0; animation: scr-flash 118.9s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .si-bounce .bit { position: absolute; top: -12%; width: 3%; height: 5%; background: var(--c); opacity: 0; animation: scr-confetti 118.9s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .si-desktop { background: linear-gradient(160deg, #5b8def, #7e57c2 60%, #4a3a8a); }
        .si-desktop i { position: absolute; border-radius: 1px; background: rgba(255, 255, 255, 0.92); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25); }
        .si-desktop i::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px; background: #cfd8e3; }
        .si-desktop i.mv { animation: scr-drag 4s ease-in-out infinite alternate; animation-delay: var(--anim-offset, 0s); }
        .si-desktop u { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(20, 22, 30, 0.55); }
        .si-code { background: #1e1e2e; }
        .si-code .lines { position: absolute; left: 6%; right: 6%; top: 0; height: 200%; animation: scr-scroll 6s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .si-code .lines i { display: block; height: 1.6px; margin: 0 0 2.2px var(--x); width: var(--w); border-radius: 1px; background: var(--c); }
        .si-pong { background: #000; }
        .si-pong::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; border-left: 1px dashed rgba(255, 255, 255, 0.5); }
        .si-pong .pad { position: absolute; top: 0; width: 3%; height: 24%; background: #fff; animation: scr-pad 1.9s ease-in-out infinite alternate; animation-delay: var(--anim-offset, 0s); }
        .si-pong .pad.r { animation-duration: 2.3s; animation-direction: alternate-reverse; }
        .si-pong .ball { position: absolute; left: 0; top: 0; width: 4%; aspect-ratio: 1; background: #fff; animation: scr-pbx 1.6s linear infinite alternate, scr-pby 1.1s linear infinite alternate; animation-delay: var(--anim-offset, 0s); }
        .si-pong .score { position: absolute; top: 6%; left: 0; right: 0; text-align: center; color: #fff; font: 700 5px/1 monospace; letter-spacing: 6px; }
        .si-home { background: linear-gradient(160deg, #141821, #232a38); }
        .si-home i { position: absolute; width: 20%; height: 24%; border-radius: 1.5px; background: var(--c); }
        .si-home i.f { outline: 1px solid #fff; outline-offset: 0.5px; }
        .si-home u { position: absolute; left: 6%; top: 9%; width: 40%; height: 7%; border-radius: 1px; background: rgba(255, 255, 255, 0.35); }
        @keyframes scr-breathe { 50% { opacity: 0.25; } }
        /* Moved by translate and transform alone (#170), in shares of the screen. */
        @keyframes scr-drift { to { transform: translate(-66.67%, -33.33%); } }
        @keyframes scr-sway { from { transform: rotate(-8deg); } to { transform: rotate(8deg); } }
        @keyframes scr-swim { from { translate: -20cqw 0; } to { translate: 110cqw 0; } }
        @keyframes scr-rise { to { translate: 0 -95cqh; opacity: 0.2; } }
        @keyframes scr-chase { from { translate: 14cqw 0; } to { translate: 80cqw 0; } }
        @keyframes scr-hop { from { transform: translateY(58cqh); } to { transform: translateY(74cqh); } }
        @keyframes scr-fly { from { translate: -10cqw 90cqh; } to { translate: 105cqw -20cqh; } }
        @keyframes scr-bx { from { translate: 0 0; } to { translate: calc(100cqw - 14px) 0; } }
        @keyframes scr-by { from { transform: translateY(0); } to { transform: translateY(calc(100cqh - 9px)); } }
        @keyframes scr-hue { to { filter: hue-rotate(360deg); } }
        @keyframes scr-pop { 0% { scale: 1.5; } 1.2%, 100% { scale: 1; } }
        @keyframes scr-flash { 0% { opacity: 0.85; } 0.8%, 100% { opacity: 0; } }
        @keyframes scr-confetti { 0% { opacity: 1; transform: translateY(0) rotate(0); } 1.6% { opacity: 1; transform: translateY(70px) rotate(540deg); } 1.61%, 100% { opacity: 0; } }
        @keyframes scr-drag { to { transform: translate(-20%, -8%); } }
        @keyframes scr-scroll { to { transform: translateY(-50%); } }
        @keyframes scr-pad { from { translate: 0 10cqh; } to { translate: 0 66cqh; } }
        @keyframes scr-pbx { from { translate: 8cqw 0; } to { translate: 88cqw 0; } }
        @keyframes scr-pby { from { transform: translateY(6cqh); } to { transform: translateY(88cqh); } }
        @media (prefers-reduced-motion: reduce) { .machine .scr-pic *, .machine .scr-pic *::before, .machine .scr-led, .machine .tab-cam { animation: none !important; animation-delay: var(--anim-offset, 0s); } }
  `,
};
}
