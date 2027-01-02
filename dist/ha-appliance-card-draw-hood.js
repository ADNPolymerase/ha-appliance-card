// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The hood drawing and its CSS, loaded by the card the first time it shows one.
export default function defineDrawing(deps) {
// A page still running the card of an earlier release: an arrow to reload.
if (!deps || deps.__v !== "5.52.3") return { draw: () => '<div class="machine" style="display:flex;align-items:center;justify-content:center;font-size:28px;opacity:.5">\u21bb</div>', css: "" };
let { ARC_BUTTONS, ARC_COLORS, BATTERY_LAYOUTS, BBQ_LAYOUTS, BLANKET_COLORS, CABINET_COLORS, CAMERA_LAYOUTS, CANDLE_COLORS, CHARGER_MODES, CO2_ALERT, CO2_COLORS, CO2_WARN, CONVECTOR_LAYOUTS, DIFFUSER_LAYOUTS, DOOR_TRANS_S, EV_FLOW_DEFAULT, FT_FLAVORS, FW_LIGHTS, GAS_COLORS, HRV_LAYOUTS, LAMP_LAYOUTS, LAMP_SPOTS, LAMP_WARM, LAPTOP_COLORS, MAILBOX_LAYOUTS, MAILBOX_MAX_LETTERS, MB3_PAL, MOWER_COLORS, MW_DISHES, NETATMO_COLORS, NET_LAYOUTS, OVEN_DISHES, RACK_TRANS_S, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_LAYOUTS, SCREEN_LAYOUTS, SCREEN_LIT, SCREEN_TABLETS, SHADE_COLORS, SHELTER_COLORS, SOFA_COLORS, SOLAR_LAYOUTS, STAIR_MATERIALS, STAR_LAYOUTS, T, TANK_COLORS, TOASTER_LAYOUTS, TOOL_PACK_COLORS, TREE_PALETTES, TV_LIFT_LAYOUTS, VACUUM_COLORS, VEHICLE_COLORS, co2LevelOf, cvF, esc, hueFinishOf, lampColorOf, ntPhotoArea, ntTint, numberOrNull, photoH, t, thsColor, zoneColumns } = deps;
const hoodCubeSvg = () => `<svg viewBox="0 0 96 108"><defs>
<linearGradient id="hc-m" x1="0" x2="1"><stop offset="0" stop-color="#b9c0c6"/><stop offset=".5" stop-color="#e4e8eb"/><stop offset="1" stop-color="#a9b1b8"/></linearGradient>
<linearGradient id="hc-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd166" stop-opacity=".5"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></linearGradient></defs>
<path class="hc-beam" d="M16.0 69.2 H21.2 L31.6 106 H5.6 Z" fill="url(#hc-b)"/><path class="hc-beam" d="M67.7 72.5 H72.9 L83.3 106 H57.3 Z" fill="url(#hc-b)"/>
<path d="M30.4 6.5 L39.2 0.3 L39.2 24.3 L30.4 25.6 Z" fill="#9aa3ab"/><path d="M39.2 0.3 L53.4 3.9 L53.4 27.2 L39.2 24.3 Z" fill="url(#hc-m)"/><path d="M31.7 8.8 L37.9 4.3 M31.7 10.8 L37.9 6.3 M31.7 12.8 L37.9 8.3 M31.7 14.8 L37.9 10.3 M31.7 16.8 L37.9 12.3 M31.7 18.8 L37.9 14.3" stroke="#4d555d" stroke-width="1"/>
<path d="M22.6 60.7 L87.6 71.8 L68.5 75.8 L7.9 70.5 Z" fill="#b4bbc1" stroke="#8d969e" stroke-width=".5" stroke-linejoin="round"/>
<path d="M27.5 65.2 L62.1 70.9 L55.0 72.5 L21.2 68.3 Z" fill="#8d969e" opacity=".75"/>
<ellipse class="hc-lamp" cx="18.6" cy="68.7" rx="3" ry="1"/><ellipse class="hc-lamp" cx="70.3" cy="72.5" rx="3" ry="1"/>
<path class="hc-side" d="M7.9 31.9 L22.6 21.2 L22.6 60.7 L7.9 70.5 Z"/><path d="M7.9 68.7 L22.6 58.9" stroke="#aab2b9" stroke-width="1.25" stroke-dasharray="1.25 0.75" opacity="0.95"/><path d="M7.9 66.7 L22.6 56.9" stroke="#aab2b9" stroke-width="1.03" stroke-dasharray="1.03 0.97" opacity="0.78"/><path d="M7.9 64.7 L22.6 54.9" stroke="#aab2b9" stroke-width="0.81" stroke-dasharray="0.81 1.19" opacity="0.61"/><path d="M7.9 62.7 L22.6 52.9" stroke="#aab2b9" stroke-width="0.59" stroke-dasharray="0.59 1.41" opacity="0.44"/>
<path class="hc-glass" d="M22.6 21.2 L54.8 27.4 L54.8 66.3 L22.6 60.7 Z"/><path d="M22.6 58.9 L54.8 64.5" stroke="#aab2b9" stroke-width="1.25" stroke-dasharray="1.25 0.75" opacity="0.95"/><path d="M22.6 56.9 L54.8 62.5" stroke="#aab2b9" stroke-width="1.03" stroke-dasharray="1.03 0.97" opacity="0.78"/><path d="M22.6 54.9 L54.8 60.5" stroke="#aab2b9" stroke-width="0.81" stroke-dasharray="0.81 1.19" opacity="0.61"/><path d="M22.6 52.9 L54.8 58.5" stroke="#aab2b9" stroke-width="0.59" stroke-dasharray="0.59 1.41" opacity="0.44"/>
<path d="M54.8 29.6 L61.0 30.7 L61.0 67.2 L54.8 66.3 Z" fill="url(#hc-m)"/><g fill="#5b646c"><circle cx="57.9" cy="50.5" r=".8"/><circle cx="57.9" cy="52.9" r=".8"/><circle cx="57.9" cy="55.4" r=".8"/><circle cx="57.9" cy="57.8" r=".8"/><circle cx="57.9" cy="60.3" r=".8"/></g>
<path class="hc-glass" d="M61.0 28.7 L87.6 34.1 L87.6 71.8 L61.0 67.2 Z"/><path d="M61.0 65.4 L87.6 70.0" stroke="#aab2b9" stroke-width="1.25" stroke-dasharray="1.25 0.75" opacity="0.95"/><path d="M61.0 63.4 L87.6 68.0" stroke="#aab2b9" stroke-width="1.03" stroke-dasharray="1.03 0.97" opacity="0.78"/><path d="M61.0 61.4 L87.6 66.0" stroke="#aab2b9" stroke-width="0.81" stroke-dasharray="0.81 1.19" opacity="0.61"/><path d="M61.0 59.4 L87.6 64.0" stroke="#aab2b9" stroke-width="0.59" stroke-dasharray="0.59 1.41" opacity="0.44"/>
<path d="M7.9 31.9 L22.6 21.2 L22.6 60.7 L7.9 70.5 Z M22.6 21.2 L54.8 27.4 L54.8 66.3 L22.6 60.7 Z M61.0 28.7 L87.6 34.1 L87.6 71.8 L61.0 67.2 Z" fill="none" stroke="#bcc4ca" stroke-width=".6" stroke-linejoin="round"/></svg>`;

return {
draw: (cls, ctx) => {
    const level = ctx.fanLevel || 0;
    const fanCls = `${level > 0 ? "fan" : ""} v${level} ${ctx.boost ? "boost" : ""}`;
    if (ctx.hoodLayout === "cube") {
      return `
        <div class="machine ${cls} ${fanCls} hd-cube">${hoodCubeSvg()}
          <div class="hd-air a1"></div>
          <div class="hd-air a2"></div>
          <div class="hd-air a3"></div>
        </div>`;
    }
    return `
        <div class="machine ${cls} ${fanCls}">
          <div class="hd-chimney"></div>
          <div class="hd-canopy"></div>
          <div class="hd-under"></div>
          <div class="hd-lamp l1"></div>
          <div class="hd-lamp l2"></div>
          <div class="hd-beam b1"></div>
          <div class="hd-beam b2"></div>
          <div class="hd-air a1"></div>
          <div class="hd-air a2"></div>
          <div class="hd-air a3"></div>
        </div>`;
  },
css: (color) => `
        .hd-chimney {
          position: absolute; left: 50%; transform: translateX(-50%); top: 2px; width: 26px; height: 32px;
          border-radius: 3px 3px 0 0; background: var(--ac-body, var(--secondary-background-color, #d7d7d7));
          border: 1px solid var(--divider-color, #c7c7c7);
        }
        .hd-canopy {
          position: absolute; left: 5px; right: 5px; top: 33px; height: 26px;
          background: var(--ac-body, var(--secondary-background-color, #d7d7d7));
          border-bottom: 1px solid var(--divider-color, #c7c7c7);
          clip-path: polygon(20% 0, 80% 0, 100% 100%, 0 100%);
        }
        .hd-under { position: absolute; left: 5px; right: 5px; top: 58px; height: 6px; border-radius: 0 0 3px 3px; background: #2b2f36; }
        .hd-lamp { position: absolute; top: 61px; width: 7px; height: 3px; border-radius: 2px; background: #4c525b; }
        .hd-lamp.l1 { left: 22px; }
        .hd-lamp.l2 { right: 22px; }
        .machine.lit .hd-lamp { background: #ffd166; box-shadow: 0 0 7px 1px #ffd166; }
        .hd-beam {
          position: absolute; top: 64px; width: 30px; height: 40px; opacity: 0;
          background: linear-gradient(to bottom, rgba(255, 209, 102, 0.4), rgba(255, 209, 102, 0));
          clip-path: polygon(34% 0, 66% 0, 100% 100%, 0 100%);
          transition: opacity 0.3s ease;
        }
        .hd-beam.b1 { left: 11px; }
        .hd-beam.b2 { right: 11px; }
        .machine.lit .hd-beam { opacity: 1; }
        .hd-air {
          position: absolute; width: 9px; height: 9px; bottom: 6px;
          border-top: 2px solid ${color}; border-left: 2px solid ${color};
          border-radius: 1px; opacity: 0;
        }
        .hd-air.a1 { left: 26px; }
        .hd-air.a2 { left: 44px; }
        .hd-air.a3 { left: 62px; }
        .machine.fan .hd-air { animation: hd-rise linear infinite; animation-delay: var(--anim-offset, 0s); }
        .machine.fan .hd-air.a2 { animation-delay: calc(-0.45s + var(--anim-offset, 0s)); }
        .machine.fan .hd-air.a3 { animation-delay: calc(-0.9s + var(--anim-offset, 0s)); }
        .machine.v1 .hd-air { animation-duration: 2.4s; }
        .machine.v2 .hd-air { animation-duration: 1.5s; }
        .machine.v3 .hd-air { animation-duration: 1s; }
        .machine.boost .hd-air { animation-duration: 0.55s; border-color: var(--warning-color, #ff9800); }
        .hd-cube svg { position: absolute; left: 0; top: 0; width: 96px; height: 108px; }
        .hd-cube .hc-glass { fill: var(--ac-body, #fbfcfd); }
        .hd-cube .hc-side { fill: var(--ac-body-lo, #e3e7ea); }
        .hd-cube .hc-lamp { fill: #59616a; }
        .hd-cube .hc-beam { opacity: 0; transition: opacity 0.3s ease; }
        .hd-cube.lit .hc-lamp { fill: #ffd166; }
        .hd-cube.lit .hc-beam { opacity: 1; }
        /* At the lowest speed a single chevron reads as "barely moving"; three would
           look the same as full speed to anyone glancing at the card. */
        .machine.v1 .hd-air.a1, .machine.v1 .hd-air.a3 { display: none; }
        @keyframes hd-rise {
          0% { transform: translateY(0) rotate(45deg); opacity: 0; }
          25% { opacity: 0.95; }
          100% { transform: translateY(-30px) rotate(45deg); opacity: 0; }
        }
  `,
};
}
