// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The card's editor, loaded by the card the first time it is edited.
export default function defineEditor(deps) {
// A page still running the card of an earlier release, the files of this one
// on the server: its helpers are not these, so say to reload the page.
if (!deps || deps.__v !== "5.52.0") {
  if (!customElements.get("ha-appliance-card-editor")) customElements.define("ha-appliance-card-editor", class extends HTMLElement {
    setConfig() {}
    connectedCallback() {
      const fr = /^fr/i.test(navigator.language || "");
      this.innerHTML = `<div style="padding:16px;line-height:1.5">${fr ? "HA Appliance Card a \u00e9t\u00e9 mise \u00e0 jour : rechargez la page (Ctrl+F5 ou Cmd+Maj+R) pour modifier cette carte." : "HA Appliance Card was updated: reload the page (Ctrl+F5 or Cmd+Shift+R) to edit this card."}</div>`;
    }
  });
  return;
}
let { t, onLanguageLoaded, LANGUAGE_NAMES, localizedHass, activationOf, TH_LAYOUTS, thermostatLayoutOf, EV_POWER_THRESHOLD, stateObj, numberOrNull, parseValueMap, stringifyValueMap, alertsArray, entityEntries, coverButtonsOf, LIST_OTHER, LIST_ALL, ENTITY_LISTS, listCandidates, defaultCardName, stripDeviceName, domainOf, INFO_MAX, autoSuggest, APPLIANCE_TYPES, STATE_DOMAINS, SCREEN_ONLY_FIELDS, PRINT_PARTS, illustrationSizeOf, illustrationBackdropOf, fontScaleOf, compactModeOf, TYPE_GROUPS, caps, detectApplianceType, SCREEN_STANDBY_W, SCREEN_LAYOUTS, TV_LIFT_LAYOUTS, SCREEN_IMAGES, screenLayoutOf, screenIsTablet, HD_HEAT_W, PLUG_THRESHOLDS, ZONE_POWER_W, PLUG_SOURCE_TYPES, plugSourceOf, DW_DRY_MIN, WASH_HEAT_W, WASH_SPIN_W, DRYER_HEAT_W, ST_READY_C, NET_LAYOUTS, SWITCH_PORTS, NET_BAYS, NET_BUSY_MBIT, NET_TEMP_ALERT, ROUTER_STYLES, RASPBERRY_STYLES, netLayoutOf, ROBOT_LAYOUTS, ROBOT_STATIONS, ROBOT_BOX_COLORS, ROBOT_TOWER_COLORS, ROBOT_ROBOROCK_COLORS, ROBOT_STYLES, ROBOT_TANKS, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_SERVICES, STICK_AWAY_W, FW_LIGHTS, robotLayoutOf, PRINTER_STYLES, printerStyleOf, POOL_PRESSURE_ALERT, WINTER_TYPES, SOLAR_LAYOUTS, BATTERY_LAYOUTS, BATTERY_MODEL_NAMES, BATTERY_IDLE_W, DIFFUSER_LAYOUTS, illustrationTapOf, UNIT_FILTERS, fieldUnits, unitFilterAccepts, HRV_LAYOUTS, hrvLayoutOf, CAMERA_LAYOUTS, cameraLayoutOf, MAILBOX_LAYOUTS, MAILBOX_SIDES, mailboxLayoutOf, MAILBOX_COLORS_3D, SOFA_COLOR_NAMES, SHADE_COLORS, CABINET_COLOR_NAMES, CABINET_LIGHTS, CABINET_DOORS, cabinetLightOf, cabinetDoorsOf, cabinetColorOf, LAMP_LAYOUTS, HUE_NAMES, HUE_FINISHES, STAR_LAYOUTS, hueFinishOf, LAMP_SPOTS, LAMP_SPOT_ROWS, CANDLE_COLORS, CURTAIN_COLORS, lampColorOf, lampLayoutOf, STAIR_MATERIAL_NAMES, FD_COUNTS, CONSOLE_LAYOUTS, IRRIGATION_LAYOUTS, TAP_MODELS, TAP_WALLS, LITTER_LAYOUTS, DETECTOR_LAYOUTS, SAFETY_DETECTORS, DETECTOR_MODELS, DOOR_STYLES, gateLeavesOf, gateSideOf, PHOTO_CONTACT_SIDES, PHOTO_CORNERS, photoContactOf, photoVibrationOf, WINDOW_STYLES, FRAME_COLORS, FINGERBOT_LAYOUTS, VALVE_LAYOUTS, RACK_LAYOUTS, STRIP_LAYOUTS, STRIP_ORIENTATIONS, STRIP_MAX, FP_LAYOUTS, FP_COOK_W, IWH_LAYOUTS, GAS_LAYOUTS, GAS_COLORS, GAS_LOW, GAS_CRITICAL, gasLayoutOf, BBQ_LAYOUTS, bbqLayoutOf, BLANKET_LAYOUTS, BLANKET_COLORS, blanketLayoutOf, blanketDual, WIND_LAYOUTS, BP_LAYOUTS, BP_USERS_MAX, BP_USER_FIELDS, bpPair, TOOL_LAYOUTS, toolLayoutOf, WD_LAYOUTS, WD_COOL_W, WD_CARB_W, VALVE_HANDLE_COLORS, VALVE_FLUIDS, FINGERBOT_COLORS, GRILL_LAYOUTS, SPEAKER_BARS, SPEAKER_LAYOUTS, STREAMER_LAYOUTS, THS_LAYOUTS, thsLayoutOf, MOBILITY_LAYOUTS, PUMP_LAYOUTS, CIRC_MODELS, FLOOR_LAYOUTS, NT_ONLY_FIELDS, OPT_LINES, METER_LAYOUTS, meterLayoutOf, irrigationLayoutOf, fpLayoutOf, stripLayoutOf, detectorLayoutOf, doorStyleOf, speakerLayoutOf, isVoicePe, consoleLayoutOf, mobilityLayoutOf, TREE_PALETTES, TREE_PRESENTS, pumpLayoutOf, CHARGER_TARGETS, chargerTargetOf, CHARGER_MODELS, chargerModelOf, VEHICLE_COLOR_NAMES, CHARGER_MODES, SPK_COLORS, CO2_WARN, CO2_ALERT, NETATMO_COLORS, COVER_LAYOUTS, CURTAIN_OPENINGS, curtainOpeningOf, COVER_COLORS, FABRIC_COLORS, coverLayoutOf, PHOTO_TYPES, PHOTO_RATIOS, photoRatioOf, photoRatioValue, photoSize, photoAreaFor, photoUrlOf, photoBoxOf, PHOTO_AREAS_MAX, photoAreasOf, photoAreasValue, photoCoverCrop, photoShrink, ARC_COLORS, ARC_BUTTONS, FT_LAYOUTS, FT_LAYOUT_NAMES, FT_FLAVORS, TANK_COLORS, TOOL_PACK_COLORS, VACUUM_COLORS, COLLECTOR_STYLES, UPS_BATTERY_LOW, HISTORY_MAX_HOURS, historyHoursOf, historyPeriodHours, historyPeriodText, historyPeriodsOf, historyOpensOn, historyChip, BODY_COLORS, esc, MOWER_STYLES, MOWER_COLORS, mowerStyleOf, HOOD_LAYOUTS, SHELTER_STYLES, SHELTER_COLORS, LAPTOP_COLORS, LAPTOP_STYLES, drawn, LINES_LAYOUTS, stateFreeSource } = deps;
// ---------------------------------------------------------------------------
// Editor
// ---------------------------------------------------------------------------

const ACTION_DOMAINS = ["button", "input_button", "switch", "script", "input_boolean"];
// A body colour's name in the editor: the plain ones as the covers say them
// (color_grey reads "aluminium grey", color_red "dark red").
const colorKey = (v) => ({ white: "cov_c_white", grey: "cov_c_grey", black: "cov_c_black", red: "vlv_h_red" })[v] || `color_${v}`;
// A control can also be a list to pick from or a number to write, which is how
// pet feeders dispense. A power switch cannot, so this list is its own.
const START_DOMAINS = ACTION_DOMAINS.concat(["automation", "select", "input_select", "number", "input_number"]);

// Which types a section applies to. Anything cycle-shaped keeps the original
// program/time/door/controls set; a hood or a cooktop would only be cluttered
// by fields it can never fill.
const CYCLE_TYPES = ["washer", "dryer", "dishwasher", "oven", "microwave", "cooker", "coffee", "rice_cooker", "air_fryer", "printer_3d"];
// A coffee machine has no door and a cooker's lid has no sensor, so neither
// belongs in the door section even though both run programs.
const DOOR_TYPES = ["washer", "dryer", "dishwasher", "oven", "microwave", "fridge"];
// A charger has no cycle either, but it starts, pauses and stops a charge.
const CONTROL_TYPES = CYCLE_TYPES.concat(["ev_charger"]);
// A pet feeder has no cycle, but it does have one thing to press.
const START_TYPES = CONTROL_TYPES.concat(["pet_feeder"]);
// The types a last cycle means something for: the ones that run a cycle, and
// the kettle, the iron and the toaster, which a plug reads the same way.
const LAST_CYCLE_TYPES = CYCLE_TYPES.concat(["kettle", "iron", "toaster", "hair_dryer"]);

// The tank and deep clean of a purifier only make sense on one that humidifies.
const purifierHasTank = (c) => c.appliance_type !== "air_purifier" || !!c.humidifier_entity || c.purifier_layout === "ring_humidify";
// The temperature precision. The types whose main temperature has a field of
// its own show it under that field; every other type that shows a temperature
// shows it with the appearance, since its room temperature may come from its
// climate entity with no field to hang it on (HACF #205).
const PRECISION_UNDER_FIELD = ["fridge", "kettle", "water_heater", "boiler", "heat_pump", "printer_3d"];
const TEMP_FIELD_RE = /^(?!wash_)\w*temp\w*_entit(y|ies)$/;
function tempPrecisionInAppearance(type) {
  if (!type || PRECISION_UNDER_FIELD.includes(type)) return false;
  return SECTIONS.some((s) => s.types.includes(type) && TEMP_FIELD_RE.test(s.field))
    || (NT_ONLY_FIELDS[type] || []).some((f) => TEMP_FIELD_RE.test(f));
}
// With users of their own, a monitor's readings are set user by user (#183).
const bpAlone = (cfg) => !(Array.isArray(cfg.bp_users) && cfg.bp_users.length);
const SECTIONS = [
  { field: "program_entity", types: CYCLE_TYPES.filter((ty) => ty !== "printer_3d"), labelKey: "section_program", includeDomains: ["select", "sensor", "input_select"], extra: (c, hass) => c._row("program_format", "program_format", {
      type: "select",
      options: [
        { value: "clean", label: t(hass, "program_format_clean") },
        { value: "raw", label: t(hass, "program_format_raw") },
      ],
    }) },
  // What is running now, when the program entity only says what is selected (#92).
  { field: "active_program_entity", types: CYCLE_TYPES.filter((ty) => ty !== "printer_3d"), labelKey: "section_active_program", includeDomains: ["sensor", "select", "input_select"] },
  { field: "delay_entity", types: CYCLE_TYPES, labelKey: "section_delay", includeDomains: ["sensor", "number", "input_number"] },
  // The delayed start set from the card between cycles (#79).
  { field: "delay_set_entity", types: CYCLE_TYPES, labelKey: "section_delay_set", includeDomains: ["number", "input_number", "select", "input_select", "time"] },
  { field: "remaining_time_entity", types: CYCLE_TYPES, labelKey: "section_remaining", includeDomains: ["sensor", "input_number"], extra: (c, hass) => c._row("remaining_time_unit", "remaining_time_unit", {
      type: "select",
      options: [
        { value: "auto", label: t(hass, "unit_auto") },
        { value: "seconds", label: t(hass, "unit_seconds") },
        { value: "minutes", label: t(hass, "unit_minutes") },
        { value: "hours", label: t(hass, "unit_hours") },
      ],
    }) + c._row("remaining_time_hide_when_idle", "remaining_time_hide_when_idle", { type: "checkbox" })
      + c._row("remaining_time_split", "remaining_time_split", { type: "checkbox" }) },
  { field: "progress_entity", types: [...CYCLE_TYPES, "robot"], labelKey: "section_progress", includeDomains: ["sensor", "input_number"] },
  // The step of the cycle, for the machines that keep their state at
  // "Running" throughout and name the step in an entity of their own.
  { field: "phase_entity", types: ["washer", "dryer", "dishwasher"], labelKey: "section_cycle_phase", includeDomains: ["sensor", "input_select"] },
  { field: "door_entity", types: DOOR_TYPES, labelKey: "section_door", includeDomains: ["binary_sensor", "sensor"], extra: (c, hass) =>
      c._row("door_open_state", "door_open_state", { placeholder: "on" }) +
      c._row("door_invert", "door_invert", { type: "checkbox" }) +
      c._row("door_hide_in_list", "door_hide_in_list", { type: "checkbox" }) +
      (caps(c._currentType()).fridgeTemp ? "" : c._row("door_corner", "door_corner", { type: "checkbox" })) },

  // Oven
  { field: "target_temperature_entity", types: ["oven", "cooker", "rice_cooker", "air_fryer"], labelKey: "section_target_temperature", includeDomains: ["number", "sensor", "input_number"] },
  { field: "current_temperature_entity", types: ["oven", "cooker", "rice_cooker", "air_fryer"], labelKey: "section_current_temperature", includeDomains: ["sensor", "number"] },
  { field: "heating_entity", types: ["oven", "cooker", "rice_cooker"], labelKey: "section_heating", includeDomains: ["binary_sensor", "sensor", "switch"] },

  // Air fryer
  { field: "basket_entity", types: ["air_fryer"], labelKey: "section_basket", includeDomains: ["binary_sensor", "sensor"] },
  { field: "shake_entity", types: ["air_fryer"], labelKey: "section_shake", includeDomains: ["binary_sensor", "sensor"] },
  { field: "basket2_state_entity", types: ["air_fryer"], labelKey: "section_basket2", includeDomains: ["sensor", "binary_sensor", "select"] },

  // Microwave
  { field: "power_level_entity", types: ["microwave", "cooktop"], labelKey: "section_power_level", includeDomains: ["number", "select", "sensor", "input_number", "input_select"] },

  // Hood
  { field: "fan_entity", types: ["hood"], labelKey: "section_fan", includeDomains: ["fan", "select", "input_select", "sensor", "number", "input_number"] },
  { field: "boost_entity", types: ["hood"], labelKey: "section_boost", includeDomains: ["switch", "binary_sensor", "input_boolean"] },
  { field: "filter_life_entity", types: ["hood", "pet_fountain", "hrv", "air_purifier", "water_dispenser"], labelKey: "section_filter_life", includeDomains: ["sensor", "number", "binary_sensor"], extra: (c) =>
      c._type === "pet_fountain" ? c._row("filter_due_below", "filter_due_below", { placeholder: "3" })
        : c._type === "hrv" ? c._row("filter_life_full", "filter_life_full", { placeholder: "90" }) : "" },
  { field: "filter2_life_entity", types: ["air_purifier"], labelKey: "section_filter2_life", includeDomains: ["sensor", "number"] },
  { field: "filter_reset_entity", types: ["hood", "pet_fountain", "air_purifier"], labelKey: "section_filter_reset", includeDomains: ACTION_DOMAINS },

  // Pet fountain
  { field: "pump_clean_entity", types: ["pet_fountain"], labelKey: "section_pump_clean", includeDomains: ["sensor", "number"] },
  { field: "pump_reset_entity", types: ["pet_fountain"], labelKey: "section_pump_reset", includeDomains: ACTION_DOMAINS },
  { field: "pump_running_entity", types: ["pet_fountain"], labelKey: "section_pump_running", includeDomains: ["binary_sensor", "sensor", "switch"] },
  { field: "water_level_entity", types: ["pet_fountain"], labelKey: "section_water_level", includeDomains: ["sensor", "binary_sensor", "number"], extra: (c) =>
      c._row("level_empty_below", "level_empty_below", { placeholder: "10" }) },

  // Air purifier and fan
  { field: "air_quality_entity", types: ["air_purifier"], labelKey: "section_air_quality", includeDomains: ["sensor"] },
  { field: "display_entity", types: ["air_purifier"], labelKey: "section_screen", includeDomains: ["sensor", "number"] },
  { field: "humidifier_entity", types: ["air_purifier"], labelKey: "section_humidifier", includeDomains: ["humidifier"] },
  { field: "deep_clean_entity", types: ["air_purifier"], labelKey: "pf_deep_clean", includeDomains: ["sensor"], when: purifierHasTank },
  // A Google Home speaker's alarms, timers and alarm volume (#136): sensors
  // of ha-google-home, on a device of their own, so picked by hand.
  { field: "alarms_entity", types: ["speaker"], labelKey: "section_alarms", includeDomains: ["sensor"] },
  { field: "timers_entity", types: ["speaker"], labelKey: "section_timers", includeDomains: ["sensor", "timer_list"] },
  // A battery charger's stage (#188), when its state is a plug.
  { field: "charge_stage_entity", types: ["mobility"], labelKey: "section_charge_stage", includeDomains: ["sensor"], when: (c) => mobilityLayoutOf(c, null) === "charger" && c.charger_target !== "tool" },
  { field: "alarm_volume_entity", types: ["speaker"], labelKey: "section_alarm_volume", includeDomains: ["number", "input_number"] },
  // A voice satellite's assistant, its microphone switch and the timer that
  // rings on it.
  { field: "satellite_entity", types: ["speaker"], labelKey: "section_satellite", includeDomains: ["assist_satellite"], when: isVoicePe },
  { field: "mic_mute_entity", types: ["speaker"], labelKey: "section_mic_mute", includeDomains: ["switch", "input_boolean"], when: isVoicePe },
  { field: "timer_ringing_entity", types: ["speaker"], labelKey: "section_timer_ringing", includeDomains: ["switch", "input_boolean"], when: isVoicePe },
  // A screen: the players that show something on it, and on a computer the
  // lock of its session.
  { field: "media_entity", types: ["screen", "speaker", "streamer"], labelKey: "section_media", includeDomains: ["media_player"] },
  { field: "media2_entity", types: ["screen"], labelKey: "section_media2", includeDomains: ["media_player"] },
  { field: "media3_entity", types: ["screen"], labelKey: "section_media3", includeDomains: ["media_player"] },
  { field: "lock_entity", types: ["screen"], labelKey: "section_lock", includeDomains: ["binary_sensor", "sensor", "lock", "input_boolean"] },
  { field: "source_entity", types: ["screen"], labelKey: "section_screen_source", includeDomains: ["select", "input_select", "media_player"] },
  // A wall tablet (#62): its screensaver, its charger, what it sees, the page
  // it shows, its brightness, when it was last touched, and a reload.
  { field: "screensaver_entity", types: ["screen"], labelKey: "section_screensaver", includeDomains: ["switch", "binary_sensor", "input_boolean"], when: (c) => screenIsTablet(c) },
  { field: "charging_entity", types: ["screen"], labelKey: "section_tab_charging", includeDomains: ["binary_sensor", "sensor", "switch", "input_boolean"], when: (c) => screenIsTablet(c) || screenLayoutOf(c) === "laptop" },
  { field: "motion_entity", types: ["screen"], labelKey: "section_motion", includeDomains: ["binary_sensor", "sensor"], when: (c) => screenIsTablet(c) },
  { field: "url_entity", types: ["screen"], labelKey: "section_tab_page", includeDomains: ["sensor"], when: (c) => screenIsTablet(c) },
  { field: "brightness_entity", types: ["screen"], labelKey: "section_tab_brightness", includeDomains: ["number", "sensor", "light", "input_number"], when: (c) => screenIsTablet(c) },
  { field: "last_interaction_entity", types: ["screen"], labelKey: "section_tab_touched", includeDomains: ["sensor", "binary_sensor", "event", "input_datetime"], when: (c) => screenIsTablet(c) },
  { field: "reload_entity", types: ["screen"], labelKey: "tab_reload", includeDomains: ["button", "script", "input_button"], when: (c) => screenIsTablet(c) },
  { field: "restart_entity", types: ["screen"], labelKey: "tab_restart", includeDomains: ["button", "script", "input_button"], when: (c) => screenIsTablet(c) },
  { field: "screenshot_entity", types: ["screen"], labelKey: "section_tab_screenshot", includeDomains: ["camera", "image"], when: (c) => screenIsTablet(c) },
  // A network device: what it reports, each disk in its bay.
  { field: "download_entity", types: ["network"], labelKey: "section_net_download", includeDomains: ["sensor"], extra: (c) =>
      c._row("net_busy_threshold", "busy_threshold", { placeholder: String(NET_BUSY_MBIT) }) },
  { field: "upload_entity", types: ["network"], labelKey: "section_net_upload", includeDomains: ["sensor"] },
  { field: "cpu_entity", types: ["network"], labelKey: "section_net_cpu", includeDomains: ["sensor"] },
  { field: "memory_entity", types: ["network"], labelKey: "section_net_memory", includeDomains: ["sensor"] },
  { field: "volume_entity", types: ["network"], labelKey: "section_net_volume", includeDomains: ["sensor"] },
  { field: "ports_entity", types: ["network"], labelKey: "section_net_ports", includeDomains: ["sensor"], extra: (c) =>
      c._row("net_ports_total", "ports_total", { placeholder: "8" }) },
  { field: "poe_entity", types: ["network"], labelKey: "section_net_poe", includeDomains: ["sensor"] },
  { field: "temperature_entity", types: ["network"], labelKey: "section_net_temperature", includeDomains: ["sensor"], extra: (c) =>
      c._row("net_temp_alert", "temperature_alert", { placeholder: String(NET_TEMP_ALERT) }) },
  { field: "fan_speed_entity", types: ["network"], labelKey: "section_fan_speed", includeDomains: ["sensor"] },
  { field: "problem_entity", types: ["network"], labelKey: "section_net_problem", includeDomains: ["binary_sensor", "sensor"] },
  // A router: its clients, its internet link and its Wi-Fi.
  { field: "clients_entity", types: ["network"], labelKey: "section_net_clients", includeDomains: ["sensor"],
    when: (c) => netLayoutOf(c, null) === "router" },
  { field: "wan_entity", types: ["network"], labelKey: "section_net_wan", includeDomains: ["binary_sensor", "sensor"],
    when: (c) => netLayoutOf(c, null) === "router" },
  { field: "wifi_entity", types: ["network"], labelKey: "section_net_wifi", includeDomains: ["switch", "binary_sensor", "sensor"],
    when: (c) => netLayoutOf(c, null) === "router" },
  { field: "guest_wifi_entity", types: ["network"], labelKey: "net_guest_wifi", includeDomains: ["switch", "binary_sensor", "input_boolean"],
    when: (c) => netLayoutOf(c, null) === "router" },
  { field: "update_entity", types: ["network"], labelKey: "net_update", includeDomains: ["update", "binary_sensor"] },
  { field: "disk1_entity", types: ["network"], labelKey: "section_net_disk1", includeDomains: ["sensor", "binary_sensor"] },
  { field: "disk2_entity", types: ["network"], labelKey: "section_net_disk2", includeDomains: ["sensor", "binary_sensor"] },
  { field: "disk3_entity", types: ["network"], labelKey: "section_net_disk3", includeDomains: ["sensor", "binary_sensor"] },
  { field: "disk4_entity", types: ["network"], labelKey: "section_net_disk4", includeDomains: ["sensor", "binary_sensor"] },
  { field: "disk5_entity", types: ["network"], labelKey: "section_net_disk5", includeDomains: ["sensor", "binary_sensor"] },
  { field: "disk6_entity", types: ["network"], labelKey: "section_net_disk6", includeDomains: ["sensor", "binary_sensor"] },
  { field: "disk7_entity", types: ["network"], labelKey: "section_net_disk7", includeDomains: ["sensor", "binary_sensor"] },
  { field: "disk8_entity", types: ["network"], labelKey: "section_net_disk8", includeDomains: ["sensor", "binary_sensor"] },
  // A robot: its detailed status, its battery, and what raises something:
  // a full bin or an empty tank on a vacuum or a mop, rain on a mower.
  // A pool pump: the readings of its water, its filter and its chlorine pump.
  { field: "water_temperature_entity", types: ["pool_pump"], labelKey: "section_water_temperature", includeDomains: ["sensor", "climate"] },
  { field: "air_temperature_entity", types: ["pool_pump"], labelKey: "section_air_temperature", includeDomains: ["sensor"] },
  { field: "ph_entity", types: ["pool_pump"], labelKey: "section_ph", includeDomains: ["sensor"] },
  { field: "redox_entity", types: ["pool_pump"], labelKey: "section_redox", includeDomains: ["sensor"] },
  { field: "ph_target_entity", types: ["pool_pump"], labelKey: "section_ph_target", includeDomains: ["sensor", "number", "input_number"] },
  { field: "redox_target_entity", types: ["pool_pump"], labelKey: "section_redox_target", includeDomains: ["sensor", "number", "input_number"] },
  { field: "cover_entity", types: ["pool_pump"], labelKey: "section_pool_cover", includeDomains: ["cover", "binary_sensor", "sensor", "number", "input_number"] },
  { field: "uv_entity", types: ["pool_pump"], labelKey: "section_uv", includeDomains: ["sensor", "number", "input_number"] },
  { field: "shower_entity", types: ["pool_pump"], labelKey: "section_shower", includeDomains: ["valve", "switch", "binary_sensor", "input_boolean"] },
  { field: "pool_heat_pump_entity", types: ["pool_pump"], labelKey: "section_pool_heat_pump", includeDomains: ["switch", "climate", "binary_sensor", "input_boolean", "light"],
    when: (c) => c.pool_layout === "basin",
    extra: (c, hass) => c._row("pool_hp_side", "pool_heat_pump_side", { type: "select", value: c._config.pool_heat_pump_side === "right" ? "right" : "left",
      options: ["left", "right"].map((v) => ({ value: v, label: t(hass, `side_${v}`) })) }) },
  { field: "filtration_time_entity", types: ["pool_pump"], labelKey: "section_filtration_time", includeDomains: ["sensor"] },
  { field: "pressure_entity", types: ["pool_pump"], labelKey: "section_filter_pressure", includeDomains: ["sensor"], extra: (c) =>
      c._row("pool_pressure_alert", "pressure_alert", { placeholder: String(POOL_PRESSURE_ALERT) }) },
  { field: "pool_mode_entity", types: ["pool_pump"], labelKey: "section_pool_mode", includeDomains: ["select", "input_select", "sensor"] },
  { field: "chlorine_pump_entity", types: ["pool_pump"], labelKey: "section_chlorine_pump", includeDomains: ["binary_sensor", "switch", "sensor", "input_boolean"] },
  { field: "chlorine_level_entity", types: ["pool_pump"], labelKey: "section_chlorine_level", includeDomains: ["sensor", "number", "input_number"],
    when: (c) => !!c.chlorine_pump_entity },
  { field: "backwash_entity", types: ["pool_pump"], labelKey: "section_backwash", includeDomains: ["binary_sensor", "switch", "sensor", "input_boolean"] },
  { field: "frost_entity", types: ["pool_pump"], labelKey: "section_frost", includeDomains: ["binary_sensor", "switch", "sensor", "input_boolean"] },
  { field: "winter_entity", types: WINTER_TYPES, labelKey: "section_robot_winter", includeDomains: ["input_boolean", "switch", "binary_sensor"],
    extra: (c) => (c._config.winter_entity ? c._row("winter_invert", "winter_invert", { type: "checkbox" }) : "") + c._row("robot_winter", "winter", { type: "checkbox" }) + (c._config.pool_layout === "basin" ? c._row("winter_active", "winter_active", { type: "checkbox" }) : "") + c._row("winter_snowfall", "winter_snowfall", { type: "checkbox", defaultOn: true }) },
  { field: "pool_alert_entity", types: ["pool_pump"], labelKey: "section_pool_alert", includeDomains: ["binary_sensor", "sensor"] },
  // Solar panels: the energy of the day and an alert. A battery: what goes
  // in and out, its reserve, its charge limit and an alert.
  { field: "energy_today_entity", types: ["solar"], labelKey: "section_energy_today", includeDomains: ["sensor"] },
  { field: "solar_alert_entity", types: ["solar"], labelKey: "section_pool_alert", includeDomains: ["binary_sensor", "sensor"] },
  { field: "charge_power_entity", types: ["home_battery"], labelKey: "section_charge_power", includeDomains: ["sensor"] },
  { field: "discharge_power_entity", types: ["home_battery"], labelKey: "section_battery_discharge", includeDomains: ["sensor"] },
  { field: "reserve_entity", types: ["home_battery"], labelKey: "section_reserve", includeDomains: ["sensor", "number", "input_number"] },
  { field: "charge_limit_entity", types: ["home_battery"], labelKey: "section_charge_limit", includeDomains: ["sensor", "number", "input_number"] },
  { field: "battery_alert_entity", types: ["home_battery"], labelKey: "section_pool_alert", includeDomains: ["binary_sensor", "sensor"] },
  // A bathroom scale: the goal and what the body is made of.
  { field: "weight_goal_entity", types: ["scale"], labelKey: "section_weight_goal", includeDomains: ["sensor", "number", "input_number"], extra: (c) =>
      c._row("scale_goal_value", "weight_goal", { placeholder: "" }) },
  { field: "fat_ratio_entity", types: ["scale"], labelKey: "section_fat_ratio", includeDomains: ["sensor"] },
  { field: "fat_mass_entity", types: ["scale"], labelKey: "section_fat_mass", includeDomains: ["sensor"] },
  { field: "muscle_mass_entity", types: ["scale"], labelKey: "section_muscle_mass", includeDomains: ["sensor"] },
  { field: "bone_mass_entity", types: ["scale"], labelKey: "section_bone_mass", includeDomains: ["sensor"] },
  { field: "robot_status_entity", types: ["robot"], labelKey: "section_robot_status", includeDomains: ["sensor", "select", "input_select"] },
  // A diffuser's empty tank.
  { field: "tank_empty_entity", types: ["diffuser"], labelKey: "section_tank_empty", includeDomains: ["binary_sensor", "sensor"] },
  // A ventilation unit: the other three temperatures, its bypass, its
  // airflow and its filter.
  { field: "supply_temperature_entity", types: ["hrv"], labelKey: "section_supply_temperature", includeDomains: ["sensor"] },
  { field: "extract_temperature_entity", types: ["hrv"], labelKey: "section_extract_temperature", includeDomains: ["sensor"] },
  { field: "exhaust_temperature_entity", types: ["hrv"], labelKey: "section_exhaust_temperature", includeDomains: ["sensor"] },
  { field: "bypass_entity", types: ["hrv"], labelKey: "section_bypass", includeDomains: ["binary_sensor", "switch", "sensor", "select"] },
  // Each fan with the air it moves, side by side.
  { field: "fan_speed_entity", types: ["hrv"], labelKey: "section_fan_speed", includeDomains: ["number", "sensor", "input_number"] },
  { field: "high_speed_entity", types: ["hrv"], labelKey: "section_high_speed", includeDomains: ["switch", "input_boolean", "binary_sensor"], when: (c) => ["single", "single_box", "single_basement"].includes(hrvLayoutOf(c, null)) },
  { field: "supply_fan_entity", types: ["hrv"], labelKey: "section_supply_fan", includeDomains: ["sensor"],
    extra: (c) => c._row("fan_max_rpm", "fan_max_rpm", { placeholder: "2000" }) },
  { field: "airflow_entity", types: ["hrv"], labelKey: "section_airflow", includeDomains: ["sensor"] },
  { field: "exhaust_fan_entity", types: ["hrv"], labelKey: "section_exhaust_fan", includeDomains: ["sensor"],
    extra: (c) => c._row("exhaust_fan_max_rpm", "exhaust_fan_max_rpm", { placeholder: c._config.fan_max_rpm ? String(c._config.fan_max_rpm) : "2000" }) },
  { field: "exhaust_airflow_entity", types: ["hrv"], labelKey: "section_exhaust_airflow", includeDomains: ["sensor"] },
  { field: "current_humidity_entity", types: ["hrv"], labelKey: "section_current_humidity", includeDomains: ["sensor"] },
  { field: "target_humidity_entity", types: ["hrv"], labelKey: "section_target_humidity", includeDomains: ["number", "sensor", "input_number"] },
  { field: "humidity_control_entity", types: ["hrv"], labelKey: "section_humidity_control", includeDomains: ["switch", "input_boolean"] },
  { field: "active_mode_entity", types: ["hrv"], labelKey: "section_active_mode", includeDomains: ["sensor", "select", "input_select"] },
  // A lamp's timer: a list of durations.
  { field: "timer_entity", types: ["lamp"], labelKey: "lamp_timer", includeDomains: ["select", "input_select"] },
  // What a scene lamp or a star projector adds to its light (#181).
  { field: "scene_entity", types: ["lamp"], labelKey: "lamp_scene", includeDomains: ["select", "input_select"] },
  { field: "diy_scene_entity", types: ["lamp"], labelKey: "lamp_diy_scene", includeDomains: ["select", "input_select"], when: (c) => STAR_LAYOUTS.includes(lampLayoutOf(c, null)) || !!c.diy_scene_entity },
  { field: "music_entity", types: ["lamp"], labelKey: "lamp_music", includeDomains: ["switch", "input_boolean"], when: (c) => STAR_LAYOUTS.includes(lampLayoutOf(c, null)) || !!c.music_entity },
  { field: "laser_entity", types: ["lamp"], labelKey: "lamp_laser", includeDomains: ["switch", "input_boolean", "light"], when: (c) => STAR_LAYOUTS.includes(lampLayoutOf(c, null)) || !!c.laser_entity },
  { field: "rotation_entity", types: ["lamp"], labelKey: "lamp_rotation", includeDomains: ["number", "input_number", "select", "input_select"], when: (c) => STAR_LAYOUTS.includes(lampLayoutOf(c, null)) || !!c.rotation_entity },
  { field: "sound_entity", types: ["lamp"], labelKey: "lamp_sound", includeDomains: ["select", "input_select", "switch", "input_boolean"], when: (c) => STAR_LAYOUTS.includes(lampLayoutOf(c, null)) || !!c.sound_entity },
  { field: "sound_volume_entity", types: ["lamp"], labelKey: "lamp_volume", includeDomains: ["number", "input_number"], when: (c) => STAR_LAYOUTS.includes(lampLayoutOf(c, null)) || !!c.sound_volume_entity },
  // A floodlight's motion sensor (HACF #171).
  { field: "motion_entity", types: ["lamp"], labelKey: "section_motion", includeDomains: ["binary_sensor"] },
  // A camera: what it sees, whether it records, its night vision, its
  // privacy switch and its signal.
  { field: "motion_entity", types: ["camera"], labelKey: "section_motion", includeDomains: ["binary_sensor", "sensor", "event"] },
  { field: "recording_entity", types: ["camera"], labelKey: "section_recording", includeDomains: ["binary_sensor", "switch", "sensor"] },
  { field: "night_entity", types: ["camera"], labelKey: "section_night_vision", includeDomains: ["binary_sensor", "switch", "select", "sensor", "input_boolean"] },
  { field: "privacy_entity", types: ["camera"], labelKey: "section_privacy", includeDomains: ["switch", "binary_sensor", "input_boolean"] },
  { field: "signal_entity", types: ["blood_pressure", "camera", "gas_cylinder", "bbq_thermometer"], labelKey: "section_signal", includeDomains: ["sensor"] },
  { field: "person_entity", types: ["camera"], labelKey: "cam_sec_person", includeDomains: ["binary_sensor", "sensor"] },
  { field: "vehicle_detection_entity", types: ["camera"], labelKey: "cam_sec_vehicle", includeDomains: ["binary_sensor", "sensor"] },
  { field: "animal_entity", types: ["camera"], labelKey: "cam_sec_animal", includeDomains: ["binary_sensor", "sensor"] },
  { field: "spotlight_entity", types: ["camera"], labelKey: "cam_line_spotlight", includeDomains: ["light", "switch", "binary_sensor"] },
  { field: "siren_entity", types: ["camera"], labelKey: "cam_siren", includeDomains: ["siren", "switch", "binary_sensor"] },
  { field: "tracking_entity", types: ["camera"], labelKey: "cam_line_tracking", includeDomains: ["switch", "binary_sensor"] },
  { field: "cooling_entity", types: ["floor_heating"], labelKey: "floor_cooling_entity", includeDomains: ["binary_sensor", "switch", "input_boolean", "select", "sensor"] },
  { field: "door_release_entity", types: ["camera"], labelKey: "cam_door_release", includeDomains: ["button", "lock", "switch", "script", "input_button"] },
  { field: "pan_entity", types: ["camera"], labelKey: "cam_sec_pan", includeDomains: ["number", "sensor"], when: (c) => cameraLayoutOf(c, null) === "trackmix" },
  { field: "tilt_entity", types: ["camera"], labelKey: "cam_sec_tilt", includeDomains: ["number", "sensor"], when: (c) => cameraLayoutOf(c, null) === "trackmix" },
  { field: "ring_entity", types: ["camera"], labelKey: "section_ring", includeDomains: ["binary_sensor", "event", "input_boolean", "sensor"] },
  // A mailbox: the mail counter and its two doors.
  // The HACF drawings.
  { field: "pressure_entity", types: ["water_pump"], labelKey: "section_pressure", includeDomains: ["sensor", "number", "input_number"],
    when: (c) => pumpLayoutOf(c, null) === "booster" },
  { field: "level_entity", types: ["water_pump"], labelKey: "section_water_level", includeDomains: ["sensor", "number", "input_number"],
    when: (c) => pumpLayoutOf(c, null) === "sump", extra: (c) => c._row("level_max", "level_max", { placeholder: "100" }) },
  { field: "high_level_entity", types: ["water_pump"], labelKey: "section_high_level", includeDomains: ["binary_sensor", "input_boolean", "sensor"],
    when: (c) => pumpLayoutOf(c, null) === "sump" },
  // A heating circulator (#88).
  { field: "speed_entity", types: ["water_pump"], labelKey: "circ_speed", includeDomains: ["sensor", "number", "input_number"],
    when: (c) => pumpLayoutOf(c, null) === "circulator", extra: (c) => c._row("circ_max_speed", "max_speed", { placeholder: "4500" }) },
  { field: "head_entity", types: ["water_pump"], labelKey: "circ_head", includeDomains: ["sensor", "number", "input_number"],
    when: (c) => pumpLayoutOf(c, null) === "circulator" },
  { field: "flow_entity", types: ["instant_water_heater"], labelKey: "section_water_flow", includeDomains: ["sensor", "number", "input_number"] },
  { field: "flow_entity", types: ["water_pump"], labelKey: "section_water_flow", includeDomains: ["sensor", "number", "input_number"],
    when: (c) => pumpLayoutOf(c, null) === "circulator" },
  { field: "voltage_entity", types: ["water_pump"], labelKey: "circ_voltage", includeDomains: ["sensor"],
    when: (c) => pumpLayoutOf(c, null) === "circulator" },
  { field: "control_mode_entity", types: ["water_pump"], labelKey: "circ_mode", includeDomains: ["select", "sensor", "input_select"],
    when: (c) => pumpLayoutOf(c, null) === "circulator" },
  { field: "fault_entity", types: ["water_pump"], labelKey: "heat_fault", includeDomains: ["binary_sensor", "sensor"],
    when: (c) => pumpLayoutOf(c, null) === "circulator" },
  { field: "flame_entity", types: ["gas_fireplace"], labelKey: "gf_flame", includeDomains: ["binary_sensor", "sensor"] },
  { field: "flame_height_entity", types: ["gas_fireplace"], labelKey: "gf_flame_height", includeDomains: ["number", "sensor", "input_number"] },
  { field: "fan_entity", types: ["gas_fireplace"], labelKey: "section_fan", includeDomains: ["fan", "switch", "input_boolean"] },
  { field: "light_entity", types: ["gas_fireplace"], labelKey: "section_light", includeDomains: ["light", "switch", "input_boolean"] },
  { field: "thermostat_entity", types: ["gas_fireplace"], labelKey: "type_thermostat", includeDomains: ["climate"] },
  { field: "pilot_entity", types: ["gas_fireplace"], labelKey: "gf_pilot", includeDomains: ["switch", "binary_sensor", "input_boolean"] },
  { field: "error_entity", types: ["gas_fireplace"], labelKey: "section_error", includeDomains: ["binary_sensor", "sensor"] },
  { field: "temperature_entity", types: ["floor_heating", "spa", "sauna", "aquarium", "filament_dryer", "pellet_grill", "gas_fireplace"], labelKey: "temperature", includeDomains: ["sensor", "number", "input_number", "climate"] },
  { field: "humidity_entity", types: ["filament_dryer", "climate_sensor"], labelKey: "ac_line_humidity", includeDomains: ["sensor", "number", "input_number"] },
  // A CO2 monitor (#108): its CO2, the two thresholds that turn it orange
  // then red, and its temperature when its state is the CO2.
  { field: "co2_entity", types: ["climate_sensor"], labelKey: "ths_co2", includeDomains: ["sensor", "number", "input_number"],
    extra: (c) => c._row("co2_warning", "co2_warning", { placeholder: String(CO2_WARN) }) + c._row("co2_alert", "co2_alert", { placeholder: String(CO2_ALERT) }) },
  { field: "temperature_entity", types: ["climate_sensor"], labelKey: "temperature", includeDomains: ["sensor", "number", "input_number"] },
  // A propane cylinder (#154): the gas left in kg, its level in %, either one
  // being its state, and the height of its liquid.
  { field: "remaining_entity", types: ["gas_cylinder"], labelKey: "gas_remaining", includeDomains: ["sensor", "number", "input_number"] },
  { field: "level_entity", types: ["gas_cylinder"], labelKey: "gas_level", includeDomains: ["sensor", "number", "input_number"] },
  { field: "liquid_height_entity", types: ["gas_cylinder"], labelKey: "gas_height", includeDomains: ["sensor", "number", "input_number"] },
  // A BBQ thermometer (#156): four probes, each with its target, an entity's
  // or a number; the grill's temperature and the time left.
  ...[["probe", "pg_probe", "section_probe_target"], ["probe_2", "section_probe_2", "section_probe_2_target"], ["probe_3", "section_probe_3", "section_probe_3_target"], ["probe_4", "section_probe_4", "section_probe_4_target"]].flatMap(([k, lab, tlab]) => [
    { field: `${k}_entity`, types: ["bbq_thermometer"], labelKey: lab, includeDomains: ["sensor", "climate", "number", "input_number"], extra: (c) => c._row("bbq_target_value", `${k}_target`, { placeholder: "63" }) },
    { field: `${k}_target_entity`, types: ["bbq_thermometer"], labelKey: tlab, includeDomains: ["number", "sensor", "input_number"] },
  ]),
  // A heated blanket (#157): its level, a second side heated apart and its
  // level, its temperature and when it switches itself off.
  { field: "heat_level_entity", types: ["heated_blanket"], labelKey: "hb_level", includeDomains: ["number", "input_number", "select", "input_select", "sensor"] },
  { field: "zone_2_entity", types: ["heated_blanket"], labelKey: "hb_zone_2", includeDomains: ["switch", "climate", "number", "input_number", "select", "input_select", "input_boolean", "light", "sensor", "binary_sensor"], when: (c) => blanketLayoutOf(c, null) === "bed" },
  { field: "heat_level_2_entity", types: ["heated_blanket"], labelKey: "hb_level_2", includeDomains: ["number", "input_number", "select", "input_select", "sensor"], when: (c) => blanketLayoutOf(c, null) === "bed" },
  { field: "current_temperature_entity", types: ["heated_blanket"], labelKey: "temperature", includeDomains: ["sensor", "number"] },
  { field: "target_temperature_entity", types: ["heated_blanket"], labelKey: "section_target_temperature", includeDomains: ["number", "sensor", "input_number"] },
  { field: "remaining_time_entity", types: ["heated_blanket"], labelKey: "hb_auto_off", includeDomains: ["timer", "sensor", "number", "input_number", "input_datetime"] },
  { field: "remaining_time_2_entity", types: ["heated_blanket"], labelKey: "hb_auto_off_2", includeDomains: ["timer", "sensor", "number", "input_number", "input_datetime"], when: (c) => blanketDual(c) && blanketLayoutOf(c, null) === "bed" },
  { field: "ambient_entity", types: ["bbq_thermometer"], labelKey: "pg_grill", includeDomains: ["sensor", "climate", "number"] },
  { field: "remaining_time_entity", types: ["bbq_thermometer"], labelKey: "section_remaining", includeDomains: ["sensor", "number", "input_number"] },
  ...[1, 2, 3, 4, 5].map((n) => ({
    field: `probe_area_${n}_entity`, types: ["bbq_thermometer"], labelKey: `bbq_zone_${n}`, includeDomains: ["sensor", "number", "input_number"],
    when: (c) => bbqLayoutOf(c, null) === "typhur" || Boolean(c[`probe_area_${n}_entity`]),
  })),
  { field: "cook_state_entity", types: ["bbq_thermometer"], labelKey: "bbq_cook_state", includeDomains: ["sensor", "select", "input_select"], when: (c) => bbqLayoutOf(c, null) === "typhur" || Boolean(c.cook_state_entity) },
  { field: "elapsed_time_entity", types: ["bbq_thermometer"], labelKey: "bbq_elapsed", includeDomains: ["sensor", "number", "input_number"], when: (c) => bbqLayoutOf(c, null) === "typhur" || Boolean(c.elapsed_time_entity) },
  { field: "base_battery_entity", types: ["bbq_thermometer"], labelKey: "bbq_base_battery", includeDomains: ["sensor", "binary_sensor"], when: (c) => bbqLayoutOf(c, null) === "typhur" || Boolean(c.base_battery_entity) },
  { field: "temperature_entity", types: ["hair_dryer"], labelKey: "temperature", includeDomains: ["sensor", "number", "input_number"], when: (c) => c.hair_dryer_layout === "straightener" },
  // The light under a pergola (#109), its LED strip drawn under the beams.
  { field: "light_entity", types: ["speaker"], labelKey: "section_light", includeDomains: ["light", "switch", "input_boolean"], when: (c) => ["turntable", "voice_pe"].includes(speakerLayoutOf(c, null)) },
  { field: "light_entity", types: ["cover"], labelKey: "cov_light", includeDomains: ["light", "switch", "input_boolean"], when: (c) => ["pergola", "bed"].includes(coverLayoutOf(c, null)) },
  // An adjustable bed's knee and its massage, a desk's height (HACF #264).
  { field: "foot_entity", types: ["cover"], labelKey: "cov_foot", includeDomains: ["cover", "number", "input_number", "sensor"], when: (c) => coverLayoutOf(c, null) === "bed" },
  { field: "massage_entity", types: ["cover"], labelKey: "cov_massage", includeDomains: ["switch", "select", "input_select", "number", "input_number", "input_boolean", "fan", "sensor", "binary_sensor"], when: (c) => coverLayoutOf(c, null) === "bed" },
  { field: "desk_height_entity", types: ["cover"], labelKey: "cov_height", includeDomains: ["sensor", "number", "input_number"], when: (c) => coverLayoutOf(c, null) === "desk" },
  // A blood pressure monitor (#163): its readings, and whatever else it says.
  { field: "gust_entity", types: ["wind_sensor"], labelKey: "wind_gust", includeDomains: ["sensor", "number", "input_number"] },
  { field: "max_gust_entity", types: ["wind_sensor"], labelKey: "wind_max_gust", includeDomains: ["sensor", "number", "input_number"] },
  { field: "wind_direction_entity", types: ["wind_sensor"], labelKey: "wind_direction", includeDomains: ["sensor", "number", "input_number"] },
  { field: "wind_direction_average_entity", types: ["wind_sensor"], labelKey: "wind_direction_avg", includeDomains: ["sensor", "number", "input_number"] },
  { field: "systolic_entity", types: ["blood_pressure"], when: bpAlone, labelKey: "bp_sys", includeDomains: ["sensor", "number", "input_number", "input_text"] },
  { field: "diastolic_entity", types: ["blood_pressure"], when: bpAlone, labelKey: "bp_dia", includeDomains: ["sensor", "number", "input_number"] },
  { field: "pulse_entity", types: ["blood_pressure"], when: bpAlone, labelKey: "bp_pulse", includeDomains: ["sensor", "number", "input_number"] },
  { field: "status_entity", types: ["blood_pressure"], labelKey: "bp_status", includeDomains: ["sensor", "binary_sensor", "input_boolean", "switch", "select", "input_select"] },
  { field: "last_measurement_entity", types: ["blood_pressure"], when: bpAlone, labelKey: "bp_time", includeDomains: ["sensor", "input_datetime"] },
  { field: "irregular_entity", types: ["blood_pressure"], when: bpAlone, labelKey: "bp_irregular", includeDomains: ["binary_sensor", "sensor", "input_boolean"] },
  { field: "mean_pressure_entity", types: ["blood_pressure"], when: bpAlone, labelKey: "bp_map", includeDomains: ["sensor", "number", "input_number"] },
  { field: "pulse_pressure_entity", types: ["blood_pressure"], when: bpAlone, labelKey: "bp_pp", includeDomains: ["sensor", "number", "input_number"] },
  { field: "user_entity", types: ["blood_pressure"], labelKey: "bp_user", includeDomains: ["sensor", "select", "input_select", "input_text"] },
  { field: "connection_entity", types: ["blood_pressure"], labelKey: "bp_bluetooth", includeDomains: ["binary_sensor", "switch", "sensor", "device_tracker"] },
  // A shiatsu foot massager (#158): each setting optional, from a helper, a
  // select, a number, or a script or a button sending its IR command.
  { field: "heat_entity", types: ["foot_massager"], labelKey: "fm_heat", includeDomains: ["switch", "input_boolean", "binary_sensor", "select", "input_select", "number", "input_number", "sensor", "script", "button", "input_button"] },
  { field: "intensity_entity", types: ["foot_massager"], labelKey: "fm_kneading", includeDomains: ["select", "input_select", "number", "input_number", "sensor", "script", "button", "input_button"] },
  { field: "air_entity", types: ["foot_massager"], labelKey: "fm_air", includeDomains: ["select", "input_select", "number", "input_number", "switch", "input_boolean", "sensor", "script", "button", "input_button"] },
  { field: "duration_entity", types: ["foot_massager"], labelKey: "fm_duration", includeDomains: ["select", "input_select", "number", "input_number", "sensor", "script", "button", "input_button"] },
  { field: "remaining_time_entity", types: ["foot_massager"], labelKey: "fm_time_left", includeDomains: ["timer", "sensor", "number", "input_number"] },
  // A shower toilet (HACF #264): its heated seat, its lid, someone in front
  // of it, its night light.
  { field: "seat_heat_entity", types: ["smart_toilet"], labelKey: "wc_seat_heat", includeDomains: ["switch", "climate", "number", "input_number", "select", "input_select", "sensor", "binary_sensor", "input_boolean"] },
  { field: "lid_entity", types: ["smart_toilet"], labelKey: "wc_lid", includeDomains: ["cover", "binary_sensor", "switch", "input_boolean", "sensor"] },
  { field: "presence_entity", types: ["smart_toilet"], labelKey: "wc_presence", includeDomains: ["binary_sensor", "input_boolean", "sensor"] },
  { field: "light_entity", types: ["smart_toilet"], labelKey: "wc_night_light", includeDomains: ["light", "switch", "input_boolean"] },
  // A smart mirror's weather (HACF #264).
  { field: "weather_entity", types: ["screen"], labelKey: "mirror_weather", includeDomains: ["weather"], when: (c) => screenLayoutOf(c, null) === "mirror" },
  { field: "screen_entity", types: ["screen"], labelKey: "proj_screen", includeDomains: ["cover"], when: (c) => screenLayoutOf(c, null) === "projector" },
  { field: "lift_entity", types: ["screen"], labelKey: "tv_lift", includeDomains: ["cover"], when: (c) => TV_LIFT_LAYOUTS.includes(screenLayoutOf(c, null)) },
  { field: "grill_state_entity", types: ["pellet_grill"], labelKey: "section_grill_state", includeDomains: ["sensor"] },
  { field: "pellet_level_entity", types: ["pellet_grill"], labelKey: "section_pellet_level", includeDomains: ["sensor", "number", "input_number", "binary_sensor"] },
  { field: "probe_entity", types: ["pellet_grill"], labelKey: "pg_probe", includeDomains: ["climate", "sensor"] },
  { field: "probe_target_entity", types: ["pellet_grill"], labelKey: "section_probe_target", includeDomains: ["number", "sensor", "input_number"] },
  { field: "probe_2_entity", types: ["pellet_grill"], labelKey: "section_probe_2", includeDomains: ["climate", "sensor"] },
  { field: "probe_2_target_entity", types: ["pellet_grill"], labelKey: "section_probe_2_target", includeDomains: ["number", "sensor", "input_number"] },
  { field: "probe_state_entity", types: ["pellet_grill"], labelKey: "section_probe_state", includeDomains: ["sensor"] },
  { field: "probe_alarm_entity", types: ["pellet_grill"], labelKey: "section_probe_alarm", includeDomains: ["binary_sensor", "sensor"] },
  { field: "timer_end_entity", types: ["pellet_grill"], labelKey: "section_remaining", includeDomains: ["sensor", "input_datetime", "timer", "number"] },
  { field: "timer_complete_entity", types: ["pellet_grill"], labelKey: "section_timer_done", includeDomains: ["binary_sensor", "sensor"] },
  { field: "error_entity", types: ["pellet_grill"], labelKey: "section_error", includeDomains: ["binary_sensor", "sensor"] },
  { field: "super_smoke_entity", types: ["pellet_grill"], labelKey: "pg_super_smoke", includeDomains: ["switch", "binary_sensor", "input_boolean"] },
  { field: "keep_warm_entity", types: ["pellet_grill"], labelKey: "pg_keep_warm", includeDomains: ["switch", "binary_sensor", "input_boolean"] },
  { field: "remaining_time_entity", types: ["filament_dryer"], labelKey: "section_remaining", includeDomains: ["sensor", "input_number"] },
  { field: "target_temperature_entity", types: ["sauna", "pellet_grill"], labelKey: "section_target_temperature", includeDomains: ["number", "sensor", "input_number"] },
  { field: "bubbles_entity", types: ["spa"], labelKey: "section_bubbles", includeDomains: ["switch", "input_boolean", "fan", "binary_sensor"] },
  { field: "tariff_entity", types: ["meter"], labelKey: "section_tariff", includeDomains: ["sensor", "select", "input_select"] },
  { field: "today_entity", types: ["meter"], labelKey: "section_today_use", includeDomains: ["sensor", "input_number"] },
  { field: "total_entity", types: ["meter"], labelKey: "section_meter_index", includeDomains: ["sensor", "input_number"] },
  // A second and a third current clamp in the panel, and the name of each
  // (HACF #249). More than three take a second card.
  { field: "clamp_2_entity", types: ["meter"], labelKey: "clamp_2", includeDomains: ["sensor"], when: (c) => meterLayoutOf(c, null) === "clamp",
    extra: (c) => c._row("clamp_1_name", "clamp_1_name", { placeholder: "" }) + c._row("clamp_2_name", "clamp_2_name", { placeholder: "" }) },
  { field: "clamp_3_entity", types: ["meter"], labelKey: "clamp_3", includeDomains: ["sensor"], when: (c) => meterLayoutOf(c, null) === "clamp",
    extra: (c) => c._row("clamp_3_name", "clamp_3_name", { placeholder: "" }) },
  { field: "export_total_entity", types: ["meter"], labelKey: "meter_export_index", includeDomains: ["sensor", "input_number"],
    when: (c) => ["linky", "box", "dome"].includes(meterLayoutOf(c, null)) },
  { field: "remaining_time_entity", types: ["robot"], labelKey: "section_remaining", includeDomains: ["sensor", "input_number"],
    when: (c) => robotLayoutOf(c, null) === "pool" },
  // Watering, the litter box, the detector.
  { field: "zone_entity", types: ["irrigation"], labelKey: "irr_zone", includeDomains: ["sensor", "select", "input_select", "input_text"] },
  { field: "remaining_time_entity", types: ["irrigation"], labelKey: "section_remaining", includeDomains: ["sensor", "input_number"] },
  { field: "rain_delay_entity", types: ["irrigation"], labelKey: "section_rain_delay", includeDomains: ["binary_sensor", "switch", "input_boolean", "sensor", "number"] },
  { field: "soil_moisture_entity", types: ["irrigation"], labelKey: "section_soil_moisture", includeDomains: ["sensor"] },
  { field: "next_run_entity", types: ["irrigation"], labelKey: "section_next_run", includeDomains: ["sensor", "input_datetime"] },
  // The watering's duration, for its progress bar (#85).
  { field: "watering_duration_entity", types: ["irrigation"], labelKey: "irr_duration", includeDomains: ["number", "input_number", "sensor", "select"] },
  { field: "waste_drawer_entity", types: ["litter_box"], labelKey: "sec_waste_drawer", includeDomains: ["sensor", "number", "binary_sensor"] },
  { field: "litter_level_entity", types: ["litter_box"], labelKey: "sec_litter_level", includeDomains: ["sensor", "number", "binary_sensor"] },
  { field: "pet_weight_entity", types: ["litter_box"], labelKey: "sec_pet_weight", includeDomains: ["sensor"] },
  { field: "visits_entity", types: ["litter_box"], labelKey: "sec_visits", includeDomains: ["sensor", "counter"] },
  { field: "last_use_entity", types: ["litter_box"], labelKey: "sec_last_use", includeDomains: ["sensor", "input_datetime"] },
  // A console: the game it plays when its state does not say it, and the
  // play time a parental control counts.
  { field: "game_entity", types: ["console"], labelKey: "con_game", includeDomains: ["sensor", "media_player", "input_text"] },
  { field: "playtime_entity", types: ["console"], labelKey: "con_playtime", includeDomains: ["sensor", "number"] },
  { field: "playtime_left_entity", types: ["console"], labelKey: "con_playtime_left", includeDomains: ["sensor", "number"] },
  // A streaming box: the app it is in when its player does not say it.
  { field: "app_entity", types: ["streamer"], labelKey: "str_app", includeDomains: ["sensor", "media_player", "input_text", "select"] },
  // A buffer tank (#81): its own charge, when its controller counts it.
  { field: "charge_entity", types: ["storage_tank"], labelKey: "tank_charge", includeDomains: ["sensor", "number", "input_number"] },
  // What the tank is heated to: full is at that temperature (#178).
  { field: "charge_target_entity", types: ["storage_tank", "water_heater"], labelKey: "section_target_temperature", includeDomains: ["sensor", "number", "input_number", "climate", "water_heater"] },
  // A fresh water station (#82): the outlet, its setpoint, the tank's supply
  // and the cold water, the primary pump, the circulation and a fault.
  { field: "temperature_entity", types: ["fresh_water_station", "instant_water_heater"], labelKey: "fws_outlet", includeDomains: ["sensor", "number", "input_number"] },
  { field: "target_temperature_entity", types: ["fresh_water_station", "instant_water_heater"], labelKey: "section_target_temperature", includeDomains: ["number", "sensor", "input_number"] },
  { field: "primary_temperature_entity", types: ["fresh_water_station"], labelKey: "fws_supply", includeDomains: ["sensor", "number", "input_number"],
    extra: (c) => c._row("fws_supply_margin", "supply_margin", { placeholder: "5" }) },
  { field: "cold_water_temperature_entity", types: ["fresh_water_station"], labelKey: "fws_cold", includeDomains: ["sensor", "number", "input_number"] },
  { field: "pump_entity", types: ["fresh_water_station"], labelKey: "fws_pump", includeDomains: ["binary_sensor", "switch", "sensor", "input_boolean"] },
  { field: "circulation_entity", types: ["fresh_water_station"], labelKey: "fws_circulation", includeDomains: ["binary_sensor", "switch", "sensor", "input_boolean"] },
  { field: "circulation_mode_entity", types: ["fresh_water_station"], labelKey: "fws_circ_mode", includeDomains: ["select", "input_select", "sensor"] },
  // Solar thermal (#83): the collector and the tank, the heat it brings, the
  // day's yield, a shutdown and a full tank.
  { field: "collector_temperature_entity", types: ["solar_thermal"], labelKey: "sth_collector", includeDomains: ["sensor", "number", "input_number"],
    extra: (c) => c._row("sth_stagnation_temp", "stagnation_temp", { placeholder: "120" }) },
  { field: "tank_temperature_entity", types: ["solar_thermal"], labelKey: "sth_tank", includeDomains: ["sensor", "number", "input_number"] },
  { field: "heat_power_entity", types: ["solar_thermal"], labelKey: "sth_power", includeDomains: ["sensor"] },
  { field: "today_entity", types: ["solar_thermal"], labelKey: "sth_today", includeDomains: ["sensor", "input_number"] },
  { field: "collector_shutdown_entity", types: ["solar_thermal"], labelKey: "sth_stagnation", includeDomains: ["binary_sensor", "sensor", "input_boolean"] },
  { field: "tank_full_entity", types: ["solar_thermal"], labelKey: "sth_full", includeDomains: ["binary_sensor", "sensor", "input_boolean"] },
  { field: "pump_modulation_entity", types: ["fresh_water_station", "solar_thermal"], labelKey: "heat_pump_mod", includeDomains: ["sensor", "number"] },
  { field: "fault_entity", types: ["fresh_water_station", "solar_thermal"], labelKey: "heat_fault", includeDomains: ["binary_sensor", "sensor"] },
  // A log stove (#84): its water jacket's flow and return, pump and valve,
  // the room, the last fire.
  { field: "flow_temperature_entity", types: ["wood_stove"], labelKey: "wood_flow", includeDomains: ["sensor", "number", "input_number"] },
  { field: "return_temperature_entity", types: ["wood_stove"], labelKey: "wood_return", includeDomains: ["sensor", "number", "input_number"] },
  { field: "pump_entity", types: ["wood_stove"], labelKey: "wood_pump", includeDomains: ["binary_sensor", "switch", "sensor", "input_boolean"] },
  { field: "valve_entity", types: ["wood_stove"], labelKey: "wood_valve", includeDomains: ["cover", "valve", "number", "sensor", "input_number"] },
  { field: "temperature_entity", types: ["wood_stove"], labelKey: "wood_room", includeDomains: ["sensor", "number", "input_number"] },
  { field: "last_fire_entity", types: ["wood_stove"], labelKey: "wood_last_fire", includeDomains: ["input_datetime", "sensor"] },
  { field: "cat_present_entity", types: ["litter_box"], labelKey: "sec_cat_present", includeDomains: ["binary_sensor"] },
  { field: "leak_entity", types: ["valve"], labelKey: "layout_det_leak", includeDomains: ["binary_sensor", "sensor"] },
  { field: "co_level_entity", types: ["detector"], labelKey: "sec_co_level", includeDomains: ["sensor"], when: (c) => detectorLayoutOf(c, null) === "co" },
  { field: "co_entity", types: ["detector"], labelKey: "sec_co_alarm", includeDomains: ["binary_sensor"],
    // Offered unless the card is a CO alarm or a leak sensor by choice: a
    // name alone ("smoke_co", "water_heater_smoke") cannot tell.
    when: (c) => !["co", "leak"].includes(c.detector_layout) },
  // A finger bot (HACF #163): its mode, its strokes and hold, its reverse
  // and touch switches, the plug that charges it and what says it charges.
  { field: "bot_mode_entity", types: ["fingerbot"], labelKey: "fb_mode", includeDomains: ["select", "input_select", "sensor"] },
  { field: "lower_entity", types: ["fingerbot"], labelKey: "fb_lower", includeDomains: ["number", "input_number", "sensor"] },
  { field: "upper_entity", types: ["fingerbot"], labelKey: "fb_upper", includeDomains: ["number", "input_number", "sensor"] },
  { field: "sustain_entity", types: ["fingerbot"], labelKey: "fb_sustain", includeDomains: ["number", "input_number", "sensor"] },
  { field: "reverse_entity", types: ["fingerbot"], labelKey: "fb_reverse", includeDomains: ["switch", "select", "input_boolean", "binary_sensor"] },
  { field: "touch_entity", types: ["fingerbot"], labelKey: "fb_touch", includeDomains: ["switch", "input_boolean", "binary_sensor"] },
  { field: "plug_entity", types: ["fingerbot"], labelKey: "section_plug", includeDomains: ["switch", "input_boolean", "binary_sensor"] },
  { field: "charging_entity", types: ["fingerbot"], labelKey: "section_tab_charging", includeDomains: ["binary_sensor", "sensor", "switch", "input_boolean"] },
  { field: "tamper_entity", types: ["detector"], labelKey: "det_sec_tamper", includeDomains: ["binary_sensor", "sensor"] },
  { field: "vibration_entity", types: ["detector"], labelKey: "layout_det_vibration", includeDomains: ["binary_sensor"] },
  { field: "glass_break_entity", types: ["detector"], labelKey: "layout_det_glass", includeDomains: ["binary_sensor"] },
  { field: "test_entity", types: ["detector"], labelKey: "sec_test", includeDomains: ["button", "input_button", "script", "switch"] },
  // Optional readings on the older types.
  ...Object.entries(OPT_LINES).flatMap(([ty, list]) => list.flatMap((o) => [{ field: o.field, types: [ty], labelKey: o.label, includeDomains: o.domains }]
    .concat(o.target ? [{ field: o.target, types: [ty], labelKey: o.targetLabel, includeDomains: ["sensor", "number", "input_number"] }] : []))),
  { field: "mail_count_entity", types: ["mailbox"], labelKey: "section_mail_count", includeDomains: ["sensor", "counter", "input_number", "number"] },
  { field: "parcel_count_entity", types: ["mailbox"], labelKey: "section_parcel_count", includeDomains: ["sensor", "counter", "input_number", "number"] },
  { field: "mail_present_entity", types: ["mailbox"], labelKey: "section_mail_present", includeDomains: ["input_boolean", "binary_sensor", "switch", "sensor"] },
  { field: "front_door_entity", types: ["mailbox"], labelKey: "mb_front_door", includeDomains: ["binary_sensor", "sensor", "input_boolean", "switch"] },
  { field: "back_door_entity", types: ["mailbox"], labelKey: "mb_back_door", includeDomains: ["binary_sensor", "sensor", "input_boolean", "switch"] },
  { field: "battery_entity", types: ["wind_sensor", "blood_pressure", "robot", "home_battery", "ups", "camera", "screen", "mobility", "detector", "climate_sensor", "gas_cylinder", "bbq_thermometer", "fingerbot", "valve", "drying_rack"], labelKey: "section_battery", includeDomains: ["sensor", "binary_sensor"],
    when: (c) => !(c.appliance_type === "screen" || SCREEN_ONLY_FIELDS.some((f) => c[f])) || screenIsTablet(c) || screenLayoutOf(c) === "laptop", extra: (c) =>
      (caps(c._currentType()).ups ? c._row("ups_battery_low", "battery_low", { placeholder: String(UPS_BATTERY_LOW) }) : "") },
  // A UPS: the time left on its battery, its load and the mains voltage.
  { field: "runtime_entity", types: ["ups"], labelKey: "section_ups_runtime", includeDomains: ["sensor"] },
  { field: "load_entity", types: ["ups"], labelKey: "section_ups_load", includeDomains: ["sensor"], extra: (c) =>
      c._row("ups_nominal_power", "nominal_power", { placeholder: "" }) },
  { field: "input_voltage_entity", types: ["ups"], labelKey: "section_ups_input_voltage", includeDomains: ["sensor"] },
  { field: "robot_bin_entity", types: ["robot"], labelKey: "section_robot_bin", includeDomains: ["binary_sensor", "sensor"],
    when: (c) => robotLayoutOf(c, null) !== "mower" },
  { field: "robot_water_entity", types: ["robot"], labelKey: "section_robot_water", includeDomains: ["binary_sensor", "sensor"],
    when: (c) => robotLayoutOf(c, null) !== "mower" },
  { field: "robot_clean_mode_entity", types: ["robot"], labelKey: "section_robot_clean_mode", includeDomains: ["select", "sensor", "input_select"],
    when: (c) => ["combo", "floor_washer"].includes(robotLayoutOf(c, null)) },
  { field: "robot_clean_tank_entity", types: ["robot"], labelKey: "section_robot_clean_tank", includeDomains: ["sensor", "binary_sensor"],
    when: (c) => ["vacuum", "mop", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "robot_dirty_tank_entity", types: ["robot"], labelKey: "section_robot_dirty_tank", includeDomains: ["sensor", "binary_sensor"],
    when: (c) => ["vacuum", "mop", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "robot_rain_entity", types: ["robot"], labelKey: "section_robot_rain", includeDomains: ["binary_sensor", "sensor", "switch"],
    when: (c) => robotLayoutOf(c, null) === "mower" },
  { field: "robot_winter_entity", types: ["robot"], labelKey: "section_robot_winter", includeDomains: ["input_boolean", "switch", "binary_sensor"],
    when: (c) => ["mower", "pool"].includes(robotLayoutOf(c, null)),
    extra: (c) => c._row("winter_snowfall", "winter_snowfall", { type: "checkbox", defaultOn: true }) },
  { field: "robot_error_entity", types: ["robot"], labelKey: "section_robot_error", includeDomains: ["sensor", "binary_sensor"] },
  // Dreame and Mova (#175): the station's detergent, the laser turret, the
  // pads' drying.
  { field: "robot_detergent_entity", types: ["robot"], labelKey: "section_robot_detergent", includeDomains: ["sensor", "binary_sensor"],
    when: (c) => ["vacuum", "mop", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "robot_lds_entity", types: ["robot"], labelKey: "section_robot_lds", includeDomains: ["binary_sensor", "switch", "input_boolean"],
    when: (c) => ["vacuum", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "robot_task_entity", types: ["robot"], labelKey: "section_robot_task", includeDomains: ["sensor"],
    when: (c) => ["vacuum", "mop", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "robot_room_entity", types: ["robot"], labelKey: "section_robot_room", includeDomains: ["sensor", "select", "input_select"],
    when: (c) => ["vacuum", "mop", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "robot_drying_progress_entity", types: ["robot"], labelKey: "section_robot_drying_progress", includeDomains: ["sensor", "input_number"],
    when: (c) => ["vacuum", "mop", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "robot_drying_left_entity", types: ["robot"], labelKey: "section_robot_drying_left", includeDomains: ["sensor", "timer"],
    when: (c) => ["vacuum", "mop", "combo"].includes(robotLayoutOf(c, null)) },
  { field: "night_mode_entity", types: ["air_purifier", "fan"], labelKey: "pf_night", includeDomains: ["switch", "binary_sensor", "input_boolean"] },
  { field: "heater_entity", types: ["air_purifier", "fan"], labelKey: "section_heater", includeDomains: ["climate", "switch", "select", "binary_sensor"] },

  // Oven + hood
  { field: "light_entity", types: ["oven", "hood", "printer_3d", "fan", "pool_pump", "diffuser", "spa"], labelKey: "section_light", includeDomains: ["light", "switch", "input_boolean", "binary_sensor"] },
  { field: "camera_entity", types: ["printer_3d", "robot", "pet_feeder"], labelKey: "type_camera", includeDomains: ["camera", "image"] },
  { field: "usb_entity", types: ["power_strip"], labelKey: "strip_usb", includeDomains: ["switch", "input_boolean"] },
  { field: "temperature_entity", types: ["water_dispenser"], labelKey: "temperature", includeDomains: ["sensor", "number", "input_number"] },
  { field: "dispensing_entity", types: ["water_dispenser"], labelKey: "wd_dispensing_entity", includeDomains: ["binary_sensor", "sensor", "switch", "input_boolean"] },
  { field: "dispense_mode_entity", types: ["water_dispenser"], labelKey: "wd_mode_entity", includeDomains: ["select", "input_select", "sensor"] },
  { field: "refill_entity", types: ["water_dispenser"], labelKey: "wd_refill_entity", includeDomains: ["binary_sensor", "sensor", "switch"] },
  { field: "water_total_entity", types: ["water_dispenser"], labelKey: "wd_dispensed", includeDomains: ["sensor", "counter", "number"] },
  // A compressor's tank pressure and a CNC's progress (HACF #260).
  { field: "tool_pressure_entity", types: ["workshop_tool"], labelKey: "section_pressure", includeDomains: ["sensor", "number", "input_number"], when: (c) => toolLayoutOf(c, null) === "compressor" },
  { field: "tool_progress_entity", types: ["workshop_tool"], labelKey: "tool_progress", includeDomains: ["sensor", "number", "input_number"], when: (c) => toolLayoutOf(c, null) === "cnc" },
  { field: "co2_cylinder_entity", types: ["water_dispenser"], labelKey: "wd_co2", includeDomains: ["sensor", "binary_sensor", "number"] },
  { field: "maintenance_entity", types: ["water_dispenser"], labelKey: "wd_maintenance", includeDomains: ["binary_sensor", "sensor"] },
  { field: "system_entity", types: ["console"], labelKey: "con_system", includeDomains: ["sensor", "input_text", "select"] },
  { field: "image_entity", types: ["console"], labelKey: "con_game_image", includeDomains: ["image", "camera", "sensor"] },

  // Cooktop
  { field: "child_lock_entity", types: ["cooktop"], labelKey: "section_child_lock", includeDomains: ["binary_sensor", "switch", "lock"] },

  // Fridge. One option describes both the number of doors and where the
  // freezer sits, because on a real fridge those are the same fact.
  { field: "fridge_temperature_entity", types: ["fridge"], labelKey: "section_fridge_temperature", includeDomains: ["sensor", "number", "input_number", "climate"], extra: (c, hass) =>
      c._row("fridge_max_temperature", "fridge_max_temperature", { placeholder: c._config.fridge_layout === "wine" ? "18" : ["chest", "drawers"].includes(c._config.fridge_layout) ? "-12" : "8" })
      + c._row("door_hide_in_list", "temperature_hide_in_list", { type: "checkbox" })
      + c._row("temperature_decimals", "temperature_decimals", {
        type: "select",
        options: [
          { value: "0", label: t(hass, "precision_0") },
          { value: "1", label: t(hass, "precision_1") },
          { value: "auto", label: t(hass, "precision_auto") },
        ],
      }) },
  { field: "freezer_temperature_entity", types: ["fridge"], labelKey: "section_freezer_temperature", includeDomains: ["sensor", "number", "input_number", "climate"] },
  { field: "freezer_door_entity", types: ["fridge"], labelKey: "section_freezer_door", includeDomains: ["binary_sensor", "sensor"] },
  { field: "ice_maker_entity", types: ["fridge"], labelKey: "section_ice_maker", includeDomains: ["switch", "binary_sensor", "sensor", "input_boolean"] },
  // The smart plug's switch: off means unplugged, with no half hour to wait.
  { field: "plug_entity", types: ["fridge"], labelKey: "section_plug", includeDomains: ["switch", "binary_sensor", "input_boolean"] },

  // Kettle
  { field: "temperature_entity", types: ["kettle", "water_heater"], labelKey: "section_kettle_temperature", includeDomains: ["sensor", "number", "input_number"], extra: (c, hass) =>
      c._row("temperature_decimals", "temperature_decimals", {
        type: "select",
        options: [
          { value: "0", label: t(hass, "precision_0") },
          { value: "1", label: t(hass, "precision_1") },
          { value: "auto", label: t(hass, "precision_auto") },
        ],
      }) },

  // Water heater: whether it heats, when the state entity cannot say.
  { field: "heating_entity", types: ["water_heater"], labelKey: "section_heating", includeDomains: ["binary_sensor", "sensor", "switch", "input_boolean"] },

  // Boiler
  // The boiler's room thermostat, drawn on the wall beside it.
  { field: "thermostat_entity", types: ["boiler"], labelKey: "section_thermostat", includeDomains: ["climate"],
    extra: (c, hass) => c._row("section_thermostat_layout", "thermostat_layout", {
      type: "select",
      options: [{ value: "", label: t(hass, "type_auto") }].concat(["square", "round", "glass"].map((v) => ({ value: v, label: t(hass, `layout_th_${v}`) }))),
    }) },
  { field: "heating_entity", types: ["boiler", "heat_pump"], labelKey: "section_space_heating", includeDomains: ["binary_sensor", "sensor", "switch", "input_boolean"] },
  { field: "hot_water_entity", types: ["boiler", "heat_pump"], labelKey: "section_hot_water", includeDomains: ["binary_sensor", "sensor", "switch", "input_boolean"] },
  { field: "cooling_entity", types: ["heat_pump"], labelKey: "section_cooling", includeDomains: ["binary_sensor", "sensor", "switch", "input_boolean"] },
  { field: "temperature_entity", types: ["boiler", "heat_pump"], labelKey: "section_flow_temperature", includeDomains: ["sensor", "number", "input_number"], extra: (c, hass) =>
      c._row("temperature_decimals", "temperature_decimals", {
        type: "select",
        options: [
          { value: "0", label: t(hass, "precision_0") },
          { value: "1", label: t(hass, "precision_1") },
          { value: "auto", label: t(hass, "precision_auto") },
        ],
      }) },

  // Heat pump
  { field: "return_temperature_entity", types: ["heat_pump"], labelKey: "section_return_temperature", includeDomains: ["sensor", "number", "input_number"] },
  { field: "outdoor_temperature_entity", types: ["heat_pump", "hrv"], labelKey: "section_outdoor_temperature", includeDomains: ["sensor"] },
  { field: "water_flow_entity", types: ["heat_pump"], labelKey: "section_water_flow", includeDomains: ["sensor"] },
  { field: "compressor_entity", types: ["heat_pump"], labelKey: "section_compressor", includeDomains: ["sensor", "binary_sensor", "switch", "input_boolean"] },
  { field: "fan_speed_entity", types: ["heat_pump"], labelKey: "section_fan_speed", includeDomains: ["sensor", "number"] },
  { field: "heat_output_entity", types: ["heat_pump"], labelKey: "section_heat_output", includeDomains: ["sensor"], units: "power" },
  { field: "cop_entity", types: ["heat_pump"], labelKey: "section_cop", includeDomains: ["sensor", "input_number"] },
  // What the pump draws and makes while it cools and for the tank, for the
  // integrations that measure each circuit apart.
  { field: "cooling_power_entity", types: ["heat_pump"], labelKey: "section_cooling_power", includeDomains: ["sensor"], units: "power" },
  { field: "cooling_output_entity", types: ["heat_pump"], labelKey: "section_cooling_output", includeDomains: ["sensor"], units: "power" },
  { field: "hot_water_power_entity", types: ["heat_pump"], labelKey: "section_hot_water_power", includeDomains: ["sensor"], units: "power" },
  { field: "heating_energy_entity", types: ["heat_pump"], labelKey: "section_heating_energy", includeDomains: ["sensor"], units: "energy" },
  { field: "cooling_energy_entity", types: ["heat_pump"], labelKey: "section_cooling_energy", includeDomains: ["sensor"], units: "energy" },
  { field: "hot_water_energy_entity", types: ["heat_pump"], labelKey: "section_hot_water_energy", includeDomains: ["sensor"], units: "energy" },
  { field: "hot_water_output_entity", types: ["heat_pump"], labelKey: "section_hot_water_output", includeDomains: ["sensor"], units: "power" },

  // Pellet stove. The status names the phase; a climate entity in the state
  // already carries the room and the setpoint, so both fields are for the
  // stoves that keep them in entities of their own.
  { field: "phase_entity", types: ["pellet_stove"], labelKey: "section_stove_status", includeDomains: ["sensor", "input_select"] },
  { field: "current_temperature_entity", types: ["pellet_stove"], labelKey: "section_room_temperature", includeDomains: ["sensor"] },
  { field: "target_temperature_entity", types: ["pellet_stove"], labelKey: "section_target_temperature", includeDomains: ["number", "sensor", "input_number"] },
  { field: "power_level_entity", types: ["pellet_stove"], labelKey: "section_power_level", includeDomains: ["number", "sensor", "select", "input_number", "input_select"] },
  { field: "flue_temperature_entity", types: ["pellet_stove"], labelKey: "section_flue_temperature", includeDomains: ["sensor"] },
  { field: "fan_speed_entity", types: ["pellet_stove"], labelKey: "section_fan_speed", includeDomains: ["sensor", "number", "select", "fan", "input_number", "input_select"] },
  { field: "level_entity", types: ["pellet_stove"], labelKey: "section_pellet_level", includeDomains: ["sensor", "binary_sensor", "number", "input_number"], extra: (c) =>
      c._row("level_empty_below", "level_empty_below", { placeholder: "0" })
      + c._row("level_max", "level_max", { placeholder: "100" }) },
  { field: "error_entity", types: ["pellet_stove"], labelKey: "section_error", includeDomains: ["binary_sensor", "sensor"] },

  // Dehumidifier. A humidifier entity carries the humidity and its target;
  // the tank lives apart on most of them.
  // A tank humidifier: its humidifier entity carries the humidity and its
  // target, the other parts are entities of their own (#89).
  { field: "current_humidity_entity", types: ["humidifier"], labelKey: "section_current_humidity", includeDomains: ["sensor"] },
  { field: "target_humidity_entity", types: ["humidifier", "air_purifier"], labelKey: "section_target_humidity", includeDomains: ["number", "sensor", "input_number"], when: purifierHasTank },
  { field: "mist_level_entity", types: ["humidifier"], labelKey: "hum_mist", includeDomains: ["number", "sensor", "select", "input_number", "input_select"] },
  { field: "night_light_entity", types: ["humidifier"], labelKey: "hum_night", includeDomains: ["select", "light", "switch", "number", "sensor", "input_select"] },
  { field: "display_entity", types: ["humidifier"], labelKey: "hum_display", includeDomains: ["switch", "binary_sensor", "input_boolean", "select", "light", "number"] },
  { field: "low_water_entity", types: ["humidifier", "air_purifier"], labelKey: "hum_low_water", includeDomains: ["binary_sensor", "sensor"], when: purifierHasTank },
  { field: "tank_lifted_entity", types: ["humidifier", "air_purifier"], labelKey: "hum_lifted", includeDomains: ["binary_sensor", "sensor"], when: purifierHasTank },
  { field: "water_level_entity", types: ["humidifier", "air_purifier"], labelKey: "section_water_level", includeDomains: ["sensor", "number"], when: purifierHasTank },
  { field: "tank_entity", types: ["dehumidifier"], labelKey: "section_tank", includeDomains: ["binary_sensor", "sensor", "number"] },
  { field: "current_humidity_entity", types: ["dehumidifier"], labelKey: "section_current_humidity", includeDomains: ["sensor"] },
  { field: "fan_speed_entity", types: ["dehumidifier"], labelKey: "section_fan_speed", includeDomains: ["select", "fan", "sensor", "input_select"] },
  // Space heater and towel warmer: a climate entity carries the room and the
  // setpoint, these fields are for a plug with a thermometer beside it.
  { field: "current_temperature_entity", types: ["space_heater", "towel_warmer"], labelKey: "section_room_temperature", includeDomains: ["sensor"] },
  { field: "target_temperature_entity", types: ["space_heater", "towel_warmer"], labelKey: "section_target_temperature", includeDomains: ["number", "sensor", "input_number"] },

  // Air conditioner. A climate entity already carries the room, the setpoint,
  // the fan and, on most integrations, the vanes; these fields are for the
  // units that keep them in entities of their own.
  { field: "current_temperature_entity", types: ["air_conditioner"], labelKey: "section_room_temperature", includeDomains: ["sensor"] },
  { field: "target_temperature_entity", types: ["air_conditioner"], labelKey: "section_target_temperature", includeDomains: ["number", "sensor", "input_number"] },
  { field: "fan_speed_entity", types: ["air_conditioner"], labelKey: "section_fan_speed", includeDomains: ["select", "fan", "sensor", "input_select"] },
  { field: "vane_vertical_entity", types: ["air_conditioner"], labelKey: "section_vane_vertical", includeDomains: ["select", "sensor", "input_select"] },
  { field: "vane_horizontal_entity", types: ["air_conditioner"], labelKey: "section_vane_horizontal", includeDomains: ["select", "sensor", "input_select"] },
  { field: "purifier_entity", types: ["air_conditioner"], labelKey: "section_purifier", includeDomains: ["switch", "binary_sensor", "select", "sensor", "input_boolean"] },
  { field: "outdoor_temperature_entity", types: ["air_conditioner"], labelKey: "section_outdoor_temperature", includeDomains: ["sensor"] },
  { field: "defrost_entity", types: ["air_conditioner", "heat_pump"], labelKey: "section_defrost", includeDomains: ["binary_sensor", "sensor"] },

  // 3D printer. A target may be a sensor or a number, as the integrations
  // put it; Creality keeps it as an attribute of the reading instead.
  { field: "program_entity", types: ["printer_3d"], labelKey: "section_print_file", includeDomains: ["sensor", "select", "input_select", "input_text"] },
  { field: "phase_entity", types: ["printer_3d"], labelKey: "section_print_stage", includeDomains: ["sensor", "input_select"] },
  { field: "ams_humidity_entity", types: ["printer_3d"], labelKey: "ac_line_humidity", includeDomains: ["sensor"], when: (c) => entityEntries(c.ams_entities, 4).length > 0 },
  { field: "ams_drying_entity", types: ["printer_3d"], labelKey: "fd_drying", includeDomains: ["binary_sensor", "sensor", "switch"], when: (c) => entityEntries(c.ams_entities, 4).length > 0 },
  { field: "ams_active_entity", types: ["printer_3d"], labelKey: "ams_spool", includeDomains: ["sensor", "number", "input_number"], when: (c) => entityEntries(c.ams_entities, 4).length > 0 },
  { field: "ams_connected_entity", types: ["printer_3d"], labelKey: "section_connectivity", includeDomains: ["binary_sensor", "sensor"], when: (c) => entityEntries(c.ams_entities, 4).length > 0 },
  { field: "nozzle_temperature_entity", types: ["printer_3d"], labelKey: "section_nozzle_temperature", includeDomains: ["sensor"], extra: (c, hass) =>
      c._row("temperature_decimals", "temperature_decimals", {
        type: "select",
        options: [
          { value: "0", label: t(hass, "precision_0") },
          { value: "1", label: t(hass, "precision_1") },
          { value: "auto", label: t(hass, "precision_auto") },
        ],
      }) },
  { field: "nozzle_target_entity", types: ["printer_3d"], labelKey: "section_nozzle_target", includeDomains: ["sensor", "number", "input_number"] },
  { field: "bed_temperature_entity", types: ["printer_3d"], labelKey: "section_bed_temperature", includeDomains: ["sensor"] },
  { field: "bed_target_entity", types: ["printer_3d"], labelKey: "section_bed_target", includeDomains: ["sensor", "number", "input_number"] },
  { field: "chamber_temperature_entity", types: ["printer_3d"], labelKey: "section_chamber_temperature", includeDomains: ["sensor"] },
  { field: "current_layer_entity", types: ["printer_3d"], labelKey: "section_current_layer", includeDomains: ["sensor", "number"] },
  { field: "total_layers_entity", types: ["printer_3d"], labelKey: "section_total_layers", includeDomains: ["sensor", "number"] },

  // Pet feeder. Everything is optional: one feeder counts portions, grams and
  // its own schedule, the next one counts nothing at all.
  { field: "portions_today_entity", types: ["pet_feeder"], labelKey: "section_portions_today", includeDomains: ["sensor", "counter", "number", "input_number"] },
  { field: "weight_today_entity", types: ["pet_feeder"], labelKey: "section_weight_today", includeDomains: ["sensor"] },
  { field: "serving_size_entity", types: ["pet_feeder"], labelKey: "section_serving_size", includeDomains: ["number", "sensor", "select", "input_number"] },
  { field: "portion_weight_entity", types: ["pet_feeder"], labelKey: "section_portion_weight", includeDomains: ["number", "sensor", "input_number"] },
  { field: "schedule_entity", types: ["pet_feeder"], labelKey: "section_feeder_schedule", includeDomains: ["sensor", "input_text"] },
  { field: "last_feed_entity", types: ["pet_feeder"], labelKey: "section_last_feed", includeDomains: ["sensor", "input_datetime"] },
  { field: "level_entity", types: ["pet_feeder"], labelKey: "section_level", includeDomains: ["sensor", "binary_sensor", "number", "input_number"], extra: (c) =>
      c._row("level_empty_below", "level_empty_below", { placeholder: "0" })
      + c._row("level_max", "level_max", { placeholder: "100" }) },
  { field: "level_b_entity", types: ["pet_feeder"], labelKey: "section_level_b", includeDomains: ["sensor", "binary_sensor", "number", "input_number"],
    when: (c) => c.feeder_layout === "dual_split" },
  { field: "error_entity", types: ["pet_feeder"], labelKey: "section_error", includeDomains: ["binary_sensor", "sensor"] },

  // EV charger. The plug says whether a car is there; the session's energy,
  // the current limit and an error entity are read as they come, and the
  // current limit opens its entity, which is where it is changed.
  { field: "vehicle_entity", types: ["ev_charger"], labelKey: "section_vehicle", includeDomains: ["binary_sensor", "sensor", "input_boolean"] },
  { field: "session_energy_entity", types: ["ev_charger"], labelKey: "section_session_energy", includeDomains: ["sensor", "input_number"] },
  { field: "discharge_power_entity", types: ["ev_charger"], labelKey: "section_discharge_power", includeDomains: ["sensor", "input_number"] },
  { field: "current_limit_entity", types: ["ev_charger"], labelKey: "section_current_limit", includeDomains: ["number", "sensor", "select", "input_number"] },
  { field: "error_entity", types: ["ev_charger"], labelKey: "section_error", includeDomains: ["binary_sensor", "sensor"] },

  // Cooker
  { field: "speed_entity", types: ["cooker"], labelKey: "section_speed", includeDomains: ["sensor", "number", "select", "input_number", "input_select"] },

  // Coffee machine. Each of these is one Home Connect event, exposed as its
  // own binary sensor.
  { field: "water_entity", types: ["coffee"], labelKey: "section_water", includeDomains: ["binary_sensor", "sensor"] },
  { field: "beans_entity", types: ["coffee"], labelKey: "section_beans", includeDomains: ["binary_sensor", "sensor"] },
  { field: "tray_entity", types: ["coffee"], labelKey: "section_tray", includeDomains: ["binary_sensor", "sensor"] },
  { field: "descaling_entity", types: ["coffee"], labelKey: "section_descaling", includeDomains: ["binary_sensor", "sensor"] },
  { field: "cups_entity", types: ["coffee"], labelKey: "section_cups", includeDomains: ["sensor", "number", "select", "binary_sensor", "switch", "input_number", "input_select"] },
  { field: "strength_entity", types: ["coffee"], labelKey: "section_strength", includeDomains: ["select", "sensor", "number", "input_select", "input_number"] },

  // Any type: the on/off control. Named toggle_entity rather than
  // power_switch_entity so it cannot be confused with power_entity below,
  // which is the wattage meter.
  { field: "toggle_entity", types: APPLIANCE_TYPES, labelKey: "section_toggle", includeDomains: ACTION_DOMAINS.concat(["fan", "valve"]), extra: (c) => c._row("hide_when_off", "hide_when_off", { type: "checkbox" }) },

  // Any type: a plug's power meter, optionally driving the state itself.
  // A charger's threshold says when power flows: it stands in for a missing
  // status and tells a finished charge from a pause. There is no cycle whose
  // end it would have to wait for.
  // The history's sensor, once the history is on; its periods are with the
  // display's own settings (#190).
  { field: "history_entity", types: APPLIANCE_TYPES, labelKey: "section_history", includeDomains: ["sensor", "number", "input_number"],
    when: (c) => !!c.show_history },
  { field: "power_entity", types: APPLIANCE_TYPES, includeDomains: ["sensor"], units: "power",
    labelKey: (type) => (type === "solar" ? "section_solar_power" : type === "home_battery" ? "section_battery_power" : type === "heat_pump" ? "section_heating_power" : "section_power"), extra: (c) => {
      const cap = caps(c._currentType());
      // Panels need no threshold; a battery's tells a rest from a charge.
      if (cap.solar) return "";
      if (cap.homeBattery) {
        return c._row("power_on_threshold", "power_on_threshold", { placeholder: String(BATTERY_IDLE_W) })
          + c._row("power_inverted", "power_inverted", { type: "checkbox" });
      }
      if (cap.ups) return "";
      // A fan's speed, read from what it draws.
      const speedRows = cap.fan || cap.airPurifier || cap.fanAppliance
        ? c._row("speed_power_max", "speed_power_max", { placeholder: "" })
          + c._row("speed_power_custom", "speed_power_custom", { type: "checkbox" })
          + (c._config.speed_power_custom
            ? c._row("speed_power_2", "speed_power_2", { placeholder: c._config.speed_power_max > 0 ? String(Math.round(c._config.speed_power_max / 3)) : "" })
              + c._row("speed_power_3", "speed_power_3", { placeholder: c._config.speed_power_max > 0 ? String(Math.round((c._config.speed_power_max * 2) / 3)) : "" })
            : "")
        : "";
      // What a plug alone tells of a washer's steps and a hob's zones.
      const plugRows = c._type === "food_processor" ? c._row("step_heat_threshold", "heat_threshold", { placeholder: String(FP_COOK_W) })
        : c._type === "water_dispenser" ? c._row("cooling_threshold", "cooling_threshold", { placeholder: String(WD_COOL_W) }) + c._row("carbonation_threshold", "carbonation_threshold", { placeholder: String(WD_CARB_W) })
        : ["washer", "dishwasher", "dryer"].includes(c._type)
        ? c._row("step_heat_threshold", "heat_threshold", { placeholder: String(c._type === "dryer" ? DRYER_HEAT_W : WASH_HEAT_W) })
          + (c._type === "washer" ? c._row("step_spin_threshold", "spin_threshold", { placeholder: String(WASH_SPIN_W) }) : "")
        : c._type === "cooktop" ? c._row("zone_power", "zone_power", { placeholder: String(ZONE_POWER_W) }) : "";
      return speedRows + c._row(cap.evCharger ? "ev_power_threshold" : cap.screen ? "screen_standby_threshold" : "power_on_threshold", "power_on_threshold",
        { placeholder: cap.fridgeTemp ? "1" : cap.evCharger ? String(EV_POWER_THRESHOLD) : cap.screen ? String(SCREEN_STANDBY_W) : String(PLUG_THRESHOLDS[c._type] ?? 10) }) + plugRows
        + (cap.fridgeTemp ? c._row("no_power_threshold", "no_power_threshold", { placeholder: "1" }) + c._row("no_power_after", "no_power_after", { placeholder: "30" })
          : cap.evCharger || cap.screen || cap.hairDryer || cap.network || cap.poolPump ? "" : c._row("power_off_delay", "power_off_delay", { placeholder: c._type === "dishwasher" ? String(DW_DRY_MIN) : "0" }));
    } },

  // What it used, and the price of a kWh to tell what that cost (HACF).
  { field: "energy_entity", types: APPLIANCE_TYPES.filter((ty) => ty !== "solar" && ty !== "home_battery"), labelKey: "section_energy", includeDomains: ["sensor"],
    extra: (c) => c._row("energy_price", "energy_price", { placeholder: "0.2516" }) },
  // A computer's tower on a second plug (HACF).
  { field: "tower_entity", types: ["screen"], labelKey: "section_tower", includeDomains: ["switch", "input_boolean", "binary_sensor", "sensor"],
    when: (c) => screenLayoutOf(c) === "computer" },

  // Two sections read as alerts, and only their pickers tell them apart: one
  // entity carrying them in its attributes here, a list of entities of
  // their own next door. The picker says which one this is.
  { field: "alerts_entity", types: APPLIANCE_TYPES, labelKey: "section_alerts", pickerLabelKey: "alerts_entity", includeDomains: ["sensor", "binary_sensor"] },
  { field: "connectivity_entity", types: APPLIANCE_TYPES, labelKey: "section_connectivity", includeDomains: ["binary_sensor", "sensor"], extra: (c, hass) => c._row("connectivity_connected_state", "connectivity_connected_state", { placeholder: "on" }) },
  // The start control is the one an appliance always has in some form, and it
  // is not always a button: a feeder dispenses from a select or from a number.
  { field: "start_entity", types: START_TYPES, labelKey: "section_start", includeDomains: START_DOMAINS, extra: (c, hass) => {
      const d = domainOf(c._config.start_entity);
      if (d === "select" || d === "input_select") {
        const st = c._hass ? stateObj(c._hass, c._config.start_entity) : null;
        const options = (((st && st.attributes) || {}).options || []).filter((o) => String(o).trim() !== "");
        // One option and one only: the card picks it, so there is nothing to ask.
        return options.length > 1
          ? c._row("start_option", "start_option", { type: "select", options: options.map((o) => ({ value: o, label: o })) })
          : "";
      }
      return d === "number" || d === "input_number" ? c._row("start_value", "start_value", {}) : "";
    } },
  { field: "pause_entity", types: CONTROL_TYPES, labelKey: "section_pause", includeDomains: ACTION_DOMAINS },
  { field: "resume_entity", types: CONTROL_TYPES, labelKey: "section_resume", includeDomains: ACTION_DOMAINS },
  { field: "stop_entity", types: CONTROL_TYPES, labelKey: "section_stop", includeDomains: ACTION_DOMAINS },
];

// What a card read from a smart plug leaves out of its editor: what only an
// integration of the appliance reports or drives (its programme, its time
// left, its phase, its buttons, its consumables). A sensor beside the plug,
// a thermometer, a pool's pH, a door contact, stays on offer.
const PLUG_HIDDEN_SECTIONS = new Set(["program_entity", "active_program_entity", "delay_entity", "remaining_time_entity", "progress_entity", "phase_entity",
  "heating_entity", "basket_entity", "shake_entity", "basket2_state_entity", "power_level_entity", "fan_entity", "boost_entity",
  "filter_life_entity", "filter_reset_entity", "pump_clean_entity", "pump_reset_entity", "pump_running_entity", "air_quality_entity",
  "display_entity", "night_mode_entity", "heater_entity", "pool_mode_entity", "child_lock_entity", "light_entity", "tank_entity",
  "fan_speed_entity", "speed_entity", "water_entity", "beans_entity", "tray_entity", "descaling_entity", "cups_entity", "strength_entity",
  "nozzle_temperature_entity", "nozzle_target_entity", "bed_temperature_entity", "bed_target_entity", "chamber_temperature_entity",
  "grill_state_entity", "pellet_level_entity", "probe_state_entity", "probe_alarm_entity", "timer_end_entity", "timer_complete_entity", "error_entity", "super_smoke_entity", "keep_warm_entity",
  "current_layer_entity", "total_layers_entity", "connectivity_entity", "alerts_entity", "toggle_entity", "start_entity", "pause_entity", "resume_entity", "stop_entity"]);

// A section can also hang on the rest of the config: the second hopper only
// exists on the model that has one.
function sectionsForType(type, cfg = {}) {
  return SECTIONS.filter((s) => (!s.types || s.types.includes(type)) && (!s.when || s.when(cfg)));
}

function setsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const v of a) if (!b.has(v)) return false;
  return true;
}

class ApplianceCardEditor extends HTMLElement {
  connectedCallback() {
    if (!this._onLanguage) this._onLanguage = () => { this._needsBuild = true; this._maybeBuild(); };
    onLanguageLoaded(this._onLanguage, true);
  }

  disconnectedCallback() {
    if (this._onLanguage) onLanguageLoaded(this._onLanguage, false);
  }

  _currentType() {
    const st = this._hass && this._config ? stateObj(this._hass, this._config.state_entity) : null;
    return detectApplianceType(this._config || {}, st);
  }

  // A speaker's fields go by its model, which its device may be alone to name.
  _sectionsOf(type, cfg) {
    return sectionsForType(type, type === "speaker" ? { ...cfg, speaker_layout: speakerLayoutOf(cfg, this._hass ? stateObj(this._hass, cfg.state_entity) : null) } : cfg);
  }

  _sections() {
    const all = this._sectionsOf(this._currentType(), this._config || {});
    // A circulator on a plug still reports its own speed (#88).
    return this._plug() ? all.filter((sec) => !PLUG_HIDDEN_SECTIONS.has(sec.field) || (this._type === "water_pump" && sec.field === "speed_entity")) : all;
  }

  // Read from a smart plug: the editor offers the plug, its meter and what
  // a meter tells, and none of an integration's entities.
  _plug() {
    return !!this._config && plugSourceOf(this._config, this._currentType());
  }

  _computeOpen(cfg) {
    return new Set(this._sections().filter((s) => cfg[s.field]).map((s) => s.field));
  }

  setConfig(config) {
    this._config = { ...config };
    const newOpen = this._computeOpen(this._config);
    if (!this._open || !setsEqual(this._open, newOpen)) this._needsBuild = true;
    // Switching appliance type swaps the whole set of visible sections, and
    // that alone does not change which fields are filled in, so the open-set
    // comparison above would miss it.
    const type = this._currentType();
    if (this._type !== type) {
      this._type = type;
      this._needsBuild = true;
    }
    // Nor would it see a section appear or go with the rest of the config,
    // such as the second hopper when the model changes.
    const shown = this._sections().map((s) => s.field).join(",");
    if (this._shown !== shown) {
      this._shown = shown;
      this._needsBuild = true;
    }
    // Nor a row that a choice shows or hides in place: the lines of a compact
    // card beside its drawing, a plug's thresholds, custom fan speeds, a
    // model's own options. Without this the row only appears once the editor
    // is closed and opened again.
    // A new card, with no entity and no type yet, opens on its entity, then
    // the type the card guesses from it, to keep or change. Choosing a type
    // ends it.
    if (this._wizard === undefined) this._wizard = !config.appliance_type && !config.state_entity && Object.keys(config).every((k) => k === "type" || k === "state_entity");
    if (this._wizard && this._config.appliance_type && this._config.appliance_type !== "auto") this._wizard = false;
    const form = [this._bpUsersList().length, this._wizard, !!this._config.state_entity, this._wizOther, this._wizSkip, compactModeOf(this._config.compact), this._plug(), !!this._config.speed_power_custom, this._config.cabinet_light, !!this._config.show_history, !!this._config.fill_height, String(this._config.history_periods || ""), this._config.history_hours || "", photoUrlOf(this._config.illustration_image), photoRatioOf(this._config.illustration_image_ratio), photoUrlOf(this._config.illustration_image_open), this._config.door_style || "", this._config.gate_leaves || "",
      ...Object.keys(this._config).filter((k) => /_layout$/.test(k)).sort().map((k) => `${k}=${this._config[k]}`)].join("|");
    if (this._form !== form) {
      this._form = form;
      this._needsBuild = true;
    }
    this._open = newOpen;
    if (!this._tab) this._tab = "device";
    if (!this._panelOpen) {
      this._panelOpen = {
        general: true,
        info: (this._config.info_entities || []).length > 0,
        alerts: alertsArray(this._config.alerts_entities).length > 0,
        corners: alertsArray(this._config.corner_entities).length > 0,
        upkeep: alertsArray(this._config.maintenance_entities).length > 0,
        order: true,
        zones: (this._config.zones || []).length > 0,
        bp_users: !bpAlone(this._config),
        outlets: Array.isArray(this._config.outlets) && this._config.outlets.length > 0,
      };
    }
    if (this._infoCount === undefined) {
      const existing = (this._config.info_entities || []).length;
      this._infoCount = Math.min(INFO_MAX, existing);
    }
    if (this._outletCount === undefined) {
      this._outletCount = Math.max(1, Math.min(STRIP_MAX, (Array.isArray(this._config.outlets) ? this._config.outlets.length : 0) || 4));
    }
    if (this._zoneCount === undefined) {
      this._zoneCount = Math.min(6, (this._config.zones || []).length || 4);
    }
    this._maybeBuild();
  }

  // A freshly created ha-entity-picker announces an empty value before it knows
  // its own, and Home Assistant calls setConfig again after every
  // config-changed we emit. A rebuild can therefore be followed immediately by
  // an empty pick that deletes a configured entity, with nobody having touched
  // anything. The card then reports an entity it can no longer find.
  // So: ignore an echo of the value already held, and never clear a field
  // until the user has actually been in the form.
  _acceptsPick(current, value) {
    const next = value || "";
    const held = current || "";
    if (next === held) return false;
    if (!next && held && !this._touched) return false;
    return true;
  }

  // Any real interaction with the form counts, whichever control it lands on.
  _wireTouchTracking() {
    if (this._touchWired) return;
    this._touchWired = true;
    for (const type of ["focusin", "pointerdown", "keydown"]) {
      this._root.addEventListener(type, () => { this._touched = true; });
    }
  }

  _entityList(field) {
    return alertsArray(this._config[field]).map((e) => (typeof e === "string" ? { entity: e } : { ...e }));
  }

  // An entry is its entity, so it is written back as a plain id unless a
  // label or an icon was set on it by hand. Nothing left, no key left.
  _writeList(field, list) {
    const entries = list.map((e) =>
      (Object.keys(e).some((k) => k !== "entity" && e[k] !== undefined) ? e : e.entity));
    if (entries.length) {
      this._config = { ...this._config, [field]: entries };
    } else {
      this._config = { ...this._config };
      delete this._config[field];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
  }

  _addToList(panel, entityId) {
    const list = ENTITY_LISTS.find((l) => l.panel === panel);
    const chosen = this._entityList(list.field).filter((e) => e.entity);
    if (chosen.length >= list.max || chosen.some((e) => e.entity === entityId)) return;
    this._writeList(list.field, chosen.concat({ entity: entityId }));
  }

  // The name the card will show, so the list reads like the card.
  _entryName(e) {
    if (e.label) return e.label;
    const hass = this._hass;
    const st = hass.states[e.entity];
    const card = this._config.state_entity && hass.states[this._config.state_entity];
    const cardName = this._config.name || defaultCardName(hass, this._config.state_entity, card);
    return stripDeviceName(hass, st && st.attributes.friendly_name, e.entity, cardName);
  }

  // Any other entity, from any appliance, through a picker of its own.
  _mountListOther(slotEl, list) {
    if (!slotEl) return;
    const picker = document.createElement("ha-entity-picker");
    picker.hass = this._hass;
    picker.value = "";
    picker.label = t(this._l10n, "entity");
    picker.includeDomains = list.domains;
    picker.addEventListener("value-changed", (ev) => {
      if (!ev.detail.value) return;
      this._otherList = "";
      this._addToList(list.panel, ev.detail.value);
      this._build();
    });
    slotEl.appendChild(picker);
  }

  // A list's panel: the menu to add from, then what is chosen, each with a
  // cross to take it out again.
  _listPanel(list) {
    const hass = this._l10n;
    const chosen = this._entityList(list.field).filter((e) => e.entity);
    const nameOf = (e) => (list.name && !e.label ? list.name(this._entryName(e)) : this._entryName(e));
    const options = listCandidates(this._hass, this._config, list)
      .map((id) => ({ id, name: nameOf({ entity: id }) }))
      .sort((a, b) => a.name.localeCompare(b.name));
    return `
      <details class="group" data-panel="${list.panel}" ${this._panelOpen[list.panel] ? "open" : ""}>
        <summary>${t(hass, list.title)}</summary>
        <div class="section">
          <div class="row">
            <select data-role="${list.panel}-add-select"${chosen.length >= list.max ? " disabled" : ""}>
              <option value="">${esc(t(hass, list.add))}</option>
              ${list.all && options.length > 1 ? `<option value="${LIST_ALL}">${esc(t(hass, list.all).replace("{n}", Math.min(options.length, list.max - chosen.length)))}</option>` : ""}
              ${options.map((o) => `<option value="${esc(o.id)}">${esc(o.name)}</option>`).join("")}
              <option value="${LIST_OTHER}">${esc(t(hass, "list_other"))}</option>
            </select>
          </div>
          ${this._otherList === list.panel ? `<div class="picker-slot" data-slot="__${list.panel}_other"></div>` : ""}
        </div>
        ${chosen.length ? `<div class="section">${chosen.map((e, i) => `
          <div class="list-choice ${list.panel}"><ha-icon icon="${esc(list.icon(this._hass, e, i))}"></ha-icon><span>${esc(nameOf(e))}</span><button type="button" class="list-remove" data-${list.panel}-remove="${i}" title="${esc(t(hass, "list_remove"))}" aria-label="${esc(t(hass, "list_remove"))}"><ha-icon icon="mdi:close"></ha-icon></button></div>`).join("")}
        </div>` : ""}
      </details>`;
  }

  _zonesList() {
    return (this._config.zones || []).map((z) => ({ ...z }));
  }

  // A power strip's sockets: a switch, its power and its name each.
  _outletsList() {
    return (Array.isArray(this._config.outlets) ? this._config.outlets : []).map((o) => (typeof o === "string" ? { entity: o } : { ...o }));
  }

  _updateOutlet(index, patch) {
    const next = this._outletsList();
    while (next.length <= index) next.push({});
    next[index] = { ...next[index], ...patch };
    for (const k of Object.keys(next[index])) if (next[index][k] === undefined || next[index][k] === "") delete next[index][k];
    this._config = { ...this._config, outlets: next };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
  }

  _mountOutletPicker(slotEl, index, field, labelKey, includeDomains) {
    if (!slotEl) return;
    const hass = this._hass;
    const current = this._outletsList()[index] || {};
    const picker = document.createElement("ha-entity-picker");
    picker.hass = hass;
    picker.value = current[field] || "";
    picker.label = `${t(this._l10n, labelKey)} ${index + 1}`;
    const kept = domainOf(current[field] || "");
    picker.includeDomains = kept && !includeDomains.includes(kept) ? includeDomains.concat(kept) : includeDomains;
    if (field === "power_entity") picker.entityFilter = (st) => !!st && (st.entity_id === current[field] || unitFilterAccepts("power", st));
    picker.addEventListener("value-changed", (ev) => {
      const held = (this._outletsList()[index] || {})[field];
      if (!this._acceptsPick(held, ev.detail.value)) return;
      this._updateOutlet(index, { [field]: ev.detail.value || undefined });
    });
    slotEl.appendChild(picker);
  }

  _mountOutletName(slotEl, index) {
    if (!slotEl) return;
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = t(this._l10n, "outlet_name");
    input.value = (this._outletsList()[index] || {}).name || "";
    input.addEventListener("change", (ev) => this._updateOutlet(index, { name: ev.target.value.trim() || undefined }));
    slotEl.appendChild(input);
  }

  _bpUsersList() {
    return (Array.isArray(this._config.bp_users) ? this._config.bp_users : []).map((u) => ({ ...u }));
  }

  _updateBpUser(index, patch) {
    const next = this._bpUsersList();
    while (next.length <= index) next.push({});
    next[index] = { ...next[index], ...patch };
    for (const k of Object.keys(next[index])) if (next[index][k] === undefined || next[index][k] === "") delete next[index][k];
    this._config = { ...this._config, bp_users: next };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
  }

  // The first user takes the readings the card already had, and gives them
  // back when the users go.
  _countBpUsers(count) {
    const list = this._bpUsersList(), next = { ...this._config };
    if (count && !list.length) {
      const first = {};
      for (const f of BP_USER_FIELDS) if (next[f]) { first[f] = next[f]; delete next[f]; }
      const own = next.state_entity ? stateObj(this._hass, next.state_entity) : null;
      if (own && (numberOrNull(own.state) !== null || bpPair(own.state) || next.state_entity === first.systolic_entity)) {
        if (!first.systolic_entity) first.systolic_entity = next.state_entity;
        delete next.state_entity;
      }
      next.appliance_type = "blood_pressure";
      list.push(first);
    }
    while (list.length < count) list.push({});
    if (count) next.bp_users = list.slice(0, count);
    else {
      delete next.bp_users;
      for (const f of BP_USER_FIELDS) if (list[0] && list[0][f]) next[f] = list[0][f];
    }
    this._config = next;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
  }

  _mountBpUser(index) {
    const slot = (k) => this._root.querySelector(`[data-slot="__bp_${k}_${index}"]`);
    const current = this._bpUsersList()[index] || {};
    const nameSlot = slot("name");
    if (nameSlot) {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = t(this._l10n, "info_label");
      input.value = current.name || "";
      input.addEventListener("change", (ev) => this._updateBpUser(index, { name: ev.target.value.trim() || undefined }));
      nameSlot.appendChild(input);
    }
    for (const field of BP_USER_FIELDS) {
      const el = slot(field), sec = SECTIONS.find((x) => x.field === field && x.when === bpAlone);
      if (!el || !sec) continue;
      const picker = document.createElement("ha-entity-picker");
      picker.hass = this._hass;
      picker.value = current[field] || "";
      picker.label = t(this._l10n, sec.labelKey);
      picker.includeDomains = sec.includeDomains;
      picker.addEventListener("value-changed", (ev) => {
        const held = (this._bpUsersList()[index] || {})[field];
        if (!this._acceptsPick(held, ev.detail.value)) return;
        this._updateBpUser(index, { [field]: ev.detail.value || undefined });
      });
      el.appendChild(picker);
    }
  }

  _updateZone(index, patch) {
    const next = this._zonesList();
    while (next.length <= index) next.push({});
    next[index] = { ...next[index], ...patch };
    this._config = { ...this._config, zones: next };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
  }

  _mountZonePicker(slotEl, index, field, labelKey, includeDomains) {
    const hass = this._hass;
    const current = this._zonesList()[index] || {};
    const picker = document.createElement("ha-entity-picker");
    picker.hass = hass;
    picker.value = current[field] || "";
    picker.label = `${t(this._l10n, labelKey)} ${index + 1}`;
    picker.includeDomains = includeDomains;
    picker.addEventListener("value-changed", (ev) => {
      const held = (this._zonesList()[index] || {})[field];
      if (!this._acceptsPick(held, ev.detail.value)) return;
      this._updateZone(index, { [field]: ev.detail.value || undefined });
    });
    slotEl.appendChild(picker);
  }

  _mountZoneName(slotEl, index) {
    const hass = this._l10n;
    const current = this._zonesList()[index] || {};
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = t(hass, "zone_name");
    input.value = current.name || "";
    input.addEventListener("change", (ev) => {
      this._updateZone(index, { name: ev.target.value || undefined });
    });
    slotEl.appendChild(input);
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._needsBuild = true;
    if (first && this._config && this._config.state_entity && !this._autoSuggested) {
      this._autoSuggested = true;
      this._applySuggestions();
      return;
    }
    this._maybeBuild();
  }

  // Only rebuilds the DOM when the set of visible sections actually changes.
  // hass updates on their own (which fire constantly as entity states change)
  // must NOT tear down and recreate <ha-entity-picker> elements, because that closes
  // any open dropdown and can leave its floating listbox orphaned on screen.
  _maybeBuild() {
    if (!this._hass || !this._config) return;
    if (this._needsBuild || !this._built) {
      this._needsBuild = false;
      this._build();
    } else {
      this._refreshPickersHass();
    }
  }

  _refreshPickersHass() {
    if (!this._root) return;
    this._root.querySelectorAll("ha-entity-picker").forEach((p) => {
      p.hass = this._hass;
    });
  }

  _applySuggestions() {
    const patch = autoSuggest(this._hass, this._config, (type, cfg) => this._sectionsOf(type, cfg));
    if (Object.keys(patch).length > 0) {
      this._config = { ...this._config, ...patch };
      const newOpen = this._computeOpen(this._config);
      for (const s of this._sections()) if (patch[s.field]) newOpen.add(s.field);
      this._open = newOpen;
      this._needsBuild = true;
      if (patch.alerts_entities && this._panelOpen) {
        this._panelOpen.alerts = true;
      }
      if (patch.info_entities && this._panelOpen) {
        this._panelOpen.info = true;
        this._infoCount = Math.min(INFO_MAX, Math.max(this._infoCount || 0, patch.info_entities.length));
      }
    }
    this._maybeBuild();
    if (Object.keys(patch).length > 0) {
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    }
    return Object.keys(patch).length;
  }

  _row(labelKey, field, opts) {
    opts = opts || {};
    const hass = this._l10n;
    const value = opts.value !== undefined ? opts.value : this._config[field] || "";
    if (opts.type === "checkbox") {
      return `
        <div class="row row-inline">
          <label><input type="checkbox" data-field="${field}" data-type="checkbox" ${(opts.defaultOn ? this._config[field] !== false : this._config[field]) ? "checked" : ""} /> ${t(hass, labelKey)}</label>
        </div>`;
    }
    // A colour picked from a swatch (a lamp's light).
    if (opts.type === "color") {
      const c = lampColorOf(this._config[field]);
      const hex = c ? `#${c.map((n) => n.toString(16).padStart(2, "0")).join("")}` : opts.default;
      return `
        <div class="row">
          <label>${t(hass, labelKey)}</label>
          <input type="color" data-field="${field}" value="${esc(hex)}" style="width: 64px; height: 32px; padding: 0" />
        </div>`;
    }
    // Several boxes ticked into one list (a charger's mode lights).
    if (opts.type === "checks") {
      const on = Array.isArray(this._config[field]) ? this._config[field] : [];
      return `
        <div class="row">
          <label>${t(hass, labelKey)}</label>
          <div class="row-inline checks">${opts.options.map((o) => `<label><input type="checkbox" data-check="${field}" data-value="${esc(o.value)}" ${on.includes(o.value) ? "checked" : ""} /> ${esc(o.label)}</label>`).join("")}</div>
        </div>`;
    }
    if (opts.type === "range") {
      const v = value === "" ? opts.default : value;
      return `
        <div class="row">
          <label>${t(hass, labelKey)} <span class="range-val">${esc(String(v))}</span></label>
          <input type="range" data-field="${field}" data-type="range" min="${opts.min}" max="${opts.max}" step="${opts.step}" value="${esc(String(v))}" />
        </div>`;
    }
    if (opts.type === "select") {
      const option = (o) => `<option value="${esc(o.value)}" ${o.value === value ? "selected" : ""}>${esc(o.label)}</option>`;
      const options = opts.options.map(option).join("")
        + (opts.groups || []).map((g) => `<optgroup label="${esc(g.label)}">${g.options.map(option).join("")}</optgroup>`).join("");
      return `
        <div class="row">
          <label>${t(hass, labelKey)}</label>
          <select data-field="${field}">${options}</select>
        </div>`;
    }
    return `
      <div class="row">
        <label>${t(hass, labelKey)}</label>
        <input type="text" data-field="${field}" value="${esc(value)}" placeholder="${esc(opts.placeholder || "")}" />
      </div>`;
  }

  // The history's settings, right under its box (#190): the periods ticked,
  // others typed in, then the one it opens on among them, the bars.
  _historyRows() {
    const hass = this._l10n, cfg = this._config, type = this._type;
    const on = historyPeriodsOf(cfg, type);
    const all = [...new Set([24, 168, 336, 720, 2160, 8760, ...on])].sort((a, b) => a - b);
    return `
        <div class="row">
          <label>${t(hass, "history_periods")}</label>
          <div class="row-inline checks">${all.map((h) => `<label><input type="checkbox" data-period="${h}" ${on.includes(h) ? "checked" : ""} /> ${esc(historyChip(hass, h))}</label>`).join("")}<input type="text" class="period-add" data-period-add="1" placeholder="+ 12h, 60d\u2026" aria-label="${esc(t(hass, "history_periods"))}" /></div>
        </div>`
      + this._row("history_hours", "history_hours", { type: "select", value: String(historyOpensOn(cfg, type)),
        options: on.map((h) => ({ value: String(h), label: historyChip(hass, h) })) })
      + this._row("history_style", "history_style", { type: "select",
        options: ["auto", "bars", "curve"].map((v) => ({ value: v, label: t(hass, v === "auto" ? "unit_auto" : `history_style_${v}`) })) })
      + this._row("history_open", "history_open", { type: "checkbox" });
  }

  // The periods as ticked, or with those typed: written shortest first, and
  // not at all when they are the usual ones.
  _setHistoryPeriods(hours) {
    const list = [...new Set(hours)].sort((a, b) => a - b);
    this._config = { ...this._config, history_periods: list.map(historyPeriodText).join(", ") };
    // An hour count the periods no longer offer would do nothing.
    if (this._config.history_hours && historyOpensOn(this._config, this._type) !== historyHoursOf(this._config)) delete this._config.history_hours;
    const { history_periods: _, ...rest } = this._config;
    if (historyPeriodsOf(rest, this._type).join() === list.join()) this._config = rest;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    this.setConfig(this._config);
  }

  // Your own photo in place of the drawing (HACF #167): sent to Home
  // Assistant's picture store, or a path, then framed by hand. The photo moves
  // and zooms under the box of the drawing (illustration_image_crop), and the
  // dashed frame goes over the window, where the cover comes down
  // (illustration_area). Nothing is cut from the file, so it can be framed
  // again later.
  _mountPhoto(slot) {
    if (!slot) return;
    const hass = this._l10n, cfg = this._config, href = photoUrlOf(cfg.illustration_image);
    slot.innerHTML = `
      <label>${esc(t(hass, "photo_label"))}</label>
      <div class="ph-bar">
        <input type="text" class="ph-url" value="${esc(typeof cfg.illustration_image === "string" ? cfg.illustration_image : href)}" placeholder="/local/photo.jpg" />
        <button type="button" class="ph-btn ph-up" title="${esc(t(hass, "photo_upload"))}"><ha-icon icon="mdi:image-plus"></ha-icon><span>${esc(t(hass, "photo_upload"))}</span></button>
        ${href ? `<button type="button" class="ph-btn ph-del" title="${esc(t(hass, "photo_remove"))}"><ha-icon icon="mdi:delete-outline"></ha-icon></button>` : ""}
        <input type="file" accept="image/*" class="ph-file" hidden />
      </div>
      <div class="ph-msg"></div>
      ${href ? `<div class="ph-hint">${esc(t(hass, this._type === "cover" && photoUrlOf(cfg.illustration_image_open) ? "photo_hint_cover_two" : { detector: "photo_hint_door", washer: "photo_hint_laundry", dryer: "photo_hint_laundry", screen: "photo_hint_screen" }[this._type] || "photo_hint"))}</div>
      <div class="ph-frame"><img class="ph-img" alt="" draggable="false" src="${esc(href)}" /></div>
      <div class="ph-tools"><ha-icon icon="mdi:magnify-minus-outline"></ha-icon><input type="range" class="ph-zoom" min="1" max="4" step="0.01" value="1" /><ha-icon icon="mdi:magnify-plus-outline"></ha-icon>
        ${this._type === "cover" ? `<button type="button" class="ph-btn ph-add" title="${esc(t(hass, "photo_add_area"))}"><ha-icon icon="mdi:selection-ellipse-arrow-inside"></ha-icon><span>${esc(t(hass, "photo_add_area"))}</span></button>` : ""}
        <button type="button" class="ph-btn ph-reset" title="${esc(t(hass, "photo_reset"))}"><ha-icon icon="mdi:restore"></ha-icon></button></div>
      <label>${esc(t(hass, "photo_shape"))}</label>
      <select class="ph-shape"></select>${this._type === "detector" || (this._type === "cover" && ["shutter", "blind"].includes(coverLayoutOf(cfg, stateObj(this._hass, cfg.state_entity)))) ? `
      <label>${esc(t(hass, "photo_open"))}</label>
      <div class="ph-bar">
        <input type="text" class="ph-url2" value="${esc(typeof cfg.illustration_image_open === "string" ? cfg.illustration_image_open : photoUrlOf(cfg.illustration_image_open))}" placeholder="/local/photo.jpg" />
        <button type="button" class="ph-btn ph-up2" title="${esc(t(hass, "photo_upload"))}"><ha-icon icon="mdi:image-plus"></ha-icon><span>${esc(t(hass, "photo_upload"))}</span></button>
        ${photoUrlOf(cfg.illustration_image_open) ? `<button type="button" class="ph-btn ph-del2" title="${esc(t(hass, "photo_remove"))}"><ha-icon icon="mdi:delete-outline"></ha-icon></button>` : ""}
        <input type="file" accept="image/*" class="ph-file2" hidden />
      </div>
      <div class="ph-hint">${esc(t(hass, this._type === "cover" ? "photo_open_hint_cover" : "photo_open_hint"))}</div>` : ""}` : ""}`;
    const $ = (s) => slot.querySelector(s), msg = $(".ph-msg");
    const commit = (patch) => {
      const next = { ...this._config, ...patch };
      for (const k of Object.keys(patch)) if (patch[k] === undefined) delete next[k];
      this._config = next;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    };
    $(".ph-url").addEventListener("change", (ev) => {
      const v = ev.target.value.trim();
      commit({ illustration_image: v || undefined, illustration_image_crop: undefined, ...(v ? {} : { illustration_area: undefined }) });
    });
    $(".ph-up").addEventListener("click", () => $(".ph-file").click());
    const send = async (ev, done) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      msg.textContent = t(hass, "photo_uploading");
      try {
        const small = await photoShrink(file);
        const fd = new FormData();
        fd.append("file", small);
        const resp = await this._hass.fetchWithAuth("/api/image/upload", { method: "POST", body: fd });
        if (resp.status !== 200) throw new Error(String(resp.status));
        const img = await resp.json();
        msg.textContent = "";
        done(`/api/image/serve/${img.id}/original`, await photoSize(small));
      } catch (e) {
        msg.textContent = `${t(hass, "photo_error")} (${e && e.message ? e.message : e})`;
      }
    };
    // A photo taken across keeps its own shape (HACF #268).
    $(".ph-file").addEventListener("change", (ev) => send(ev, (url, size) => commit({ illustration_image: url, illustration_image_crop: undefined, illustration_image_ratio: size ? photoRatioValue(size[0] / size[1]) : undefined })));
    if (!href) return;
    $(".ph-del").addEventListener("click", () => commit({ illustration_image: undefined, illustration_image_crop: undefined, illustration_image_ratio: undefined, illustration_image_open: undefined, illustration_area: undefined }));
    if ($(".ph-url2")) {
      $(".ph-url2").addEventListener("change", (ev) => commit({ illustration_image_open: ev.target.value.trim() || undefined }));
      $(".ph-up2").addEventListener("click", () => $(".ph-file2").click());
      $(".ph-file2").addEventListener("change", (ev) => send(ev, (url) => commit({ illustration_image_open: url })));
      if ($(".ph-del2")) $(".ph-del2").addEventListener("click", () => commit({ illustration_image_open: undefined }));
    }
    const frame = $(".ph-frame"), img = $(".ph-img"), zoom = $(".ph-zoom");
    const areas0 = photoAreasOf(cfg.illustration_area);
    const st = { crop: photoBoxOf(cfg.illustration_image_crop), areas: areas0.length ? areas0 : [photoAreaFor(this._type)], base: null };
    const r1 = (n) => Math.round(n * 10) / 10;
    // The shape of the box: the drawing's, a few others, the photo's own.
    const aspect = photoRatioOf(cfg.illustration_image_ratio), shape = $(".ph-shape");
    frame.style.aspectRatio = String(aspect);
    const fillShape = (own) => {
      const list = PHOTO_RATIOS.map((v) => [v, v.replace("/", ":"), photoRatioOf(v)]);
      if (own && !list.some((x) => Math.abs(x[2] - photoRatioOf(own)) < .03)) list.push([String(own), `Photo (${own})`, photoRatioOf(own)]);
      if (!list.some((x) => Math.abs(x[2] - aspect) < .03)) list.push([String(cfg.illustration_image_ratio), String(cfg.illustration_image_ratio), aspect]);
      shape.innerHTML = list.map(([v, l, r]) => `<option value="${esc(v)}"${Math.abs(r - aspect) < .03 ? " selected" : ""}>${esc(l)}</option>`).join("");
    };
    fillShape();
    shape.addEventListener("change", () => commit({ illustration_image_ratio: shape.value === PHOTO_RATIOS[0] ? undefined : shape.value, illustration_image_crop: undefined }));
    // One dashed frame per area, its corners to resize it and, when there is
    // more than one, a cross to take it away.
    const drawAreas = () => {
      frame.querySelectorAll(".ph-area").forEach((el) => el.remove());
      st.areas.forEach((_, i) => {
        const el = document.createElement("div");
        el.className = `ph-area${["washer", "dryer", "lamp"].includes(this._type) ? " ph-round" : ""}`;
        el.setAttribute("data-i", String(i));
        el.innerHTML = `<i data-h="nw"></i><i data-h="ne"></i><i data-h="sw"></i><i data-h="se"></i>${st.areas.length > 1 ? `<b data-del="${i}" title="${esc(t(hass, "photo_remove_area"))}">\u00d7</b>` : ""}`;
        frame.appendChild(el);
      });
      const add = $(".ph-add");
      if (add) add.disabled = st.areas.length >= PHOTO_AREAS_MAX;
    };
    const paint = () => {
      if (st.base) {
        const [cx, cy, cw, ch] = st.crop || st.base;
        Object.assign(img.style, { width: `${10000 / cw}%`, height: `${10000 / ch}%`, left: `${-cx / cw * 100}%`, top: `${-cy / ch * 100}%` });
        zoom.value = String(st.base[2] / cw);
      }
      frame.querySelectorAll(".ph-area").forEach((el) => {
        const [x, y, w, h] = st.areas[Number(el.getAttribute("data-i"))];
        Object.assign(el.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
      });
    };
    const save = () => commit({ illustration_image_crop: st.crop ? st.crop.map(r1) : undefined, illustration_area: photoAreasValue(st.areas.map((a) => a.map(r1))) });
    // The crop at a zoom, kept around its middle and inside the photo.
    const setZoom = (z) => {
      const [, , bw, bh] = st.base, [cx, cy, cw, ch] = st.crop || st.base;
      z = Math.max(1, Math.min(4, z));
      const nw = bw / z, nh = bh / z, mx = cx + cw / 2, my = cy + ch / 2;
      st.crop = z === 1 && !st.crop ? null : [Math.max(0, Math.min(100 - nw, mx - nw / 2)), Math.max(0, Math.min(100 - nh, my - nh / 2)), nw, nh];
    };
    img.addEventListener("load", () => {
      st.base = photoCoverCrop(img.naturalWidth, img.naturalHeight, aspect);
      fillShape(photoRatioValue(img.naturalWidth / img.naturalHeight));
      // A crop saved for another photo, or another shape, is put back in.
      if (st.crop) setZoom(st.base[2] / st.crop[2]);
      paint();
    });
    img.addEventListener("error", () => { msg.textContent = t(hass, "photo_error"); });
    drawAreas();
    paint();
    zoom.addEventListener("input", () => { if (st.base) { setZoom(Number(zoom.value)); paint(); } });
    zoom.addEventListener("change", save);
    $(".ph-reset").addEventListener("click", () => { st.crop = null; st.areas = [photoAreaFor(this._type)]; drawAreas(); paint(); save(); });
    // A new area beside the last one: the second pane of a window.
    if ($(".ph-add")) $(".ph-add").addEventListener("click", () => {
      if (st.areas.length >= PHOTO_AREAS_MAX) return;
      const [x, y, w, h] = st.areas[st.areas.length - 1];
      if (st.areas.length === 1 && w > 30) {
        st.areas = [[x, y, w / 2 - 2, h], [x + w / 2 + 2, y, w / 2 - 2, h]];
      } else {
        const nw = Math.min(w, 40), nx = x + w + 2 + nw <= 100 ? x + w + 2 : Math.max(0, 100 - nw);
        st.areas = [...st.areas, [nx, y, nw, h]];
      }
      drawAreas();
      paint();
      save();
    });
    frame.addEventListener("wheel", (ev) => {
      if (!st.base) return;
      ev.preventDefault();
      setZoom(Number(zoom.value) * Math.pow(1.1, -ev.deltaY / 100));
      paint();
      clearTimeout(this._phWheel);
      this._phWheel = setTimeout(save, 400);
    }, { passive: false });
    // A drag in a frame moves that area, a corner resizes it, the rest moves
    // the photo under the box.
    let drag = null;
    frame.addEventListener("pointerdown", (ev) => {
      if (!st.base) return;
      const t0 = ev.target;
      const del = t0.getAttribute && t0.getAttribute("data-del");
      if (del !== null && del !== undefined) {
        st.areas.splice(Number(del), 1);
        drawAreas();
        paint();
        save();
        ev.preventDefault();
        return;
      }
      const areaEl = t0.closest ? t0.closest(".ph-area") : null;
      const i = areaEl ? Number(areaEl.getAttribute("data-i")) : -1;
      const h = t0.getAttribute && t0.getAttribute("data-h");
      drag = { mode: i < 0 ? "pan" : h || "move", i, x: ev.clientX, y: ev.clientY, area: i < 0 ? null : st.areas[i].slice(), crop: (st.crop || st.base).slice() };
      frame.setPointerCapture(ev.pointerId);
      frame.classList.add("dragging");
      ev.preventDefault();
    });
    frame.addEventListener("pointermove", (ev) => {
      if (!drag) return;
      const box = frame.getBoundingClientRect(), dx = (ev.clientX - drag.x) / box.width * 100, dy = (ev.clientY - drag.y) / box.height * 100;
      if (drag.mode === "pan") {
        const [cx, cy, cw, ch] = drag.crop;
        st.crop = [Math.max(0, Math.min(100 - cw, cx - dx * cw / 100)), Math.max(0, Math.min(100 - ch, cy - dy * ch / 100)), cw, ch];
      } else {
        const [x, y, w, h] = drag.area;
        if (drag.mode === "move") {
          st.areas[drag.i] = [Math.max(0, Math.min(100 - w, x + dx)), Math.max(0, Math.min(100 - h, y + dy)), w, h];
        } else {
          let x0 = x, y0 = y, x1 = x + w, y1 = y + h;
          if (drag.mode.includes("w")) x0 = Math.max(0, Math.min(x1 - 4, x0 + dx));
          if (drag.mode.includes("e")) x1 = Math.min(100, Math.max(x0 + 4, x1 + dx));
          if (drag.mode.includes("n")) y0 = Math.max(0, Math.min(y1 - 4, y0 + dy));
          if (drag.mode.includes("s")) y1 = Math.min(100, Math.max(y0 + 4, y1 + dy));
          st.areas[drag.i] = [x0, y0, x1 - x0, y1 - y0];
        }
      }
      paint();
    });
    const end = () => {
      if (!drag) return;
      drag = null;
      frame.classList.remove("dragging");
      save();
    };
    frame.addEventListener("pointerup", end);
    frame.addEventListener("pointercancel", end);
  }

  _mountPicker(slotEl, field, opts) {
    opts = opts || {};
    const hass = this._hass;
    const picker = document.createElement("ha-entity-picker");
    picker.hass = hass;
    picker.value = this._config[field] || "";
    picker.label = opts.label || t(this._l10n, "entity");
    // The entity already chosen stays in the list whatever its domain: one
    // written in YAML, or a plug's switch on a fridge, is not an unknown
    // entity to flag in red.
    if (opts.includeDomains) {
      const kept = domainOf(this._config[field] || "");
      picker.includeDomains = kept && !opts.includeDomains.includes(kept) ? opts.includeDomains.concat(kept) : opts.includeDomains;
    }
    // A power field lists sensors in W, an energy field sensors in kWh (#76),
    // so one cannot end up in the other; the entity already chosen stays.
    // The other fields keep to the unit their name says (a temperature, a
    // humidity, a battery in %).
    const units = opts.units || (opts.units === undefined ? fieldUnits(field) : "");
    if (units && UNIT_FILTERS[units]) {
      const keep = this._config[field];
      picker.entityFilter = (st) => !!st && (st.entity_id === keep || unitFilterAccepts(units, st));
    }
    picker.addEventListener("value-changed", (ev) => {
      const value = ev.detail.value;
      if (!this._acceptsPick(this._config[field], value)) return;
      this._config = { ...this._config };
      if (value) this._config[field] = value;
      else delete this._config[field];
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    });
    slotEl.appendChild(picker);
  }

  _infoEntitiesList() {
    return (this._config.info_entities || []).map((e) => (typeof e === "string" ? { entity: e } : { ...e }));
  }

  _updateInfoEntity(index, patch) {
    const next = this._infoEntitiesList();
    while (next.length <= index) next.push({});
    next[index] = { ...next[index], ...patch };
    this._config = { ...this._config, info_entities: next };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
  }

  _mountInfoPicker(slotEl, index) {
    const hass = this._hass;
    const current = this._infoEntitiesList()[index] || {};
    const picker = document.createElement("ha-entity-picker");
    picker.hass = hass;
    picker.value = current.entity || "";
    picker.label = `${t(this._l10n, "entity")} ${index + 1}`;
    picker.addEventListener("value-changed", (ev) => {
      const held = (this._infoEntitiesList()[index] || {}).entity;
      if (!this._acceptsPick(held, ev.detail.value)) return;
      this._updateInfoEntity(index, { entity: ev.detail.value || undefined });
    });
    slotEl.appendChild(picker);
  }

  _mountInfoLabel(slotEl, index) {
    const hass = this._l10n;
    const current = this._infoEntitiesList()[index] || {};
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = t(hass, "info_label");
    input.value = current.label || "";
    input.addEventListener("change", (ev) => {
      this._updateInfoEntity(index, { label: ev.target.value || undefined });
    });
    slotEl.appendChild(input);
  }

  // state_map is the one value map the card has always accepted in YAML and
  // never offered here. That gap is what sends a Home Connect user looking for
  // a feature request: the option they need already exists, in the one place
  // they never open.
  _mountStateMap(slotEl) {
    if (!slotEl) return;
    const hass = this._l10n;
    const wrap = document.createElement("div");
    const label = document.createElement("label");
    label.textContent = t(hass, "info_value_map");
    const area = document.createElement("textarea");
    area.rows = 3;
    area.placeholder = t(hass, "state_map_placeholder");
    area.value = stringifyValueMap(this._config.state_map);
    // "change" (blur) rather than "input", for the same reason as the info
    // maps: committing per keystroke rewrites the config mid-line.
    area.addEventListener("change", (ev) => {
      const map = parseValueMap(ev.target.value);
      // A fresh object every time: mutating the one already handed out lets an
      // echoed config-changed put the old value back.
      const next = { ...this._config };
      if (map) next.state_map = map;
      else delete next.state_map;
      this._config = next;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    });
    wrap.appendChild(label);
    wrap.appendChild(area);
    slotEl.appendChild(wrap);
  }

  _mountInfoValueMap(slotEl, index) {
    const hass = this._l10n;
    const current = this._infoEntitiesList()[index] || {};
    const wrap = document.createElement("div");
    const label = document.createElement("label");
    label.textContent = t(hass, "info_value_map");
    const area = document.createElement("textarea");
    area.rows = 3;
    area.placeholder = t(hass, "info_value_map_placeholder");
    area.value = stringifyValueMap(current.value_map);
    // "change" (blur) rather than "input": committing per keystroke would
    // rewrite the config mid-line and fight the user while typing.
    area.addEventListener("change", (ev) => {
      this._updateInfoEntity(index, { value_map: parseValueMap(ev.target.value) });
    });
    wrap.appendChild(label);
    wrap.appendChild(area);
    slotEl.appendChild(wrap);
  }

  _mountInfoHideUnit(slotEl, index) {
    if (!slotEl) return;
    const hass = this._l10n;
    const current = this._infoEntitiesList()[index] || {};
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = !!current.hide_unit;
    box.addEventListener("change", (ev) => {
      this._updateInfoEntity(index, { hide_unit: ev.target.checked || undefined });
    });
    const text = document.createElement("span");
    text.textContent = " " + t(hass, "info_hide_unit");
    label.appendChild(box);
    label.appendChild(text);
    slotEl.appendChild(label);
  }

  // A line's colours by state (#174): one box, and two swatches once ticked,
  // green when on and red when off to start with.
  _mountInfoColors(slotEl, index) {
    if (!slotEl) return;
    const hass = this._l10n;
    const current = this._infoEntitiesList()[index] || {};
    const set = !!(current.color_on || current.color_off);
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = set;
    const text = document.createElement("span");
    text.textContent = " " + t(hass, "info_state_colors");
    label.appendChild(box);
    label.appendChild(text);
    slotEl.appendChild(label);
    // The swatches are always there, hidden until the box is ticked: no
    // rebuild of the form under the user's pointer.
    const row = document.createElement("div");
    row.className = "row-inline";
    row.style.display = set ? "" : "none";
    const picks = {};
    box.addEventListener("change", (ev) => {
      const on = !!ev.target.checked;
      this._updateInfoEntity(index, on ? { color_on: picks.color_on.value, color_off: picks.color_off.value } : { color_on: undefined, color_off: undefined });
      row.style.display = on ? "" : "none";
    });
    for (const key of ["color_on", "color_off"]) {
      const l = document.createElement("label");
      const pick = document.createElement("input");
      pick.type = "color";
      pick.setAttribute("data-info-color", key);
      pick.style.cssText = "width: 48px; height: 28px; padding: 0";
      const v = String(current[key] || "");
      pick.value = /^#[0-9a-f]{6}$/i.test(v) ? v : key === "color_on" ? "#43a047" : "#f44336";
      picks[key] = pick;
      pick.addEventListener("change", (ev) => this._updateInfoEntity(index, { [key]: ev.target.value }));
      const name = document.createElement("span");
      name.textContent = t(hass, key === "color_on" ? "info_color_on" : "info_color_off") + " ";
      l.appendChild(name);
      l.appendChild(pick);
      row.appendChild(l);
    }
    slotEl.appendChild(row);
  }

  _mountInfoIcon(slotEl, index) {
    const hass = this._l10n;
    const current = this._infoEntitiesList()[index] || {};
    const picker = document.createElement("ha-icon-picker");
    picker.hass = hass;
    picker.value = current.icon || "";
    picker.label = t(hass, "picker_icon");
    picker.addEventListener("value-changed", (ev) => {
      this._updateInfoEntity(index, { icon: ev.detail.value || undefined });
    });
    slotEl.appendChild(picker);
  }

  _reorderInfoEntities(fromIndex, toIndex) {
    if (fromIndex === toIndex) return;
    const list = this._infoEntitiesList();
    while (list.length < this._infoCount) list.push({});
    const [moved] = list.splice(fromIndex, 1);
    list.splice(toIndex, 0, moved);
    this._config = { ...this._config, info_entities: list.filter((e) => e && e.entity) };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    this._build();
  }

  // The lines the card is drawing right now, in the order it draws them. The
  // editor asks the card rather than keeping a second list that would drift
  // from it: a probe never joins the document, and an inert render neither
  // reads the history nor arms a clock.
  _drawnLines() {
    if (!this._hass || !this._config) return [];
    try {
      const probe = document.createElement("ha-appliance-card");
      probe._inert = true;
      probe.setConfig({ type: "custom:ha-appliance-card", ...this._config });
      probe.hass = this._hass;
      return probe._drawnLines || [];
    } catch (e) {
      return [];
    }
  }

  _reorderLines(fromIndex, toIndex) {
    const keys = this._drawnLines().map((l) => l.key);
    if (fromIndex === toIndex || !keys[fromIndex]) return;
    const [moved] = keys.splice(fromIndex, 1);
    keys.splice(toIndex, 0, moved);
    this._config = { ...this._config, lines_order: keys };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    this._build();
  }

  // The eye on a line of the order panel hides it from the card or shows it
  // again (hidden_lines).
  _toggleHiddenLine(key) {
    const hidden = (Array.isArray(this._config.hidden_lines) ? this._config.hidden_lines : []).slice();
    const at = hidden.indexOf(key);
    if (at === -1) hidden.push(key);
    else hidden.splice(at, 1);
    const config = { ...this._config, hidden_lines: hidden };
    if (!hidden.length) delete config.hidden_lines;
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
    this._build();
  }

  _wireInfoDragAndDrop() {
    this._root.querySelectorAll("[data-line-hide]").forEach((el) => {
      const flip = (ev) => { ev.stopPropagation(); this._toggleHiddenLine(el.getAttribute("data-line-hide")); };
      el.addEventListener("click", flip);
      el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); flip(ev); } });
    });
    this._wireDragAndDrop(".info-row[data-drag-index]", "data-drag-index", (from, to) => this._reorderInfoEntities(from, to));
    this._wireDragAndDrop(".info-row[data-line-index]", "data-line-index", (from, to) => this._reorderLines(from, to));
  }

  // One list of rows that can be dragged onto each other, used by the extra
  // info entities and by the order of the lines alike.
  _wireDragAndDrop(selector, attr, onDrop) {
    const rows = this._root.querySelectorAll(selector);
    let dragIndex = null;
    rows.forEach((row) => {
      row.addEventListener("dragstart", (ev) => {
        dragIndex = parseInt(row.getAttribute(attr), 10);
        row.classList.add("dragging");
        ev.dataTransfer.effectAllowed = "move";
      });
      row.addEventListener("dragend", () => {
        row.classList.remove("dragging");
        rows.forEach((r) => r.classList.remove("drag-over"));
      });
      row.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        ev.dataTransfer.dropEffect = "move";
        row.classList.add("drag-over");
      });
      row.addEventListener("dragleave", () => {
        row.classList.remove("drag-over");
      });
      row.addEventListener("drop", (ev) => {
        ev.preventDefault();
        row.classList.remove("drag-over");
        const dropIndex = parseInt(row.getAttribute(attr), 10);
        if (dragIndex !== null) onDrop(dragIndex, dropIndex);
        dragIndex = null;
      });
    });
  }

  // A new card's first screen: its entity, then the type it suggests.
  _buildWizard(hass) {
    const id = this._config.state_entity;
    const st = id ? stateObj(this._hass, id) : null;
    const guess = id ? detectApplianceType({ ...this._config, appliance_type: undefined }, st) : null;
    const typeRow = this._row("wiz_pick_type", "appliance_type", {
      type: "select",
      options: [{ value: "", label: "" }],
      groups: TYPE_GROUPS.map(([g, types]) => ({
        label: t(hass, `group_${g}`),
        options: types.map((v) => ({ value: v, label: t(hass, `type_${v}`) })).sort((a, b) => a.label.localeCompare(b.label, hass.language || undefined)),
      })),
    });
    this._root.innerHTML = `
      <style>
        :host { font-size: 16px; }
        .wiz { display: flex; flex-direction: column; gap: 12px; padding: 4px 0; }
        .wiz-title { font-size: 1.15em; font-weight: 500; color: var(--primary-text-color, #1c1c1c); }
        .wiz-hint { font-size: 0.95em; color: var(--secondary-text-color, #767676); line-height: 1.4; }
        .wiz-guess { border: 1px solid var(--primary-color, #03a9f4); border-radius: 10px; padding: 12px 14px; }
        .wiz-label { font-size: 0.85em; text-transform: uppercase; letter-spacing: 0.04em; color: var(--secondary-text-color, #767676); }
        .wiz-type { font-size: 1.2em; font-weight: 500; margin: 4px 0 10px; color: var(--primary-text-color, #1c1c1c); }
        .wiz-btns { display: flex; flex-wrap: wrap; gap: 8px; }
        .wiz button { font: inherit; font-size: 0.95em; padding: 7px 14px; border-radius: 18px; cursor: pointer; border: 1px solid var(--primary-color, #03a9f4); background: none; color: var(--primary-color, #03a9f4); }
        .wiz button.wiz-ok { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
        .wiz button.wiz-link { border: none; padding: 0; align-self: flex-start; text-decoration: underline; color: var(--secondary-text-color, #767676); }
        .row { display: flex; flex-direction: column; margin: 4px 0; }
        .row label { font-size: 0.95em; color: var(--secondary-text-color, #767676); margin-bottom: 4px; }
        .row select { padding: 8px 10px; border-radius: 4px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, white); color: var(--primary-text-color, #1c1c1c); font: inherit; }
      </style>
      <div class="wiz">
        <div class="wiz-title">${t(hass, "wiz_title")}</div>
        <div class="wiz-hint">${t(hass, "wiz_hint")}</div>
        <div class="picker-slot" data-slot="state_entity"></div>
        ${guess && !this._wizOther ? `
        <div class="wiz-guess">
          <div class="wiz-label">${t(hass, "wiz_proposed")}</div>
          <div class="wiz-type">${esc(t(hass, `type_${guess}`))}</div>
          <div class="wiz-btns">
            <button type="button" class="wiz-ok" data-wiz="ok">${t(hass, "wiz_validate")}</button>
            <button type="button" data-wiz="other">${t(hass, "wiz_other")}</button>
          </div>
        </div>` : ""}
        ${this._wizOther || (!id && this._wizSkip) ? typeRow : ""}
        ${!id && !this._wizSkip ? `<button type="button" class="wiz-link" data-wiz="skip">${t(hass, "wiz_no_entity")}</button>` : ""}
      </div>`;
    this._mountPicker(this._root.querySelector('[data-slot="state_entity"]'), "state_entity", {
      label: t(hass, "state_entity"),
      includeDomains: [...new Set(["sensor", "binary_sensor"].concat(...Object.values(STATE_DOMAINS)))],
    });
    const choose = (type) => {
      if (!type) return;
      this._config = { ...this._config, appliance_type: type };
      this._wizard = false;
      this._needsBuild = true;
      // The device's other entities, found as for a card opened with its
      // entity already set: they show ticked in the Entities tab.
      this._autoSuggested = true;
      if (!this._config.state_entity || !this._applySuggestions()) {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
        this._maybeBuild();
      }
    };
    const again = () => { this._needsBuild = true; this._maybeBuild(); };
    this._root.querySelectorAll("[data-wiz]").forEach((el) => el.addEventListener("click", () => {
      const what = el.getAttribute("data-wiz");
      if (what === "ok") choose(guess);
      else if (what === "other") { this._wizOther = true; again(); }
      else if (what === "skip") { this._wizSkip = true; again(); }
    }));
    const sel = this._root.querySelector('select[data-field="appliance_type"]');
    if (sel) sel.addEventListener("change", (ev) => choose(ev.target.value));
  }

  // The entity sections in use, each with its picker, then the others as
  // one line of chips to add: a long list of unticked boxes made the panel
  // long for little (HACF #214).
  _sectionsHtml() {
    const hass = this._l10n;
    const all = this._sections();
    const off = all.filter((sec) => !this._open.has(sec.field));
    // An extra info line is added the same way, one per tap.
    const info = this._infoCount < INFO_MAX ? `<span class="chip" role="button" tabindex="0" data-add-info="1">${t(hass, "chip_info")}</span>` : "";
    return all.filter((sec) => this._open.has(sec.field)).map((sec) => this._sectionHtml(sec)).join("")
      + (off.length || info ? `
      <div class="section adds"><span class="adds-label">${t(hass, "add_entity")}</span>${off.map((sec) =>
        `<label class="chip"><input type="checkbox" data-toggle="${sec.field}" /> ${t(hass, this._sectionLabelKey(sec))}</label>`).join("")}${info}</div>` : "");
  }

  _sectionLabelKey(section) {
    return typeof section.labelKey === "function" ? section.labelKey(this._type) : section.labelKey;
  }

  _sectionHtml(section) {
    const hass = this._l10n;
    const open = this._open.has(section.field);
    return `
      <div class="section">
        <label class="row-inline"><input type="checkbox" data-toggle="${section.field}" ${open ? "checked" : ""} /> ${t(hass, typeof section.labelKey === "function" ? section.labelKey(this._type) : section.labelKey)}</label>
        ${open ? `<div class="picker-slot" data-slot="${section.field}"></div>${section.extra ? section.extra(this, hass) : ""}` : ""}
      </div>`;
  }

  // Every label the editor draws goes through here. The helpers below used to
  // read this._hass directly, so the card's language choice reached the option
  // lists built in _build but not the labels sitting beside them.
  get _l10n() {
    return localizedHass(this._hass, this._config);
  }

  _build() {
    if (!this._hass || !this._config) return;
    this._built = true;
    // The editor follows the same choice: picking a language and then reading
    // English labels underneath would be its own kind of confusing.
    const hass = this._l10n;
    // setConfig may have run before hass was available, in which case the
    // detected type could not see the entity's icon yet.
    this._type = this._currentType();
    const drawn = this._drawnLines();

    if (!this._root) {
      this.attachShadow({ mode: "open" });
      this._root = this.shadowRoot;
    }

    if (this._wizard) {
      this._buildWizard(hass);
      return;
    }
    this._root.innerHTML = `
      <style>
        :host { font-size: 16px; }
        .section { margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid var(--divider-color, #eee); }
        .section h4 { margin: 12px 0 4px; font-size: 1.05em; color: var(--secondary-text-color, #767676); }
        .row { display: flex; flex-direction: column; margin: 8px 0; }
        .row label { font-size: 0.95em; color: var(--secondary-text-color, #767676); margin-bottom: 4px; }
        .row input, .row select {
          padding: 8px 10px; border-radius: 4px; border: 1px solid var(--divider-color, #ccc);
          background: var(--card-background-color, white); color: var(--primary-text-color, #1c1c1c);
          font-size: 1em; font-family: inherit;
        }
        .tabs { display: flex; gap: 2px; border-bottom: 1px solid var(--divider-color, #ddd); margin: 4px 0 10px; overflow-x: auto; }
        .tab { flex: 1 1 auto; min-width: 0; background: none; border: none; border-bottom: 2px solid transparent; padding: 8px 4px; font: inherit; font-size: 0.9em; color: var(--secondary-text-color, #767676); cursor: pointer; white-space: nowrap; }
        .tab.on { color: var(--primary-color, #03a9f4); border-bottom-color: var(--primary-color, #03a9f4); font-weight: 500; }
        .tabpane:not(.on) { display: none; }
        details.group.solo > summary { display: none; }
        details.group.solo { border: none; padding: 0; margin: 0; background: none; }
        .section h4.sub { grid-column: 1 / -1; margin: 4px 0 2px; font-size: 0.85em; text-transform: uppercase; letter-spacing: 0.04em; color: var(--secondary-text-color, #767676); }
        .lines-hint { font-size: 0.85em; color: var(--secondary-text-color, #767676); margin: 2px 0 6px; }
        .grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); column-gap: 14px; align-items: end; }
        .grid2 > :not(.row), .grid2 > .row:has(input[type="range"]), .grid2 > .row:has(textarea), .grid2 > .row:has(.checks), .grid2 > .row:has(input[type="text"]) { grid-column: 1 / -1; }
        .row.row-inline { flex-direction: row; justify-content: flex-start; margin: 4px 0; }
        .grid2 > .row.row-inline { order: 3; align-self: start; }
        .grid2 > .under { order: 3; grid-column: 1 / -1; }
        .under > .grid2 { margin: 0 0 6px 9px; padding-left: 16px; border-left: 2px solid var(--divider-color, #ddd); }
        .row input.period-add { width: 7.5em; padding: 4px 8px; }
        .row input.period-add.bad { border-color: var(--error-color, #db4437); color: var(--error-color, #db4437); }
        .grid2 > .brk { order: 2; height: 0; }
        .adds { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
        .adds-label { font-size: 0.95em; color: var(--secondary-text-color, #767676); margin-right: 2px; }
        .chip { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border: 1px solid var(--divider-color, #ccc); border-radius: 14px; cursor: pointer; font-size: 0.9em; color: var(--primary-text-color, #1c1c1c); }
        .chip:hover { border-color: var(--primary-color, #03a9f4); }
        .chip input { display: none; }
        .chip::before { content: "+"; font-weight: 600; color: var(--primary-color, #03a9f4); }
        .row-inline { display: flex; align-items: center; gap: 8px; font-size: 1.05em; color: var(--primary-text-color, #1c1c1c); cursor: pointer; }
        .row-inline input { width: auto; }
        .row-inline.checks { flex-wrap: wrap; gap: 4px 14px; }
        .row-inline.checks label { display: flex; align-items: center; gap: 4px; }
        .ph-bar { display: flex; gap: 6px; align-items: center; }
        .ph-bar .ph-url { flex: 1; min-width: 0; }
        .ph-btn { display: inline-flex; align-items: center; gap: 4px; padding: 7px 10px; border-radius: 6px; border: 1px solid var(--divider-color, #ccc);
          background: var(--card-background-color, white); color: var(--primary-text-color, #1c1c1c); font: inherit; font-size: .95em; cursor: pointer; white-space: nowrap; }
        .ph-btn ha-icon { --mdc-icon-size: 18px; }
        .ph-msg:empty { display: none; }
        .ph-msg { font-size: .9em; color: var(--secondary-text-color, #767676); margin: 4px 0; }
        .ph-shape { width: 100%; padding: 8px 10px; margin-bottom: 8px; border-radius: 4px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, white); color: var(--primary-text-color, #1c1c1c); font: inherit; }
        .ph-hint { font-size: .9em; color: var(--secondary-text-color, #767676); margin: 8px 0 4px; }
        .ph-frame { position: relative; width: min(100%, 300px); aspect-ratio: 120 / 135; margin: 6px auto; overflow: hidden; border-radius: 10px;
          background: repeating-conic-gradient(#8882 0% 25%, transparent 0% 50%) 0 0 / 16px 16px; touch-action: none; cursor: grab; user-select: none; }
        .ph-frame.dragging { cursor: grabbing; }
        .ph-frame .ph-img { position: absolute; max-width: none; pointer-events: none; }
        .ph-area { position: absolute; box-sizing: border-box; border: 2px dashed #fff; outline: 1px solid rgba(0, 0, 0, .55); box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .55);
          background: rgba(33, 150, 243, .12); cursor: move; }
        .ph-area i { position: absolute; width: 16px; height: 16px; margin: -9px; border-radius: 50%; background: #fff; border: 1px solid rgba(0, 0, 0, .55); box-shadow: 0 1px 3px rgba(0, 0, 0, .4); }
        .ph-area i[data-h="nw"] { left: 0; top: 0; cursor: nwse-resize; } .ph-area i[data-h="se"] { right: 0; bottom: 0; cursor: nwse-resize; }
        .ph-area i[data-h="ne"] { right: 0; top: 0; cursor: nesw-resize; } .ph-area i[data-h="sw"] { left: 0; bottom: 0; cursor: nesw-resize; }
        .ph-tools { display: flex; align-items: center; gap: 8px; width: min(100%, 300px); margin: 0 auto; color: var(--secondary-text-color, #767676); }
        .ph-tools .ph-zoom { flex: 1; min-width: 60px; }
        .ph-btn:disabled { opacity: .45; cursor: default; }
        .ph-area.ph-round { border-radius: 50%; }
        .ph-area b { position: absolute; right: 4px; top: 4px; width: 18px; height: 18px; border-radius: 50%; background: rgba(0, 0, 0, .6); color: #fff;
          font: 700 14px/18px sans-serif; text-align: center; cursor: pointer; }
        .picker-slot { margin: 6px 0; }
        .picker-slot input[type="text"], .picker-slot textarea {
          width: 100%; padding: 8px 10px; border-radius: 4px; box-sizing: border-box;
          border: 1px solid var(--divider-color, #ccc);
          background: var(--card-background-color, white); color: var(--primary-text-color, #1c1c1c);
          font-size: 1em; font-family: inherit;
        }
        .picker-slot textarea { resize: vertical; min-height: 62px; }
        .picker-slot label {
          display: block; font-size: 0.95em; margin-bottom: 4px;
          color: var(--secondary-text-color, #767676);
        }
        .info-row { display: flex; gap: 8px; align-items: flex-start; }
        .info-row-handle {
          cursor: grab; user-select: none; padding: 6px 4px; margin-top: 2px;
          color: var(--secondary-text-color, #767676); font-size: 1.3em; line-height: 1;
        }
        .info-row-handle:active { cursor: grabbing; }
        .info-row-fields { flex: 1; min-width: 0; }
        .order-line { padding: 7px 0; }
        .order-line.off { opacity: 0.45; text-decoration: line-through; }
        .line-eye { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; color: var(--secondary-text-color, #727272); --mdc-icon-size: 20px; flex-shrink: 0; }
        .line-eye:hover { background: var(--secondary-background-color, rgba(0, 0, 0, 0.06)); }
        .list-choice { display: flex; align-items: center; gap: 10px; padding: 6px 2px; color: var(--primary-text-color, #1c1c1c); }
        .list-choice > ha-icon { --mdc-icon-size: 20px; color: var(--secondary-text-color, #767676); flex-shrink: 0; }
        .list-choice.alerts > ha-icon { color: var(--error-color, #f44336); }
        .list-choice span { flex: 1; min-width: 0; }
        .list-remove {
          display: flex; border: none; background: none; padding: 4px; border-radius: 50%; cursor: pointer;
          color: var(--secondary-text-color, #767676);
        }
        .list-remove ha-icon { --mdc-icon-size: 18px; }
        .info-row.dragging { opacity: 0.4; }
        .info-row.drag-over { border-top: 2px solid var(--primary-color, #03a9f4); }
        details.group {
          border: 1px solid var(--divider-color, #eee); border-radius: 8px;
          margin-bottom: 10px; padding: 0 10px;
        }
        details.group summary {
          padding: 10px 0; font-weight: 500; font-size: 1.1em; cursor: pointer;
          color: var(--primary-text-color, #1c1c1c); list-style: none;
        }
        details.group summary::-webkit-details-marker { display: none; }
        details.group summary::before { content: "\u25b8 "; }
        details.group[open] summary::before { content: "\u25be "; }
        details.group .section:last-child { padding-bottom: 10px; }
      </style>
      <div class="tabs" role="tablist">${["device", "entities", "display", "actions", "advanced"].map((k) =>
        `<button type="button" role="tab" class="tab${this._tab === k ? " on" : ""}" data-tab="${k}">${t(hass, { device: "tab_device", entities: "group_entities", display: "tab_display", actions: "tab_actions", advanced: "tab_advanced" }[k])}</button>`).join("")}</div>
      <div class="tabpane${this._tab === "device" ? " on" : ""}" data-pane="device">
      <div class="section grid2" style="border-bottom:none;"><div class="brk"></div>
        <div class="picker-slot" data-slot="state_entity"></div>
        ${this._row("name", "name")}
        ${this._row("appliance_type", "appliance_type", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "type_auto") }],
          groups: TYPE_GROUPS.map(([g, types]) => ({
            label: t(hass, `group_${g}`),
            options: types.map((v) => ({ value: v, label: t(hass, `type_${v}`) }))
              .sort((a, b) => a.label.localeCompare(b.label, hass.language || undefined)),
          })),
        })}
        ${PLUG_SOURCE_TYPES.includes(this._type) ? this._row("source", "source", {
          type: "select",
          value: this._plug() ? "plug" : "integration",
          options: [{ value: "plug", label: t(hass, "source_plug") }, { value: "integration", label: t(hass, "source_integration") }],
        }) : ""}
        ${this._type === "washer" && !this._plug() ? this._row("washer_dryer", "washer_dryer", { type: "checkbox" }) : ""}
        ${this._type === "heat_pump" ? this._row("no_hot_water", "no_hot_water", { type: "checkbox" }) : ""}
        ${this._type === "heat_pump" ? this._row("underfloor_heating", "underfloor_heating", { type: "checkbox" }) : ""}
        ${this._type === "fridge" ? this._row("section_fridge_layout", "fridge_layout", {
          type: "select",
          options: [
            { value: "freezer_bottom", label: t(hass, "layout_freezer_bottom") },
            { value: "freezer_top", label: t(hass, "layout_freezer_top") },
            { value: "side_by_side", label: t(hass, "layout_side_by_side") },
            { value: "single", label: t(hass, "layout_single") },
            { value: "wine", label: t(hass, "layout_wine") },
            { value: "chest", label: t(hass, "layout_chest") },
            { value: "drawers", label: t(hass, "layout_drawers") },
          ],
        }) : ""}
        ${this._type === "pet_feeder" ? this._row("section_feeder_layout", "feeder_layout", {
          type: "select",
          options: [
            { value: "tower", label: t(hass, "layout_tower") },
            { value: "canister", label: t(hass, "layout_canister") },
            { value: "double", label: t(hass, "layout_double") },
            { value: "dual_split", label: t(hass, "layout_dual_split") },
            { value: "rotary", label: t(hass, "layout_rotary") },
          ],
        }) : ""}
        ${this._type === "pet_fountain" ? this._row("section_feeder_layout", "fountain_layout", {
          type: "select",
          options: [
            { value: "square", label: t(hass, "layout_tower") },
            { value: "round", label: t(hass, "layout_canister") },
          ],
        }) : ""}
        ${this._type === "air_fryer" ? this._row("section_fryer_layout", "fryer_layout", {
          type: "select",
          options: [
            { value: "basket", label: t(hass, "layout_basket") },
            { value: "window", label: t(hass, "layout_window") },
            { value: "dual", label: t(hass, "layout_dual") },
          ],
        }) : ""}
        ${this._type === "space_heater" ? this._row("section_heater_layout", "heater_layout", {
          type: "select",
          options: [
            { value: "fan", label: t(hass, "layout_fan_heater") },
            { value: "oil", label: t(hass, "layout_oil_radiator") },
            { value: "convector", label: t(hass, "layout_convector") },
            { value: "radiant", label: t(hass, "layout_radiant") },
            { value: "inertia", label: t(hass, "layout_inertia") },
            { value: "vertical", label: t(hass, "layout_vertical_heater") },
          ],
        }) : ""}
        ${this._type === "thermostat" ? this._row("section_thermostat_layout", "thermostat_layout", {
          type: "select",
          options: [{ value: "", label: t(hass, "type_auto") }].concat(TH_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_th_${v}`) }))),
        }) + this._row("show_toggle", "show_toggle", { type: "checkbox" })
          + (thermostatLayoutOf(this._config, this._hass && this._hass.states ? this._hass.states[this._config.state_entity] : null) === "round" ? this._row("thermostat_gauge", "thermostat_gauge", { type: "checkbox" }) : "") : ""}
        ${this._type === "iron" ? this._row("section_iron_layout", "iron_layout", {
          type: "select",
          options: [
            { value: "iron", label: t(hass, "layout_iron") },
            { value: "generator", label: t(hass, "layout_generator") },
          ],
        }) + this._row("iron_line_color", "iron_line_color", {
          type: "select",
          options: [
            { value: "orange", label: t(hass, "color_orange") },
            { value: "blue", label: t(hass, "color_blue") },
            { value: "body", label: t(hass, "color_body") },
          ],
        }) + this._row("left_on_after", "left_on_after", { placeholder: "30" }) : ""}
        ${this._type === "toaster" ? this._row("section_toaster_layout", "toaster_layout", {
          type: "select",
          options: [
            { value: "two", label: t(hass, "layout_toaster_two") },
            { value: "four", label: t(hass, "layout_toaster_four") },
            { value: "long", label: t(hass, "layout_toaster_long") },
          ],
        }) : ""}
        ${["coffee", "boiler", "towel_warmer"].includes(this._type) ? this._row("section_screen_layout", `${this._type}_layout`, {
          type: "select",
          options: ({ coffee: ["silver", "black"], boiler: ["wall", "window"], towel_warmer: ["ladder", "panel"] })[this._type]
            .map((v) => ({ value: v, label: t(hass, `layout_${this._type}_${v}`) })),
        }) : ""}
        ${this._type === "kettle" ? this._row("section_screen_layout", "kettle_layout", {
          type: "select",
          options: [
            { value: "classic", label: t(hass, "layout_kettle_classic") },
            { value: "steel", label: t(hass, "layout_kettle_steel") },
          ],
        }) : ""}
        ${this._type === "hair_dryer" ? this._row("section_screen_layout", "hair_dryer_layout", {
          type: "select",
          options: [
            { value: "pistol", label: t(hass, "layout_hd_pistol") },
            { value: "ring", label: t(hass, "layout_hd_ring") },
            { value: "straightener", label: t(hass, "layout_hd_straightener") },
          ],
        }) + (this._config.hair_dryer_layout === "straightener" ? this._row("straightener_ready_temperature", "straightener_ready_temperature", { placeholder: String(ST_READY_C) })
          : this._row("hd_heat_threshold", "heat_threshold", { placeholder: String(HD_HEAT_W) })) : ""}
        ${this._type === "network" ? (() => {
          const layout = netLayoutOf(this._config, stateObj(hass, this._config.state_entity));
          return this._row("section_screen_layout", "network_layout", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(NET_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_net_${v}`) }))),
          }) + (layout === "switch" ? this._row("net_ports_count", "switch_ports", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(SWITCH_PORTS.map((v) => ({ value: String(v), label: String(v) }))),
          }) : "") + (layout === "router" ? this._row("router_style", "router_style", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(ROUTER_STYLES.map((v) => ({ value: v, label: t(hass, `router_style_${v}`) }))),
          }) : "") + (layout === "raspberry" ? this._row("router_style", "raspberry_style", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(RASPBERRY_STYLES.map((v) => ({ value: v, label: t(hass, `rpi_style_${v}`) }))),
          }) : "") + (layout === "nas" ? this._row("net_bays", "bays", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(NET_BAYS.map((v) => ({ value: String(v), label: String(v) }))),
          }) : "");
        })() : ""}
        ${this._type === "diffuser" ? this._row("section_screen_layout", "diffuser_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(DIFFUSER_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_dif_${v}`) }))),
        }) : ""}
        ${this._type === "hrv" ? this._row("section_screen_layout", "hrv_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(HRV_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_hrv_${v}`) }))),
        }) + (hrvLayoutOf(this._config, null) === "single_basement" ? this._row("section_hrv_floors", "hrv_floors", {
          type: "select", value: String(this._config.hrv_floors || 2),
          options: ["1", "2", "3"].map((v) => ({ value: v, label: v })),
        }) : "") : ""}
        ${this._type === "camera" ? this._row("section_screen_layout", "camera_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(CAMERA_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_cam_${v}`) }))),
        }) : ""}
        ${this._type === "mailbox" ? this._row("section_screen_layout", "mailbox_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(MAILBOX_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_mb_${v}`) }))),
        }) + (mailboxLayoutOf(this._config) === "through" ? this._row("mb_front_side", "mailbox_front", {
          type: "select",
          options: MAILBOX_SIDES.map((v) => ({ value: v, label: t(hass, `mb_side_${v}`) })),
        }) : "") + (mailboxLayoutOf(this._config) === "through_3d" ? this._row("mb_color", "mailbox_color", {
          type: "select",
          options: MAILBOX_COLORS_3D.map((v) => ({ value: v, label: t(hass, `mb_color_${v}`) })),
        }) : "") : ""}
        ${this._type === "pool_pump" ? this._row("section_screen_layout", "pool_layout", { type: "select", value: this._config.pool_layout || "pump",
          options: [{ value: "pump", label: t(hass, "layout_pool_pump") }, { value: "basin", label: t(hass, "layout_pool_basin") }] })
          + (this._config.pool_layout === "basin" ? this._row("pool_spots", "spot_count", { type: "range", min: 1, max: 6, step: 1, default: 3 })
            + this._row("pool_spots_random", "spot_random", { type: "checkbox" })
            + this._row("pool_cover_submerged", "cover_submerged", { type: "checkbox" }) : "") : ""}
        ${this._type === "water_pump" ? this._row("section_screen_layout", "pump_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(PUMP_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_pump_${v}`) }))),
        }) + (pumpLayoutOf(this._config, null) === "circulator" ? this._row("circ_model", "circulator_model", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(CIRC_MODELS.map((v) => ({ value: v, label: v === "generic" ? t(hass, "circ_model_generic") : v === "dab" ? "DAB" : v[0].toUpperCase() + v.slice(1) }))),
        }) : "") : ""}
        ${[["instant_water_heater", "instant_heater_layout", IWH_LAYOUTS, "iwh"], ["wind_sensor", "wind_layout", WIND_LAYOUTS, "wind"], ["blood_pressure", "bp_layout", BP_LAYOUTS, "bp"], ["heated_blanket", "blanket_layout", BLANKET_LAYOUTS, "hb"], ["gas_cylinder", "gas_layout", GAS_LAYOUTS, "gas"], ["bbq_thermometer", "bbq_layout", BBQ_LAYOUTS, "bbq"], ["frozen_treat", "frozen_layout", FT_LAYOUTS, "ft"], ["irrigation", "irrigation_layout", IRRIGATION_LAYOUTS, "irr"], ["litter_box", "litter_layout", LITTER_LAYOUTS, "lit"], ["detector", "detector_layout", DETECTOR_LAYOUTS, "det"], ["pellet_grill", "grill_layout", GRILL_LAYOUTS, "pg"], ["speaker", "speaker_layout", SPEAKER_LAYOUTS, "spk"], ["console", "console_layout", CONSOLE_LAYOUTS, "con"], ["streamer", "streamer_layout", STREAMER_LAYOUTS, "str"], ["climate_sensor", "climate_sensor_layout", THS_LAYOUTS, "ths"], ["cover", "cover_layout", COVER_LAYOUTS, "cov"], ["fingerbot", "fingerbot_layout", FINGERBOT_LAYOUTS, "fb"], ["valve", "valve_layout", VALVE_LAYOUTS, "vlv"], ["drying_rack", "rack_layout", RACK_LAYOUTS, "rack"], ["power_strip", "strip_layout", STRIP_LAYOUTS, "strip"], ["water_dispenser", "water_dispenser_layout", WD_LAYOUTS, "wd"], ["food_processor", "food_layout", FP_LAYOUTS, "fp"], ["workshop_tool", "tool_layout", TOOL_LAYOUTS, "tool"]]
          .filter(([ty]) => this._type === ty).map(([, f, list, p]) => this._row("section_screen_layout", f, { type: "select",
            options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(list.map((v) => ({ value: v, label: p === "ft" ? FT_LAYOUT_NAMES[v] : t(hass, `layout_${p}_${v}`) }))) })).join("")}
        ${this._type === "wind_sensor" ? this._row("wind_scale", "wind_scale", { type: "checkbox", defaultOn: true })
          + this._row("wind_arrow_color", "wind_arrow_color", { type: "color", default: "#03a9f4" }) + this._row("wind_average_color", "wind_average_color", { type: "color", default: "#90a4ae" }) : ""}
        ${this._type === "bbq_thermometer" ? this._row("bbq_controls", "bbq_controls", { type: "checkbox", defaultOn: true }) : ""}
        ${this._type === "foot_massager" ? this._row("fm_duration_fixed", "massage_duration", { placeholder: "15" }) : ""}
        ${this._type === "heated_blanket" ? this._row("hb_color", "blanket_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(Object.keys(BLANKET_COLORS).map((v) => ({ value: v, label: t(hass, `hb_c_${v}`) }))),
        }) + this._row("hb_controls", "blanket_controls", { type: "checkbox", defaultOn: true }) : ""}
        ${this._type === "gas_cylinder" ? this._row("gas_color", "gas_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(Object.keys(GAS_COLORS).map((v) => ({ value: v, label: t(hass, `gas_c_${v}`) }))),
        }) + this._row("gas_capacity", "gas_capacity", { placeholder: String(parseFloat(gasLayoutOf(this._config, stateObj(hass, this._config.state_entity)))) })
          + this._row("gas_low", "gas_low", { placeholder: String(GAS_LOW) }) + this._row("gas_critical", "gas_critical", { placeholder: String(GAS_CRITICAL) }) : ""}
        ${this._type === "frozen_treat" ? this._row("ft_flavor", "frozen_flavor", { type: "select", value: this._config.frozen_flavor || "vanilla", options: Object.keys(FT_FLAVORS).map((v) => ({ value: v, label: t(hass, `ft_fl_${v}`) })) }) : ""}
        ${this._type === "detector" && DETECTOR_MODELS[detectorLayoutOf(this._config, stateObj(hass, this._config.state_entity))] ? this._row("det_model", "detector_model", {
          type: "select",
          value: this._config.detector_model || "auto",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(DETECTOR_MODELS[detectorLayoutOf(this._config, stateObj(hass, this._config.state_entity))]
            .map((v) => ({ value: v, label: { sonoff: "Sonoff", aqara: "Aqara", hue: "Philips Hue", thirdreality: "Third Reality", ikea: "IKEA", tuya: "Tuya", ring: "Ring", ajax: "Ajax" }[v] }))),
        }) : ""}
        ${this._type === "detector" && SAFETY_DETECTORS.includes(detectorLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? this._row("det_offline_alert", "offline_alert", { type: "checkbox", defaultOn: true }) : ""}
        ${this._type === "detector" && detectorLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "door" ? this._row("det_door_style", "door_style", {
          type: "select",
          value: this._config.door_style || "wood",
          options: DOOR_STYLES.map((v) => ({ value: v, label: t(hass, `door_style_${v}`) })),
        }) + (["gate", "sliding_gate"].includes(doorStyleOf(this._config)) ? (doorStyleOf(this._config) === "gate" ? this._row("det_gate_leaves", "gate_leaves", {
          type: "select",
          value: String(gateLeavesOf(this._config)),
          options: [{ value: "1", label: t(hass, "gate_leaves_1") }, { value: "2", label: t(hass, "gate_leaves_2") }],
        }) : "") + this._row("det_gate_side", "gate_side", {
          type: "select",
          value: gateSideOf(this._config),
          options: [{ value: "left", label: t(hass, "gate_side_left") }, { value: "right", label: t(hass, "gate_side_right") }],
        }) : "") + this._row("det_window_style", "window_style", {
          type: "select",
          value: this._config.window_style || "auto",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(WINDOW_STYLES.map((v) => ({ value: v, label: t(hass, `window_style_${v}`) }))),
        }) + this._row("det_frame_color", "frame_color", {
          type: "select",
          value: this._config.frame_color || "auto",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(FRAME_COLORS.map((v) => ({ value: v, label: t(hass, `frame_${v}`) }))),
        }) + (photoUrlOf(this._config.illustration_image) ? this._row("det_photo_contact", "photo_contact", {
          type: "select",
          value: photoContactOf(this._config) || "none",
          options: ["none", ...PHOTO_CONTACT_SIDES].map((v) => ({ value: v, label: t(hass, `photo_pos_${v}`) })),
        }) + (this._config.vibration_entity ? this._row("det_photo_vibration", "photo_vibration", {
          type: "select",
          value: photoVibrationOf(this._config) || "none",
          options: ["none", ...PHOTO_CORNERS].map((v) => ({ value: v, label: t(hass, `photo_pos_${v}`) })),
        }) : "") : "") : ""}
        ${this._type === "irrigation" && irrigationLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "tap" ? this._row("irr_model", "tap_model", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(TAP_MODELS.map((v) => ({ value: v, label: t(hass, `irr_model_${v}`) }))),
        }) + this._row("irr_wall", "tap_wall", {
          type: "select",
          options: TAP_WALLS.map((v) => ({ value: v, label: t(hass, `irr_wall_${v}`) })),
        }) : ""}
        ${this._type === "fingerbot" ? this._row("fingerbot_color", "fingerbot_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(FINGERBOT_COLORS.map((v) => ({ value: v, label: t(hass, `cov_c_${v}`) }))),
        }) : ""}
        ${this._type === "drying_rack" ? this._row("fingerbot_color", "rack_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(["white", "wood", "black"].map((v) => ({ value: v, label: t(hass, `cov_c_${v}`) }))),
        }) : ""}
        ${this._type === "valve" ? this._row("valve_fluid", "valve_fluid", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(VALVE_FLUIDS.map((v) => ({ value: v, label: t(hass, `vlv_f_${v}`) }))),
        }) : ""}
        ${this._type === "valve" ? this._row("valve_handle_color", "valve_handle_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(VALVE_HANDLE_COLORS.map((v) => ({ value: v, label: t(hass, `vlv_h_${v}`) }))),
        }) : ""}
        ${this._type === "power_strip" && stripLayoutOf(this._config, stateObj(hass, this._config.state_entity)) !== "plug" ? this._row("strip_orientation", "strip_orientation", {
          type: "select",
          value: STRIP_ORIENTATIONS.includes(this._config.strip_orientation) ? this._config.strip_orientation : "vertical",
          options: STRIP_ORIENTATIONS.map((v) => ({ value: v, label: t(hass, `strip_or_${v}`) })),
        }) : ""}
        ${this._type === "cover" ? this._row("cover_color", "cover_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(Object.keys(COVER_COLORS).map((v) => ({ value: v, label: t(hass, `cov_c_${v}`) }))),
        }) + (coverLayoutOf(this._config, stateObj(this._hass, this._config.state_entity)) === "curtain" ? this._row("curtain_opening", "curtain_opening", {
          type: "select",
          value: curtainOpeningOf(this._config),
          options: CURTAIN_OPENINGS.map((v) => ({ value: v, label: t(hass, `curtain_${v}`) })),
        }) : "") + (["blind", "zebra", "awning", "curtain", "bed", "recliner"].includes(coverLayoutOf(this._config, stateObj(this._hass, this._config.state_entity))) ? this._row("fabric_color", "fabric_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(Object.keys(FABRIC_COLORS).map((v) => ({ value: v, label: t(hass, `cov_f_${v}`) }))),
        }) : "") + (coverLayoutOf(this._config, stateObj(this._hass, this._config.state_entity)) === "awning" ? this._row("fabric_stripes", "fabric_stripes", { type: "checkbox", defaultOn: true }) : "") + this._row("cover_wall", "cover_wall", { type: "checkbox", defaultOn: true }) + (coverLayoutOf(this._config, stateObj(this._hass, this._config.state_entity)) !== "pergola" ? this._row("cover_drag", "cover_drag", { type: "checkbox", defaultOn: true }) : "") : ""}
        ${this._type === "climate_sensor" && /^co2_netatmo/.test(thsLayoutOf(this._config, stateObj(this._hass, this._config.state_entity))) ? this._row("netatmo_color", "netatmo_color", {
          type: "select",
          options: Object.keys(NETATMO_COLORS).map((v) => ({ value: v, label: t(hass, `ntm_${v}`) })),
        }) : ""}
        ${this._type === "console" && /^(arcade_|pincab$)/.test(consoleLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? [["arcade_color", Object.keys(ARC_COLORS)], ["arcade_p1_color", Object.keys(ARC_BUTTONS)], ["arcade_p2_color", Object.keys(ARC_BUTTONS)]].slice(0, consoleLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "pincab" ? 1 : 3).map(([f, list]) => this._row(f, f, {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(list.map((v) => ({ value: v, label: t(hass, `color_${v}`) }))),
        })).join("") : ""}
        ${this._type === "speaker" && !isVoicePe(this._config, stateObj(hass, this._config.state_entity)) ? this._row("speaker_color", "speaker_color", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(SPK_COLORS.map((v) => ({ value: v, label: t(hass, `color_${v}`) }))),
        }) + (SPEAKER_BARS.includes(speakerLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? this._row("soundbar_tv", "soundbar_tv", { type: "checkbox", defaultOn: true }) + this._row("soundbar_sub", "soundbar_sub", { type: "checkbox" }) : "") : ""}
        ${this._type === "workshop_tool" && toolLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "compressor" ? this._row("tank_color", "tank_color", {
          type: "select",
          value: TANK_COLORS[this._config.tank_color] ? this._config.tank_color : "red",
          options: Object.keys(TANK_COLORS).map((v) => ({ value: v, label: t(hass, colorKey(v)) })),
        }) : ""}
        ${this._type === "canister_vacuum" ? this._row("vacuum_color", "vacuum_color", {
          type: "select",
          value: VACUUM_COLORS[this._config.vacuum_color] ? this._config.vacuum_color : "red",
          options: Object.keys(VACUUM_COLORS).map((v) => ({ value: v, label: t(hass, colorKey(v)) })),
        }) : ""}
        ${this._type === "food_processor" && fpLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "tm6" ? this._row("thermomix_color", "thermomix_color", {
          type: "select",
          value: this._config.thermomix_color === "black" ? "black" : "white",
          options: ["white", "black"].map((v) => ({ value: v, label: t(hass, colorKey(v)) })),
        }) : ""}
        ${this._type === "mobility" ? this._row("section_screen_layout", "mobility_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(MOBILITY_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_mob_${v}`) }))),
        }) : ""}
        ${this._type === "mobility" && mobilityLayoutOf(this._config, (hass && hass.states ? stateObj(hass, this._config.state_entity) : null)) === "charger" ? this._row("charger_model", "charger_model", {
          type: "select",
          value: chargerModelOf(this._config, (hass && hass.states ? stateObj(hass, this._config.state_entity) : null)),
          options: CHARGER_MODELS.map((v) => ({ value: v, label: v === "victron" ? "Victron Blue Smart IP65" : t(hass, "charger_model_standard") })),
        }) + this._row("charger_target", "charger_target", {
          type: "select",
          value: chargerTargetOf(this._config, (hass && hass.states ? stateObj(hass, this._config.state_entity) : null)),
          options: CHARGER_TARGETS.map((v) => ({ value: v, label: t(hass, `chg_target_${v}`) })),
        }) + (chargerTargetOf(this._config, (hass && hass.states ? stateObj(hass, this._config.state_entity) : null)) === "tool" ? this._row("battery_color", "battery_color", {
          type: "select",
          value: TOOL_PACK_COLORS[this._config.battery_color] ? this._config.battery_color : "teal",
          options: Object.keys(TOOL_PACK_COLORS).map((v) => ({ value: v, label: t(hass, colorKey(v)) })),
        }) : "") + (["motorcycle", "car", "van"].includes(chargerTargetOf(this._config, (hass && hass.states ? stateObj(hass, this._config.state_entity) : null))) ? this._row("vehicle_color", "vehicle_color", {
          type: "select",
          value: VEHICLE_COLOR_NAMES.includes(this._config.vehicle_color) ? this._config.vehicle_color : "auto",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(VEHICLE_COLOR_NAMES.map((v) => ({ value: v, label: t(hass, v === "red" ? "vlv_h_red" : `color_${v}`) }))),
        }) : "") + (chargerTargetOf(this._config, (hass && hass.states ? stateObj(hass, this._config.state_entity) : null)) === "tool" ? "" : this._row("charger_modes", "charger_modes", { type: "checks", options: CHARGER_MODES.map((v) => ({ value: v, label: t(hass, `chg_mode_${v}`) })) })) : ""}
        ${this._type === "floor_heating" ? this._row("section_screen_layout", "floor_layout", {
          type: "select",
          options: FLOOR_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_floor_${v}`) })),
        }) : ""}
        ${this._type === "meter" ? this._row("section_screen_layout", "meter_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(METER_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_meter_${v}`) }))),
        }) + (["linky", "box", "dome"].includes(meterLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? this._row("high_power", "high_power", { placeholder: "3000" })
          + this._row("meter_direction", "meter_direction", { type: "select",
            options: ["auto", "import", "export", "inverted"].map((v) => ({ value: v, label: t(hass, `meter_dir_${v}`) })) }) : "") : ""}
        ${this._type === "pellet_grill" ? this._row("pg_large_temperature", "large_temperature", { type: "checkbox", defaultOn: true }) : ""}
        ${this._type === "christmas_tree" ? this._row("tree_palette", "tree_palette", {
          type: "select",
          options: Object.keys(TREE_PALETTES).map((v) => ({ value: v, label: t(hass, `palette_${v}`) })),
        }) + this._row("presents", "presents", {
          type: "select",
          options: TREE_PRESENTS.map((v) => ({ value: v, label: t(hass, `presents_${v}`) })),
        }) : ""}
        ${this._type === "water_heater" ? this._row("tank_min_temp", "charge_min_temp", { placeholder: "15" }) + this._row("tank_max_temp", "charge_max_temp", { placeholder: "65" }) : ""}
        ${this._type === "storage_tank" ? this._row("tank_show_charge", "show_charge", { type: "checkbox", defaultOn: true })
          + this._row("tank_min_temp", "charge_min_temp", { placeholder: "30" }) + this._row("tank_max_temp", "charge_max_temp", { placeholder: "60" })
          + this._row("tank_volume", "tank_volume", { placeholder: "750" }) : ""}
        ${this._type === "solar_thermal" ? this._row("section_screen_layout", "collector_style", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(COLLECTOR_STYLES.map((v) => ({ value: v, label: t(hass, `layout_sth_${v}`) }))),
        }) : ""}
        ${this._type === "wood_stove" ? this._row("wood_water_jacket", "water_jacket", { type: "checkbox" })
          + this._row("wood_burning_temp", "burning_temp", { placeholder: "120" }) + this._row("wood_embers_temp", "embers_temp", { placeholder: "50" })
          + (this._config.water_jacket ? this._row("wood_overheat_temp", "overheat_temp", { placeholder: "90" }) : "")
          + this._row("wood_scale", "temperature_scale", { placeholder: "1" }) : ""}
        ${this._type === "lamp" ? this._row("section_screen_layout", "lamp_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(LAMP_LAYOUTS.map((v) => ({ value: v, label: v === "ikea_donut_wall" ? `${HUE_NAMES.ikea_donut} (${t(hass, "lamp_on_wall")})` : HUE_NAMES[v] || t(hass, `layout_lamp_${v}`) }))),
        }) + (LAMP_SPOT_ROWS.includes(lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? this._row(["candle", "tealight"].includes(lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? "lamp_candles" : "lamp_spots", "spots", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(LAMP_SPOTS.map((v) => ({ value: String(v), label: String(v) }))),
        }) : "") + (["candle", "tealight"].includes(lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? this._row("candle_color", "candle_color", {
          type: "select",
          value: this._config.candle_color || (lampLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "candle" ? "ivory" : "white"),
          options: Object.keys(CANDLE_COLORS).map((v) => ({ value: v, label: t(hass, colorKey(v)) })),
        }) : "") + (["stair", "stair_under"].includes(lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))) ? this._row("stair_material", "stair_material", {
          type: "select",
          options: STAIR_MATERIAL_NAMES.map((v) => ({ value: v, label: t(hass, `stair_mat_${v}`) })),
        }) + this._row("stair_wall", "stair_wall", { type: "checkbox", defaultOn: true }) : "") + (lampLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "strip_sofa" ? this._row("sofa_color", "sofa_color", {
          type: "select",
          value: SOFA_COLOR_NAMES.includes(this._config.sofa_color) ? this._config.sofa_color : "grey",
          options: SOFA_COLOR_NAMES.map((v) => ({ value: v, label: t(hass, `cov_c_${v}`) })),
        }) : "") + (lampLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "pendant" ? this._row("shade_color", "shade_color", {
          type: "select",
          value: SHADE_COLORS[this._config.shade_color] ? this._config.shade_color : "green",
          options: Object.keys(SHADE_COLORS).map((v) => ({ value: v, label: t(hass, colorKey(v)) })),
        }) : "") + (HUE_FINISHES[lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))] ? this._row("fingerbot_color", "shade_color", {
          type: "select",
          value: hueFinishOf(lampLayoutOf(this._config, stateObj(hass, this._config.state_entity)), this._config.shade_color),
          options: HUE_FINISHES[lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))].map((v) => ({ value: v, label: t(hass, colorKey(v)) })),
        }) : "") + (lampLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "barrel_bar" ? this._row("curtain_color", "curtain_color", {
          type: "select",
          options: CURTAIN_COLORS.map((v) => ({ value: v, label: t(hass, `color_${v}`) })),
        }) : "") + (lampLayoutOf(this._config, stateObj(hass, this._config.state_entity)) === "mirror_cabinet" ? this._row("cabinet_doors", "cabinet_doors", {
          type: "select",
          value: String(cabinetDoorsOf(this._config)),
          options: CABINET_DOORS.map((v) => ({ value: String(v), label: String(v) })),
        }) + this._row("cabinet_light", "cabinet_light", {
          type: "select",
          value: cabinetLightOf(this._config),
          options: CABINET_LIGHTS.map((v) => ({ value: v, label: t(hass, `cabinet_light_${v}`) })),
        }) + this._row("cabinet_color", "cabinet_color", {
          type: "select",
          value: cabinetColorOf(this._config),
          options: CABINET_COLOR_NAMES.map((v) => ({ value: v, label: t(hass, v === "oak" ? "stair_mat_oak" : `cov_c_${v}`) })),
        }) : "") + this._row("light_color", "light_color", { type: "color", default: "#ffc878" })
          + this._row("lamp_show_brightness", "show_brightness", { type: "checkbox", defaultOn: STAR_LAYOUTS.includes(lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))) }) + this._row("lamp_show_effects", "show_effects", { type: "checkbox", defaultOn: STAR_LAYOUTS.includes(lampLayoutOf(this._config, stateObj(hass, this._config.state_entity))) }) + this._row("lamp_show_color", "show_color", { type: "checkbox" }) + this._row("show_toggle", "show_toggle", { type: "checkbox", defaultOn: true }) : ""}
        ${this._type === "robot" ? (() => {
          const layout = robotLayoutOf(this._config, stateObj(hass, this._config.state_entity));
          return this._row("section_screen_layout", "robot_layout", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(ROBOT_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_robot_${v}`) }))),
          }) + (layout === "pool" ? this._row("robot_winter", "robot_winter", { type: "checkbox" }) : "") + (layout === "mower" ? this._row("mower_style", "mower_style", {
                type: "select",
                options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(MOWER_STYLES.map((v) => ({ value: v, label: t(hass, `mower_${v}`) }))),
              }) + (mowerStyleOf(this._config, stateObj(hass, this._config.state_entity)) === "classic" ? this._row("mower_color", "mower_color", {
                type: "select",
                options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(Object.keys(MOWER_COLORS).map((v) => ({ value: v, label: t(hass, colorKey(v)) }))),
              }) : "") + this._row("robot_winter", "robot_winter", { type: "checkbox" }) + this._row("robot_shelter", "robot_shelter", { type: "checkbox" })
              + (this._config.robot_shelter ? this._row("robot_shelter_style", "robot_shelter_style", {
                type: "select",
                options: SHELTER_STYLES.map((v) => ({ value: v, label: t(hass, `shelter_${v}`) })),
              }) + (["shell", "garage"].includes(this._config.robot_shelter_style) ? this._row("robot_shelter_color", "robot_shelter_color", {
                type: "select",
                options: Object.keys(SHELTER_COLORS).map((v) => ({ value: v, label: t(hass, `color_${v}`) })),
              }) : "") : "")
            : layout === "stick" || layout === "floor_washer"
              ? this._row("stick_away_threshold", "away_threshold", { placeholder: String(STICK_AWAY_W) }) + (layout === "floor_washer" ? this._row("washer_light", "washer_light", {
                type: "select",
                options: [{ value: "auto", label: t(hass, "unit_auto") }, { value: "none", label: t(hass, "delay_none") }].concat(Object.keys(FW_LIGHTS).map((v) => ({ value: v, label: t(hass, `color_${v}`) }))),
              }) : "")
            : this._row("section_robot_station", "robot_station", {
              type: "select",
              options: ROBOT_STATIONS.map((v) => ({ value: v, label: t(hass, `robot_station_${v}`) })),
            }) + (["box", "tower", "roborock", "dock"].includes(this._config.robot_station) ? this._row("robot_station_color", "robot_station_color", {
              type: "select",
              options: (this._config.robot_station === "tower" ? ROBOT_TOWER_COLORS : ["roborock", "dock"].includes(this._config.robot_station) ? ROBOT_ROBOROCK_COLORS : ROBOT_BOX_COLORS).map((v) => ({ value: v, label: t(hass, `color_${v}`) })),
            }) : "") + (layout !== "mop" ? this._row("section_robot_style", "robot_style", {
              type: "select",
              options: ROBOT_STYLES.map((v) => ({ value: v, label: t(hass, `robot_style_${v}`) })),
            }) : "") + (this._config.robot_clean_tank_entity || this._config.robot_dirty_tank_entity || this._config.robot_tanks ? this._row("section_robot_tanks", "robot_tanks", {
              type: "select",
              options: ROBOT_TANKS.map((v) => ({ value: v, label: t(hass, `robot_tanks_${v}`) })),
            }) : "") + this._row("robot_camera", "robot_camera", { type: "checkbox" }) + this._row("section_robot_floor", "robot_floor", {
              type: "select",
              options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(ROBOT_FLOORS.map((v) => ({ value: v, label: t(hass, `floor_${v}`) }))),
            }) + this._row("section_robot_floor_color", "robot_floor_color", {
              type: "select",
              options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(Object.keys(ROBOT_FLOOR_COLORS).map((v) => ({ value: v, label: t(hass, ROBOT_FLOOR_COLORS[v][2]) }))),
            }))
            + (ROBOT_SERVICES[domainOf(this._config.state_entity)] ? this._row("robot_controls", "robot_controls", { type: "checkbox" }) : "")
            + this._row("battery_corner", "battery_corner", { type: "checkbox" });
        })() : ""}
        ${this._type === "solar" ? this._row("section_solar_layout", "solar_layout", {
          type: "select",
          options: SOLAR_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_solar_${v}`) })),
        }) + this._row("solar_peak_power", "peak_power", { placeholder: "1000" }) : ""}
        ${this._type === "home_battery" ? this._row("section_screen_layout", "battery_layout", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }].concat(BATTERY_LAYOUTS.map((v) => ({ value: v, label: BATTERY_MODEL_NAMES[v] || t(hass, `layout_battery_${v}`) }))),
        }) + this._row("battery_capacity", "battery_capacity", { placeholder: "5" }) : ""}
        ${this._type === "air_purifier" ? this._row("section_purifier_layout", "purifier_layout", {
          type: "select",
          options: [
            { value: "cylinder", label: t(hass, "layout_purifier_cylinder") },
            { value: "box", label: t(hass, "layout_purifier_box") },
            { value: "ring", label: t(hass, "layout_purifier_ring") },
            { value: "ring_heat", label: t(hass, "layout_purifier_ring_heat") },
            { value: "ring_humidify", label: t(hass, "layout_purifier_ring_humidify") },
            { value: "cone", label: t(hass, "layout_purifier_cone") },
            { value: "dome", label: t(hass, "layout_purifier_dome") },
            { value: "ring_desk", label: t(hass, "layout_purifier_ring_desk") },
            { value: "ring_heater", label: t(hass, "layout_purifier_ring_heater") },
            { value: "ring_tower", label: t(hass, "layout_purifier_ring_tower") },
          ],
        }) : ""}
        ${this._type === "hood" ? this._row("section_fan_layout", "hood_layout", {
          type: "select",
          options: HOOD_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_hood_${v}`) })),
        }) : ""}
        ${this._type === "fan" ? this._row("section_fan_layout", "fan_layout", {
          type: "select",
          options: [
            { value: "stand", label: t(hass, "layout_fan_stand") },
            { value: "table", label: t(hass, "layout_fan_table") },
            { value: "ceiling", label: t(hass, "layout_fan_ceiling") },
          ],
        }) + (this._config.fan_layout === "ceiling"
          ? this._row("fan_direction_inverted", "fan_direction_inverted", { type: "checkbox" }) + this._row("fan_wood_blades", "wood_blades", { type: "checkbox" })
          : this._row("oscillating", "oscillating", { type: "checkbox" })) : ""}
        ${this._type === "screen" ? this._row("section_screen_layout", "screen_layout", {
          type: "select",
          options: SCREEN_LAYOUTS.map((v) => ({ value: v, label: t(hass, `layout_${v}`) })),
        }) + (screenLayoutOf(this._config) === "laptop" ? this._row("laptop_style", "laptop_style", {
          type: "select",
          options: LAPTOP_STYLES.map((v) => ({ value: v, label: t(hass, `laptop_${v}`) })),
        }) + this._row("laptop_color", "laptop_color", {
          type: "select",
          options: Object.keys(LAPTOP_COLORS).map((v) => ({ value: v, label: t(hass, `color_${v}`) })),
        }) : "") + this._row("section_screen_image", "screen_image", {
          type: "select",
          options: ["random"].concat(SCREEN_IMAGES).map((v) => ({ value: v, label: t(hass, `img_${v}`) })),
        }) : ""}
        ${this._type === "printer_3d" ? this._row("section_printer_style", "printer_style", {
          type: "select",
          options: [{ value: "auto", label: t(hass, "unit_auto") }, { value: "classic", label: t(hass, "printer_style_classic") }].concat(PRINTER_STYLES.map((v) => ({ value: v, label: t(hass, `printer_style_${v}`) }))),
        }) : ""}
        ${this._type === "printer_3d" && !printerStyleOf(this._config, stateObj(hass, this._config.state_entity)) ? this._row("section_printer_layout", "printer_layout", {
          type: "select",
          options: [
            { value: "enclosed", label: t(hass, "layout_enclosed") },
            { value: "open", label: t(hass, "layout_open") },
          ],
        }) : ""}
        ${this._type === "printer_3d" && entityEntries(this._config.ams_entities, 4).length ? this._row("section_ams_position", "ams_position", {
          type: "select",
          options: ["side", "top"].map((v) => ({ value: v, label: t(hass, `ams_position_${v}`) })),
        }) : ""}
        ${this._type === "filament_dryer" ? this._row("section_spool_count", "spool_count", {
          type: "select",
          options: FD_COUNTS.map((v) => ({ value: String(v), label: String(v) })),
        }) : ""}
        ${this._type === "printer_3d" ? this._row("section_printed_part", "printed_part", {
          type: "select",
          options: ["random", ...PRINT_PARTS].map((v) => ({ value: v, label: t(hass, v === "random" ? "img_random" : `part_${v}`) })),
        }) : ""}
      </div>
      </div>
      <div class="tabpane${this._tab === "entities" ? " on" : ""}" data-pane="entities">
      <details class="group solo" data-panel="general" open>
        <summary>${t(hass, "group_entities")}</summary>
        ${this._sectionsHtml()}
      </details>
      ${drawn.length ? `
      <details class="group" data-panel="order" ${this._panelOpen.order ? "open" : ""}>
        <summary>${t(hass, "section_lines_shown")}</summary>
        <div class="lines-hint">${t(hass, "lines_shown_hint")}</div>
        ${drawn.map((l, i) => `
          <div class="section info-row" draggable="true" data-line-index="${i}">
            <div class="info-row-handle" title="${t(hass, "info_drag")}">\u283f</div>
            <div class="info-row-fields"><div class="order-line${l.hidden ? " off" : ""}">${esc(l.label)}</div></div>
            <div class="line-eye" role="button" tabindex="0" data-line-hide="${esc(l.key)}" title="${esc(t(hass, l.hidden ? "line_show" : "line_hide"))}" aria-pressed="${!l.hidden}"><ha-icon icon="${l.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline"}"></ha-icon></div>
          </div>`).join("")}
      </details>` : ""}
      ${caps(this._type).zones && !this._plug() ? `
      <details class="group" data-panel="zones" ${this._panelOpen.zones ? "open" : ""}>
        <summary>${t(hass, "section_zones")}</summary>
        <div class="section">
          <div class="row">
            <label>${t(hass, "zones_count")}</label>
            <select data-role="zone-count-select">
              ${[0, 1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === this._zoneCount ? "selected" : ""}>${n}</option>`).join("")}
            </select>
          </div>
        </div>
        ${Array.from({ length: this._zoneCount }, (_, i) => `
          <div class="section">
            <h4>${t(hass, "zone")} ${i + 1}</h4>
            <div class="picker-slot" data-slot="__zone_level_${i}"></div>
            <div class="picker-slot" data-slot="__zone_residual_${i}"></div>
            <div class="picker-slot" data-slot="__zone_name_${i}"></div>
          </div>`).join("")}
      </details>` : ""}
      ${this._type === "blood_pressure" ? `
      <details class="group" data-panel="bp_users" ${this._panelOpen.bp_users ? "open" : ""}>
        <summary>${t(hass, "bp_users")}</summary>
        <div class="section">
          <div class="row">
            <label>${t(hass, "bp_users_count")}</label>
            <select data-role="bp-users-select">
              ${Array.from({ length: BP_USERS_MAX + 1 }, (_, n) => `<option value="${n}" ${n === this._bpUsersList().length ? "selected" : ""}>${n}</option>`).join("")}
            </select>
          </div>
        </div>
        ${this._bpUsersList().slice(0, BP_USERS_MAX).map((_, i) => `
          <div class="section">
            <h4>${t(hass, "bp_user")} ${i + 1}</h4>
            ${["name"].concat(BP_USER_FIELDS).map((k) => `<div class="picker-slot" data-slot="__bp_${k}_${i}"></div>`).join("")}
          </div>`).join("")}
      </details>` : ""}
      ${this._type === "power_strip" ? `
      <details class="group" data-panel="outlets" ${this._panelOpen.outlets ? "open" : ""}>
        <summary>${t(hass, "section_outlets")}</summary>
        <div class="section">
          <div class="row">
            <label>${t(hass, "outlets_count")}</label>
            <select data-role="outlet-count-select">
              ${Array.from({ length: STRIP_MAX }, (_, n) => n + 1).map((n) => `<option value="${n}" ${n === this._outletCount ? "selected" : ""}>${n}</option>`).join("")}
            </select>
          </div>
        </div>
        ${Array.from({ length: this._outletCount }, (_, i) => `
          <div class="section">
            <h4>${t(hass, "outlet")} ${i + 1}</h4>
            <div class="picker-slot" data-slot="__outlet_entity_${i}"></div>
            <div class="picker-slot" data-slot="__outlet_power_${i}"></div>
            <div class="picker-slot" data-slot="__outlet_name_${i}"></div>
          </div>`).join("")}
      </details>` : ""}
      ${this._infoCount ? `
      <details class="group" data-panel="info" ${this._panelOpen.info ? "open" : ""}>
        <summary>${t(hass, "section_info")}</summary>
        <div class="section">
          <div class="row">
            <label>${t(hass, "info_count")}</label>
            <select data-role="info-count-select">
              ${Array.from({ length: INFO_MAX + 1 }, (_, n) => n).map((n) => `<option value="${n}" ${n === this._infoCount ? "selected" : ""}>${n}</option>`).join("")}
            </select>
          </div>
          ${this._row("info_state_color", "info_state_color", { type: "checkbox", defaultOn: true })}
        </div>
        ${Array.from({ length: this._infoCount }, (_, i) => `
          <div class="section info-row" draggable="true" data-drag-index="${i}">
            <div class="info-row-handle" title="${t(hass, "info_drag")}">\u283f</div>
            <div class="info-row-fields">
              <div class="picker-slot" data-slot="__info_${i}"></div>
              <div class="picker-slot" data-slot="__info_icon_${i}"></div>
              <div class="picker-slot" data-slot="__info_label_${i}"></div>
              <div class="picker-slot" data-slot="__info_valuemap_${i}"></div>
              <div class="picker-slot" data-slot="__info_hideunit_${i}"></div>
              <div class="picker-slot" data-slot="__info_colors_${i}"></div>
            </div>
          </div>`).join("")}
      </details>
      ` : ""}
      ${ENTITY_LISTS.filter((list) => list.panel !== "corners" && (!this._plug() || !["alerts", "upkeep"].includes(list.panel)) && (!list.types || list.types.includes(this._type)) && (!list.when || list.when(this._config))).map((list) => this._listPanel(list)).join("")}
      </div>
      <div class="tabpane${this._tab === "display" ? " on" : ""}" data-pane="display">
      <details class="group solo" data-panel="appearance" open>
        <summary>${t(hass, "group_appearance")}</summary>
        <div class="section grid2"><div class="brk"></div>
          <h4 class="sub">${t(hass, "sub_drawing")}</h4>
          ${this._row("illustration_color", "illustration_color", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "color_auto") }].concat(
              Object.keys(BODY_COLORS).map((k) => ({ value: k, label: t(hass, `color_${k}`) }))
            ),
          })}
          ${this._row("illustration_backdrop", "illustration_backdrop", {
            type: "select",
            value: illustrationBackdropOf(this._config.illustration_backdrop) || "none",
            options: ["none", "neutral", "state"].map((v) => ({ value: v, label: t(hass, `backdrop_${v}`) })),
          })}
          ${this._row("illustration_size", "illustration_size", {
            type: "range", min: 0.3, max: 1.6, step: 0.05, default: 1,
            value: this._config.illustration_size === undefined ? "" : illustrationSizeOf(this._config.illustration_size),
          })}
          ${this._row("animations", "animations", { type: "checkbox", defaultOn: true })}
          ${PHOTO_TYPES.includes(this._type) ? `<div class="picker-slot ph-slot" data-slot="__photo"></div>` : ""}
        </div>
        <div class="section grid2"><div class="brk"></div>
          <h4 class="sub">${t(hass, "sub_text")}</h4>
          ${this._row("font_scale", "font_scale", {
            type: "range", min: 0.7, max: 1.4, step: 0.05, default: 1,
            value: this._config.font_scale === undefined ? "" : fontScaleOf(this._config.font_scale),
          })}
          ${tempPrecisionInAppearance(this._type) ? this._row("temperature_decimals", "temperature_decimals", {
            type: "select",
            options: [
              { value: "0", label: t(hass, "precision_0") },
              { value: "1", label: t(hass, "precision_1") },
              { value: "auto", label: t(hass, "precision_auto") },
            ],
          }) : ""}
          ${this._row("show_name", "show_name", { type: "checkbox", defaultOn: true })}
          ${this._row("show_state", "show_state", { type: "checkbox", defaultOn: true })}
          ${this._row("show_lines", "show_lines", { type: "checkbox", defaultOn: true })}
          ${this._row("show_state_duration", "show_state_duration", { type: "checkbox" })}
          ${this._row("values_right", "values_right", { type: "checkbox" })}
          ${this._row("lines_layout", "lines_layout", {
            type: "select",
            value: LINES_LAYOUTS.includes(this._config.lines_layout) ? this._config.lines_layout : "list",
            options: LINES_LAYOUTS.map((v) => ({ value: v, label: t(hass, `lines_${v}`) })),
          })}
          ${["solar", "home_battery"].includes(this._type) ? "" : this._row("show_today", "show_today", { type: "checkbox" })}
          <div class="under">${this._row("show_history", "show_history", { type: "checkbox" })}${this._config.show_history ? `<div class="grid2">${this._historyRows()}</div>` : ""}</div>
          ${LAST_CYCLE_TYPES.includes(this._type) ? this._row("show_last_cycle", "show_last_cycle", { type: "checkbox" }) : ""}
          ${LAST_CYCLE_TYPES.includes(this._type) ? this._row("show_elapsed", "show_elapsed", { type: "checkbox" }) : ""}
          ${CYCLE_TYPES.includes(this._type) ? this._row("done_alert", "done_alert", { type: "checkbox" }) : ""}
        </div>
        <div class="section grid2"><div class="brk"></div>
          <h4 class="sub">${t(hass, "sub_layout")}</h4>
          ${this._row("compact_mode", "compact", {
            type: "select",
            value: compactModeOf(this._config.compact) || "off",
            options: [
              { value: "off", label: t(hass, "compact_off") },
              { value: "hide", label: t(hass, "compact_hide") },
              { value: "side", label: t(hass, "compact_side") },
            ],
          })}
          ${compactModeOf(this._config.compact) === "side" ? this._row("compact_lines", "compact_lines", {
            type: "select",
            value: ["beside", "toggle"].includes(this._config.compact_lines) ? this._config.compact_lines : "below",
            options: ["below", "beside", "toggle"].map((v) => ({ value: v, label: t(hass, `lines_${v}`) })),
          }) : ""}
          ${this._row("transparent", "transparent", { type: "checkbox" })}
          ${this._row("fill_height", "fill_height", { type: "checkbox" })}
          ${this._config.fill_height ? this._row("fill_center", "fill_center", { type: "checkbox" }) : ""}
          ${this._row("illustration_frame", "illustration_frame", { type: "checkbox" })}
        </div>
      </details>
      </div>
      <div class="tabpane${this._tab === "actions" ? " on" : ""}" data-pane="actions">
        <div class="section grid2"><div class="brk"></div>
          ${this._row("show_controls", "show_controls", { type: "checkbox", defaultOn: true })}
          ${this._type === "cover" && alertsArray(this._config.presets).length ? this._row("cover_buttons", "cover_buttons", {
            type: "select", value: coverButtonsOf(this._config),
            options: ["arrows", "presets", "both"].map((v) => ({ value: v, label: t(hass, `cover_buttons_${v}`) })),
          }) : ""}
          ${caps(this._type).readOnly && !this._config.toggle_entity ? "" : this._row("controls_activation", "controls_activation", {
            type: "select",
            value: activationOf(this._config.controls_activation),
            options: ["tap", "confirm", "hold", "off"].map((v) => ({ value: v, label: t(hass, `activation_${v}`) })),
          })}
          ${this._row("illustration_tap_action", "illustration_tap_action", {
            type: "select",
            value: (illustrationTapOf(this._config) || {}).action || "default",
            options: [["default", "pic_tap_default"], ["toggle", "pic_tap_toggle"], ["more-info", "pic_tap_more"], ["none", "pic_tap_none"]].map(([v, k]) => ({ value: v, label: t(hass, k) })),
          })}
          ${caps(this._type).cycle ? this._row("controls_always", "controls_always", { type: "checkbox" }) : ""}
          ${caps(this._type).light && this._config.light_entity ? this._row("show_light_button", "show_light_button", { type: "checkbox", defaultOn: true }) : ""}
          ${caps(this._type).readOnly && !this._config.toggle_entity ? "" : this._row("show_unavailable_controls", "show_unavailable_controls", { type: "checkbox" })}
        </div>
      ${ENTITY_LISTS.filter((list) => list.panel === "corners" && (!this._plug() || !["alerts", "upkeep"].includes(list.panel)) && (!list.types || list.types.includes(this._type)) && (!list.when || list.when(this._config))).map((list) => this._listPanel(list)).join("")}
      </div>
      <div class="tabpane${this._tab === "advanced" ? " on" : ""}" data-pane="advanced">
        <div class="section grid2"><div class="brk"></div>
          ${this._row("language", "language", {
            type: "select",
            options: [{ value: "auto", label: t(hass, "language_auto") }].concat(
              Object.keys(LANGUAGE_NAMES).map((code) => ({ value: code, label: LANGUAGE_NAMES[code] }))
            ),
          })}
          ${this._row("state_show_raw", "state_show_raw", { type: "checkbox" })}
        </div>
        ${this._plug() ? "" : `<div class="section"><div class="picker-slot" data-slot="__state_map"></div></div>`}
      </div>
    `;

    this._wireTouchTracking();
    if (!this._plug()) this._mountStateMap(this._root.querySelector('[data-slot="__state_map"]'));
    if (PHOTO_TYPES.includes(this._type)) this._mountPhoto(this._root.querySelector('[data-slot="__photo"]'));
    if (this._plug()) this._mountPicker(this._root.querySelector('[data-slot="state_entity"]'), "state_entity", {
      label: t(hass, "plug_switch"), includeDomains: ["switch", "input_boolean"],
    });
    else this._mountPicker(this._root.querySelector('[data-slot="state_entity"]'), "state_entity", {
      label: t(hass, !this._config.state_entity && stateFreeSource(this._config) ? "state_entity_optional" : "state_entity"),
      // Until a type is chosen the card guesses it from the entity, so the
      // list offers every domain a type can live on: limited to sensors, a
      // purifier's fan entity could never be picked to begin with.
      includeDomains: ["sensor", "binary_sensor"].concat(this._config.appliance_type
        ? STATE_DOMAINS[this._type] || []
        : [...new Set(Object.values(STATE_DOMAINS).flat())]),
    });
    for (const s of this._sections()) {
      if (this._open.has(s.field)) {
        this._mountPicker(this._root.querySelector(`[data-slot="${s.field}"]`), s.field,
          { includeDomains: s.includeDomains, label: s.pickerLabelKey ? t(hass, s.pickerLabelKey) : undefined,
            units: typeof s.units === "function" ? s.units(this._type) : s.units });
      }
    }
    if (caps(this._type).zones && !this._plug()) {
      for (let i = 0; i < this._zoneCount; i++) {
        this._mountZonePicker(this._root.querySelector(`[data-slot="__zone_level_${i}"]`), i, "level_entity", "zone_level_entity", ["sensor", "number", "select", "input_number", "input_select"]);
        this._mountZonePicker(this._root.querySelector(`[data-slot="__zone_residual_${i}"]`), i, "residual_heat_entity", "zone_residual_entity", ["binary_sensor", "sensor"]);
        this._mountZoneName(this._root.querySelector(`[data-slot="__zone_name_${i}"]`), i);
      }
      const zoneCountSelect = this._root.querySelector('[data-role="zone-count-select"]');
      if (zoneCountSelect) {
        zoneCountSelect.addEventListener("change", (ev) => {
          const count = parseInt(ev.target.value, 10);
          this._zoneCount = count;
          this._config = { ...this._config, zones: this._zonesList().slice(0, count) };
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
          this._build();
        });
      }
    }
    if (this._type === "blood_pressure") {
      this._bpUsersList().slice(0, BP_USERS_MAX).forEach((_, i) => this._mountBpUser(i));
      const usersSelect = this._root.querySelector('[data-role="bp-users-select"]');
      if (usersSelect) usersSelect.addEventListener("change", (ev) => {
        this._panelOpen.bp_users = true;
        this._countBpUsers(parseInt(ev.target.value, 10));
        this._build();
      });
    }
    if (this._type === "power_strip") {
      for (let i = 0; i < this._outletCount; i++) {
        this._mountOutletPicker(this._root.querySelector(`[data-slot="__outlet_entity_${i}"]`), i, "entity", "outlet", ["switch", "input_boolean", "light"]);
        this._mountOutletPicker(this._root.querySelector(`[data-slot="__outlet_power_${i}"]`), i, "power_entity", "outlet_power", ["sensor"]);
        this._mountOutletName(this._root.querySelector(`[data-slot="__outlet_name_${i}"]`), i);
      }
      const outletCountSelect = this._root.querySelector('[data-role="outlet-count-select"]');
      if (outletCountSelect) {
        outletCountSelect.addEventListener("change", (ev) => {
          const count = parseInt(ev.target.value, 10);
          this._outletCount = count;
          this._config = { ...this._config, outlets: this._outletsList().slice(0, count) };
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
          this._build();
        });
      }
    }
    for (let i = 0; i < this._infoCount; i++) {
      this._mountInfoPicker(this._root.querySelector(`[data-slot="__info_${i}"]`), i);
      this._mountInfoIcon(this._root.querySelector(`[data-slot="__info_icon_${i}"]`), i);
      this._mountInfoLabel(this._root.querySelector(`[data-slot="__info_label_${i}"]`), i);
      this._mountInfoValueMap(this._root.querySelector(`[data-slot="__info_valuemap_${i}"]`), i);
      this._mountInfoHideUnit(this._root.querySelector(`[data-slot="__info_hideunit_${i}"]`), i);
      this._mountInfoColors(this._root.querySelector(`[data-slot="__info_colors_${i}"]`), i);
    }
    this._wireInfoDragAndDrop();

    for (const list of ENTITY_LISTS) {
      const select = this._root.querySelector(`[data-role="${list.panel}-add-select"]`);
      if (select) {
        select.addEventListener("change", (ev) => {
          const value = ev.target.value;
          if (!value) return;
          if (value === LIST_OTHER) this._otherList = list.panel;
          else if (value === LIST_ALL) {
            const chosen = this._entityList(list.field).filter((e) => e.entity);
            this._writeList(list.field, chosen.concat(listCandidates(this._hass, this._config, list).map((id) => ({ entity: id }))).slice(0, list.max));
          }
          else this._addToList(list.panel, value);
          this._build();
        });
      }
      if (this._otherList === list.panel) {
        this._mountListOther(this._root.querySelector(`[data-slot="__${list.panel}_other"]`), list);
      }
      this._root.querySelectorAll(`[data-${list.panel}-remove]`).forEach((el) => {
        el.addEventListener("click", () => {
          const next = this._entityList(list.field).filter((e) => e.entity);
          next.splice(parseInt(el.getAttribute(`data-${list.panel}-remove`), 10), 1);
          this._writeList(list.field, next);
          this._build();
        });
      });
    }

    this._root.querySelectorAll("[data-add-info]").forEach((el) => {
      const add = () => {
        this._infoCount = Math.min(INFO_MAX, (this._infoCount || 0) + 1);
        this._panelOpen.info = true;
        this._build();
      };
      el.addEventListener("click", add);
      el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); add(); } });
    });
    const infoCountSelect = this._root.querySelector('[data-role="info-count-select"]');
    if (infoCountSelect) {
      infoCountSelect.addEventListener("change", (ev) => {
        const count = parseInt(ev.target.value, 10);
        this._infoCount = count;
        const list = (this._config.info_entities || []).map((e) => (typeof e === "string" ? { entity: e } : e));
        this._config = { ...this._config, info_entities: list.slice(0, count).filter((e) => e && e.entity) };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
        this._build();
      });
    }

    // The tabs only show one pane: the others stay built, their pickers too.
    this._root.querySelectorAll("[data-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        this._tab = el.getAttribute("data-tab");
        this._root.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.getAttribute("data-tab") === this._tab));
        this._root.querySelectorAll("[data-pane]").forEach((p) => p.classList.toggle("on", p.getAttribute("data-pane") === this._tab));
      });
    });
    this._root.querySelectorAll("details.group").forEach((el) => {
      el.addEventListener("toggle", () => {
        this._panelOpen[el.getAttribute("data-panel")] = el.open;
      });
    });

    this._root.querySelectorAll('input[data-type="range"]').forEach((el) => {
      el.addEventListener("input", () => {
        const out = el.parentElement && el.parentElement.querySelector(".range-val");
        if (out) out.textContent = String((el.getAttribute("data-field") === "font_scale" ? fontScaleOf : illustrationSizeOf)(el.value));
      });
    });

    // The history's periods: the last one ticked stays, a list needs one.
    this._root.querySelectorAll("[data-period]").forEach((el) => {
      el.addEventListener("change", () => {
        const list = Array.from(this._root.querySelectorAll("[data-period]")).filter((n) => n.checked).map((n) => Number(n.getAttribute("data-period")));
        if (list.length) this._setHistoryPeriods(list);
        else el.checked = true;
      });
    });
    // Others typed in: one that is not understood is left there, in red.
    this._root.querySelectorAll("[data-period-add]").forEach((el) => {
      el.addEventListener("change", () => {
        const typed = String(el.value).split(/[,;]+/).filter((v) => v.trim()).map(historyPeriodHours);
        const bad = typed.some((h) => !(h > 0 && h <= HISTORY_MAX_HOURS));
        el.classList.toggle("bad", bad);
        if (typed.length && !bad) this._setHistoryPeriods([...historyPeriodsOf(this._config, this._type), ...typed.map((h) => Math.max(1, Math.round(h)))]);
      });
    });
    this._root.querySelectorAll("input[data-check]").forEach((el) => {
      el.addEventListener("change", () => {
        const field = el.getAttribute("data-check");
        const list = Array.from(this._root.querySelectorAll(`input[data-check="${field}"]`)).filter((n) => n.checked).map((n) => n.getAttribute("data-value"));
        this._config = { ...this._config, [field]: list };
        if (!list.length) delete this._config[field];
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
      });
    });
    this._root.querySelectorAll("[data-field]").forEach((el) => {
      el.addEventListener("change", (ev) => {
        const field = ev.target.getAttribute("data-field");
        const value = ev.target.getAttribute("data-type") === "checkbox" ? ev.target.checked : ev.target.value;
        this._config = { ...this._config, [field]: value };
        // A size of 1 is the default and is not written.
        if (field === "illustration_size") {
          const n = illustrationSizeOf(value);
          if (n === 1) delete this._config.illustration_size;
          else this._config.illustration_size = n;
        }
        if (field === "font_scale") {
          const n = fontScaleOf(value);
          if (n === 1) delete this._config.font_scale;
          else this._config.font_scale = n;
        }
        // Custom speed steps that are switched off go with their values.
        if (field === "speed_power_custom" && !value) {
          delete this._config.speed_power_custom;
          delete this._config.speed_power_2;
          delete this._config.speed_power_3;
        }
        // A thermostat's on/off button is the other way round: off by default.
        if (field === "show_toggle" && this._type === "thermostat") { if (!value) delete this._config.show_toggle; }
        // The round thermostat's colour gauge is off by default (HACF #297).
        else if (field === "thermostat_gauge") { if (!value) delete this._config.thermostat_gauge; }
        // Shown is the default and is not written: only false is.
        else if (["animations", "show_name", "show_state", "show_lines", "show_controls", "show_toggle", "show_light_button", "large_temperature", "winter_snowfall", "stair_wall", "cover_wall", "cover_drag", "soundbar_tv", "bbq_controls", "blanket_controls", "wind_scale", "show_charge"].includes(field) && value) delete this._config[field];
        // Compact is written the way it always was: true for the card without
        // its drawing, nothing at all when it is off.
        if (field === "detector_model" && value === "auto") delete this._config.detector_model;
        // The wooden door is the default and is not written.
        if (field === "door_style" && value === "wood") delete this._config.door_style;
        if (field === "gate_leaves") { if (value === "1") delete this._config.gate_leaves; else this._config.gate_leaves = 2; }
        if (field === "gate_side" && value === "left") delete this._config.gate_side;
        if (["photo_contact", "photo_vibration"].includes(field) && value === "none") delete this._config[field];
        if (["window_style", "frame_color", "arcade_color", "arcade_p1_color", "arcade_p2_color", "mower_color"].includes(field) && value === "auto") delete this._config[field];
        // No background is the default and is not written.
        if (field === "illustration_backdrop" && !illustrationBackdropOf(value)) delete this._config.illustration_backdrop;
        if (field === "lines_layout" && (value === "list" || !LINES_LAYOUTS.includes(value))) delete this._config.lines_layout;
        // The whole degree is the default and is not written.
        if (field === "temperature_decimals" && value === "0") delete this._config.temperature_decimals;
        if (field === "strip_orientation" && value === "vertical") delete this._config.strip_orientation;
        if (field === "sofa_color" && value === "grey") delete this._config.sofa_color;
        // Two doors and the light on top are the defaults and are not written.
        if (field === "cabinet_doors") { if (value === "2") delete this._config.cabinet_doors; else this._config.cabinet_doors = Number(value); }
        if (field === "cabinet_light" && value === "top") delete this._config.cabinet_light;
        if ((field === "tank_color" && value === "red") || (field === "vacuum_color" && value === "red") || (field === "thermomix_color" && value === "white") || (field === "shade_color" && value === "green")) delete this._config[field];
        if (field === "pool_heat_pump_side" && value === "left") delete this._config.pool_heat_pump_side;
        if (field === "vehicle_color" && value === "auto") delete this._config.vehicle_color;
        // The hours are a number, and not written when the history opens there anyway.
        if (field === "history_hours") {
          delete this._config.history_hours;
          if (Number(value) !== historyOpensOn(this._config, this._type)) this._config.history_hours = Number(value);
        }
        if ((field === "history_style" && value === "auto") || (field === "history_open" && !value)) delete this._config[field];
        // What a charger charges is left to its name while it says the same.
        if (field === "charger_target" && value === chargerTargetOf({ ...this._config, charger_target: undefined }, (this._hass && this._hass.states ? stateObj(this._hass, this._config.state_entity) : null))) delete this._config.charger_target;
        // A tool's pack only: another target forgets its colour.
        if (field === "charger_model" && value === chargerModelOf({ ...this._config, charger_model: undefined }, (this._hass && this._hass.states ? stateObj(this._hass, this._config.state_entity) : null))) delete this._config.charger_model;
        if (field === "charger_target" && value !== "tool") delete this._config.battery_color;
        if (field === "compact") {
          if (value === "side") this._config.compact = "side";
          else if (value === "hide") this._config.compact = true;
          else delete this._config.compact;
        }
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
        // A choice that shows or hides rows redraws the form at once, without
        // waiting for Home Assistant to hand the config back.
        if (/^(compact|source|speed_power_custom|cabinet_light|show_history)$|_layout$/.test(field)) this.setConfig(this._config);
      });
    });

    this._root.querySelectorAll("[data-toggle]").forEach((el) => {
      el.addEventListener("change", (ev) => {
        const field = ev.target.getAttribute("data-toggle");
        if (ev.target.checked) {
          this._open.add(field);
        } else {
          this._open.delete(field);
          this._config = { ...this._config };
          delete this._config[field];
          if (field === "door_entity") {
            delete this._config.door_open_state;
            delete this._config.door_invert;
            delete this._config.door_hide_in_list;
          }
          if (field === "fridge_temperature_entity") {
            delete this._config.fridge_max_temperature;
            delete this._config.temperature_hide_in_list;
            delete this._config.temperature_decimals;
          }
          if (field === "temperature_entity") delete this._config.temperature_decimals;
          if (field === "connectivity_entity") delete this._config.connectivity_connected_state;
          if (field === "power_entity") {
            delete this._config.power_on_threshold;
            delete this._config.no_power_after;
            delete this._config.no_power_threshold;
            delete this._config.power_off_delay;
          }
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config } }));
        }
        this._build();
      });
    });
  }
}


if (!customElements.get("ha-appliance-card-editor")) customElements.define("ha-appliance-card-editor", ApplianceCardEditor);
}
