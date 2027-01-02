// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The home_battery drawing and its CSS, loaded by the card the first time it shows one.
export default function defineDrawing(deps) {
// A page still running the card of an earlier release: an arrow to reload.
if (!deps || deps.__v !== "5.52.3") return { draw: () => '<div class="machine" style="display:flex;align-items:center;justify-content:center;font-size:28px;opacity:.5">\u21bb</div>', css: "" };
let { ARC_BUTTONS, ARC_COLORS, BATTERY_LAYOUTS, BBQ_LAYOUTS, BLANKET_COLORS, CABINET_COLORS, CAMERA_LAYOUTS, CANDLE_COLORS, CHARGER_MODES, CO2_ALERT, CO2_COLORS, CO2_WARN, CONVECTOR_LAYOUTS, DIFFUSER_LAYOUTS, DOOR_TRANS_S, EV_FLOW_DEFAULT, FT_FLAVORS, FW_LIGHTS, GAS_COLORS, HRV_LAYOUTS, LAMP_LAYOUTS, LAMP_SPOTS, LAMP_WARM, LAPTOP_COLORS, MAILBOX_LAYOUTS, MAILBOX_MAX_LETTERS, MB3_PAL, MOWER_COLORS, MW_DISHES, NETATMO_COLORS, NET_LAYOUTS, OVEN_DISHES, RACK_TRANS_S, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_LAYOUTS, SCREEN_LAYOUTS, SCREEN_LIT, SCREEN_TABLETS, SHADE_COLORS, SHELTER_COLORS, SOFA_COLORS, SOLAR_LAYOUTS, STAIR_MATERIALS, STAR_LAYOUTS, T, TANK_COLORS, TOASTER_LAYOUTS, TOOL_PACK_COLORS, TREE_PALETTES, TV_LIFT_LAYOUTS, VACUUM_COLORS, VEHICLE_COLORS, co2LevelOf, cvF, esc, hueFinishOf, lampColorOf, ntPhotoArea, ntTint, numberOrNull, photoH, t, thsColor, zoneColumns } = deps;
// A soft shadow on the floor, blurred so it reads as the object standing on
// the floor rather than a grey plate laid under it. footPath takes the outline
// of the footprint itself, for an appliance drawn in three-quarter view.
const shdBlur = (id, b) => `<filter id="${id}" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="${b}"/></filter>`;
const softShadow = (cx, cy, rx, ry, op = .26, b = 1.6) => { const id = `shd-${cx}-${cy}-${rx}`.replace(/\./g, "_"); return `${shdBlur(id, b)}<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${op}" filter="url(#${id})"/>`; };
const ENERGY_CSS = `
        svg.en-e{position:absolute;left:0;top:0;width:96px;height:108px;overflow:visible}
        .en-sun,.en-moon,.en-stars,.en-clouds{display:none}
        .en-sky-day .en-sun,.en-sky-low .en-sun{display:block}
        .en-sky-low .en-clouds{display:block}
        .en-sky-night .en-moon,.en-sky-night .en-stars{display:block}
        .en-rays{transform-box:fill-box;transform-origin:center;animation:en-spin 12s linear infinite}
        .en-sky-low .en-rays{animation:none;opacity:.5}
        .en-cloud{animation:en-drift 6s ease-in-out infinite}
        .en-cloud.en-c2{--d0:-3s}
        .en-stars circle{fill:#f5d76e;animation:en-twinkle 2.4s ease-in-out infinite}
        .en-stars circle:nth-child(2){--d0:-.8s}
        .en-stars circle:nth-child(3){--d0:-1.6s}
        .en-shine{opacity:0;animation:en-shine 4s ease-in-out infinite}
        .sol-m-day .en-shine{opacity:.55}
        .sol-m-low .en-shine{opacity:.25;animation-duration:7s}
        .en-wire{fill:none;stroke:#2b3137;stroke-width:1.4}
        .sol-ef{fill:none;stroke:#ffca28;stroke-width:1.8;stroke-dasharray:2.4 3.6;stroke-linecap:round;opacity:0}
        .sol-m-day .sol-ef{opacity:1;animation:en-flow .6s linear infinite}
        .sol-m-low .sol-ef{opacity:1;animation:en-flow 1.6s linear infinite}
        .sol-led{fill:#5a636b}
        .sol-m-day .sol-led,.sol-m-low .sol-led{fill:#2ecc71}
        .sol-m-error .sol-led{fill:#f44336;animation:en-blink 1s steps(1) infinite}
        .machine.sol-m-unav,.machine.bat-m-unav{opacity:.45;filter:grayscale(1)}
        .bat-lvl{fill:#43a047}
        .bat-m-discharging .bat-lvl{fill:#fb8c00}
        .bat-low .bat-lvl{fill:#f44336}
        .bat-m-error .bat-lvl{fill:#9aa1a8}
        .bat-m-unav .bat-lvl{fill:none}
        .bat-sweep{opacity:0}
        .bat-m-charging .bat-sweep{opacity:1;animation:en-sweep 2.2s ease-in-out infinite}
        .bat-reserve{stroke:#ffb300}
        .bat-bf{fill:none;stroke-width:2;stroke-dasharray:3 4;stroke-linecap:round;opacity:0}
        .bat-m-charging .bat-bf.bat-in{opacity:1;stroke:#43a047;animation:en-flow .7s linear infinite}
        .bat-m-discharging .bat-bf.bat-out{opacity:1;stroke:#ff9800;animation:en-flow .7s linear infinite}
        .bat-led{fill:#5a636b}
        .bat-m-charging .bat-led{fill:#43a047;animation:en-breathe 1.6s ease-in-out infinite}
        .bat-m-discharging .bat-led{fill:#ff9800}
        .bat-m-idle .bat-led,.bat-m-full .bat-led{fill:#43a047}
        .bat-m-error .bat-led{fill:#f44336;animation:en-blink 1s steps(1) infinite}
        .bat-lcd{font:700 10px/1 Roboto,Arial,sans-serif;fill:#7fe3ff;text-anchor:middle}
        .bat-lcd.bat-lcd-s{font-size:7px}
        .bat-m-charging .bat-lcd,.bat-m-full .bat-lcd{fill:#9cf09a}
        .bat-m-discharging .bat-lcd{fill:#ffcc80}
        .bat-low .bat-lcd{fill:#ff8a80}
        .bat-bolt{display:none}
        .bat-m-charging .bat-bolt{display:block;animation:en-breathe 1.6s ease-in-out infinite}
        .en-smoke,.en-ang{display:none}
        .sol-m-error .en-smoke,.sol-m-error .en-ang,.bat-m-error .en-smoke,.bat-m-error .en-ang{display:block}
        .en-smoke .en-pf{transform-box:fill-box;transform-origin:50% 100%;animation:en-puff 2s ease-out infinite}
        .en-smoke .en-pf2{--d0:-1s}
        .en-smoke .en-o{fill:#111417}
        .en-smoke .en-f{fill:#6b737b}
        .en-ang path{fill:none;stroke:#e53935;stroke-width:1.9;stroke-linecap:round}
        .en-ang{transform-box:fill-box;transform-origin:center;animation:en-angp .7s ease-in-out infinite alternate}
        @keyframes en-spin{to{transform:rotate(360deg)}}
        @keyframes en-drift{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}
        @keyframes en-twinkle{0%,100%{opacity:.25}50%{opacity:1}}
        @keyframes en-shine{0%{transform:translateX(-70px)}60%,100%{transform:translateX(90px)}}
        @keyframes en-flow{to{stroke-dashoffset:-14}}
        @keyframes en-blink{50%{opacity:.15}}
        @keyframes en-breathe{0%,100%{opacity:.4}50%{opacity:1}}
        @keyframes en-sweep{from{transform:translateY(0)}to{transform:translateY(-40px)}}
        @keyframes en-puff{0%{transform:translateY(5px) scale(.45);opacity:0}20%{opacity:1}75%{opacity:1}100%{transform:translateY(-7px) scale(1.08);opacity:0}}
        @keyframes en-angp{from{transform:scale(.8)}to{transform:scale(1.15)}}
        .machine.en * { animation-delay: calc(var(--d0, 0s) + var(--anim-offset, 0s)) !important; }
        @media (prefers-reduced-motion: reduce) { .machine.en * { animation-name: none !important; } }
`;

// The drawings of the panels and the battery, built once: only their classes
// change with what they do, and the battery's level and reserve.
const ENERGY_SMOKE = (x, y, k) => {
  const C = [[13, 23, 5.5], [20, 18, 6.5], [27, 22, 5], [17, 12, 4.5], [24, 11, 4]];
  const puff = (c, dx, dy, kk) => `<g class="en-pf ${c}">${C.map(([cx, cy, r]) => `<circle class="en-o" cx="${(cx * kk + dx).toFixed(1)}" cy="${(cy * kk + dy).toFixed(1)}" r="${(r * kk + 1.4).toFixed(1)}"/>`).join("")}${C.map(([cx, cy, r]) => `<circle class="en-f" cx="${(cx * kk + dx).toFixed(1)}" cy="${(cy * kk + dy).toFixed(1)}" r="${(r * kk).toFixed(1)}"/>`).join("")}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${k})"><g class="en-smoke">${puff("en-pf1", 0, 0, 1)}${puff("en-pf2", -2, 2, 0.85)}</g></g>`;
};
const ENERGY_ANGER = (x, y) => `<g transform="translate(${x} ${y})"><g class="en-ang"><path d="M3.5 1.5 Q3.5 4 1 4"/><path d="M6 1.5 Q6 4 8.5 4"/><path d="M3.5 9.5 Q3.5 7 1 7"/><path d="M6 9.5 Q6 7 8.5 7"/></g></g>`;
// EcoFlow's home batteries, drawn from the maker's photos. The STREAM (Ultra,
// Pro, Max, AC, AC Pro) is a steel door on a dark shell with a light strip
// down its edge, the Ultra X the same at twice the width, the STREAM 5000 a
// plain box whose slanted top carries a display, and the PowerOcean a column
// of packs under its inverter. The light strip shows the level; only the
// STREAM 5000 has digits, like the real one.
const ECOFLOW_LAYOUTS = ["stream", "stream_x", "stream_5000", "powerocean"];
function ecoflowSvg(layout, pct, res, shown) {
  const r1 = (v) => Math.round(v * 10) / 10;
  const steel = (id, x2, y2) => `<linearGradient id="${id}" x1="0" y1="${y2 ? 0 : .06}" x2="${x2}" y2="${y2}"><stop offset="0" style="stop-color:var(--ac-body-lo,#77797b)"/><stop offset=".3" style="stop-color:var(--ac-body,#8b8d8f)"/><stop offset=".78" style="stop-color:var(--ac-body-hi,#cfd1d2)"/><stop offset="1" style="stop-color:var(--ac-body,#a3a5a7)"/></linearGradient>`;
  const dark = `<linearGradient id="en-ek" x1="0" x2="1"><stop offset="0" stop-color="#4a4c4f"/><stop offset=".55" stop-color="#36383a"/><stop offset="1" stop-color="#2a2b2d"/></linearGradient>`;
  const sweep = `<linearGradient id="en-ew" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
  // The cables run behind the unit, on the floor.
  const cables = (xi, xo, y) => `<path class="en-wire" d="M-4 ${y} H${xi}"/><path class="en-wire" d="M${xo} ${y} H100"/>
<path class="bat-bf bat-in" d="M-4 ${y} H${xi}"/><path class="bat-bf bat-out" d="M${xo} ${y} H100"/>`;
  if (layout === "stream_5000") {
    const bw = 22;
    return `<svg class="en-e" viewBox="0 0 96 108">
<defs>${steel("en-e5", 1, 1)}${dark}</defs>
${softShadow(48, 97.4, 33, 3.2, 0.3)}
${cables(20, 72, 91)}
<path d="M69 20.6 L73 21 V25 L78 27.5 V49 L74.6 50.4 V52 L78 53.4 V69 L74.6 70.4 V72 H77.4 V88 L75 89.6 V93.6 L69 95.4 Z" fill="#17181a"/>
<path d="M72.6 73.6 L78.6 72.4 V74.2 L72.6 75.6 Z M72.6 77 L78.6 75.8 V77.6 L72.6 79 Z M72.6 80.4 L78.6 79.2 V81 L72.6 82.4 Z M72.6 83.8 L78.6 82.6 V84.4 L72.6 85.8 Z" fill="#33363a"/>
<rect x="24" y="93.4" width="5" height="2.6" rx="1" fill="#141517"/><rect x="48" y="96" width="5.4" height="2.4" rx="1" fill="#141517"/><rect x="61" y="95" width="5.4" height="2.4" rx="1" fill="#141517"/>
<path d="M46 29 L50 18.2 L69.4 19.8 V95.6 L46 97.6 Z" fill="url(#en-ek)"/>
<path d="M53.4 20.9 L65.4 21.7 V28.2 L55.2 27.8 Q53.4 27.6 53.4 25.8 Z" fill="#17181a"/><path d="M55 21.8 L64 22.4 V26 L56.2 25.6 Q55 25.5 55 24.4 Z" fill="#5b5e61"/>
<path d="M18 31.4 L46 29 V97.6 L18 94 Z" fill="url(#en-e5)"/>
<path d="M18 31.4 L46 29 V97.6" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".5"/>
<path d="M18 31.4 L22 20.6 L50 18.2 L46 29 Z" fill="#26282b" stroke="#6c6f72" stroke-width=".5"/>
<g transform="matrix(1 -.086 -.37 1 22 20.6)"><text class="bat-lcd bat-lcd-s" x="19.6" y="7.4">${shown}</text>
<path class="bat-bolt" d="M10.4 1.6 L8.4 5.2 H9.9 L9.4 7.8 L11.8 4.4 H10.2 Z" fill="#43a047"/><circle class="bat-led" cx="5.4" cy="5" r="1.2"/>
<rect x="4" y="9" width="${bw}" height="1.5" rx=".7" fill="#4a4e52"/><rect class="bat-lvl" x="4" y="9" width="${pct === null ? 0 : r1(pct / 100 * bw)}" height="1.5" rx=".7"/>
${res === null ? "" : `<path class="bat-reserve" d="M${r1(4 + res / 100 * bw)} 8.2 V11.2" stroke-width=".9"/>`}</g>
${ENERGY_SMOKE(44, -2, 0.55)}${ENERGY_ANGER(70, 8)}</svg>`;
  }
  if (layout === "powerocean") {
    const x = 27, w = 42, bw = w - 8;
    const pack = (y, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#en-eo)"/><path d="M${x} ${y + .4} H${x + w}" stroke="#fff" stroke-opacity=".3" stroke-width=".5"/><path d="M${x} ${y + h} H${x + w}" stroke="#17181a" stroke-width=".7"/>`;
    return `<svg class="en-e" viewBox="0 0 96 108">
<defs><linearGradient id="en-eo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ac-body-hi,#a9abad)"/><stop offset=".5" style="stop-color:var(--ac-body,#7d8083)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#5b5d60)"/></linearGradient></defs>
${softShadow(48, 97.4, 25, 2.8, 0.3)}
${cables(30, 66, 92)}
<path d="M${x + 1} 15 H${x + w - 1} L${x + w} 22 H${x} Z" fill="#1c1e20"/>
<rect x="${x + 4}" y="17.4" width="${bw}" height="2.6" rx="1.3" fill="#3a3e42"/><rect class="bat-lvl" x="${x + 4}" y="17.4" width="${pct === null ? 0 : r1(pct / 100 * bw)}" height="2.6" rx="1.3"/>
${res === null ? "" : `<path class="bat-reserve" d="M${r1(x + 4 + res / 100 * bw)} 16 V21.4" stroke-width="1"/>`}
${pack(22, 22)}${pack(44.3, 16.3)}${pack(60.9, 16.3)}${pack(77.5, 16.3)}
<path d="M${x} 94.2 H${x + w} V97.6 H${x + w - 7} L${x + w - 8} 96.4 H${x + 8} L${x + 7} 97.6 H${x} Z" fill="#55585b"/>
<circle class="bat-led" cx="${x + w - 4}" cy="40" r="1.1"/><rect x="${x + 4}" y="39.2" width="7" height="1.3" rx=".6" fill="#fff" opacity=".4"/>
${ENERGY_SMOKE(46, -5, 0.55)}${ENERGY_ANGER(70, 8)}</svg>`;
  }
  // The STREAM and the Ultra X: the same unit, its door narrow or wide.
  const X = layout === "stream_x";
  const o = X ? 9.4 : 0;
  const l = X ? 9 : 18.4;
  const lt = X ? 25 : 21.6, lb = X ? 92.4 : 94.6;
  const y0 = 46, h = 42;
  const fh = pct === null ? 0 : r1(pct / 100 * h);
  const ry = res === null ? null : r1(y0 + h - res / 100 * h);
  const at = (x) => r1(x + o);
  return `<svg class="en-e" viewBox="0 0 96 108">
<defs>${steel("en-es", 1, .1)}${dark}${sweep}<clipPath id="en-ec"><rect x="${at(45.1)}" y="${y0}" width="2.4" height="${h}" rx="1.2"/></clipPath></defs>
${softShadow(X ? 46 : 47, 97.2, X ? 37 : 29, 3, 0.3)}
${cables(l + 2, at(68), 91)}
<path d="M${at(66)} 19 L${at(73)} 19.8 V31.6 L${at(71.4)} 35 V36 L${at(73)} 37.4 V42.6 L${at(71.4)} 44 V45.6 L${at(73)} 46.8 V57 L${at(71.4)} 58.4 V60 L${at(73)} 61.2 V71.4 L${at(71.4)} 72.6 V74 H${at(75)} V82 H${at(74)} V92 L${at(71.6)} 95.6 L${at(66)} 96.6 Z" fill="#1b1c1e"/>
<path d="M${at(66)} 18.4 L${at(73)} 19.4 V31.4 L${at(70)} 28.6 L${at(66)} 22 Z" fill="#a5a9ad" opacity=".75"/>
<rect x="${at(51)}" y="95.6" width="6" height="2.4" rx=".8" fill="#141517"/><rect x="${at(62)}" y="94.6" width="5" height="2.4" rx=".8" fill="#141517"/>
<path d="M${l + 1.4} ${lt - 1.6} Q${l + 2} ${lt - 2.6} ${l + 4} ${lt - 2.9} L${at(33)} 16.6 Q${at(40)} 16 ${at(49)} 16.2 L${at(66.4)} 18.2 V96.4 L${at(49)} 97.8 Q${at(44)} 98 ${at(38)} 97.4 L${l + 3} ${lb + 1.4} Z" fill="url(#en-ek)"/>
<path d="M${at(44)} 18 H${at(49.6)} Q${at(50.4)} 18 ${at(50.4)} 19.4 V96 H${at(44)} Z" fill="#0d0e0f"/>
<rect x="${at(52.6)}" y="23.4" width="11.6" height="10" rx="3" fill="#131415"/><rect x="${at(53.6)}" y="24.4" width="9.6" height="3.6" rx="1.8" fill="#4b4e51"/>
<path d="M${l + 1.2} ${lt + 2} Q${l + 1.3} ${lt} ${l + 3.4} ${lt - .3} L${at(40.4)} 18.8 Q${at(43.8)} 18.4 ${at(43.8)} 22 V92.6 Q${at(43.8)} 96 ${at(40.4)} 95.7 L${l + 2.2} ${lb} Q${l} ${lb - .2} ${l} ${lb - 2.4} Z" fill="url(#en-es)" stroke="#0d0e0f" stroke-width=".6"/>
<path d="M${at(41)} 20 Q${at(42.8)} 20 ${at(42.8)} 22.4 V92 Q${at(42.8)} 94.4 ${at(41)} 94.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".7"/>
<rect x="${at(45.4)}" y="25" width="1.8" height="5.4" rx=".9" fill="#b9bdc0"/><rect x="${at(45.4)}" y="31" width="1.8" height="5.4" rx=".9" fill="${X ? "#d8402f" : "#e4e6e7"}"/>
<circle class="bat-led" cx="${at(46.3)}" cy="41" r="1.1"/>
<rect x="${at(45.1)}" y="${y0}" width="2.4" height="${h}" rx="1.2" fill="#3a3e42"/>
<g clip-path="url(#en-ec)"><rect class="bat-lvl" x="${at(45.1)}" y="${r1(y0 + h - fh)}" width="2.4" height="${fh}"/>
<rect class="bat-sweep" x="${at(45.1)}" y="${y0 + h - 12}" width="2.4" height="12" fill="url(#en-ew)"/></g>
${ry === null ? "" : `<path class="bat-reserve" d="M${at(43.2)} ${ry} H${at(49.4)}" stroke-width="1.1"/>`}
${ENERGY_SMOKE(X ? 50 : 42, -4, 0.55)}${ENERGY_ANGER(at(68), 6)}</svg>`;
}

