// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The lamp drawing and its CSS, loaded by the card the first time it shows one.
export default function defineDrawing(deps) {
// A page still running the card of an earlier release: an arrow to reload.
if (!deps || deps.__v !== "5.52.1") return { draw: () => '<div class="machine" style="display:flex;align-items:center;justify-content:center;font-size:28px;opacity:.5">\u21bb</div>', css: "" };
let { ARC_BUTTONS, ARC_COLORS, BATTERY_LAYOUTS, BBQ_LAYOUTS, BLANKET_COLORS, CABINET_COLORS, CAMERA_LAYOUTS, CANDLE_COLORS, CHARGER_MODES, CO2_ALERT, CO2_COLORS, CO2_WARN, CONVECTOR_LAYOUTS, DIFFUSER_LAYOUTS, DOOR_TRANS_S, EV_FLOW_DEFAULT, FT_FLAVORS, FW_LIGHTS, GAS_COLORS, HRV_LAYOUTS, LAMP_LAYOUTS, LAMP_SPOTS, LAMP_WARM, LAPTOP_COLORS, MAILBOX_LAYOUTS, MAILBOX_MAX_LETTERS, MB3_PAL, MOWER_COLORS, MW_DISHES, NETATMO_COLORS, NET_LAYOUTS, OVEN_DISHES, RACK_TRANS_S, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_LAYOUTS, SCREEN_LAYOUTS, SCREEN_LIT, SCREEN_TABLETS, SHADE_COLORS, SHELTER_COLORS, SOFA_COLORS, SOLAR_LAYOUTS, STAIR_MATERIALS, STAR_LAYOUTS, T, TANK_COLORS, TOASTER_LAYOUTS, TOOL_PACK_COLORS, TREE_PALETTES, TV_LIFT_LAYOUTS, VACUUM_COLORS, VEHICLE_COLORS, co2LevelOf, cvF, esc, hueFinishOf, lampColorOf, ntPhotoArea, ntTint, numberOrNull, photoH, t, thsColor, zoneColumns } = deps;
// A soft shadow on the floor, blurred so it reads as the object standing on
// the floor rather than a grey plate laid under it. footPath takes the outline
// of the footprint itself, for an appliance drawn in three-quarter view.
const shdBlur = (id, b) => `<filter id="${id}" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="${b}"/></filter>`;
const softShadow = (cx, cy, rx, ry, op = .26, b = 1.6) => { const id = `shd-${cx}-${cy}-${rx}`.replace(/\./g, "_"); return `${shdBlur(id, b)}<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${op}" filter="url(#${id})"/>`; };
const HUE_FINISH = { white: ["#cdd4da", "#ffffff", "#b9c2ca", "#aab3bb"], black: ["#1d2023", "#4c535a", "#121416", "#0c0d0f"], gold: ["#a97c22", "#f6dc93", "#8d6418", "#7a5714"], silver: ["#848d96", "#f1f4f6", "#737c85", "#69727b"] };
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
LAMP_SVGS.star_projector = (c) => starSvg("star_projector", c);
LAMP_SVGS.star_ball = (c) => starSvg("star_ball", c);
LAMP_SVGS.star_drum = (c) => starSvg("star_drum", c);
LAMP_SVGS.star_astronaut = (c) => starSvg("star_astronaut", c);
// Stairs (#144) in 3/4, as seen from below: five wooden steps climbing away
// to the right along the wall on their left. Each riser faces us, each tread
// is seen from above, the stairs' right side is the darker wood.
const LP_STAIR = { N: 5, W: 30, dx: 10, dy: -5, H: 12, x: (i) => 10 + i * 10, t: (i) => 90 - i * 17 };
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
// A strip of lawn for the garden lights.
const lpGrass = () => `<path d="M0 84 Q48 80 96 84 V94 H0 Z" fill="#6f9e4a"/>
<path d="M0 86 Q48 82.4 96 86" fill="none" stroke="#8bbd5c" stroke-width="1"/>
${Array.from({ length: 16 }, (_, i) => `<path d="M${3 + i * 6} 85 l1.2 -3.6 l1.2 3.6" fill="none" stroke="#4f7d33" stroke-width=".9" stroke-linejoin="round"/>`).join("")}`;
// One small twinkling bulb on a wire, with its own hue for effects.
const lpTwBulb = (x, y, i, r = 1.8) => `<g class="lp-seg lp-tw" style="filter:hue-rotate(${(i * 47) % 360}deg)"><circle class="lp-halo" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="${(r * 3.2).toFixed(1)}" fill="url(#lp-wH)"/>
<ellipse class="lp-lit" cx="${x.toFixed(1)}" cy="${(y + 2.6).toFixed(1)}" rx="${r}" ry="${(r * 1.4).toFixed(1)}"/></g>`;
const lpHueBody = (id, f) => `<linearGradient id="lp-${id}" x1="0" x2="1"><stop offset="0" stop-color="${f[0]}"/><stop offset=".4" stop-color="${f[1]}"/><stop offset="1" stop-color="${f[2]}"/></linearGradient>`;
// The oak top the table lamps stand on.
const lpHueTable = () => `<rect x="5" y="86" width="86" height="4.4" rx="1.2" fill="#a87b4f"/><rect x="5" y="86" width="86" height="1.2" rx=".6" fill="#c99a6b"/>`;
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
function lampHtml(cls, c) {
  const layout = LAMP_LAYOUTS.includes(c.layout) ? c.layout : "bulb";
  const flags = ["lp", `lp-l-${layout}`, `lp-m-${c.mode || "unav"}`, c.fx ? "lp-fx" : "", c.motion ? "lp-motion" : "", c.music ? "lp-music" : ""].filter(Boolean).join(" ");
  const rgb = Array.isArray(c.rgb) ? c.rgb : LAMP_WARM;
  // Dimmed down to a quarter, never out: a lamp at 1 % is still a lit lamp.
  const level = c.pct === null || c.pct === undefined ? 1 : 0.25 + 0.75 * Math.min(100, Math.max(0, c.pct)) / 100;
  return `
        <div class="machine ${cls} ${flags}" style="--lc:rgb(${rgb.join(",")});--lb:${level.toFixed(2)}"><svg class="lp-svg${STAR_LAYOUTS.includes(layout) ? " gx-svg" : ""}" viewBox="0 -6 96 108">${LAMP_SVGS[layout](c)}</svg></div>`;
}

const NT_FONT = `font-family="Roboto, 'Segoe UI', Helvetica, Arial, sans-serif"`;
// How wide the drawing is then, in px: as tall as the others, 240 px at most.
const photoBoxStyle = (ph) => photoH(ph) >= 134.9 ? "" : ` style="--ph-w: ${Math.round(Math.min(240, 108 * 120 / ph.h))}px; --ph-r: ${+(120 / ph.h).toFixed(4)}"`;
const photoBoxClass = (ph) => photoH(ph) >= 134.9 ? "" : " ph-wide";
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
// A screen on its photo, taken off: the area is its glass, and the picture
// it shows goes there, lit, with a little glow round it.
// A lamp on its photo, taken switched off (HACF #209): lit, a glow in its
// colour where its bulb is (one per area), brighter in the middle, and a
// wash of the same colour over the whole picture; dimmed with it.
function lampPhotoHtml(cls, c, ph) {
  const mode = c.mode || "unav", on = mode === "on", f = (n) => +n.toFixed(2);
  const col = `rgb(${(Array.isArray(c.rgb) ? c.rgb : LAMP_WARM).join(",")})`;
  const level = c.pct === null || c.pct === undefined ? 1 : 0.25 + 0.75 * Math.min(100, Math.max(0, c.pct)) / 100;
  let over = "";
  if (on) {
    const spots = ph.areas.map((a) => ({ cx: f((a[0] + a[2] / 2) * 1.2), cy: f(-10 + (a[1] + a[3] / 2) * photoH(ph) / 100), r: f(Math.max(a[2] * 1.2, a[3] * photoH(ph) / 100) / 2) }));
    const s0 = spots[0];
    over = `<defs><radialGradient id="lpp-w" cx="${s0.cx}" cy="${f(s0.cy - 12)}" r="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${col}" stop-opacity=".5"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>${spots.map((p, i) => `<radialGradient id="lpp-g${i}" cx="${p.cx}" cy="${p.cy}" r="${f(p.r * 3)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${col}" stop-opacity=".9"/><stop offset=".45" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><radialGradient id="lpp-c${i}" cx="${p.cx}" cy="${p.cy}" r="${f(p.r * 1.05)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`).join("")}</defs>
<g class="lpp-glow" opacity="${level.toFixed(2)}"><rect x="0" y="-10" width="120" height="135" fill="url(#lpp-w)" style="mix-blend-mode: screen"/>${spots.map((p, i) => `<rect x="0" y="-10" width="120" height="135" fill="url(#lpp-g${i})" style="mix-blend-mode: screen"/><rect x="0" y="-10" width="120" height="135" fill="url(#lpp-g${i})" style="mix-blend-mode: screen"/><circle cx="${p.cx}" cy="${p.cy}" r="${f(p.r * 1.05)}" fill="url(#lpp-c${i})"/>`).join("")}</g>`;
  }
  return `
        <div class="machine ${cls} ph-machine lp-photo lp-m-${mode}${photoBoxClass(ph)}"${photoBoxStyle(ph)}>${photoSvg(ph, over)}</div>`;
}

return {
draw: (cls, ctx) => (ctx.photo ? lampPhotoHtml(cls, ctx.lampDraw || {}, ctx.photo) : lampHtml(cls, ctx.lampDraw || {})),
css: () => `
        svg.lp-svg{position:absolute;left:0;top:0;width:96px;height:108px;overflow:hidden}
        .lp-halo{opacity:calc(var(--lb,1) * .85);transition:opacity .4s}
        .lp-beam{opacity:calc(var(--lb,1) * .55);transition:opacity .4s}
        .lp-wash{opacity:calc(var(--lb,1) * .5)}
        .lp-lit{fill:var(--lc)}
        .lp-litS{stroke:var(--lc)}
        .lp-stop{stop-color:var(--lc)}
        .lp-wall{fill:color-mix(in srgb,var(--primary-text-color,#212121) 6%,transparent)}
        .lp-ceiling{fill:color-mix(in srgb,var(--primary-text-color,#212121) 9%,transparent)}
        .lp-m-off .lp-halo,.lp-m-off .lp-beam,.lp-m-off .lp-wash,.lp-m-unav .lp-halo,.lp-m-unav .lp-beam,.lp-m-unav .lp-wash{opacity:0}
        .lp-m-off .lp-lit,.lp-m-unav .lp-lit{fill:#d9dee3}
        .lp-pir{fill:#ff1744;opacity:0;transition:opacity .3s}
        .lp-pirw{opacity:0}
        .lp-motion .lp-pir{opacity:.55;animation:lp-pir 1.2s ease-in-out infinite;animation-delay:var(--anim-offset,0s)}
        .lp-motion .lp-pirw{animation:lp-pirw 1.2s ease-out infinite;animation-delay:var(--anim-offset,0s)}
        @keyframes lp-pir{50%{opacity:.15}}
        @keyframes lp-pirw{0%{opacity:0;transform:translateY(-3px)}40%{opacity:1}100%{opacity:0;transform:translateY(3px)}}
        .lp-m-off .lp-litS,.lp-m-unav .lp-litS{stroke:#c5ccd3}
        .lp-m-off .lp-stop,.lp-m-unav .lp-stop{stop-color:#e3e7eb}
        .machine.lp-m-unav{opacity:.45;filter:grayscale(1)}
        .lp-fx .lp-seg{animation:lp-hue 3s linear infinite;animation-delay:var(--anim-offset,0s)}
        .lp-fx .lp-seg:nth-child(2n){animation-delay:-.6s}
        .lp-fx .lp-seg:nth-child(3n){animation-delay:-1.3s}
        .lp-fx .lp-seg:nth-child(5n){animation-delay:-2.1s}
        @keyframes lp-hue{to{filter:hue-rotate(360deg)}}
        .lp-m-on .lp-tw{animation:lp-tw 3s ease-in-out infinite}
        .lp-m-on .lp-tw:nth-child(2n){animation-delay:-.9s}
        .lp-m-on .lp-tw:nth-child(3n){animation-delay:-1.7s}
        .lp-m-on .lp-tw:nth-child(5n){animation-delay:-2.3s}
        .lp:not(.lp-fx) .lp-tw,.lp:not(.lp-fx) .lp-px{filter:none !important}
        .lp-fx.lp-m-on .lp-tw{animation:lp-tw 1.5s ease-in-out infinite,lp-hue 3s linear infinite}
        @keyframes lp-tw{0%,100%{opacity:1}50%{opacity:.45}}
        .cdl-tip{fill:var(--lc)}
        .cdl-core{fill:#fff8e6}
        .lp-m-off .cdl-tip,.lp-m-unav .cdl-tip{fill:#f1e8d5;stroke:#cdbfa3;stroke-width:.5}
        .lp-m-off .cdl-core,.lp-m-unav .cdl-core{opacity:.5}
        .cdl-f{transform-box:fill-box;transform-origin:50% 100%}
        .lp-m-on .cdl-f{animation:cdl-f 2.4s ease-in-out infinite;animation-delay:calc(var(--d,0s) + var(--anim-offset,0s))}
        .lp-m-on .cdl-g{animation:cdl-g 2.4s ease-in-out infinite;animation-delay:calc(var(--d,0s) + var(--anim-offset,0s))}
        @keyframes cdl-f{0%,100%{transform:rotate(-3deg) scaleY(1)}18%{transform:rotate(4deg) scaleY(1.09)}34%{transform:rotate(-1deg) scaleY(.94)}52%{transform:rotate(6deg) scaleY(1.03)}70%{transform:rotate(-5deg) scaleY(1.1)}86%{transform:rotate(1deg) scaleY(.96)}}
        @keyframes cdl-g{0%,100%{opacity:.92}18%{opacity:1}34%{opacity:.78}52%{opacity:.95}70%{opacity:1}86%{opacity:.82}}
        .gx-room{transition:opacity .8s}
        .gx-sky{opacity:calc(.35 + var(--lb,1) * .65);transition:opacity .8s}
        .gx-rays{opacity:calc(var(--lb,1) * .8);transition:opacity .8s}
        .gx-on{transition:opacity .8s}
        .lp-m-off .gx-room,.lp-m-unav .gx-room,.lp-m-off .gx-sky,.lp-m-off .gx-rays,.lp-m-off .gx-on,.lp-m-unav .gx-sky,.lp-m-unav .gx-rays,.lp-m-unav .gx-on{opacity:0}
        svg.gx-svg{border-radius:9px}
        .gx-d{transform-origin:48px 12px}
        .lp-m-on .gx-n0 .gx-d{animation:gx-a calc(14s / var(--gx,1)) ease-in-out infinite alternate;animation-delay:var(--anim-offset,0s)}
        .lp-m-on .gx-n1 .gx-d{animation:gx-b calc(11s / var(--gx,1)) ease-in-out infinite alternate;animation-delay:var(--anim-offset,0s)}
        .lp-m-on .gx-stars{animation:gx-a calc(30s / var(--gx,1)) ease-in-out infinite alternate;animation-delay:var(--anim-offset,0s)}
        .gx-n1{opacity:.7}
        .lp-fx.lp-m-on .gx-n0{animation:gx-x 9s ease-in-out infinite;animation-delay:var(--anim-offset,0s)}
        .lp-fx.lp-m-on .gx-n1{animation:gx-y 9s ease-in-out infinite;animation-delay:var(--anim-offset,0s)}
        .lp-fx.lp-m-on .gx-stars .lp-tw{animation:lp-tw 1.8s ease-in-out infinite}
        .lp-music.lp-m-on .gx-rays{animation:gx-m .6s ease-in-out infinite}
        @keyframes gx-a{from{transform:translate(-3px,-1px) rotate(-5deg) scale(1)}to{transform:translate(3px,1px) rotate(5deg) scale(1.08)}}
        @keyframes gx-b{from{transform:translate(3.5px,1px) rotate(6deg) scale(1.1)}to{transform:translate(-3.5px,-1px) rotate(-6deg) scale(1)}}
        @keyframes gx-x{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes gx-y{0%,100%{opacity:.3}50%{opacity:1}}
        @keyframes gx-m{0%,100%{opacity:.35}50%{opacity:1}}
        @media (prefers-reduced-motion: reduce) { .machine.lp * { animation-name: none !important; } }
  `,
};
}
