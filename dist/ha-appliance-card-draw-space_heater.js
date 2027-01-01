// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The space_heater drawing and its CSS, loaded by the card the first time it shows one.
export default function defineDrawing(deps) {
// A page still running the card of an earlier release: an arrow to reload.
if (!deps || deps.__v !== "5.51.1") return { draw: () => '<div class="machine" style="display:flex;align-items:center;justify-content:center;font-size:28px;opacity:.5">\u21bb</div>', css: "" };
let { ARC_BUTTONS, ARC_COLORS, BATTERY_LAYOUTS, BBQ_LAYOUTS, BLANKET_COLORS, CABINET_COLORS, CAMERA_LAYOUTS, CANDLE_COLORS, CHARGER_MODES, CO2_ALERT, CO2_COLORS, CO2_WARN, CONVECTOR_LAYOUTS, DIFFUSER_LAYOUTS, DOOR_TRANS_S, EV_FLOW_DEFAULT, FT_FLAVORS, FW_LIGHTS, GAS_COLORS, HRV_LAYOUTS, LAMP_LAYOUTS, LAMP_SPOTS, LAMP_WARM, LAPTOP_COLORS, MAILBOX_LAYOUTS, MAILBOX_MAX_LETTERS, MB3_PAL, MOWER_COLORS, MW_DISHES, NETATMO_COLORS, NET_LAYOUTS, OVEN_DISHES, RACK_TRANS_S, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_LAYOUTS, SCREEN_LAYOUTS, SCREEN_LIT, SCREEN_TABLETS, SHADE_COLORS, SHELTER_COLORS, SOFA_COLORS, SOLAR_LAYOUTS, STAIR_MATERIALS, STAR_LAYOUTS, T, TANK_COLORS, TOASTER_LAYOUTS, TOOL_PACK_COLORS, TREE_PALETTES, TV_LIFT_LAYOUTS, VACUUM_COLORS, VEHICLE_COLORS, co2LevelOf, cvF, esc, hueFinishOf, lampColorOf, ntPhotoArea, ntTint, numberOrNull, photoH, t, thsColor, zoneColumns } = deps;
// The unit's own screen shows the mode by a symbol next to the setpoint: the
// Material Design icons Home Assistant itself uses for them.
const AC_ICONS = {
  cool: "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  heat: "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
  dry: "M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",
  fan: "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z",
  auto: "M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z",
  sun: "M3.55 19.09L4.96 20.5L6.76 18.71L5.34 17.29M12 6C8.69 6 6 8.69 6 12S8.69 18 12 18 18 15.31 18 12C18 8.68 15.31 6 12 6M20 13H23V11H20M17.24 18.71L19.04 20.5L20.45 19.09L18.66 17.29M20.45 5L19.04 3.6L17.24 5.39L18.66 6.81M13 1H11V4H13M6.76 5.39L4.96 3.6L3.55 5L5.34 6.81L6.76 5.39M1 13H4V11H1M13 20H11V23H13",
  moon: "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95Z",
  rocket: "M13.13 22.19L11.5 18.36C13.07 17.78 14.54 17 15.9 16.09L13.13 22.19M5.64 12.5L1.81 10.87L7.91 8.1C7 9.46 6.22 10.93 5.64 12.5M21.61 2.39C21.61 2.39 16.66 .269 11 5.93C8.81 8.12 7.5 10.53 6.65 12.64C6.37 13.39 6.56 14.21 7.11 14.77L9.24 16.89C9.79 17.45 10.61 17.63 11.36 17.35C13.5 16.53 15.88 15.19 18.07 13C23.73 7.34 21.61 2.39 21.61 2.39M14.54 9.46C13.76 8.68 13.76 7.41 14.54 6.63S16.59 5.85 17.37 6.63C18.14 7.41 18.15 8.68 17.37 9.46C16.59 10.24 15.32 10.24 14.54 9.46Z",
  laundry: "M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.07C5.31,13.46 4.68,13.46 4.29,13.07L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.12V20A1,1 0 0,1 16,21",
  shake: "M16,19H8V5H16M16.5,3H7.5A1.5,1.5 0 0,0 6,4.5V19.5A1.5,1.5 0 0,0 7.5,21H16.5A1.5,1.5 0 0,0 18,19.5V4.5A1.5,1.5 0 0,0 16.5,3M19,17H21V7H19M22,9V15H24V9M3,17H5V7H3M0,15H2V9H0V15Z",
  pause: "M14,19H18V5H14M6,19H10V5H6V19Z",
  check: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
  clock: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
  warm: "M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2Z",
};
// Moving air: each line slides along its way and fades at both ends, so the
// loop has no seam. Only transform and opacity move: the browser's compositor
// does it alone, where running the dashes (stroke-dashoffset) repainted the
// card 60 times a second and made a video on another screen stutter (#170).
const AIR_KEYFRAMES = `
        @keyframes air-drift {
          0% { opacity: 0; transform: translate(calc(var(--dx, 0px) * -1), calc(var(--dy, -5px) * -1)); }
          35%, 65% { opacity: 1; }
          100% { opacity: 0; transform: translate(var(--dx, 0px), var(--dy, -5px)); }
        }
`;
// The small screen and the air lines the dehumidifier and the two heaters
// share. Warm air rises; the air a dehumidifier or a fan blows goes the other
// way along the same lines.
const MINI_LCD_CSS = `
        .mini-lcd {
          position: absolute; height: 9px; padding: 0 1.5px; border-radius: 1.5px;
          display: flex; align-items: center; justify-content: center; gap: 1px;
          background: rgba(10, 14, 18, 0.88); color: #7fdcff; text-shadow: 0 0 2px currentColor;
          font: 700 6.5px/9px ui-monospace, "SF Mono", Menlo, monospace;
        }
        .mini-lcd svg { width: 7px; height: 7px; flex: none; fill: currentColor; }
        .mini-lcd span:empty { display: none; }
        .machine.mode-off .mini-lcd { display: none; }
        .air-flow { position: absolute; display: none; overflow: visible; }
        .air-flow path {
          fill: none; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 4 5;
          animation: air-drift 1.4s linear infinite; animation-delay: var(--anim-offset, 0s);
        }
        .air-flow path:nth-child(2) { animation-delay: calc(-0.45s + var(--anim-offset, 0s)); }
        .air-flow path:nth-child(3) { animation-delay: calc(-0.9s + var(--anim-offset, 0s)); }
        .air-flow.down { --dy: 5px; }${AIR_KEYFRAMES}`;
function miniLcd(cls, icon, text) {
  const svg = AC_ICONS[icon] ? `<svg viewBox="0 0 24 24"><path d="${AC_ICONS[icon]}"/></svg>` : "";
  return `<div class="mini-lcd ${cls}">${svg}<span>${esc(text || "")}</span></div>`;
}
// Three wavy lines, drawn from the bottom up.
function airFlow(cls, w, h, down) {
  const line = (x) => `<path d="M${x} ${h} C${x - w * 0.1} ${h * 0.66} ${x + w * 0.1} ${h * 0.33} ${x} 0"/>`;
  return `<svg class="air-flow ${cls} ${down ? "down" : ""}" viewBox="0 0 ${w} ${h}">${line(w * 0.25)}${line(w * 0.5)}${line(w * 0.75)}</svg>`;
}

// Five appliances drawn in volume: a cooker with a clear jug, a Japanese rice
// cooker, a wall boiler (or one with a burner window), a bean-to-cup coffee
// machine (silver, or black and chrome) and a towel warmer (a white ladder, or
// flat anthracite panels). The ids carry a number of their own, as each card
// draws its gradients again; the words on their screens stay in HTML.
let drawN = 0;
const svgGrad = (id, stops, x2 = 1, y2 = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" style="stop-color:${c}"/>`).join("")}</linearGradient>`;
// A wall convector on its brackets, as French homes have them under a
// window (Atlantic, Thermor, Noirot): a flat white panel, the warm air out of
// the louvres along its top, the cool air in at the bottom, and its control
// box on the right of the top, where the pilot wire's mode shows. Heating,
// the louvres glow and the heat rises; it casts its shadow on the wall.
function convectorSvg(layout) {
  const g = `dw${drawN++}`;
  const defs = `<defs>${svgGrad(`${g}b`, [[0, "var(--ac-body-hi,#ffffff)"], [0.6, "var(--ac-body,#eef1f3)"], [1, "var(--ac-body-lo,#cfd6db)"]], 0, 1)}
${svgGrad(`${g}s`, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.55)"], [1, "rgba(255,255,255,0)"]])}
${svgGrad(`${g}d`, [[0, "var(--ac-body-lo,#cfd6db)"], [1, "var(--ac-body-lo,#aeb6bd)"]])}
<linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7043" stop-opacity=".4"/><stop offset="1" stop-color="#ff8a65" stop-opacity=".12"/></linearGradient>
<radialGradient id="${g}h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a50" stop-opacity=".55"/><stop offset="1" stop-color="#ff7043" stop-opacity="0"/></radialGradient></defs>`;
  const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#d5dbe0" stroke="rgba(0,0,0,.25)" stroke-width=".5"/>`;
  const box = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="9.6" rx="2" fill="rgba(0,0,0,.06)" stroke="rgba(0,0,0,.14)" stroke-width=".5"/>${knob(x + w - 4, y + 4.8)}<circle class="cv-led" cx="${x + 3}" cy="${y + 8}" r=".8"/>`;
  const louvres = (x0, n, y, h, gap = 4.4) => Array.from({ length: n }, (_, i) => `<rect class="cv-slot" x="${(x0 + i * gap).toFixed(1)}" y="${y}" width="2.4" height="${h}" rx="1.1"/>`).join("");
  // A panel radiator: honeycomb holes over all its front, behind which the
  // plate glows; a thin grille along its top.
  if (layout === "radiant") {
    const holes = [];
    for (let r = 0; r < 6; r++) for (let k = 0; k < 15; k++) holes.push(`<circle class="cv-cell" cx="${(12 + k * 4.6 + (r % 2 ? 2.3 : 0)).toFixed(1)}" cy="${51 + r * 4.6}" r="1.45"/>`);
    return `<svg class="cv-svg" viewBox="0 0 96 108">${defs}
<rect x="9" y="33.6" width="82" height="52" rx="6" fill="rgba(0,0,0,.1)"/>
<ellipse class="cv-halo" cx="48" cy="34" rx="44" ry="9" fill="url(#${g}h)"/>
<rect x="5" y="32" width="82" height="52" rx="6" fill="url(#${g}b)" stroke="rgba(0,0,0,.2)" stroke-width=".7"/>
<path d="M10 33 H82" stroke="#fff" stroke-width="1" opacity=".8" stroke-linecap="round"/>
<rect x="9" y="35.6" width="50" height="5" rx="1.6" fill="#2b3036"/>${louvres(10.5, 11, 36.4, 3.4)}
${box(62, 34.6, 22)}
<rect class="cv-face" x="8" y="46" width="76" height="34" rx="3" fill="url(#${g}w)"/>
<g>${holes.join("")}</g>
<rect x="9" y="46" width="74" height="34" rx="3" fill="url(#${g}s)" opacity=".45"/></svg>`;
  }
  // A radiator with inertia, upright or lying down: a thick body whose side
  // shows, a smooth rounded front that warms up as a whole, the grille set
  // back on its top, and its control and display on the top right.
  if (layout === "inertia" || layout === "vertical") {
    const up = layout === "vertical";
    const [x, y, w, h] = up ? [31, 30, 34, 76] : [5, 30, 80, 58];
    const n = up ? 6 : 11;
    return `<svg class="cv-svg" viewBox="0 0 96 108">${defs}
<rect x="${x + 5}" y="${y + 3}" width="${w}" height="${h}" rx="7" fill="rgba(0,0,0,.12)"/>
<ellipse class="cv-halo" cx="${x + w / 2}" cy="${y}" rx="${w * 0.6}" ry="9" fill="url(#${g}h)"/>
<path d="M${x + w - 4} ${y + 1} H${x + w + 2.6} Q${x + w + 4.6} ${y + 1} ${x + w + 4.6} ${y + 4} V${y + h - 4} Q${x + w + 4.6} ${y + h} ${x + w + 1} ${y + h} H${x + w - 4} Z" fill="url(#${g}d)" stroke="rgba(0,0,0,.18)" stroke-width=".6"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="url(#${g}b)" stroke="rgba(0,0,0,.2)" stroke-width=".7"/>
<rect class="cv-face" x="${x + 2}" y="${y + 12}" width="${w - 4}" height="${h - 14}" rx="5" fill="url(#${g}w)"/>
<path d="M${x + 5} ${y + 1.2} H${x + w - 5}" stroke="#fff" stroke-width="1" opacity=".85" stroke-linecap="round"/>
<rect x="${x + 4}" y="${y + 3.4}" width="${up ? w - 8 : 50}" height="4.6" rx="1.6" fill="#2b3036"/>${louvres(x + 5.5, n, y + 4, 3.4, up ? 4.4 : 4.4)}
${up ? box(x + 4, y + 10.6, w - 8) : box(x + 57, y + 2.6, 20)}
<rect x="${x + 3}" y="${y + 14}" width="${w * 0.42}" height="${h - 18}" rx="4" fill="url(#${g}s)" opacity=".6"/></svg>`;
  }
  const xs = Array.from({ length: 11 }, (_, i) => 10 + i * 4.4);
  const intake = xs.concat([58.4, 62.8, 67.2, 71.6, 76]).map((x) => `<rect x="${x}" y="79.6" width="2.4" height="3.2" rx="1" fill="rgba(0,0,0,.3)"/>`).join("");
  return `<svg class="cv-svg" viewBox="0 0 96 108">${defs}
<rect x="9" y="34.6" width="82" height="54" rx="4" fill="rgba(0,0,0,.1)"/>
<rect x="18" y="31" width="6" height="4" rx="1" fill="#9aa3ad"/><rect x="66" y="31" width="6" height="4" rx="1" fill="#9aa3ad"/>
<ellipse class="cv-halo" cx="48" cy="34" rx="44" ry="9" fill="url(#${g}h)"/>
<rect x="5" y="33" width="82" height="53" rx="4" fill="url(#${g}b)" stroke="rgba(0,0,0,.2)" stroke-width=".7"/>
<path d="M8 34 H84" stroke="#fff" stroke-width="1" opacity=".8" stroke-linecap="round"/>
<rect x="7.6" y="36.6" width="51.6" height="9.2" rx="2" fill="#2b3036"/>
${louvres(10, 11, 38, 6.4)}
${box(62, 36.4, 22)}
<rect x="9" y="48" width="74" height="28" rx="2" fill="url(#${g}s)" opacity=".7"/>
<path d="M7 77.4 H85" stroke="rgba(0,0,0,.1)" stroke-width=".8"/>
${intake}
<rect x="12" y="86" width="5" height="2.4" rx=".8" fill="#9aa3ad"/><rect x="75" y="86" width="5" height="2.4" rx=".8" fill="#9aa3ad"/></svg>`;
}


return {
draw: (cls, ctx) => {
    const h = ctx.heater || {};
    const mode = h.mode || "off";
    if (CONVECTOR_LAYOUTS.includes(h.layout)) {
      return `
        <div class="machine ${cls} cv cv-l-${h.layout} mode-${mode} ${h.heat ? "cv-heat" : ""}">
          ${airFlow("cv-air", 50, 30, false)}
          ${convectorSvg(h.layout)}
          ${miniLcd("cv-lcd", h.icon, h.screen)}
        </div>`;
    }
    if (h.layout === "oil") {
      return `
        <div class="machine ${cls} oil mode-${mode}">
          ${airFlow("ho-air", 58, 28, false)}
          <div class="ho-fins"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div class="ho-box"></div>
          ${miniLcd("ho-lcd", h.icon, "")}
          <div class="ho-knob"></div>
          <div class="ho-base"></div><div class="ho-wheel w1"></div><div class="ho-wheel w2"></div>
        </div>`;
    }
    return `
        <div class="machine ${cls} mode-${mode}">
          ${airFlow("hf-air", 42, 30, mode === "fan")}
          <div class="hf-body"></div>
          <div class="hf-handle"></div>
          ${miniLcd("hf-lcd", h.icon, h.screen)}
          <div class="hf-grill"><div class="hf-glow"></div><svg class="hf-fan" viewBox="0 0 24 24"><path d="${AC_ICONS.fan}"/></svg></div>
          <div class="hf-foot f1"></div><div class="hf-foot f2"></div>
        </div>`;
  },
css: () => `${MINI_LCD_CSS}
        .machine.mode-heating .mini-lcd { color: #ffab76; }
        .machine.mode-idle .mini-lcd { color: #a5d6a7; }
        .machine.mode-fan .mini-lcd { color: #e0e0e0; }
        .machine.mode-heating .air-flow, .machine.mode-fan .air-flow { display: block; }
        .air-flow path { stroke: #ff8a65; }
        .machine.mode-fan .air-flow path { stroke: #90a4ae; }
        .hf-body {
          position: absolute; left: 25px; right: 25px; top: 36px; bottom: 10px; border-radius: 12px 12px 8px 8px;
          background: linear-gradient(160deg, var(--ac-body-hi, #ffffff), var(--ac-body, #eceff1) 55%, var(--ac-body-lo, #cfd6db));
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
        }
        .hf-handle { position: absolute; left: 41px; width: 14px; top: 40px; height: 4px; border-radius: 2px; background: rgba(0, 0, 0, 0.28); }
        .hf-lcd { left: 38px; top: 48px; min-width: 16px; }
        .hf-grill { position: absolute; left: 31px; top: 61px; width: 34px; height: 31px; border-radius: 7px; overflow: hidden; background: #20252b; }
        .hf-grill::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(180deg, rgba(30, 34, 40, 0.95) 0 1.4px, transparent 1.4px 4px); }
        .hf-glow { position: absolute; inset: 0; opacity: 0; background: radial-gradient(ellipse at 50% 55%, #ffb74d, #ff7043 45%, #8d2d0e 80%); }
        .machine.mode-heating .hf-glow { opacity: 1; animation: sh-glow 2.4s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .hf-fan { position: absolute; left: 50%; top: 50%; width: 22px; height: 22px; margin: -11px 0 0 -11px; opacity: 0.5; fill: #78909c; }
        .machine.mode-heating .hf-fan, .machine.mode-fan .hf-fan { animation: sh-spin 0.5s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .hf-foot { position: absolute; bottom: 6px; width: 10px; height: 4px; border-radius: 0 0 3px 3px; background: #3b4048; }
        .hf-foot.f1 { left: 30px; }
        .hf-foot.f2 { right: 30px; }
        .hf-air { left: 27px; top: 6px; width: 42px; height: 30px; }
        .ho-fins { position: absolute; left: 14px; top: 30px; width: 58px; height: 62px; display: flex; gap: 1.5px; }
        .ho-fins i {
          flex: 1; border-radius: 4px; position: relative; overflow: hidden;
          background: linear-gradient(90deg, var(--ac-body-lo, #cfd6db), var(--ac-body-hi, #ffffff) 45%, var(--ac-body, #e6eaed));
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
        }
        .ho-fins i::after { content: ""; position: absolute; inset: 0; opacity: 0; background: linear-gradient(0deg, rgba(255, 112, 67, 0.55), rgba(255, 171, 145, 0.15) 70%, transparent); }
        .machine.mode-heating .ho-fins i::after { opacity: 1; animation: sh-glow 3s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .ho-box {
          position: absolute; left: 73px; top: 34px; width: 12px; height: 26px; border-radius: 3px;
          background: linear-gradient(90deg, var(--ac-body, #e6eaed), var(--ac-body-lo, #cfd6db)); box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
        }
        .ho-knob { position: absolute; left: 76px; top: 48px; width: 6px; height: 6px; border-radius: 50%; background: #90a4ae; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.2); }
        .ho-lcd { left: 74px; top: 37px; min-width: 9px; padding: 0 1px; }
        .ho-base { position: absolute; left: 18px; width: 50px; top: 92px; height: 3px; border-radius: 2px; background: #5f666e; }
        .ho-wheel { position: absolute; top: 94px; width: 6px; height: 6px; border-radius: 50%; background: #3b4048; }
        .ho-wheel.w1 { left: 18px; }
        .ho-wheel.w2 { left: 62px; }
        .ho-air { left: 14px; top: 2px; width: 58px; height: 28px; }
        svg.cv-svg { position: absolute; left: 0; top: 0; width: 96px; height: 108px; overflow: visible; }
        .cv-slot { fill: #3a4047; transition: fill 0.6s; }
        .cv-halo { opacity: 0; transition: opacity 0.6s; }
        .cv-led { fill: #9e9e9e; }
        .machine.cv.mode-comfort .cv-led, .machine.cv.mode-boost .cv-led { fill: #ff7043; }
        .machine.cv.mode-eco .cv-led { fill: #9575cd; }
        .machine.cv.mode-frost .cv-led { fill: #29b6f6; }
        .machine.cv.mode-comfort .mini-lcd, .machine.cv.mode-boost .mini-lcd { color: #ffab76; }
        .machine.cv.mode-eco .mini-lcd { color: #b39ddb; }
        .machine.cv.mode-frost .mini-lcd { color: #81d4fa; }
        .machine.cv.cv-heat .cv-slot { fill: #ff8a65; }
        .machine.cv.mode-eco.cv-heat .cv-slot, .machine.cv.mode-frost.cv-heat .cv-slot { fill: #c97b62; }
        .machine.cv.mode-boost.cv-heat .cv-slot { fill: #ff5722; filter: drop-shadow(0 0 1.2px rgba(255, 87, 34, 0.8)); }
        .machine.cv.cv-heat .cv-halo { opacity: 1; animation: sh-glow 2.6s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .machine.cv.mode-eco.cv-heat .cv-halo, .machine.cv.mode-frost.cv-heat .cv-halo { opacity: 0.45; }
        .cv-lcd { left: 63px; top: 37.4px; min-width: 13px; }
        .cv-l-radiant .cv-lcd { left: 63px; top: 35.6px; }
        .cv-l-inertia .cv-lcd { left: 63px; top: 33.6px; }
        .cv-l-vertical .cv-lcd { left: 36px; top: 41.6px; }
        .cv-cell { fill: rgba(0, 0, 0, 0.28); transition: fill 0.6s; }
        .cv-face { opacity: 0; transition: opacity 0.8s; }
        .machine.cv.cv-heat .cv-face { opacity: 1; }
        .machine.cv.mode-eco.cv-heat .cv-face, .machine.cv.mode-frost.cv-heat .cv-face { opacity: 0.5; }
        .machine.cv.cv-heat .cv-cell { fill: #e8704f; }
        .machine.cv.mode-eco.cv-heat .cv-cell, .machine.cv.mode-frost.cv-heat .cv-cell { fill: #b98270; }
        .cv-l-inertia .cv-air { left: 7px; top: 2px; }
        .cv-l-vertical .cv-air { left: 23px; top: 0; }
        .cv-air { left: 9px; top: 6px; width: 50px; height: 30px; }
        .machine.cv.cv-heat .cv-air { display: block; }
        .machine.cv.mode-eco.cv-heat .cv-air path, .machine.cv.mode-frost.cv-heat .cv-air path { animation-duration: 2.6s; opacity: 0.55; }
        .machine.cv.mode-boost.cv-heat .cv-air path { animation-duration: 0.8s; }
        @keyframes sh-spin { to { transform: rotate(360deg); } }
        @keyframes sh-glow { 0%, 100% { filter: brightness(1); } 50% { filter: brightness(1.25); } }
  `,
};
}