// The battery's drawing, with its level and its reserve drawn in.
function batterySvg(layout, level, reserve) {
  const pct = level === null || level === undefined ? null : Math.max(0, Math.min(100, level));
  const res = reserve === null || reserve === undefined ? null : Math.max(0, Math.min(100, reserve));
  const shown = pct === null ? "--" : `${Math.round(pct)}%`;
  if (ECOFLOW_LAYOUTS.includes(layout)) return ecoflowSvg(layout, pct, res, shown);
  if (layout === "station") {
    // A portable station: its metal top with its handles, its screen with the
    // percentage and a bar, its sockets and its wheels.
    const bw = 24;
    const fw = pct === null ? 0 : Math.round(pct / 100 * bw * 10) / 10;
    const rx = res === null ? null : Math.round((36 + res / 100 * bw) * 10) / 10;
    const sock = (x) => `<circle cx="${x}" cy="80" r="3.6" fill="#1a1e22" stroke="#59626a" stroke-width=".6"/><rect x="${x - 1.9}" y="79.3" width="1" height="2.2" rx=".4" fill="#7b848c"/><rect x="${x + 0.9}" y="79.3" width="1" height="2.2" rx=".4" fill="#7b848c"/>`;
    return `<svg class="en-e" viewBox="0 0 96 108">
<defs><linearGradient id="en-sb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ac-body-hi,#e6e6e6)"/><stop offset=".45" style="stop-color:var(--ac-body,#d7d7d7)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#aeb2b5)"/></linearGradient>
<linearGradient id="en-st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8c0c7"/><stop offset="1" stop-color="#8f989f"/></linearGradient></defs>
${softShadow(48, 98.4, 30.4, 3.4, 0.29)}
<rect x="12" y="37" width="72" height="10" rx="4" fill="url(#en-st)" stroke="#7c858c" stroke-width=".6"/>
<rect x="19" y="39.5" width="20" height="4" rx="2" fill="#2a2f34"/><rect x="57" y="39.5" width="20" height="4" rx="2" fill="#2a2f34"/>
<rect x="12" y="44" width="72" height="50" rx="5" fill="url(#en-sb)" stroke="rgba(0,0,0,.3)" stroke-width=".7"/>
<rect x="16" y="48" width="64" height="42" rx="3" fill="rgba(0,0,0,.06)" stroke="rgba(0,0,0,.2)" stroke-width=".7"/>
<rect x="32" y="51" width="32" height="18" rx="2.5" fill="#0c1014"/>
<text class="bat-lcd" x="51.5" y="61.5">${shown}</text>
<path class="bat-bolt" d="M36.6 53.6 L34.6 57.2 H36.2 L35.7 60 L37.8 56.4 H36.2 Z" fill="#43a047"/>
<rect x="36" y="64" width="${bw}" height="2.6" rx="1.3" fill="#2a3036"/><rect class="bat-lvl" x="36" y="64" width="${fw}" height="2.6" rx="1.3"/>
${rx === null ? "" : `<path class="bat-reserve" d="M${rx} 62.6 V68" stroke-width="1"/>`}
${sock(26)}${sock(36)}${sock(60)}${sock(70)}
<rect x="44" y="77.5" width="3" height="5" rx=".6" fill="#1a1e22"/><rect x="49" y="77.5" width="3" height="5" rx=".6" fill="#1a1e22"/>
<circle cx="22" cy="58" r="2.4" fill="#22272b" stroke="#5c656d" stroke-width=".6"/><circle class="bat-led" cx="22" cy="58" r="1"/>
<rect x="15" y="93" width="9" height="4" rx="1" fill="#1d2125"/><circle cx="74" cy="94.5" r="4" fill="#1d2125"/><circle cx="74" cy="94.5" r="1.5" fill="#5c656d"/>
<path class="en-wire" d="M-4 88 H12"/><path class="en-wire" d="M84 88 H100"/>
<path class="bat-bf bat-in" d="M-4 88 H12"/><path class="bat-bf bat-out" d="M84 88 H100"/>
${ENERGY_SMOKE(52, 12, 0.55)}${ENERGY_ANGER(80, 33)}</svg>`;
  }
  // A block on the wall, seen three quarters on, with its screen and a tall
  // gauge that fills from the bottom inside its window.
  const gx = 38, gy = 37, gw = 14, gh = 50, inner = gh - 2;
  const fh = pct === null ? 0 : Math.round(pct / 100 * inner * 10) / 10;
  const fy = Math.round((gy + 1 + inner - fh) * 10) / 10;
  const ry = res === null ? null : Math.round((gy + 1 + inner - res / 100 * inner) * 10) / 10;
  let ticks = "";
  for (let k = 1; k < 10; k++) ticks += `M${gx + 2} ${Math.round((gy + 1 + inner * k / 10) * 10) / 10} H${gx + gw - 2} `;
  return `<svg class="en-e" viewBox="0 0 96 108">
<defs><linearGradient id="en-wf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ac-body-hi,#e6e6e6)"/><stop offset=".45" style="stop-color:var(--ac-body,#d7d7d7)"/><stop offset="1" style="stop-color:var(--ac-body-lo,#aeb2b5)"/></linearGradient>
<linearGradient id="en-lv" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
<linearGradient id="en-sw" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="en-gclip"><rect x="${gx + 1}" y="${gy + 1}" width="${gw - 2}" height="${inner}" rx="4"/></clipPath></defs>
${softShadow(49, 99.9, 24.0, 3.2, 0.27)}
<rect x="32" y="15" width="37" height="83" rx="7" style="fill:var(--ac-body-lo,#aeb2b5)"/><rect x="32" y="15" width="37" height="83" rx="7" fill="rgba(0,0,0,.16)"/>
<rect x="28" y="12" width="35" height="84" rx="7" fill="url(#en-wf)" stroke="rgba(0,0,0,.18)" stroke-width=".8"/>
<rect x="32" y="17" width="27" height="15" rx="3.5" fill="#12171c"/>
<text class="bat-lcd" x="48.5" y="28">${shown}</text>
<path class="bat-bolt" d="M35.6 20 L33.6 24 H35.3 L34.8 28.6 L37.3 23.6 H35.6 Z" fill="#43a047"/>
<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="5" fill="#e1e6ea" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>
<g clip-path="url(#en-gclip)">
<rect class="bat-lvl" x="${gx + 1}" y="${fy}" width="${gw - 2}" height="${fh}"/>
<rect x="${gx + 1}" y="${gy + 1}" width="${gw - 2}" height="${inner}" fill="url(#en-lv)"/>
<rect class="bat-sweep" x="${gx + 1}" y="${gy + 1 + inner - 14}" width="${gw - 2}" height="14" fill="url(#en-sw)"/>
<path d="${ticks.trim()}" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>
</g>
${ry === null ? "" : `<path class="bat-reserve" d="M${gx - 2.5} ${ry} H${gx + gw + 2.5}" stroke-dasharray="1.6 1.2" stroke-width="1.1"/>`}
<circle class="bat-led" cx="45.5" cy="91.5" r="1.3"/>
<path class="en-wire" d="M-4 100 H34 V96"/><path class="en-wire" d="M57 96 V100 H100"/>
<path class="bat-bf bat-in" d="M-4 100 H34 V96"/><path class="bat-bf bat-out" d="M57 96 V100 H100"/>
${ENERGY_SMOKE(50, -2, 0.55)}${ENERGY_ANGER(61, 7)}</svg>`;
}

function batteryHtml(cls, b) {
  const layout = BATTERY_LAYOUTS.includes(b.layout) ? b.layout : "wall";
  const mode = b.mode || "idle";
  return `
        <div class="machine ${cls} en bat bat-l-${layout} bat-m-${mode}${b.low ? " bat-low" : ""}">${batterySvg(layout, b.level, b.reserve)}</div>`;
}


return {
draw: (cls, ctx) => batteryHtml(cls, ctx.battery || {}),
css: () => ENERGY_CSS,
};
}
