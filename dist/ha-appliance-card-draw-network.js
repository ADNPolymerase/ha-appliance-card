// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The network drawing and its CSS, loaded by the card the first time it shows one.
export default function defineDrawing(deps) {
// A page still running the card of an earlier release: an arrow to reload.
if (!deps || deps.__v !== "5.52.2") return { draw: () => '<div class="machine" style="display:flex;align-items:center;justify-content:center;font-size:28px;opacity:.5">\u21bb</div>', css: "" };
let { ARC_BUTTONS, ARC_COLORS, BATTERY_LAYOUTS, BBQ_LAYOUTS, BLANKET_COLORS, CABINET_COLORS, CAMERA_LAYOUTS, CANDLE_COLORS, CHARGER_MODES, CO2_ALERT, CO2_COLORS, CO2_WARN, CONVECTOR_LAYOUTS, DIFFUSER_LAYOUTS, DOOR_TRANS_S, EV_FLOW_DEFAULT, FT_FLAVORS, FW_LIGHTS, GAS_COLORS, HRV_LAYOUTS, LAMP_LAYOUTS, LAMP_SPOTS, LAMP_WARM, LAPTOP_COLORS, MAILBOX_LAYOUTS, MAILBOX_MAX_LETTERS, MB3_PAL, MOWER_COLORS, MW_DISHES, NETATMO_COLORS, NET_LAYOUTS, OVEN_DISHES, RACK_TRANS_S, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_LAYOUTS, SCREEN_LAYOUTS, SCREEN_LIT, SCREEN_TABLETS, SHADE_COLORS, SHELTER_COLORS, SOFA_COLORS, SOLAR_LAYOUTS, STAIR_MATERIALS, STAR_LAYOUTS, T, TANK_COLORS, TOASTER_LAYOUTS, TOOL_PACK_COLORS, TREE_PALETTES, TV_LIFT_LAYOUTS, VACUUM_COLORS, VEHICLE_COLORS, co2LevelOf, cvF, esc, hueFinishOf, lampColorOf, ntPhotoArea, ntTint, numberOrNull, photoH, t, thsColor, zoneColumns } = deps;
// The LEDs of one device do not blink in step.
function ntDelay(i, step, mod) {
  return `animation-delay: calc(-${((i * step) % mod).toFixed(2)}s + var(--anim-offset, 0s))`;
}

// A switch: its ports in one or two rows, the first `lit` of them up. A real
// one numbers them odd on top and even below, with the LEDs of the bottom row
// under its ports.
function ntSwitch(n, lit) {
  const rows = n <= 8 ? 1 : 2, per = n / rows, x0 = 14, span = 79, pitch = span / per;
  const pw = +(pitch * 0.78).toFixed(2), ph = n >= 32 ? 5 : 6, lw = Math.max(1, +(pw * 0.32).toFixed(2));
  const top = rows === 1 ? 42 : 33, h = rows === 1 ? 24 : 38, ys = rows === 1 ? [51] : [42, 55];
  let html = `<div class="nt-body" style="left:0;top:${top}px;width:96px;height:${h}px"></div>
          <div class="nt-hi" style="left:4px;top:${top + 2.5}px;width:88px"></div>
          <div class="nt-led nt-pw" style="left:5px;top:${top + 7}px"></div>
          <div class="nt-led" style="left:5px;top:${top + 13}px"></div>`;
  for (let i = 0; i < n; i++) {
    const r = rows === 1 ? 0 : i % 2, c = rows === 1 ? i : Math.floor(i / 2);
    const x = +(x0 + c * pitch + (pitch - pw) / 2).toFixed(2), ly = r === 0 ? -2.4 : ph + 0.9;
    html += `<div class="nt-port${i < lit ? " up" : ""}" style="left:${x}px;top:${ys[r]}px;width:${pw}px;height:${ph}px">`
      + `<i class="a" style="left:0.2px;top:${ly}px;width:${lw}px"></i>`
      + `<i class="b" style="right:0.2px;top:${ly}px;width:${lw}px;${ntDelay(i, 0.37, 1.3)}"></i></div>`;
  }
  return `${html}<div class="nt-vent" style="left:${x0}px;top:${top + h - 4}px;width:${span}px;height:2.5px"></div>
          <div class="nt-floor" style="left:6px;width:84px;top:${top + h}px"></div>`;
}

// A NAS seen from the front, the way Synology draws theirs: the LEDs down the
// left, one per bay, then the bays. An empty bay has no tray and its LED stays
// dark.
function ntNas(bays, disks) {
  // Eight bays make a wide, lower box with slimmer trays, like a DS1821+.
  const big = bays > 4, tw = big ? 8.5 : 13, gap = big ? 1.2 : 2, strip = 11, h = big ? 64 : 74;
  const w = +(strip + bays * tw + (bays - 1) * gap + (big ? 4 : 6)).toFixed(1), step = big ? 4.3 : 6;
  const x = Math.round((96 - w) / 2), y = 104 - h - 4;
  const leds = ["nt-pw", "nt-lan"].concat(Array.from({ length: bays }, (_, i) => `d-${disks[i] || "gen"}`));
  let html = `<div class="nt-body" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:4px"></div>`;
  html += leds.map((k, i) => `<div class="nt-led ${k}" style="left:${x + 4}px;top:${+(y + 8 + i * step).toFixed(1)}px;${ntDelay(i, 0.45, 2.8)}"></div>`).join("");
  html += `<div class="nt-led" style="left:${x + 4}px;top:${+(y + 8 + leds.length * step).toFixed(1)}px"></div>
          <div class="nt-key" style="left:${x + 2.5}px;top:${y + h - 11}px;width:6px;height:6px"></div>`;
  for (let i = 0; i < bays; i++) {
    const tx = +(x + strip + i * (tw + gap)).toFixed(1);
    html += `<div class="nt-bay" style="left:${tx}px;top:${y + 5}px;width:${tw}px;height:${h - 10}px"></div>`;
    if (disks[i] !== "empty") {
      const m = big ? 1.8 : 3;
      html += `<div class="nt-handle" style="left:${+(tx + m).toFixed(1)}px;top:${y + 8}px;width:${+(tw - 2 * m).toFixed(1)}px;height:3px"></div>
          <div class="nt-tray" style="left:${+(tx + m).toFixed(1)}px;top:${y + 16}px;width:${+(tw - 2 * m).toFixed(1)}px;height:${h - 28}px"></div>`;
    }
  }
  return `${html}<div class="nt-floor" style="left:${x + 4}px;width:${w - 8}px;top:${y + h}px"></div>`;
}

// A server tower: four drive bays, a fan behind its grille and the power
// button.
function ntServer(disks, fanOff) {
  let html = `<div class="nt-body" style="left:28px;top:6px;width:40px;height:98px"></div>
          <div class="nt-vent" style="left:33px;top:11px;width:30px;height:12px"></div>`;
  for (let i = 0; i < 4; i++) {
    const y = 28 + i * 13;
    html += `<div class="nt-bay" style="left:33px;top:${y}px;width:30px;height:10px"></div>`;
    if (disks[i] !== "empty") html += `<div class="nt-handle" style="left:36px;top:${y + 4}px;width:14px;height:1.4px"></div>`;
    html += `<div class="nt-led d-${disks[i] || "gen"}" style="left:58px;top:${y + 3.5}px;${ntDelay(i, 0.6, 2.8)}"></div>`;
  }
  return `${html}<div class="nt-fan${fanOff ? " stop" : ""}" style="left:38px;top:81px;width:20px;height:20px"></div>
          <div class="nt-key" style="left:59px;top:84px;width:6px;height:6px"></div>
          <div class="nt-led nt-pw" style="left:60.7px;top:85.7px"></div>
          <div class="nt-led" style="left:60.7px;top:94px"></div>
          <div class="nt-floor" style="left:24px;width:48px;bottom:0"></div>`;
}

// A mini PC (#129), Beelink style: a low blue box in three-quarter view, its
// top finely perforated, two USB ports, a jack and the red power button on a
// black panel, vents along its side. Busy, its light flickers and warm air
// leaves the vents.
function ntMiniPc() {
  const vents = Array.from({ length: 6 }, (_, i) => `<path d="M${72 + i * 2.6} ${57 - i * 1.3} V${74 - i * 1.3}" stroke="#141a2a" stroke-width="1.1" stroke-linecap="round"/>`).join("");
  const heat = [0, 1, 2].map((i) => `<path class="nt-heat" d="M${76 + i * 5} ${50 - i * 2} q-2 -4 0 -8 q2 -4 0 -8" stroke="#ffb74d" stroke-width="1" fill="none" stroke-linecap="round" style="animation-delay:${(i * .4).toFixed(1)}s"/>`).join("");
  return `<svg class="nt-svg" viewBox="0 0 96 108" style="position:absolute;left:0;top:0;width:96px;height:108px;overflow:visible">
<defs><linearGradient id="mpc-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a6a99"/><stop offset="1" stop-color="#3f4c78"/></linearGradient>
<linearGradient id="mpc-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46547f"/><stop offset="1" stop-color="#323e63"/></linearGradient>
<linearGradient id="mpc-side" x1="0" x2="1"><stop offset="0" stop-color="#2c3758"/><stop offset="1" stop-color="#222b47"/></linearGradient>
<pattern id="mpc-dots" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".35" fill="#1c2440" opacity=".7"/></pattern></defs>
<filter id="mpc-sh" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="1.5"/></filter><polygon points="9 86 68 86 91 74 92 77 70 90 10 90" fill="#000" opacity=".26" filter="url(#mpc-sh)"/>
<path d="M10 55 Q10 53 12 52 L30 42 Q32 41 34 41 L86 41 Q89 41 88 43 L70 53 Q68 54 66 54 L12 54 Z" fill="url(#mpc-top)"/>
<path d="M10 55 Q10 53 12 52 L30 42 Q32 41 34 41 L86 41 Q89 41 88 43 L70 53 Q68 54 66 54 L12 54 Z" fill="url(#mpc-dots)"/>
<path d="M68 54 L88 43 Q90 42 90 45 V73 Q90 75 88 76 L70 86 Q68 87 68 85 Z" fill="url(#mpc-side)"/>${vents}
<rect x="10" y="54" width="58" height="33" rx="2.4" fill="url(#mpc-front)"/>
<path d="M12 54.6 H66" stroke="#8a9bd0" stroke-width=".6" opacity=".6"/>
<rect x="15" y="59" width="48" height="23" rx="2" fill="#0d0f13"/>
<rect x="19" y="66.5" width="9" height="4.4" rx=".6" fill="#2a2d33"/><rect x="20" y="67.4" width="7" height="1.7" fill="#2f6fd6"/>
<rect x="31" y="66.5" width="9" height="4.4" rx=".6" fill="#2a2d33"/><rect x="32" y="67.4" width="7" height="1.7" fill="#2f6fd6"/>
<circle cx="45.5" cy="68.7" r="1.5" fill="#1e2126" stroke="#4a4f57" stroke-width=".4"/>
<circle class="nt-pwring" cx="55" cy="70" r="5" fill="#c62828"/><circle cx="55" cy="70" r="4" fill="#e53935"/>
<path d="M53.2 68 A2.6 2.6 0 1 0 56.8 68" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M55 66.6 V69.6" stroke="#fff" stroke-width=".8" stroke-linecap="round"/>
<circle class="nt-act" cx="45.5" cy="62.6" r=".7" fill="#2a2d33"/>
<g class="nt-heatg">${heat}</g>
</svg>`;
}

// A Raspberry Pi (four of them), in millimetres of the real one: x runs along
// the board to the network and USB ports, y across it, z up. The corner of the
// network port is the nearest.
const rpAt = (len, fx, fy) => (x, y, z = 0) => [+(fx - (len - x) * .68 + y * .58).toFixed(2), +(fy - (len - x) * .3 - y * .36 - z * .74).toFixed(2)];
const rpPoly = (at, pts, fill, more = "") => `<polygon points="${pts.map((p) => at(...p).join(" ")).join(" ")}" fill="${fill}" stroke="${fill}" stroke-width=".25" stroke-linejoin="round"${more}/>`;
// A box: its top, its long side in front on the left, its end on the right.
const rpBox = (at, x, y, z, w, d, h, top, left, right) => rpPoly(at, [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], left)
  + rpPoly(at, [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right)
  + rpPoly(at, [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top);
// What lies flat at the height z, drawn in millimetres.
const rpFlat = (at, z, inner) => { const [ox, oy] = at(0, 0, z); return `<g transform="matrix(.68 .3 .58 -.36 ${ox} ${oy})">${inner}</g>`; };
const rpFan = (cx, cy, r, stop, blade) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#15181b"/><g transform="translate(${cx} ${cy})"><g class="rp-fan${stop ? " stop" : ""}">${Array.from({ length: 9 }, (_, i) => `<path d="M0 0 L${r * .86} ${-r * .2} A${r * .9} ${r * .9} 0 0 1 ${r * .88} ${r * .2} Z" fill="${blade}" transform="rotate(${i * 40})"/>`).join("")}</g><circle r="${r * .42}" fill="#2a2e33"/><circle r="${r * .2}" fill="#4a5157"/></g>`;
// The network port and the two pairs of USB, on the end of the board at x.
const rpPorts = (at, x, usb) => {
  const face = (y0, y1, z0, z1, fill) => rpPoly(at, [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], fill);
  const pair = (y, tongue) => [2.4, 10].map((z) => face(y, y + 13, z, z + 6, "#17191c") + face(y + 1.6, y + 11.4, z + 2.6, z + 4.4, tongue)).join("");
  const lamp = (y, cls) => { const [cx, cy] = at(x, y, 13.4); return `<circle class="rp-led ${cls}" cx="${cx}" cy="${cy}" r=".75"/>`; };
  return `${face(4, 16.4, 2, 12.2, "#101214")}${face(7, 13.4, 2, 4.4, "#c9a33a")}${lamp(5.4, "rp-link")}${lamp(15, "rp-data")}${pair(22.6, usb)}${pair(40.6, "#e8eaec")}`;
};
const rpHeat = (x, y) => `<g class="nt-heatg">${[0, 1, 2].map((i) => `<path class="nt-heat" d="M${x + i * 6} ${y - i * 1.5} q-2 -4 0 -8 q2 -4 0 -8" stroke="#ffb74d" stroke-width="1" fill="none" stroke-linecap="round" style="animation-delay:${(i * .4).toFixed(1)}s"/>`).join("")}</g>`;
const rpLight = (p, r = 1) => `<circle class="rp-glow" cx="${p[0]}" cy="${p[1]}" r="${r * 2.6}" filter="url(#rp-bl)"/><circle class="rp-led rp-act" cx="${p[0]}" cy="${p[1]}" r="${r}"/>`;
const rpBerry = (x, y, k, fill, leaf) => `<g transform="translate(${x} ${y}) scale(${k} ${-k})"><path d="M-.4 -4.4 C-3.4 -7.4 -5.6 -5.6 -4 -3.8 Z M.4 -4.4 C3.4 -7.4 5.6 -5.6 4 -3.8 Z" fill="${leaf}"/><g fill="${fill}"><circle cx="0" cy="-2.2" r="1.5"/><circle cx="-2.8" cy="-1" r="1.5"/><circle cx="2.8" cy="-1" r="1.5"/><circle cx="-1.5" cy="1" r="1.6"/><circle cx="1.5" cy="1" r="1.6"/><circle cx="-3.4" cy="2" r="1.2"/><circle cx="3.4" cy="2" r="1.2"/><circle cx="0" cy="3.7" r="1.5"/></g></g>`;
function rpBoard(five, fanOff) {
  const at = rpAt(85, 62, 87), metal = ["#e3e7ea", "#9ba3aa", "#c3c9ce"], black = ["#33383d", "#17191c", "#22262a"];
  const box = (x, y, z, w, d, h, c) => rpBox(at, x, y, z, w, d, h, ...c);
  const pins = Array.from({ length: 20 }, (_, i) => { const a = at(9 + i * 2.54, 52.2, 3), b = at(9 + i * 2.54, 52.2, 9.5); return `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#d9bd6a" stroke-width=".55"/>`; }).join("");
  const holes = [[3.5, 3.5], [61.5, 3.5], [3.5, 52.5], [61.5, 52.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#e9d27a"/><circle cx="${x}" cy="${y}" r="1.5" fill="#0c3a24"/>`).join("");
  const chip = (x, y, w, d, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${d}" fill="${fill}"/>`;
  // The cooler of a Pi 5: a row of fins, then the blower.
  const cooler = () => {
    const fins = Array.from({ length: 7 }, (_, i) => box(10 + i * 3.3, 8, 3.4, 1.7, 40, 9, ["#eef1f3", "#9ba3aa", "#b9c0c6"])).join("");
    return box(8, 7, 2, 53, 42, 1.4, ["#d4d9dd", "#8d959c", "#a8b0b6"]) + fins + box(34, 11, 3.4, 27, 32, 8.4, ["#c9cfd4", "#2a2e33", "#3a4046"])
      + rpFlat(at, 11.8, `<circle cx="47.5" cy="27" r="12.4" fill="#8d959c"/>${rpFan(47.5, 27, 11.6, fanOff, "#5a6269")}<circle cx="36.6" cy="13.8" r="1.1" fill="#6d757c"/><circle cx="58.4" cy="40.2" r="1.1" fill="#6d757c"/>`);
  };
  const edge = five ? box(6.7, -1.2, 1.6, 9, 7.4, 3.2, metal) + box(22.6, -1.2, 1.6, 6.6, 7.6, 3, metal) + box(35.8, -1.2, 1.6, 6.6, 7.6, 3, metal)
    : box(6.6, -1.2, 1.6, 8, 5.6, 2.8, metal) + box(24.5, -1.4, 1.6, 15, 11.6, 6.4, metal) + box(50, -2.4, 1.6, 7, 14, 6, black);
  const hole = (x, w, h, z = 2.4) => rpPoly(at, [[x, -1.4, z], [x + w, -1.4, z], [x + w, -1.4, z + h], [x, -1.4, z + h]], "#101214");
  return `<polygon points="${[[0, 0], [85, 0], [85, 56], [0, 56]].map(([x, y]) => at(x, y, -4).join(" ")).join(" ")}" fill="#000" opacity=".25" filter="url(#rp-bl)"/>
${rpBox(at, 0, 0, 0, 85, 56, 1.6, "url(#rp-pcb)", "#0d4a2e", "#0a3b25")}
${rpFlat(at, 1.6, `${holes}<path d="M12 6 H58 M8 20 V44 M66 22 H80 M66 38 H80 M20 50 H60" stroke="#7fd6a4" stroke-width=".5" opacity=".5" fill="none"/>${five ? "" : `${chip(20, 20, 15, 15, "#c7cdd2")}${chip(21.4, 21.4, 12.2, 12.2, "#e6eaed")}${chip(41, 22, 12, 12, "#1d2125")}${chip(5, 36, 11, 10, "#c7cdd2")}${chip(62, 24, 8, 8, "#1d2125")}${rpBerry(48, 43, .9, "#e9f5ee", "#e9f5ee")}`}${chip(60, 13, 3, 10, "#efe6cf")}`)}
${box(7, 50, 1.6, 52, 5, 2.4, black)}${pins}
${box(71, 40.4, 1.6, 17, 13.4, 15.6, metal)}${box(71, 22.4, 1.6, 17, 13.4, 15.6, metal)}
${five ? cooler() : ""}${box(66, 3.6, 1.6, 21, 15.4, 13.4, metal)}
${rpPorts(at, 88, five ? "#2f74d8" : "#e8eaec")}
${edge}${five ? hole(8, 6.4, 1.6) + hole(23.6, 4.6, 1.5) + hole(36.8, 4.6, 1.5) : hole(7.6, 6, 1.4) + hole(26, 12, 3.8)}
${rpLight(at(2.4, 9, 1.8), 1.1)}${rpHeat(38, 34)}`;
}
// The official case, its lid off: the red tray, the white frame that dips on
// the side, and the clear plate that holds the fan.
function rpCase(fanOff) {
  const L = 94, W = 64, H = 26, at = rpAt(L, 63, 90);
  const p = (x, y, z) => at(x, y, z).join(" ");
  const slot = (x) => rpPoly(at, [[x, 0, 9.6], [x + 8, 0, 9.6], [x + 8, 0, 14], [x, 0, 14]], "#7d1030") + rpPoly(at, [[x + 1.2, 0, 10.6], [x + 6.8, 0, 10.6], [x + 6.8, 0, 13], [x + 1.2, 0, 13]], "#16181a");
  return `<polygon points="${p(0, 0, -5)} ${p(L, 0, -5)} ${p(L, W, -5)} ${p(0, W, -5)}" fill="#000" opacity=".25" filter="url(#rp-bl)"/>
<path d="M${p(3, 0, 0)} L${p(L - 3, 0, 0)} Q${p(L, 0, 0)} ${p(L, 3, 0)} L${p(L, W - 3, 0)} L${p(L, W - 1, 3)} V${at(L, W - 1, H - 3)[1]} L${p(L, 3, H)} Q${p(L, 0, H)} ${p(L - 3, 0, H)} L${p(3, 0, H)} Q${p(0, 0, H)} ${p(0, 2, H)} L${p(0, 2, 2)} Q${p(0, 0, 0)} ${p(3, 0, 0)} Z" fill="#c2184b"/>
<path d="M${p(0, 1, 21)} L${p(38, 0, 21)} C${p(50, 0, 21)} ${p(54, 0, 6)} ${p(68, 0, 5)} L${p(L - 2, 0, 5)} Q${p(L, 0, 5)} ${p(L, 2, 5)} L${p(L, W - 1, 5)} L${p(L, W - 1, H - 2)} L${p(L, 3, H)} Q${p(L, 0, H)} ${p(L - 3, 0, H)} L${p(3, 0, H)} Q${p(0, 0, H)} ${p(0, 2, H)} Z" fill="url(#rp-white)"/>
${rpPoly(at, [[L, 3, 5], [L, W - 1, 5], [L, W - 1, H - 2], [L, 3, H]], "#d9dde0")}${rpPoly(at, [[L, 3, 0], [L, W - 1, 1], [L, W - 1, 5], [L, 3, 5]], "#9c1039")}
${slot(9)}${slot(25)}${slot(39)}
<path d="M${p(3, 0, H)} L${p(L - 3, 0, H)} Q${p(L, 0, H)} ${p(L, 3, H)} L${p(L, W - 3, H)} Q${p(L, W, H)} ${p(L - 3, W, H)} L${p(3, W, H)} Q${p(0, W, H)} ${p(0, W - 3, H)} L${p(0, 3, H)} Q${p(0, 0, H)} ${p(3, 0, H)} Z" fill="#f4f6f7" stroke="#cfd4d8" stroke-width=".3"/>
${rpFlat(at, H, `<rect x="9" y="7" width="62" height="50" rx="2" fill="#a30f3d"/><rect x="11" y="9" width="58" height="46" rx="1.5" fill="#1b6a45"/><rect x="11" y="9" width="58" height="46" rx="1.5" fill="#c9d3d6" opacity=".72"/><path d="M13 53 L40 11 M22 53 L46 14" stroke="#fff" stroke-width="2.4" opacity=".35"/><rect x="20" y="15" width="36" height="34" rx="4" fill="#dfe6e8" opacity=".55"/>${rpFan(38, 32, 15, fanOff, "#4a5157")}${rpBerry(63, 18, .9, "#8d9aa0", "#8d9aa0")}`)}
<g transform="translate(0 -3.2)">${rpPorts(at, L, "#2f74d8")}</g>${rpLight(at(3.6, 0, 11.6), 1.1)}${rpHeat(38, 26)}`;
}
// A plain black box, a fan in its lid.
function rpBlack(fanOff) {
  const L = 94, W = 64, H = 30, at = rpAt(L, 63, 90);
  const p = (x, y, z) => at(x, y, z).join(" ");
  const slot = (x, w) => rpPoly(at, [[x, 0, 6], [x + w, 0, 6], [x + w, 0, 12], [x, 0, 12]], "#0a0b0c");
  const vent = (x) => rpPoly(at, [[x, 0, 19], [x + 2, 0, 19], [x + 2, 0, 27], [x, 0, 27]], "#0d0e10");
  const screw = (x, y) => `<circle cx="${x}" cy="${y}" r="2.3" fill="#8b939a"/><path d="M${x - 1.3} ${y} h2.6 M${x} ${y - 1.3} v2.6" stroke="#2c3135" stroke-width=".7"/>`;
  const ring = (r) => `<circle cx="47" cy="32" r="${r}" fill="none" stroke="#6d757c" stroke-width="1.1"/>`;
  return `<polygon points="${p(0, 0, -5)} ${p(L, 0, -5)} ${p(L, W, -5)} ${p(0, W, -5)}" fill="#000" opacity=".28" filter="url(#rp-bl)"/>
<path d="M${p(3, 0, 0)} L${p(L - 3, 0, 0)} Q${p(L, 0, 0)} ${p(L, 3, 0)} L${p(L, W, 0)} L${p(L, W, H)} L${p(L, 3, H)} Q${p(L, 0, H)} ${p(L - 3, 0, H)} L${p(3, 0, H)} Q${p(0, 0, H)} ${p(0, 3, H)} L${p(0, 3, 3)} Q${p(0, 0, 0)} ${p(3, 0, 0)} Z" fill="#23272b"/>
${rpPoly(at, [[L, 3, 0], [L, W, 0], [L, W, H], [L, 3, H]], "#30363b")}
<path d="M${p(1.6, 0, 16)} L${p(L - 2, 0, 16)} L${p(L, 2, 16)} L${p(L, W, 16)}" fill="none" stroke="#0c0d0f" stroke-width=".7"/>
${slot(8, 9)}${slot(24, 7)}${slot(37, 7)}${[54, 59, 64, 69, 74, 79].map(vent).join("")}
<path d="M${p(3, 0, H)} L${p(L - 3, 0, H)} Q${p(L, 0, H)} ${p(L, 3, H)} L${p(L, W - 3, H)} Q${p(L, W, H)} ${p(L - 3, W, H)} L${p(3, W, H)} Q${p(0, W, H)} ${p(0, W - 3, H)} L${p(0, 3, H)} Q${p(0, 0, H)} ${p(3, 0, H)} Z" fill="#3b4147" stroke="#5a6269" stroke-width=".4"/>
${rpFlat(at, H, `<circle cx="47" cy="32" r="23" fill="#17191c"/>${rpFan(47, 32, 21, fanOff, "#4d555c")}${ring(22.4)}${ring(15.5)}<path d="M31 16 L63 48 M63 16 L31 48" stroke="#6d757c" stroke-width="1.1"/>${screw(25, 10)}${screw(69, 10)}${screw(25, 54)}${screw(69, 54)}`)}
<g transform="translate(0 -1.6)">${rpPorts(at, L, "#2f74d8")}</g>${rpLight(at(3.6, 0, 9), 1.1)}${rpHeat(47, 25)}`;
}
// An Argon ONE, from its photo: every port on one side, the slopes and vents
// of its lid.
function rpArgon() {
  const P = (pts, fill, more = "") => `<polygon points="${pts}" fill="${fill}" stroke="${fill}" stroke-width="1" stroke-linejoin="round"${more}/>`;
  // Along the side of the ports: u from the near corner, v up.
  const side = (u0, u1, v0, v1, fill) => { const q = (u, v) => `${(245 + u * 2.52).toFixed(1)} ${(377 - u * 1.46 - v * .84).toFixed(1)}`; return P(`${q(u0, v0)} ${q(u1, v0)} ${q(u1, v1)} ${q(u0, v1)}`, fill); };
  const vents = (x, y, dx, dy, lx, ly) => Array.from({ length: 6 }, (_, i) => `<path d="M${x + i * dx} ${y + i * dy} l${lx} ${ly}" stroke="#0b0c0e" stroke-width="5" stroke-linecap="round"/>`).join("");
  const teeth = Array.from({ length: 26 }, (_, i) => { const u = 3 + i * 3.7; return side(u, u + 1.7, 80, 88, "#0b0c0e"); }).join("");
  return `<g transform="translate(-.6 21.5) scale(.176)"><polygon points="62 222 212 384 245 388 505 240 495 224 240 366" fill="#000" opacity=".3" filter="url(#rp-bl9)"/>
${P("62 165 210 312 213 376 62 214", "#1d2024")}${P("210 312 240 288 245 378 213 376", "#262a2f")}${side(0, 100, 0, 100, "#2b2f35")}
${P("103 130 335 40 445 100 290 186", "#3d434a")}${P("103 130 290 186 240 288 210 312 62 165", "#30353b")}${P("290 186 445 100 497 146 497 156 240 288", "#363b42")}${P("335 40 350 40 497 146 445 100", "#2a2e33")}
<path d="M103 130 L335 40 M290 186 L445 100 M290 186 L240 288 M103 130 L290 186" stroke="#565d65" stroke-width="2" fill="none" opacity=".8"/>
${vents(104, 164, 15, 9, -15, 30)}${vents(352, 62, 10, 7, 26, 4)}${teeth}
${side(5, 9, 46, 62, "#0b0c0e")}${side(3, 11, 16, 28, "#0b0c0e")}${side(16, 20.5, 16, 62, "#0b0c0e")}${side(29, 33.5, 16, 62, "#0b0c0e")}
${side(40, 57, 10, 64, "#c9cfd4")}${side(42, 55, 14, 58, "#0f1113")}${side(45, 52, 14, 26, "#c9a33a")}
${[[62, "#2f74d8"], [82, "#e8eaec"]].map(([u, c]) => side(u, u + 15, 8, 74, "#c9cfd4") + [12, 44].map((v) => side(u + 1.2, u + 13.8, v, v + 26, "#15181b") + side(u + 3, u + 12, v + 12, v + 20, c)).join("")).join("")}
<g transform="translate(377 316)"><circle class="rp-led rp-link" cx="-22" cy="-30" r="4.5"/><circle class="rp-led rp-data" cx="6" cy="-46" r="4.5"/></g>
<circle class="rp-glow" cx="228" cy="334" r="15" filter="url(#rp-bl9)"/><circle class="rp-led rp-act" cx="228" cy="334" r="6"/></g>${rpHeat(36, 28)}`;
}
function ntRaspberry(style, fanOff) {
  return `<svg class="nt-svg" viewBox="0 0 96 108" style="position:absolute;left:0;top:0;width:96px;height:108px;overflow:visible">
<defs><linearGradient id="rp-pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f8a56"/><stop offset="1" stop-color="#136640"/></linearGradient><linearGradient id="rp-white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e6"/></linearGradient>
<filter id="rp-bl" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="1.3"/></filter><filter id="rp-bl9" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="8"/></filter></defs>
${style === "black" ? `<g transform="translate(5.8 6.5) scale(.88)">${rpBlack(fanOff)}</g>` : style === "case" ? `<g transform="translate(5.8 6.5) scale(.88)">${rpCase(fanOff)}</g>` : style === "argon" ? `<g transform="translate(-4.6 -5) scale(1.09)">${rpArgon()}</g>` : rpBoard(style !== "board", fanOff)}
</svg>`;
}

// A rack behind its glass door: fans on top, a patch panel, a switch, a NAS
// and a server.
function ntRack(fanOff) {
  const fan = fanOff ? " stop" : "";
  const ports = [1, 1, 1, 0, 1, 1].map((up, i) => `<div class="nt-port${up ? " up" : ""}" style="left:${30 + i * 7}px;top:41.5px;width:5.5px;height:5px">`
    + `<i class="a" style="left:0.2px;top:-2.4px;width:1.6px"></i><i class="b" style="right:0.2px;top:-2.4px;width:1.6px;${ntDelay(i, 0.37, 1.3)}"></i></div>`).join("");
  const bays = [0, 1, 2].map((i) => `<div class="nt-bay" style="left:${24 + i * 15}px;top:52px;width:13px;height:12px"></div>`
    + `<div class="nt-led d-gen" style="left:${33 + i * 15}px;top:54px;${ntDelay(i, 0.5, 2.8)}"></div>`).join("");
  const jacks = Array.from({ length: 8 }, (_, i) => `<div class="nt-jack" style="left:${25 + i * 6}px;top:27px;width:4px;height:3px"></div>`).join("");
  return `<div class="nt-body" style="left:14px;top:2px;width:68px;height:102px"></div>
          <div class="nt-dark" style="left:19px;top:7px;width:58px;height:92px"></div>
          <div class="nt-fan${fan}" style="left:28px;top:9px;width:11px;height:11px"></div>
          <div class="nt-fan${fan}" style="left:57px;top:9px;width:11px;height:11px"></div>
          <div class="nt-u" style="left:21px;top:24px;width:54px;height:9px"></div>${jacks}
          <div class="nt-u" style="left:21px;top:35px;width:54px;height:11px"></div>
          <div class="nt-led nt-pw" style="left:24px;top:39px"></div>${ports}
          <div class="nt-u" style="left:21px;top:49px;width:54px;height:18px"></div>${bays}
          <div class="nt-led nt-pw" style="left:70px;top:53px"></div>
          <div class="nt-led" style="left:70px;top:59px"></div>
          <div class="nt-u" style="left:21px;top:70px;width:54px;height:12px"></div>
          <div class="nt-vent" style="left:24px;top:73px;width:30px;height:6px"></div>
          <div class="nt-led nt-lan" style="left:70px;top:75px"></div>
          <div class="nt-u" style="left:21px;top:85px;width:54px;height:11px;opacity:0.55"></div>
          <div class="nt-glass" style="left:19px;top:7px;width:58px;height:92px"></div>
          <div class="nt-handle" style="left:78px;top:46px;width:2px;height:14px;background:#8a929c"></div>
          <div class="nt-floor" style="left:10px;width:76px;bottom:0"></div>`;
}

// A router or an ISP's box, flat on the shelf with its antennas up: the power,
// internet and Wi-Fi lights, then one per LAN port. The Wi-Fi waves rise from
// it while it is up, faster when it is busy, and not at all with its Wi-Fi off.
// A lost internet link puts it in alert, every light red.
function ntRouter() {
  const waves = [[42, 52, 12], [36, 46, 24], [30, 40, 36]].map(([top, l, w], i) =>
    `<div class="nt-wave" style="left:${48 - w / 2}px;top:${top}px;width:${w}px;height:${w}px;${ntDelay(i, 0.3, 2.4)}"></div>`).join("");
  const lan = [0, 1, 2, 3].map((i) => `<div class="nt-led nt-lan" style="left:${56 + i * 6}px;top:83px;${ntDelay(i, 0.45, 2.4)}"></div>`).join("");
  return `${waves}
          <div class="nt-ant" style="left:20px;top:46px;width:3.5px;height:30px;transform:rotate(-8deg)"></div>
          <div class="nt-ant" style="left:72.5px;top:46px;width:3.5px;height:30px;transform:rotate(8deg)"></div>
          <div class="nt-ant" style="left:46px;top:52px;width:3.5px;height:24px"></div>
          <div class="nt-body" style="left:10px;top:74px;width:76px;height:20px;border-radius:6px"></div>
          <div class="nt-hi" style="left:16px;top:76px;width:64px"></div>
          <div class="nt-led nt-pw" style="left:18px;top:83px"></div>
          <div class="nt-led nt-wan" style="left:26px;top:83px"></div>
          <div class="nt-led nt-wl" style="left:34px;top:83px"></div>${lan}
          <div class="nt-vent" style="left:18px;top:89px;width:60px;height:2px"></div>
          <div class="nt-floor" style="left:8px;width:80px;top:94px"></div>`;
}

// A FRITZ!Box (#142), white with its red accents, its five lights labelled
// Power, Internet, WLAN, Fon and Info. flat: the models lying down.
function ntFritz(flat) {
  const labels = ["Power", "Internet", "WLAN", "Fon", "Info"];
  const keys = ["pw", "inet", "wl", "fon", "info"];
  const defs = `<defs><linearGradient id="fz-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3e6e9"/><stop offset=".3" stop-color="#ffffff"/><stop offset="1" stop-color="#eef0f2"/></linearGradient>
<linearGradient id="fz-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2343b"/><stop offset="1" stop-color="#a8141b"/></linearGradient>
<pattern id="fz-perf" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".45" fill="#9aa1a8" fill-opacity=".5"/></pattern></defs>`;
  const waves = (cy) => [[cy + 12, 12], [cy + 6, 24], [cy, 36]].map(([top, w], i) =>
    `<div class="nt-wave" style="left:${48 - w / 2}px;top:${top}px;width:${w}px;height:${w}px;${ntDelay(i, 0.3, 2.4)}"></div>`).join("");
  if (flat) {
    const leds = keys.map((k, i) => `<rect class="fz-led fz-${k}" x="${52 + i * 6.4}" y="${69.6 - i * 0.2}" width="3.6" height="1.3" rx=".6"/>`).join("");
    return `${waves(34)}<svg class="nt-svg" viewBox="0 0 96 108" width="96" height="108" style="position:absolute;left:0;top:0;overflow:visible">${defs}
<ellipse cx="48" cy="92" rx="42" ry="3" fill="#000" opacity=".16"/>
<path d="M17 58 H79 L89 74 H7 Z" fill="url(#fz-w)" stroke="#000" stroke-opacity=".18" stroke-width=".4"/>
<path d="M17 58 H79 L82.6 63.6 H13.4 Z" fill="url(#fz-r)"/>
<path d="M7 74 H89 V86 Q89 89 86 89 H10 Q7 89 7 86 Z" fill="#f4f5f7" stroke="#000" stroke-opacity=".18" stroke-width=".4"/>
<path d="M7 74.4 H89" stroke="#fff" stroke-width=".8"/>
<rect x="9" y="76" width="78" height="11" fill="url(#fz-perf)" opacity=".7"/>
<text x="12" y="85" font-size="4" font-family="Arial, sans-serif" font-weight="700" fill="#b81c23">FRITZ!Box</text>
${leds}
</svg>`;
  }
  // The 7583 and its kin: a white slab wider than tall, standing on a thin red
  // foot that curls up at its right end, the lights in a column top right.
  const leds = keys.map((k, i) => `<rect class="fz-led fz-${k}" x="75" y="${45 + i * 4.6}" width="3.4" height="1.5" rx=".7"/><text x="73" y="${46.3 + i * 4.6}" font-size="2.5" font-family="Arial, sans-serif" fill="#8a9097" text-anchor="end">${labels[i]}</text>`).join("");
  return `${waves(8)}<svg class="nt-svg" viewBox="0 0 96 108" width="96" height="108" style="position:absolute;left:0;top:0;overflow:visible">${defs}
<ellipse cx="49" cy="96" rx="38" ry="2.4" fill="#000" opacity=".18"/>
<path d="M82 42 L86 39.5 V86 L82 88.5 Z" fill="#c9ced3"/>
<path d="M14 45 Q14 42 17 42 H82 V88.5 H14 Z" fill="url(#fz-w)" stroke="#000" stroke-opacity=".18" stroke-width=".4"/>
<path d="M17 42 L21 39.5 H86 L82 42 Z" fill="#f7f8f9" stroke="#000" stroke-opacity=".1" stroke-width=".3"/>
${leds}
<path d="M13 95.5 V89.6 Q13 88.5 14.1 88.5 H79 Q81.6 88.5 83 86.2 L84.6 83.4 Q85.8 82 86.8 83.4 Q87.2 84 87.2 85 V92.8 L84.4 95.5 Z" fill="url(#fz-r)"/>
<path d="M84.4 95.5 L87.2 92.8 V85" fill="none" stroke="#7d0f14" stroke-width=".5"/>
<path d="M13 95.5 H84.4" stroke="#7d0f14" stroke-width=".6"/>
<text x="15.5" y="93.8" font-size="3.6" font-family="Arial, sans-serif" font-weight="700" fill="#fff">FRITZ!Box</text>
</svg>`;
}
function networkHtml(cls, n) {
  const layout = NET_LAYOUTS.includes(n.layout) ? n.layout : "nas";
  const disks = n.disks || [];
  const inner = layout === "switch" ? ntSwitch(n.ports || 8, n.lit || 0)
    : layout === "server" ? ntServer(disks, n.fanOff)
      : layout === "rack" ? ntRack(n.fanOff)
        : layout === "router" ? (n.style === "fritz" || n.style === "fritz_flat" ? ntFritz(n.style === "fritz_flat") : ntRouter())
          : layout === "mini_pc" ? ntMiniPc()
          : layout === "raspberry" ? ntRaspberry(n.style, n.fanOff)
          : ntNas(n.bays || 2, disks);
  return `
        <div class="machine ${cls} nt nt-${n.mode || "off"} nt-l-${layout}${n.wifiOff ? " nt-nowifi" : ""}${n.noWan ? " nt-nowan" : ""}${n.update ? " nt-update" : ""}${n.guest ? " nt-guest" : ""}">${inner}
        </div>`;
}


return {
draw: (cls, ctx) => networkHtml(cls, ctx.network || {}),
css: () => `
        .machine.nt > * { position: absolute; }
        .nt-body {
          background: linear-gradient(180deg, var(--ac-body-hi, #4a5157), var(--ac-body, #33383d) 45%, var(--ac-body-lo, #1f2327));
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.22), 0 2px 3px rgba(0, 0, 0, 0.14); border-radius: 3px;
        }
        .nt-u {
          background: linear-gradient(180deg, var(--ac-body-hi, #4a5157), var(--ac-body, #33383d) 55%, var(--ac-body-lo, #1f2327));
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.28); border-radius: 1px;
        }
        .nt-hi { height: 1px; background: rgba(255, 255, 255, 0.12); }
        .nt-led { width: 2.6px; height: 2.6px; border-radius: 50%; background: #3d434a; }
        .nt-port { background: #111417; border-radius: 0.8px; }
        .nt-port i { position: absolute; height: 1.5px; border-radius: 0.5px; background: #3d434a; }
        .nt-bay { background: #16191c; border-radius: 1.5px; }
        .nt-tray { background: repeating-linear-gradient(180deg, rgba(255, 255, 255, 0.07) 0 1px, transparent 1px 3px); }
        .nt-handle { background: rgba(255, 255, 255, 0.16); border-radius: 1px; }
        .nt-key { border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.45); background: var(--ac-body-lo, #2a2e33); }
        .nt-dark { background: #121417; border-radius: 1px; }
        .nt-jack { background: #0d0f11; border-radius: 0.5px; }
        .nt-vent { background: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.45) 0 1.2px, transparent 1.2px 3px); opacity: 0.6; }
        .nt-fan {
          border-radius: 50%;
          background: radial-gradient(circle, #2a2e33 0 18%, transparent 19%),
            conic-gradient(#555c63 0 12%, #1b1e21 12% 25%, #555c63 25% 37%, #1b1e21 37% 50%, #555c63 50% 62%, #1b1e21 62% 75%, #555c63 75% 87%, #1b1e21 87%);
        }
        .nt-glass { border-radius: 2px; background: linear-gradient(115deg, rgba(255, 255, 255, 0.18) 0 20%, rgba(255, 255, 255, 0.03) 20% 100%); box-shadow: inset 0 0 0 1.5px rgba(0, 0, 0, 0.35); }
        .nt-floor { height: 5px; border-radius: 50%; background: radial-gradient(closest-side, rgba(0, 0, 0, 0.22), transparent); }
        .nt-on .nt-pw, .nt-busy .nt-pw { background: #2ecc71; box-shadow: 0 0 3px #2ecc71; }
        .nt-on .nt-lan { background: #2ecc71; animation: nt-flick 2.4s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .nt-lan { background: #2ecc71; animation: nt-flick 0.4s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-on .nt-port.up i.a, .nt-busy .nt-port.up i.a { background: #2ecc71; }
        .nt-on .nt-port.up i.b { background: #ffb300; animation: nt-flick 3.2s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .nt-port.up i.b { background: #ffb300; animation: nt-flick 0.45s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-on .d-ok, .nt-busy .d-ok { background: #2ecc71; }
        .nt-on .d-sleep, .nt-busy .d-sleep { background: #2ecc71; animation: nt-breathe 4s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-on .d-gen { background: #4fc3f7; animation: nt-flick 2.8s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-on .d-busy, .nt-busy .d-busy, .nt-busy .d-gen { background: #4fc3f7; animation: nt-flick 0.35s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-on .d-warn, .nt-busy .d-warn { background: #ff9800; box-shadow: 0 0 3px #ff9800; }
        .nt-on .d-fail, .nt-busy .d-fail { background: #f44336; box-shadow: 0 0 3px #f44336; animation: nt-blink 1s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-on .nt-fan:not(.stop) { animation: nt-spin 1.6s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .nt-fan:not(.stop) { animation: nt-spin 0.5s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-alert .nt-fan { animation: nt-spinstop 3.2s cubic-bezier(0.3, 0, 0.35, 1) infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-alert .nt-led, .nt-alert .nt-port.up i { background: #f44336; box-shadow: 0 0 3px #f44336; animation: nt-blink 1s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-alert .nt-led.d-empty { background: #3d434a; box-shadow: none; animation: none; animation-delay: var(--anim-offset, 0s); }
        .nt-ant { background: linear-gradient(90deg, var(--ac-body-lo, #1f2327), var(--ac-body-hi, #4a5157)); border-radius: 1.6px 1.6px 0.8px 0.8px; }
        .nt-wave { border: 2px solid transparent; border-top-color: #4fc3f7; border-radius: 50%; opacity: 0; }
        .nt-on .nt-wave, .nt-busy .nt-wave { animation: nt-wave 2.4s ease-out infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .nt-wave { animation-duration: 1.2s; }
        .nt-nowifi .nt-wave { display: none; }
        .nt-on .nt-wan, .nt-busy .nt-wan { background: #2ecc71; }
        .nt-on .nt-wl, .nt-busy .nt-wl { background: #4fc3f7; box-shadow: 0 0 2px #4fc3f7; }
        .nt-nowifi .nt-wl { background: #3d434a; box-shadow: none; }
        @keyframes nt-wave { 0% { opacity: 0; } 30% { opacity: 0.9; } 100% { opacity: 0; } }
        /* A FRITZ!Box's lights (#142). */
        .fz-led { fill: #c5cad0; }
        .nt-on .fz-pw, .nt-busy .fz-pw, .nt-alert .fz-pw { fill: #2ecc71; }
        .nt-on .fz-inet, .nt-busy .fz-inet { fill: #2ecc71; }
        .nt-on .fz-wl, .nt-busy .fz-wl, .nt-alert .fz-wl { fill: #2ecc71; }
        .nt-nowifi .fz-wl, .nt-nowan .fz-inet { fill: #c5cad0; }
        .nt-guest .fz-info { fill: #2ecc71; }
        .nt-update .fz-info { fill: #2ecc71; animation: nt-blink 1s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-alert .fz-info { fill: #f44336; animation: nt-blink 1s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-off .fz-led, .nt-unav .fz-led { fill: #c5cad0; animation-name: none; }
        .machine.nt-unav { opacity: 0.45; filter: grayscale(1); }
        .nt-l-mini_pc .nt-pwring { opacity: .35; }
        .nt-on .nt-pwring, .nt-busy .nt-pwring { opacity: 1; filter: drop-shadow(0 0 2px #ff5252); }
        .nt-on .nt-act, .nt-busy .nt-act { fill: #4fc3f7; }
        .nt-busy .nt-act { animation: nt-flick 0.35s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-alert .nt-act { fill: #f44336; animation: nt-blink 1s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-l-mini_pc .nt-heatg, .nt-l-raspberry .nt-heatg { opacity: 0; }
        /* A Raspberry Pi: its fan, its light and those of its network port. */
        .rp-led { fill: #3d434a; }
        .nt-on .rp-act, .nt-busy .rp-act { fill: #3ddc6a; animation: nt-flick 2.6s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .rp-act { animation-duration: 0.35s; }
        .nt-on .rp-link, .nt-busy .rp-link { fill: #3ddc6a; }
        .nt-on .rp-data { fill: #ffb300; animation: nt-flick 3.2s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .rp-data { fill: #ffb300; animation: nt-flick 0.45s infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-alert .rp-act { fill: #f44336; animation: nt-blink 1s steps(1) infinite; animation-delay: var(--anim-offset, 0s); }
        .rp-glow { opacity: 0; }
        .nt-on .rp-glow, .nt-busy .rp-glow { opacity: .75; fill: #3ddc6a; }
        .nt-alert .rp-glow { opacity: .8; fill: #f44336; }
        .nt-on .rp-fan:not(.stop) { animation: nt-spin 2s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .rp-fan:not(.stop), .nt-alert .rp-fan:not(.stop) { animation: nt-spin 0.6s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .nt-busy .nt-heatg, .nt-alert .nt-heatg { opacity: 1; }
        .nt-busy .nt-heat, .nt-alert .nt-heat { animation: nt-rise 1.6s ease-in infinite; animation-delay: var(--anim-offset, 0s); }
        @keyframes nt-rise { 0% { opacity: 0; transform: translateY(4px); } 30% { opacity: .9; } 100% { opacity: 0; transform: translateY(-6px); } }
        @keyframes nt-blink { 50% { opacity: 0.15; } }
        @keyframes nt-flick { 0%, 100% { opacity: 1; } 30% { opacity: 0.1; } 55% { opacity: 1; } 70% { opacity: 0.2; } }
        @keyframes nt-breathe { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.8; } }
        @keyframes nt-spin { to { transform: rotate(360deg); } }
        @keyframes nt-spinstop { 0% { transform: rotate(0); } 55%, 100% { transform: rotate(900deg); } }
        @media (prefers-reduced-motion: reduce) { .machine.nt * { animation-name: none !important; } }
  `,
};
}
