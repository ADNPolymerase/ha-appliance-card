// A screen at 0 W is off, up to its threshold it is on standby, above it it
// is on. Half a watt is still nothing: plenty of plugs read 0.2 or 0.3 W with
// the screen unplugged behind them.
const SCREEN_OFF_W = 0.5;
const SCREEN_STANDBY_W = 20;
const SCREEN_LAYOUTS = ["tv_feet", "tv_stand", "tv_wall", "projector", "computer", "laptop", "tablet_wall", "tablet_frame", "tablet_portrait", "mirror"];
// The televisions that can stand in a motorised lift cabinet (HACF #264): one
// on its feet or on its stand, not one hung on the wall.
const TV_LIFT_LAYOUTS = ["tv_feet", "tv_stand"];
// A smart mirror (MagicMirror\u00b2, a bathroom mirror with a screen in it): its
// screen behind the glass, by its name (HACF #264).
const SCREEN_MIRROR_RE = /magic.?mirror|smart.?mirror|mirror.?(display|screen)|miroir.?(connecte|magique|intelligent|tactile)|(smart|magic|intelligent).?spiegel|magischer.?spiegel|spiegel.?(display|smart)|espejo.?(inteligente|magico)|specchio.?(smart|magico|intelligente)|slimme.?spiegel|smart.?spegel|smart.?speil|inteligentne.?lustro|chytre.?zrcadlo/;
// A wall tablet that shows a dashboard (#62): Fully Kiosk's, or any other
// that reports its screen, its screensaver and its charger.
const SCREEN_TABLETS = ["tablet_wall", "tablet_frame", "tablet_portrait"];
const SCREEN_TABLET_RE = /tablet|kiosk|wall ?panel|(^|[^a-z])fully([^a-z]|$)|\u5e73\u677f|\u043f\u043b\u0430\u043d\u0448\u0435\u0442/;
const SCREEN_NAME_RE = /magic.?mirror|smart.?mirror|miroir.?(connecte|magique|intelligent)|(smart|magic).?spiegel|espejo.?inteligente|specchio.?(smart|magico)|bravia|android.?tv|webos|apple.?tv|chromecast|fire.?tv|(^|[^a-z])tv([^a-z]|$)|(^|[^a-z])t(e|\u00e9)l(e|\u00e9)([^a-z]|$)|t(e|\u00e9)l(e|\u00e9)vis|fernseher|televize|telewizor|\u0442\u0435\u043b\u0435\u0432\u0438\u0437\u043e\u0440|\u7535\u89c6|beamer|project(or|eur)|proyector|proiettore|projektor|\u6295\u5f71|\u043f\u0440\u043e\u0435\u043a\u0442\u043e\u0440|computer|ordinateur|desktop|imac|ordenador|computador|komputer|po(c|\u010d)(i|\u00ed)ta(c|\u010d)|\u7535\u8111|\u043a\u043e\u043c\u043f\u044c\u044e\u0442\u0435\u0440|tablet|kiosk|wall ?panel|\u5e73\u677f|\u043f\u043b\u0430\u043d\u0448\u0435\u0442|laptop|notebook|macbook|chromebook|thinkpad|\u7b14\u8bb0\u672c|\u043d\u043e\u0443\u0442\u0431\u0443\u043a/;
// A laptop, by its name: the word for one, or a model everybody knows.
const SCREEN_LAPTOP_RE = /laptop|notebook|macbook|chromebook|thinkpad|ultrabook|(ordinateur|pc|computer|ordenador|computador)[ _]portable|portatil|baerbar|b\u00e6rbar|barbar dator|\u7b14\u8bb0\u672c|\u043d\u043e\u0443\u0442\u0431\u0443\u043a/;
const SCREEN_PROJECTOR_RE = /beamer|project(or|eur)|proyector|proiettore|projektor|\u6295\u5f71|\u043f\u0440\u043e\u0435\u043a\u0442\u043e\u0440/;
const SCREEN_COMPUTER_RE = /computer|ordinateur|desktop|imac|ordenador|computador|komputer|po(c|\u010d)(i|\u00ed)ta(c|\u010d)|\u7535\u8111|\u043a\u043e\u043c\u043f\u044c\u044e\u0442\u0435\u0440|(^|[^a-z])pc([^a-z]|$)/;
const SCREEN_LABELS = { off: "ac_off", standby: "standby", on: "screen_on", playing: "screen_playing", paused: "paused", home: "screen_home", locked: "screen_locked", dashboard: "screen_dashboard", saver: "screen_saver" };
const SCREEN_COLORS = {
  off: "var(--disabled-text-color, #9e9e9e)", standby: "var(--warning-color, #ff9800)",
  on: "var(--info-color, #2196f3)", playing: "var(--info-color, #2196f3)", home: "var(--info-color, #2196f3)",
  paused: "var(--warning-color, #ff9800)", locked: "var(--warning-color, #ff9800)",
  dashboard: "var(--success-color, #43a047)", saver: "var(--info-color, #2196f3)",
};
const SCREEN_LIT = ["on", "playing", "paused", "home", "locked", "dashboard", "saver"];
// [top of the drawing, its height, how much larger it is drawn].
const SCREEN_BANDS = { tv_feet: [28, 66, 2], tv_stand: [26, 68, 2], tv_wall: [25, 62, 2], projector: [0, 87, 1.8], computer: [24, 62, 1.6], laptop: [24, 64, 1.6],
  tablet_wall: [26, 59, 2], tablet_frame: [26, 59, 2], tablet_portrait: [24, 64, 2], mirror: [0, 100, 1.4] };
// The pictures a lit screen shows, one drawn at random each time it comes on:
// the first six suit a television or a projector, the next three a computer,
// and a tablet shows its dashboard.
const SCREEN_IMAGES = ["sunset", "aquarium", "bars", "football", "space", "bounce", "desktop", "code", "pong", "dashboard"];
const SCREEN_TV_IMAGES = SCREEN_IMAGES.slice(0, 6);
const SCREEN_PC_IMAGES = SCREEN_IMAGES.slice(6, 9);
const SCREEN_TAB_IMAGES = ["dashboard"];
// The order a screen's players are read in: one playing wins over one paused,
// which wins over one at rest. Several on one screen is the usual case: the
// television, and the box or the console that actually has the picture.
// A box on its home screen tells more than a television that is merely on.
const MEDIA_RANK = { playing: 4, buffering: 4, paused: 3, idle: 2.5, on: 2 };
// The model a screen is drawn as: the one chosen, or the one its names and
// its fields suggest. A tablet's own fields say it is one before its name does.
function screenLayoutOf(cfg, st) {
  if (SCREEN_LAYOUTS.includes(cfg.screen_layout)) return cfg.screen_layout;
  const name = stripAccents(`${cfg.state_entity || ""} ${cfg.media_entity || ""} ${stHay(st)}`.toLowerCase());
  if (SCREEN_MIRROR_RE.test(name) || cfg.weather_entity) return "mirror";
  if (cfg.screensaver_entity || cfg.charging_entity || cfg.url_entity || SCREEN_TABLET_RE.test(name)) return "tablet_wall";
  // A motorised screen under the projector (HACF #264).
  if (cfg.screen_entity) return "projector";
  // A television in its lift cabinet (HACF #264).
  if (cfg.lift_entity) return "tv_feet";
  if (SCREEN_LAPTOP_RE.test(name)) return "laptop";
  return cfg.lock_entity || SCREEN_COMPUTER_RE.test(name) ? "computer" : SCREEN_PROJECTOR_RE.test(name) ? "projector" : "tv_feet";
}
// What a smart mirror shows of the weather: its condition and temperature.
function mirrorWeatherOf(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  if (!st || ["unavailable", "unknown"].includes(String(st.state).toLowerCase())) return null;
  const v = numberOrNull(st.attributes && st.attributes.temperature);
  return { cond: String(st.state).toLowerCase(), temp: v === null ? "" : `${Math.round(v)}\u00b0` };
}
function screenIsTablet(cfg, st = null) {
  return SCREEN_TABLETS.includes(screenLayoutOf(cfg, st));
}
// On its charger: a plugged-in sensor that is on, or a battery state that
// says charging, or full, which a phone or a tablet only says on its cable.
const SCREEN_CHARGING = ["on", "true", "yes", "charging", "plugged", "plugged_in", "ac", "usb", "wireless", "full"];
function screenCharging(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  return !!st && SCREEN_CHARGING.includes(String(st.state).trim().toLowerCase().replace(/ /g, "_"));
}
// The page a tablet shows, without its address: the path is what tells one
// dashboard from another.
function screenPage(raw) {
  let v = String(raw || "").trim();
  if (!v || ["unavailable", "unknown"].includes(v.toLowerCase())) return "";
  v = v.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/?#]+/i, "").replace(/^\/+/, "").replace(/[?#].*$/, "");
  try { v = decodeURIComponent(v); } catch (e) { /* as written */ }
  return v || "/";
}
// A screen's brightness in percent: a number of 0 to 255, as Fully Kiosk
// gives it, a percentage, or the brightness of a light.
function screenBrightness(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  if (!st) return null;
  const a = st.attributes || {};
  if (domainOf(id) === "light") {
    if (String(st.state).toLowerCase() === "off") return 0;
    const b = numberOrNull(a.brightness);
    return b === null ? null : Math.round((b / 255) * 100);
  }
  const v = numericState(hass, id);
  if (v === null) return null;
  if (a.unit_of_measurement === "%") return Math.round(v);
  const max = numberOrNull(a.max);
  return Math.round((v / (max && max > 0 ? max : 255)) * 100);
}
// When a tablet was last touched: a timestamp it reports, or the moment the
// entity last changed.
function screenTouchedAt(hass, id) {
  const st = id ? stateObj(hass, id) : null;
  if (!st || ["unavailable", "unknown"].includes(String(st.state).toLowerCase())) return null;
  const at = Date.parse(st.state);
  if (isFinite(at) && /\d{4}-\d{2}-\d{2}/.test(st.state)) return at;
  const changed = Date.parse(st.last_changed);
  return isFinite(changed) ? changed : null;
}
// A session lock, whatever reports it: a lock entity, a binary sensor of the
// lock class (on means unlocked), or a sensor that says "locked".
function screenLocked(lst, id) {
  if (!lst) return false;
  const v = String(lst.state).toLowerCase();
  const d = domainOf(id);
  if (d === "lock") return v === "locked";
  if (d === "binary_sensor" && (lst.attributes || {}).device_class === "lock") return v === "off";
  return ["on", "locked", "true"].includes(v);
}

// A hair dryer, by its name in any language. Phon and Fohn on their own,
// since they hide in other words (an iPhone).
const HAIR_DRYER_RE = /hair.?dryer|blow.?dryer|s(e|\u00e8)che.?cheveux|haartrockner|(^|[^a-z])(f(o|\u00f6)hn|phon)([^a-z]|$)|secador.?de.?(pelo|cabelo)|asciugacapelli|haardroger|h(a|\u00e5)rtork|h\u00e5rf\u00f8ner|h\u00e5rt\u00f8rrer|suszark.?do.?w(l|\u0142)os|vysou\u0161e\u010d.?vlas|(^|[^a-z])f\u00e9n([^a-z]|$)|\u5439\u98ce\u673a|(^|[^\u0430-\u044f])\u0444\u0435\u043d([^\u0430-\u044f]|$)/;
// A hair dryer's fan alone stays well under this; its heater goes well over.
const HD_HEAT_W = 300;
// Above this the heater is on its high setting, and the air comes out harder.
const HD_HIGH_W = 1200;
// What each type draws at the least while it works, for a plug that has a
// meter and no power_on_threshold: a washer turning its drum draws a few
// watts at times, a fan on its lowest speed hardly more, a kettle a lot. The
// fridge, the iron, the hair dryer, screens and the rest read their plug in
// their own way and are not here.
const PLUG_THRESHOLDS = {
  washer: 10, dryer: 10, dishwasher: 10, oven: 50, microwave: 50, cooker: 20, coffee: 200, rice_cooker: 100,
  air_fryer: 50, kettle: 50, toaster: 50, water_heater: 50, instant_water_heater: 200, space_heater: 30, towel_warmer: 10, heated_blanket: 5, foot_massager: 5, smart_toilet: 300, dehumidifier: 30, humidifier: 5,
  air_purifier: 3, fan: 3, hood: 5, pool_pump: 50, printer_3d: 30, filament_dryer: 15, cooktop: 50, pet_fountain: 1,
  pellet_grill: 15, spa: 50, sauna: 100, aquarium: 3, water_pump: 30, floor_heating: 30, christmas_tree: 2, iron: 10, mobility: 40, irrigation: 3, litter_box: 5, speaker: 3, console: 8, streamer: 4, food_processor: 5, frozen_treat: 20, water_dispenser: 3, workshop_tool: 20, steamer: 50, canister_vacuum: 50,
};
// A coffee machine or a rice cooker drawing more than this, under its
// threshold, is keeping warm.
const KEEP_WARM_TYPES = ["coffee", "rice_cooker"];
const KEEP_WARM_W = 5;
// A hob on a plug: what one zone draws at full power, and how long a zone
// stays hot once off.
const ZONE_POWER_W = 1500;
const ZONE_RESIDUAL_MS = 10 * 60000;
// The types a smart plug alone can read, and whether a card reads its
// appliance from one: as told by source, or else when its state is the
// plug's switch or the meter itself. A plug-read card offers only the plug in
// its editor, and an integration-read one never takes its switch for a plug.
// A fridge or a screen reads its plug and its sensors or players together,
// so it has no plug mode: its editor shows both.
const PLUG_SOURCE_TYPES = [...new Set(Object.keys(PLUG_THRESHOLDS).concat(["hair_dryer"]))];
function plugSourceOf(cfg, type) {
  if (!PLUG_SOURCE_TYPES.includes(type) || cfg.source === "integration") return false;
  if (cfg.source === "plug") return true;
  return !!cfg.power_entity && (!cfg.state_entity || cfg.state_entity === cfg.power_entity
    || ["switch", "input_boolean"].includes(domainOf(cfg.state_entity)));
}
// A dishwasher on a plug dries for this many minutes after its last heat.
const DW_DRY_MIN = 20;
// Above these a washer heats its water and spins its drum; a dishwasher heats
// its water above the first; a dryer heats its air above its own.
const WASH_HEAT_W = 1000;
const WASH_SPIN_W = 200;
const DRYER_HEAT_W = 600;
// An iron: off, heating, or hot with its thermostat cut out.
const IRON_LABELS = { off: "iron_off", heating: "iron_heating", ready: "iron_ready" };
// Below these, the steam is light, then fuller: a travel iron draws under a
// kilowatt, a full-size one or a steam generator two or more.
const IRON_LOW_W = 800;
const IRON_HIGH_W = 1600;
const HD_LABELS = { off: "ac_off", cool: "hd_cool", hot: "hd_hot", on: "screen_on" };
// A hair straightener (#139): heating until its plates reach this, then ready.
const ST_READY_C = 150;
// Left on this long, it is worth a glance.
const ST_ALERT_MIN = 30;
const ST_LABELS = { off: "ac_off", heating: "st_heating", ready: "st_ready", on: "screen_on" };
const STRAIGHTENER_RE = /straighten|flat.?iron|lisseur|fer.?a.?lisser|glatteisen|haarglatter|plancha.?(de.?pelo|para.?el.?pelo|del.?pelo)|piastra.?(per.?)?capelli|stijltang|plattang|rettetang|glattejern|prostownic|zehlicka.?na.?vlasy|hajvasal|\u76f4\u53d1\u5668|\u76f4\u9aee\u5668|\u0432\u044b\u043f\u0440\u044f\u043c\u0438\u0442\u0435\u043b/;
// A network device. Its name says which drawing it gets when none is chosen:
// a NAS by its maker or its system, a switch by its name, a rack by its own.
// A Nintendo Switch is a console, not a switch.
const NET_LAYOUTS = ["switch", "server", "nas", "rack", "router", "mini_pc", "raspberry"];
const NET_NAS_RE = /(^|[\s._-])(nas|synology|diskstation|qnap|ugreen|unraid|truenas|freenas|openmediavault|omv|asustor|terramaster|ds\d{3}(?!\d))/;
// "Switch" alone only leads a name ("Switch bureau"): kitchen_switch is a
// plug's, switch_0 a relay's (Shelly, Tuya). A switch named by its ports,
// its PoE or its network still is one.
const NET_SWITCH_RE = /^[\s._-]*switch(?![\s._-]?\d)|(network|ethernet|gigabit|managed|poe|lan)[\s._-]?switch|switch[\s._-]?(poe|gigabit|ethernet|reseau|network)|(^|[^a-z])\d{1,2}.?ports?([^a-z]|$)|(^|[\s._-])(usw|edgeswitch|poe)([\s._-]|$)/;
const NET_RACK_RE = /(^|[\s._-])(rack|baie|homelab)([\s._-]|$)/;
// A mini PC (#129): a small box on a desk, Beelink, NUC and the like.
const NET_MINIPC_RE = /(^|[\s._-])(mini.?pc|beelink|nuc|minisforum|geekom|gmktec|mele|chuwi|asrock.?deskmini|mac.?mini)([\s._-]|\d|$)/;
const NET_SERVER_RE = /(^|[\s._-])(server|serveur|servidor|serwer|proxmox|pve|esxi|unifi)([\s._-]|\d|$)/;
// A router or the box an ISP lends: by its name, its maker's, or the ISP's.
const NET_ROUTER_RE = /(^|[\s._-])(router|routeur|ruter|udm|bbox|livebox|freebox|fritz.?box|modem|archer|keenetic|openwrt|mikrotik|omada|gl.?inet|asuswrt|rt.?a[xc]\d+|deco.?[mxpse]\d+)([\s._-]|\d|$)/;
// A Raspberry Pi: its name in full, or the short ones people give it.
const NET_PI_RE = /(^|[\s._-])(raspberry.?pi|raspi|rpi|pi.?zero|pi.?[2345](b?\+?|.?model.?b\+?))([\s._-]|\d|$)|argon.?(one|neo|eon)/;
const NET_NAME_RE = new RegExp([NET_NAS_RE, NET_SWITCH_RE, NET_RACK_RE, NET_SERVER_RE, NET_ROUTER_RE, NET_MINIPC_RE, NET_PI_RE].map((r) => `(${r.source})`).join("|"));
// The switches drawn: one row of eight, then two rows of eight, twelve and
// sixteen, numbered like the real ones, odd on top and even below.
const SWITCH_PORTS = [8, 16, 24, 32];
const NET_BAYS = [1, 2, 4, 8];
const NET_DISKS = [1, 2, 3, 4, 5, 6, 7, 8];
// Busy above 10 Mbit/s of traffic, or a processor above 80 %; in alert at
// 70 degrees, where a NAS or a switch is running hot.
const NET_BUSY_MBIT = 10;
const NET_BUSY_CPU = 80;
const NET_TEMP_ALERT = 70;
const NET_OFF_STATES = ["off", "not_home", "offline", "false", "disconnected", "down", "stopped", "shutdown", "away"];
const NET_LABELS = { off: "ac_off", on: "net_online", busy: "net_busy", alert: "net_alert", unav: "ev_offline" };
const NET_COLORS = { off: "var(--disabled-text-color, #9e9e9e)", on: "#43a047", busy: "#1e88e5", alert: "#f44336", warn: "#fb8c00", unav: "var(--disabled-text-color, #9e9e9e)" };
// Rates come in every unit there is: bytes or bits, decimal or binary.
const NET_RATE_BITS = {
  "bit/s": 1, "bps": 1, "kbit/s": 1e3, "kbps": 1e3, "Mbit/s": 1e6, "Mbps": 1e6, "Gbit/s": 1e9, "Gbps": 1e9,
  "B/s": 8, "kB/s": 8e3, "KB/s": 8e3, "MB/s": 8e6, "GB/s": 8e9, "KiB/s": 8192, "MiB/s": 8388608, "GiB/s": 8589934592,
};

// A FRITZ!Box (#142): an upright slab in its red foot, or one of the flat
// models with the red band across their top.
const NET_FRITZ_RE = /fritz/;
const NET_FRITZ_FLAT_RE = /(^|[^0-9])(7690|7682|7590|7530|7520|7510|7490|7430|7362|7360)([^0-9]|$)/;
const ROUTER_STYLES = ["generic", "fritz", "fritz_flat"];
function routerStyleOf(cfg, st) {
  if (ROUTER_STYLES.includes(cfg.router_style)) return cfg.router_style;
  const name = stripAccents(`${(cfg.state_entity || "").split(".")[1] || ""} ${stHay(st)} ${cfg.name || ""}`.toLowerCase());
  if (!NET_FRITZ_RE.test(name)) return "generic";
  return NET_FRITZ_FLAT_RE.test(name) ? "fritz_flat" : "fritz";
}
// Which Raspberry Pi: the Pi 5 under its cooler, an older bare board, the
// official red and white case with its fan, or an Argon's black aluminium.
const RASPBERRY_STYLES = ["pi5", "board", "case", "black", "argon"];
function raspberryStyleOf(cfg, st) {
  if (RASPBERRY_STYLES.includes(cfg.raspberry_style)) return cfg.raspberry_style;
  const name = stripAccents(`${(cfg.state_entity || "").split(".")[1] || ""} ${stHay(st)} ${cfg.name || ""}`.toLowerCase());
  if (/argon/.test(name)) return "argon";
  return /pi.?([234]|zero)(b|\+|[^0-9]|$)/.test(name) ? "board" : "pi5";
}
function netLayoutOf(cfg, st) {
  if (NET_LAYOUTS.includes(cfg.network_layout)) return cfg.network_layout;
  const name = stripAccents(`${(cfg.state_entity || "").split(".")[1] || ""} ${stHay(st)} ${cfg.name || ""}`.toLowerCase());
  if (NET_RACK_RE.test(name)) return "rack";
  if (NET_PI_RE.test(name)) return "raspberry";
  if (NET_MINIPC_RE.test(name)) return "mini_pc";
  if (NET_NAS_RE.test(name)) return "nas";
  if (NET_ROUTER_RE.test(name) || cfg.clients_entity || cfg.wan_entity || cfg.wifi_entity) return "router";
  if (NET_SWITCH_RE.test(name) || cfg.ports_entity || cfg.poe_entity || cfg.switch_ports) return "switch";
  if (cfg.bays || NET_DISKS.some((i) => cfg[`disk${i}_entity`])) return "nas";
  return "server";
}

// The ports drawn: the model chosen, or the smallest one that holds them all.
function netPortsOf(cfg) {
  const n = parseInt(cfg.switch_ports, 10);
  if (SWITCH_PORTS.includes(n)) return n;
  const total = parseFloat(cfg.ports_total);
  if (isFinite(total) && total > 0) return SWITCH_PORTS.find((p) => p >= total) || 32;
  return 8;
}

// The bays drawn: the number chosen, or enough for the disks given.
function netBaysOf(cfg) {
  const n = parseInt(cfg.bays, 10);
  if (NET_BAYS.includes(n)) return n;
  let last = 0;
  NET_DISKS.forEach((i) => { if (cfg[`disk${i}_entity`]) last = i; });
  return last <= 1 ? (last ? 1 : 2) : last === 2 ? 2 : last <= 4 ? 4 : 8;
}

function netRateBits(hass, entityId) {
  const st = numericEntity(hass, entityId);
  if (!st) return null;
  const unit = st.attributes.unit_of_measurement;
  return Math.max(0, Number(st.state)) * (NET_RATE_BITS[unit] || 1e6);
}

function netNumber(hass, v, digits) {
  try {
    return new Intl.NumberFormat(lang(hass), { maximumFractionDigits: digits }).format(v);
  } catch (e) {
    return String(Math.round(v));
  }
}

function netRateText(hass, bits) {
  const [div, unit] = bits >= 1e9 ? [1e9, "Gbit/s"] : bits >= 1e6 ? [1e6, "Mbit/s"] : bits >= 1e3 ? [1e3, "kbit/s"] : [1, "bit/s"];
  const v = bits / div;
  return keepTogether(`${netNumber(hass, v, v < 10 ? 1 : 0)} ${unit}`);
}

// A disk's entities: its own device's when the integration gives each disk
// one (Synology), else those named after it on the device (UGREEN, Unraid,
// Glances: "disk_1_...", "sda_...").
const NET_DISK_TOKEN_RE = /(?:^|_)(?:(?:disk|disque|drive|laufwerk|festplatte|disco|dysk|hdd|ssd|bay|baie|nvme)_?\d+|sd[a-z])(?=_|$)/;
function netDiskEntities(hass, entityId, anchorDevice) {
  const reg = hass.entities && hass.entities[entityId];
  if (reg && reg.device_id && reg.device_id !== anchorDevice) return siblingEntityIds(hass, entityId);
  const obj = entityId.split(".")[1] || "";
  const m = obj.match(NET_DISK_TOKEN_RE);
  if (!m) return [entityId];
  const stem = obj.slice(0, m.index + m[0].length);
  return Object.keys(hass.states).filter((id) => {
    const o = id.split(".")[1] || "";
    return o === stem || o.startsWith(`${stem}_`);
  });
}

const NET_SLEEP_NAME_RE = /sleep|standby|spin|hibernat|veille/;
const NET_FAIL_RE = /crash|fail|fault|degrad|broken|critical|abnormal|defect|missing|disabled|dsbl|invalid|wrong|dead/;
// A device's own state: UniFi's heartbeat_missed and adoption_failed, Omada's
// isolated and firmware mismatch.
const NET_STATE_ALERT_RE = /error|fail|heartbeat|isolated|mismatch|warning/;
const NET_WARN_RE = /warn|attention|caution|not_?initiali/;
// A disk's LED: failed, to watch, reading or writing, asleep or fine. Each
// integration says it its own way, so every entity of the disk is read.
function netDiskState(hass, entityId, anchorDevice) {
  const own = stateObj(hass, entityId);
  if (!own) return "empty";
  if (["unavailable", "unknown"].includes(String(own.state).toLowerCase())) return "unknown";
  // Unraid's slot with nothing in it.
  if (String(own.state).trim().toLowerCase() === "disk_np") return "empty";
  let fail = false, warn = false, busy = false, sleep = false;
  for (const id of netDiskEntities(hass, entityId, anchorDevice)) {
    const s = hass.states[id];
    if (!s) continue;
    const v = String(s.state).trim().toLowerCase();
    if (["unavailable", "unknown", ""].includes(v)) continue;
    const a = s.attributes || {};
    const obj = id.split(".")[1] || "";
    const dom = domainOf(id);
    if (a.spin_state === "standby" || a.standby === true || a.spinning === false) sleep = true;
    if (dom === "binary_sensor") {
      if (v !== "on") continue;
      if (NET_SLEEP_NAME_RE.test(obj)) sleep = true;
      else if (a.device_class === "problem") fail = true;
      else warn = true;
      continue;
    }
    if (dom !== "sensor") continue;
    if (NET_SLEEP_NAME_RE.test(obj)) {
      if (["on", "true", "yes", "1"].includes(v) || /sleep|standby|spun|hibernat|veille/.test(v)) sleep = true;
      continue;
    }
    const num = Number(s.state);
    if (Number.isFinite(num)) {
      // What a disk has read or written since it was new is no activity
      // (OMV's data_read, #143).
      const counter = ["total", "total_increasing"].includes(a.state_class);
      if (!counter && (a.device_class === "data_rate" || /iops|read|write|lecture|ecriture/.test(obj))) {
        if (num > 0) busy = true;
      } else if (/error|erreur|bad_?sector|reallocat/.test(obj) && num > 0) warn = true;
      continue;
    }
    if (/temp/.test(obj)) continue;
    // OMV's SMART verdicts (#143): GOOD, BAD_ATTRIBUTE_NOW, BAD_SECTOR,
    // BAD_STATUS; a bad attribute in the past is only to watch.
    if (/in_the_past/.test(v)) warn = true;
    else if (NET_FAIL_RE.test(v) || /^bad_/.test(v)) fail = true;
    else if (NET_WARN_RE.test(v)) warn = true;
  }
  return fail ? "fail" : warn ? "warn" : busy ? "busy" : sleep ? "sleep" : "ok";
}

// A robot: a vacuum, a mop or a mower. Home Assistant gives the first its
// vacuum entity and the last its lawn_mower entity, with the same few words
// (cleaning or mowing, docked, returning, paused, idle, error). The
// integrations say more in a status of their own, read here for what the
// drawing can show: the station emptying the bin or washing and drying the
// pads, rain keeping a mower home, its edge cut.
const ROBOT_LAYOUTS = ["vacuum", "mop", "combo", "mower", "stick", "floor_washer", "pool"];
const ROBOT_STATIONS = ["station", "box", "tower", "roborock", "dock", "base"];
// A rectangular station's front, as the brands make them (#69).
const ROBOT_BOX_COLORS = ["white", "black", "gold"];
// The tall station (#175): dark stone by default, or plain black or white.
const ROBOT_TOWER_COLORS = ["stone", "black", "white"];
// Roborock's Ultra dock (HACF #301), sold in white and in black.
const ROBOT_ROBOROCK_COLORS = ["white", "black"];
// How the vacuum itself is drawn: the usual one, or a white robot with a
// raised laser turret, as Xiaomi and Roborock's first ones (#175).
const ROBOT_STYLES = ["classic", "turret"];
// Where the station's water tanks are drawn: on its front, or as vials on the
// left of the drawing (#175).
const ROBOT_TANKS = ["station", "side"];
const ROBOT_ONLY_FIELDS = ["robot_style", "robot_tanks", "robot_layout", "robot_station", "robot_station_color", "robot_camera", "robot_shelter", "robot_shelter_style", "mower_style", "mower_color", "robot_shelter_color", "robot_floor", "robot_floor_color", "robot_controls", "away_threshold", "robot_status_entity", "robot_bin_entity",
  "shortcut_entities", "robot_water_entity", "robot_clean_mode_entity", "robot_clean_tank_entity", "robot_dirty_tank_entity", "robot_rain_entity", "robot_error_entity", "robot_winter", "robot_winter_entity",
  "robot_detergent_entity", "robot_lds_entity", "robot_drying_progress_entity", "robot_drying_left_entity", "robot_room_entity", "robot_task_entity", "washer_light"];
// A robot by its name, its maker's or its integration's. A robot cook is a
// cooker, so the word robot needs what it does.
const ROBOT_NAME_RE = /winbot|dolphin|sileno|tapo.?rv\d+|proscenic|hombot|ambrogio|tineco|aspirateur.?balai|floor.?one|ifloor|laveur.?de.?sol|floor.?washer|nass.?trocken|lavapavimenti|stick.?vac|cordless.?vac|akkusauger|stielsauger|roomba|braava|roborock|ecovacs|deebot|dreame|neato|eufy.?clean|robovac|xiaomi.?vacuum|conga|robot.?(vacuum|aspir|mop|laveur|mower|tondeuse)|robot.?(clean|sweep)|vacuum|aspirateur|saugroboter|staubsauger|wischroboter|aspiradora|aspirapolvere|robotstofzuiger|stofzuiger|dammsugare|st(o|\u00f8)vsuger|odkurzacz|vysavac|landroid|automower|mammotion|navimow|(^|[^a-z])luba([^a-z]|$)|lawn.?mower|(^|[^a-z])mower|tondeuse|m(a|ae|\u00e4)hroboter|robotmaaier|grasmaaier|cortac(e|\u00e9)sped|tosaerba|corta.?relva|robotgr(a|\u00e4)sklipp|robotgressklipp|robotpl(a|\u00e6)neklipp|kosiarka|sekacka|\u626b\u5730|\u5438\u5c18|\u62d6\u5730|\u5272\u8349|\u043f\u044b\u043b\u0435\u0441\u043e\u0441|\u0433\u0430\u0437\u043e\u043d\u043e\u043a\u043e\u0441/;
const ROBOT_MOWER_RE = /mow|m(a|ae|\u00e4)h|tondeuse|maaier|cortac|tosaerba|relva|klipp|kosiark|sekack|landroid|automower|worx|mammotion|navimow|(^|[^a-z])luba([^a-z]|$)|\u5272\u8349|\u0433\u0430\u0437\u043e\u043d\u043e\u043a\u043e\u0441/;
// A robot that vacuums and mops in the same cycle (#91), named as such.
const ROBOT_COMBO_RE = /combo|hybrid|2.?[ei]n.?1|saug.?(und.?)?wisch|aspirateur.?laveur|\u626b\u62d6/;
const ROBOT_MOP_RE = /(^|[^a-z])mop|braava|wisch|serpill|laveur|fregas|lavapavim|dweil|moppe|mopuj|mopov|\u62d6\u5730/;
// Home Assistant's own words, the same for a vacuum and a mower.
const ROBOT_STATES = { cleaning: "cleaning", mowing: "cleaning", docked: "charging", returning: "returning", paused: "paused", idle: "idle", error: "error" };
// A status that says all is well is not an error, whatever it is called.
// "No error" as the integrations say it, and as people write it in a
// template of their own (#57): in any of the card's languages.
const ROBOT_OK_RE = /^(no_?errors?|(\w+_)?no_\w*error|none|ok|normal|0|255|100|null|no_?fault|false|off|all_?good|aucune_erreur|pas_d_?erreurs?|sans_erreur|keine?_fehler|fehlerfrei|sin_error(es)?|ningun_error|nessun_errore|geen_fout(en)?|nenhum_erro|sem_erros?|inga_fel|inget_fel|ingen_feil|ingen_fejl|brak_b(l|\u0142)edow|zadna_chyba|bez_chyby?|\u043d\u0435\u0442_\u043e\u0448\u0438\u0431\u043e\u043a|\u0431\u0435\u0437_\u043e\u0448\u0438\u0431\u043e\u043a|\u65e0\u9519\u8bef|\u65e0\u6545\u969c|\u6b63\u5e38)$/;
const robotOkWord = (v) => ROBOT_OK_RE.test(stripAccents(String(v)).trim().toLowerCase().replace(/[\s.:'\u2019-]+/g, "_"));
// What a status says, first match wins: an error before anything else, then
// what the station does, then the way home, a pause, the work and the base.
const ROBOT_WORDS = [
  ["error", /error|fault|problem|stuck|trapped|escaped|jam|blocked|cliff|lifted|wheel_?susp|erreur|fehler/],
  // On its way back for anything, emptying or washing included (Dreame's
  // returning_to_wash, returning_auto_empty, returning_install_mop...).
  ["returning", /^returning_|heading_to/],
  ["empty", /water_?(shortage|empty|low|lack)|no_?water|lack_?of_?water|tank_?empty|manque_?d_?eau/],
  ["full", /bin_?full|(dust_?)?bin_?full|box_?full|full_?bin|bac_?plein/],
  ["emptying", /emptying|empty_?(dust|bin|box)|evac|auto_?empt|dust_?collect|collecting_?dust|vidage/],
  // On the way to the dock to wash its mop, it is still on its way (Dreame).
  ["returning", /go(ing)?_?to_?wash/],
  ["washing", /wash|mop_?clean|(clean(ing)?|rins(e|ing))_?(the_?)?(mop|pad)|self_?clean|station_?clean|lavage/],
  ["drying", /dry|sechage|trockn/],
  ["rain", /(^|_)rain|pluie|regen/],
  // A return paused halfway is paused (Sunseeker).
  ["paused", /pause/],
  ["returning", /return|back_?to|go(ing)?_?(home|back|to_?(dock|base|station))|homing|hm_?(usr|mid|post)?_?(dock|msn)|searching_?(base|dock|station)|retour/],
  ["edgecut", /edge_?cut|edgecut|border|bordure|kante/],
  ["cleaning", /clean|mow|vacuum|sweep|mop|zon|spot|segment|room|(^|_)run|work|leav|starting|edge/],
  // Charged and resting on its base: docked, not charging (#175).
  ["docked", /charg(ing|e)_?(completed?|finished|done|full)|fully_?charged|charge_terminee|(^|_)charged($|_)|aufgeladen|vollstandig_geladen/],
  ["charging", /charg|dock|base|home|station/],
  ["idle", /idle|ready|standby|stop|sleep|wait/],
];
// What a robot asks for without being stuck (#104).
const ROBOT_NOTICE_LABELS = { bag: "robot_bag_full", water: "robot_water_empty", dirty: "fw_dirty_full", battery: "robot_low_battery" };
const ROBOT_LABELS = {
  charging: "robot_charging", docked: "robot_docked", returning: "robot_returning", paused: "paused", idle: "robot_idle",
  error: "error", emptying: "robot_emptying", full: "robot_bin_full", washing: "robot_washing", drying: "robot_drying",
  empty: "robot_water_empty", rain: "robot_rain", edgecut: "robot_edgecut", winter: "robot_winter", unav: "ev_offline", off: "ac_off", away: "stick_away",
};
const ROBOT_WORK_LABELS = { vacuum: "robot_cleaning", mop: "robot_mopping", combo: "robot_cleaning", mower: "robot_mowing", stick: "robot_cleaning", floor_washer: "robot_cleaning", pool: "robot_cleaning" };
const ROBOT_COLORS = {
  charging: "#43a047", docked: "#43a047", emptying: "#43a047",
  cleaning: "#1e88e5", edgecut: "#1e88e5", returning: "#1e88e5", washing: "#1e88e5",
  paused: "#fb8c00", full: "#fb8c00", empty: "#fb8c00", drying: "#fb8c00",
  rain: "#5c6bc0", error: "#f44336", winter: "#4fa3d8",
  idle: "var(--disabled-text-color, #9e9e9e)", unav: "var(--disabled-text-color, #9e9e9e)", off: "var(--disabled-text-color, #9e9e9e)", away: "#1e88e5",
};

// The floors a vacuum or a mop can be drawn on. A mower has its lawn.
const ROBOT_FLOORS = ["rug", "tiles", "parquet", "smooth"];
// The shade of that floor, any with any (#175): its colour, whether its joints
// are drawn light on it, and the name it already has elsewhere on the card.
const ROBOT_FLOOR_COLORS = {
  white: ["#f3f4f5", 0, "color_white"], beige: ["#dfd0b4", 0, "color_beige"], grey: ["#a7adb3", 0, "color_grey"], anthracite: ["#50565c", 1, "cov_c_anthracite"],
  oak: ["#d6ae7b", 0, "stair_mat_oak"], walnut: ["#7d583b", 1, "stair_mat_walnut"], terracotta: ["#c0714f", 0, "cov_f_terracotta"],
  blue: ["#6f93b5", 0, "color_blue"], green: ["#83a084", 0, "color_green"], red: ["#a8484a", 1, "gas_c_red"],
};
// The robot's own controls, called on its entity (#49): Home Assistant names
// them differently for a vacuum and a mower, and each shows when it has
// something to do.
const ROBOT_SERVICES = {
  vacuum: { r_start: "start", r_pause: "pause", r_home: "return_to_base" },
  lawn_mower: { r_start: "start_mowing", r_pause: "pause", r_home: "dock" },
};
const ROBOT_AT_WORK = ["cleaning", "edgecut", "returning"];
const ROBOT_AT_BASE = ["charging", "docked", "emptying", "washing", "drying"];
function robotControls(hass, cfg, robot) {
  const services = ROBOT_SERVICES[domainOf(cfg.state_entity)];
  if (!cfg.robot_controls || !services || !robot || robot.mode === "unav") return [];
  const all = !!cfg.controls_always;
  const m = robot.mode;
  const out = [];
  if (all || !ROBOT_AT_WORK.includes(m) || m === "returning") out.push({ key: "r_start", icon: "mdi:play", label: t(hass, "start") });
  if (all || (ROBOT_AT_WORK.includes(m) && m !== "returning")) out.push({ key: "r_pause", icon: "mdi:pause", label: t(hass, "pause") });
  if (all || (!ROBOT_AT_BASE.includes(m) && m !== "returning")) out.push({ key: "r_home", icon: "mdi:home-import-outline", label: t(hass, "robot_go_home") });
  return out.map((a) => ({ ...a, entity: cfg.state_entity, service: services[a.key] }));
}

function robotWord(v) {
  const s = stripAccents(String(v === undefined || v === null ? "" : v)).trim().toLowerCase().replace(/[\s.:'\u2019-]+/g, "_");
  if (!s || ["unknown", "unavailable"].includes(s) || ROBOT_OK_RE.test(s)) return "";
  const hit = ROBOT_WORDS.find(([, re]) => re.test(s));
  return hit ? hit[0] : "";
}

// A stick vacuum on its wall dock, and a floor washer standing in its
// station, read from the plug the dock is on: above a few watts it charges,
// a little less and it rests charged, almost nothing and it is off its base,
// in use or badly seated. Off is the plug itself switched off. A floor
// washer's integration says more: in use, washing itself, a full dirty
// tank, an empty clean one, a tangled brush.
const ROBOT_STICK_RE = /dyson|balai|stick|cordless|sans.?fil|akkusauger|stielsauger|escoba|scopa|steelstofzuiger|skaftdammsugare|stavstovsuger|pionowy|tycovy/;
const ROBOT_WASHER_RE = /tineco|roborock.?f\d\d|(?:^|[^a-z])dyad|floor.?one|ifloor|laveur.?de.?sol|floor.?washer|wet.?dry|nass|lavapavimenti|fregona|vloerwasser|myci|\u6d17\u5730/;
const STICK_CHARGE_W = 5;
const STICK_AWAY_W = 1;
const STICK_AT_WORK = /^(in_operation|operating|working|cleaning|running|in_use)$/;
const STICK_SELF_CLEAN = /self.?clean|washing|auto.?clean/;
// Roborock's wet and dry vacuums (#193): "washing" is the floor being washed,
// "mop_washing" the vacuum washing itself in its station. The other words say
// nothing sure: shown as they are, on a machine at rest.
const FW_ROBOROCK = { washing: "cleaning", ready: "docked", charging: "charging", mop_washing: "washing", self_clean_cleaning: "washing", self_clean_deep_cleaning: "washing",
  self_clean_rinsing: "washing", self_clean_dehydrating: "drying", drying: "drying", ventilating: "drying", mop_washing_paused: "paused", fetch_failed: "unav" };
const FW_ROBOROCK_OTHER = ["fetching", "updating", "reserving", "dusting_mode", "combination"];
const isRoborock = (cfg, st) => /roborock|(^|[^a-z])dyad/.test(stripAccents(`${cfg.state_entity || ""} ${stHay(st)} ${cfg.name || ""}`).toLowerCase());
function roborockWasherWord(cfg, st) {
  const v = st ? String(st.state).trim().toLowerCase() : "", o = (st && st.attributes && st.attributes.options) || [];
  if (!FW_ROBOROCK[v] && !FW_ROBOROCK_OTHER.includes(v)) return "";
  // These words are common ones: only with the others beside, or by its name.
  if (!(Array.isArray(o) && o.includes("mop_washing")) && !isRoborock(cfg, st)) return "";
  return FW_ROBOROCK[v] || "idle";
}
// The light a floor washer throws on the floor: chosen, or the violet one of
// the Roborock F25.
const FW_LIGHTS = { purple: "#6f4df0", blue: "#2f8bff", green: "#35d07f", white: "#fff3c4" };
const washerLightOf = (cfg, st) => (Object.prototype.hasOwnProperty.call(FW_LIGHTS, cfg.washer_light) ? cfg.washer_light : cfg.washer_light === "none" ? "" : isRoborock(cfg, st) && /(^|[^a-z0-9])f25/.test(stripAccents(`${cfg.state_entity || ""} ${stHay(st)} ${cfg.name || ""}`).toLowerCase()) ? "purple" : "");
// Steam or not, from the vacuum's own mode.
const washerSteam = (hass, cfg) => { const m = cfg.robot_clean_mode_entity ? stateObj(hass, cfg.robot_clean_mode_entity) : null; return !!m && /steam|vapeur|vapou?r|dampf|(^|[^a-z])stoom|(^|[^a-z])anga|\u84b8\u6c7d|\u043f\u0430\u0440/.test(stripAccents(String(m.state)).toLowerCase()); };
// What goes wrong on a floor washer, in kinds that each have their drawing
// (#193): what it asks for first, then its brush, its heat, a part left out,
// its supply, and the rest.
const FW_FAULTS = [["brush", /entangl|tangled|emmel|(brush|roller|head|brosse|rouleau|burste|walze)\w*_(\w+_)?(block|jam|stuck|bloqu|blockiert)/], ["tank", /not_(installed|in_place)|missing|absent|manquant/], ["heat", /too_hot|temperature|overheat|surchauff|uberhitz/], ["power", /charging_contact|adapter|adaptateur|netzteil/]];
function washerFault(hass, cfg, st) {
  const id = cfg.robot_error_entity, e = id ? stateObj(hass, id) : null;
  if (!e) return "";
  const n = robotEntityNotice(hass, id);
  if (n === "battery") { const b = robotBattery(hass, cfg, st); return b !== null && b >= 30 ? "" : "battery"; }
  if (n === "water" || n === "dirty") return n;
  if (!robotRaised(hass, id, /./)) return "";
  const v = stripAccents(String(e.state)).trim().toLowerCase().replace(/[^a-z0-9]+/g, "_"), hit = FW_FAULTS.find(([, re]) => re.test(v));
  // "Clean tank empty" names no water (#193).
  if (/clean\w*tank\w*_empty|^empty_clean\w*tank/.test(v)) return "water";
  return hit ? hit[0] : "other";
}
// Its mode with that fault: a tank to see to, an error, or the work going on
// with its battery low.
const washerFaultMode = (f, mode) => (f === "dirty" ? "full" : f === "water" ? "empty" : !f || f === "battery" ? mode : "error");
// In use, whatever it complains about.
const washerInUse = (cfg, st) => roborockWasherWord(cfg, st) === "cleaning" || (!!st && !roborockWasherWord(cfg, st) && STICK_AT_WORK.test(stripAccents(String(st.state)).trim().toLowerCase().replace(/\s+/g, "_")));
function stickModeOf(hass, cfg, st, layout) {
  const raw = st ? stripAccents(String(st.state)).trim().toLowerCase() : "";
  const plug = ["switch", "input_boolean"].includes(domainOf(cfg.state_entity));
  if (plug && ["off", "false"].includes(raw)) return "off";
  // The plug as the card's switch, the state being its power or the
  // integration: switched off, the dock is off, not the vacuum away from it.
  for (const id of [cfg.toggle_entity, cfg.plug_entity]) {
    const ps = id && ["switch", "input_boolean"].includes(domainOf(id)) ? stateObj(hass, id) : null;
    if (ps && ["off", "false"].includes(String(ps.state).toLowerCase())) return "off";
  }
  let mode = layout === "floor_washer" ? roborockWasherWord(cfg, st) : "";
  if (["cleaning", "paused", "idle", "unav", "drying"].includes(mode)) return mode === "unav" ? mode : washerFaultMode(washerFault(hass, cfg, st), mode);
  if (mode) { /* on its base: what it asks for, below */ }
  else if (st && !plug && STICK_SELF_CLEAN.test(raw)) mode = "washing";
  // In use, a floor washer is drawn washing the floor (#193).
  else if (st && !plug && STICK_AT_WORK.test(raw.replace(/\s+/g, "_"))) mode = layout === "floor_washer" ? "cleaning" : "away";
  const w = cfg.power_entity ? wattsOf(hass, cfg.power_entity) : null;
  if (!mode && w !== null) {
    const th = parseFloat(cfg.power_on_threshold);
    const away = parseFloat(cfg.away_threshold);
    if (w > (isFinite(th) && th >= 0 ? th : STICK_CHARGE_W)) mode = "charging";
    else if (w <= (isFinite(away) && away >= 0 ? away : STICK_AWAY_W)) mode = "away";
    else mode = "docked";
  }
  if (!mode) {
    if (plug && ["on", "true"].includes(raw)) mode = "docked";
    else if (st && ["idle", "docked", "charging", "standby"].includes(raw)) mode = raw === "charging" ? "charging" : "docked";
    else {
      mode = robotModeOf(hass, cfg, st, layout);
      return mode === "idle" ? "docked" : mode;
    }
  }
  if (["docked", "charging", "washing"].includes(mode) || (mode === "cleaning" && layout === "floor_washer")) {
    const fm = layout === "floor_washer" ? washerFaultMode(washerFault(hass, cfg, st), mode) : mode;
    if (fm !== mode || mode === "cleaning") return fm;
    if (layout !== "floor_washer" && cfg.robot_error_entity && robotRaised(hass, cfg.robot_error_entity, /./)) return "error";
    if (mode !== "washing" && cfg.robot_bin_entity && robotRaised(hass, cfg.robot_bin_entity, /full|plein|voll/)) return "full";
    if (mode !== "washing" && cfg.robot_water_entity) {
      const wa = numericEntity(hass, cfg.robot_water_entity);
      if (wa ? Number(wa.state) <= 5 : robotRaised(hass, cfg.robot_water_entity, /empty|low|short|lack|vide/)) return "empty";
    }
  }
  return mode;
}

function haptic(kind) {
  try {
    if (typeof window !== "undefined" && window.dispatchEvent) window.dispatchEvent(new CustomEvent("haptic", { detail: kind }));
  } catch (e) { /* no window to tell */ }
}

function robotLayoutOf(cfg, st) {
  if (ROBOT_LAYOUTS.includes(cfg.robot_layout)) return cfg.robot_layout;
  if (domainOf(cfg.state_entity) === "lawn_mower") return "mower";
  const name = stripAccents(`${(cfg.state_entity || "").split(".")[1] || ""} ${stHay(st)} ${cfg.name || ""}`.toLowerCase());
  if (ROBOT_POOL_RE.test(name)) return "pool";
  if (ROBOT_MOWER_RE.test(name)) return "mower";
  if (ROBOT_WASHER_RE.test(name)) return "floor_washer";
  if (ROBOT_STICK_RE.test(name)) return "stick";
  if (ROBOT_COMBO_RE.test(name)) return "combo";
  if (ROBOT_MOP_RE.test(name)) return "mop";
  return "vacuum";
}

// The station's dust bag full (#104): the integrations word it in their
// error or their status, in a key or in a sentence, never in the same way.
// The robot works on and the station overflows; the robot's own bin full
// stays what it was. Dreame's bin_full is worded "the dust collection bag is
// full" (Staubsaugerbeutel, "or the duct is blocked" in French): the robot's
// bin, not the station's bag. Not full, missing, emptying and the water
// tanks are not a full bag either.
const ROBOT_BAG_RE = /dust_?bag_?(is_)?full|dustbag_?(\w+_)?full|replace_(the_)?dust_?bag|(^|_)bag_(is_)?full|(^|_)sac(_a_poussiere)?_(est_)?plein|staubbeutel_(ist_)?voll|sacchetto(_\w+)?_pieno|bolsa(_\w+)?_llena|stofzak(_\w+)?_vol($|_)|saco(_\w+)?_cheio|dammpasen(_ar)?_full|st(o|\u00f8)vposen(_er)?_ful|worek(_\w+)?_pe(l|\u0142)ny|sacek(_\w+)?_plny|tele_a_porzsak|porzsak(_\w+)?_tele|\u043c\u0435\u0448\u043e\u043a(_\w+)?_\u043f\u043e\u043b\u043e\u043d|\u5c18\u888b\u5df2\u6ee1|\u96c6\u5c18\u888b\u5df2\u6ee1/;
const ROBOT_BAG_NOT_RE = /collection_bag|ou_le_conduit|(^|_)(not|pas|nicht|kein|non|no|niet|ikke|inte|nie|ne)_(\w+_)?(full|plein|voll|pieno|llena|vol|cheio|ful|pelny|pe\u0142ny|plny)/;
const ROBOT_BAG_ATTRS = ["description", "message", "error", "error_message", "last_error_message", "status"];
// The other things a robot asks for without being stuck (#104): its water
// tank empty, the station's dirty water full, its battery low. Worded in a
// key, a code's description or a sentence, in any language. A dirty tank is
// never the clean one, and a water box missing or a battery fault are faults.
const ROBOT_DIRTY_WORD_RE = /dirty|waste|sewage|used_water|(^|_)(sale|sales|usee|usees)($|_)|schmutz|abwasser|vuil|sporc|sucia|sujo|suja|smuts|skitt|snavs|brudn|spinav|szenny|\u0433\u0440\u044f\u0437\u043d|\u6c61/;
const ROBOT_FULL_WORD_RE = /(^|_)(full|plein|pleine|voll|pieno|piena|lleno|llena|vol|cheio|cheia|fuld|pelny|pe\u0142ny|plny|plna|tele|hoare)($|_)|\u043f\u043e\u043b\u043e\u043d|\u5df2?\u6ee1/;
const ROBOT_WATER_WORD_RE = /water|wasser|(^|_)(d_)?eau($|_)|(^|_)(agua|acqua|agu|vand|vann|vatten|wody|woda|vody|voda|viz|v\u00edz)|vandtank|vanntank|vattentank|viztartaly|\u0432\u043e\u0434|\u6c34/;
const ROBOT_EMPTY_WORD_RE = /(^|_)(empty|vide|leer|vacio|vuoto|hoare|leeg|tom|tomt|pusty|pusta|prazdna|prazdny|ures|vazio|vazia)($|_)|insufficient|(^|_)lack|manque|shortage|(^|_)(low|no|kein|pas_d|sans)_(\w+_)?(water|wasser|eau|agua|acqua)($|_)|(water|wasser|eau)_(low|bas|niedrig|insuffisant)|\u043f\u0443\u0441\u0442|\u7f3a\u6c34|\u5df2\u7a7a/;
const ROBOT_NOT_RE = /emptying|(^|_)(not|pas|nicht|kein|non|no|niet|ikke|inte|nie|ne)_(\w+_)?(full|plein|voll|pieno|llena|lleno|vol|cheio|ful|fuld|pelny|pe\u0142ny|plny|empty|vide|leer|vuoto|vacio|leeg|tom)($|_)|missing|not_installed|absent|(^|_)install/;
const ROBOT_BATT_RE = /low_?(power|battery|batt)|battery_(is_)?(low|weak|under|below)|batt_low|batterie_(est_)?(faible|basse|presque_vide|vide)|niveau_de_batterie_(bas|faible)|akku(stand)?_(ist_)?(schwach|leer|fast_leer|niedrig)|niedriger_akku|bateria_(baja|agotada|fraca|baixa|descargada)|batteria_(scarica|bassa|quasi_scarica)|batterij_(bijna_leeg|laag|leeg)|lage_batterij|(lagt|lavt|lav)_batteri|batteri(et)?_(lavt|lagt|svagt|lav)|niski_poziom_baterii|(slaba|vybita)_bater|alacsony_(akku|toltottseg)|\u043d\u0438\u0437\u043a\w*_\u0437\u0430\u0440\u044f\u0434|\u0440\u0430\u0437\u0440\u044f\u0436|\u7535\u91cf(\u4f4e|\u4e0d\u8db3)|\u7535\u6c60\u7535\u91cf\u4f4e/;
const ROBOT_BATT_NOT_RE = /battery_(error|fault|abnormal|temperature)|batterie_(defectueuse|en_erreur)|not_low/;
function robotNoticeWord(v) {
  const s = stripAccents(String(v === undefined || v === null ? "" : v)).trim().toLowerCase().replace(/[\s.,;:!'\u2019()/-]+/g, "_");
  if (!s) return "";
  if (ROBOT_BAG_RE.test(s) && !ROBOT_BAG_NOT_RE.test(s)) return "bag";
  if (ROBOT_DIRTY_WORD_RE.test(s) && ROBOT_FULL_WORD_RE.test(s) && !ROBOT_NOT_RE.test(s)) return "dirty";
  if (!ROBOT_DIRTY_WORD_RE.test(s) && ROBOT_WATER_WORD_RE.test(s) && ROBOT_EMPTY_WORD_RE.test(s) && !ROBOT_NOT_RE.test(s)) return "water";
  if (ROBOT_BATT_RE.test(s) && !ROBOT_BATT_NOT_RE.test(s)) return "battery";
  return "";
}
// An entity, or the robot itself, that asks for something: its state, or
// the sentence an integration puts beside a code (Ecovacs' description).
function robotEntityNotice(hass, entityId, s) {
  const st = s || (entityId ? stateObj(hass, entityId) : null);
  if (!st) return "";
  const n = robotNoticeWord(st.state);
  if (n) return n;
  const a = st.attributes || {};
  for (const k of ROBOT_BAG_ATTRS) {
    const w = typeof a[k] === "string" ? robotNoticeWord(a[k]) : "";
    if (w) return w;
  }
  return "";
}
function robotEntityBag(hass, entityId, s) {
  return robotEntityNotice(hass, entityId, s) === "bag";
}
// What the robot asks for, the bag first: from its error, its status, its
// bin entity, then its own state's attributes. A level the card can read
// says better: a battery back above 30 %, a tank that says otherwise, and
// the stale word is dropped (#104).
function robotNoticeOf(hass, cfg, st) {
  let n = "";
  for (const id of [cfg.robot_error_entity, cfg.robot_status_entity, cfg.robot_bin_entity]) {
    n = id ? robotEntityNotice(hass, id) : "";
    if (n) break;
  }
  if (!n) n = robotEntityNotice(hass, null, st);
  if (n === "battery") {
    const b = robotBattery(hass, cfg, st);
    if (b !== null && b >= 30) return "";
  } else if (n === "water" || n === "dirty") {
    const tk = robotTank(hass, n === "water" ? cfg.robot_clean_tank_entity : cfg.robot_dirty_tank_entity);
    if (tk && (tk.pct !== null ? (n === "water" ? tk.pct > 15 : tk.pct < 85) : tk.raised === false)) return "";
  }
  return n;
}

// An entity that raises something: a binary sensor on, a sensor that says
// so. A number is read by whoever asked.
function robotRaised(hass, entityId, re) {
  const s = stateObj(hass, entityId);
  if (!s) return false;
  const v = stripAccents(String(s.state)).trim().toLowerCase();
  if (["unknown", "unavailable", ""].includes(v) || robotOkWord(v)) return false;
  if (["on", "true", "1", "yes"].includes(v)) return true;
  return !!re && re.test(v);
}

// Where the robot is and what it does, from its own state first, then from
// its status, then from the entities that raise something: an error, a full
// bin, an empty tank, rain on a mower's lawn.
function robotModeOf(hass, cfg, st, layout) {
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  if (!st || ["unavailable", "unknown", ""].includes(raw)) {
    if (!cfg.robot_status_entity || !entityUsable(hass, cfg.robot_status_entity)) return "unav";
  }
  let mode = ROBOT_STATES[raw] || robotWord(raw) || "";
  const statusSt = cfg.robot_status_entity ? stateObj(hass, cfg.robot_status_entity) : null;
  const statusText = statusSt ? statusSt.state : st && st.attributes ? st.attributes.status : "";
  // A full bag worded "full or the vents are blocked" is not an error, nor
  // an empty tank or a low battery (#104).
  const detail = robotNoticeWord(statusText) ? "" : robotWord(statusText);
  if (!mode) mode = detail || "idle";
  const edge = mode === "edgecut" || detail === "edgecut";
  if (mode === "edgecut") mode = "cleaning";
  if (detail === "error") mode = "error";
  else if (mode !== "error") {
    if (["emptying", "washing", "drying"].includes(detail)) mode = detail;
    else if (detail === "returning" && ["cleaning", "idle"].includes(mode)) mode = "returning";
    // Charged on its base, as Dreame's state says it (#175).
    else if (detail === "docked" && ["charging", "idle"].includes(mode)) mode = "docked";
    else if (edge && mode === "cleaning" && layout === "mower") mode = "edgecut";
    else if (["full", "empty", "rain"].includes(detail) && ["charging", "docked", "idle", "paused"].includes(mode)) mode = detail;
  }
  if (mode === "rain" && layout !== "mower") mode = "charging";
  const errorNotice = !!cfg.robot_error_entity && !!robotEntityNotice(hass, cfg.robot_error_entity);
  if (mode !== "error" && cfg.robot_error_entity && !errorNotice && robotRaised(hass, cfg.robot_error_entity, /./)) mode = "error";
  // In error for its full bag or its water alone (#104), the robot is at its
  // station; for its low battery, it waits where it stopped. Said on its
  // own: the robot is not stuck.
  else if (mode === "error" && detail !== "error" && !(cfg.robot_error_entity && !errorNotice && robotRaised(hass, cfg.robot_error_entity, /./))) {
    const n = robotNoticeOf(hass, cfg, st);
    if (n) mode = n === "battery" ? "idle" : "charging";
  }
  const atRest = ["charging", "docked", "idle", "paused"].includes(mode);
  if (atRest && layout === "mower" && cfg.robot_rain_entity && robotRaised(hass, cfg.robot_rain_entity, /rain|pluie|regen|delay/)) mode = "rain";
  if (atRest && cfg.robot_bin_entity && !robotEntityBag(hass, cfg.robot_bin_entity) && robotRaised(hass, cfg.robot_bin_entity, /full|plein|voll/)) mode = "full";
  if (atRest && cfg.robot_water_entity) {
    const w = numericEntity(hass, cfg.robot_water_entity);
    // Roborock and Xiaomi say the box is attached: on is all is well.
    const wst = stateObj(hass, cfg.robot_water_entity);
    const attached = !!wst && ["connectivity", "plug", "presence"].includes((wst.attributes || {}).device_class);
    const low = attached ? String(wst.state).toLowerCase() === "off"
      : w ? Number(w.state) <= 5 : robotRaised(hass, cfg.robot_water_entity, /empty|low|short|lack|vide/);
    if (low) mode = "empty";
  }
  return mode;
}

// A mower put away for the winter (#80): ticked in the card, or switched on
// from any on and off entity, an input_boolean or a date-driven automation.
function robotWinter(hass, cfg) {
  return cfg.robot_winter === true || (!!cfg.robot_winter_entity && robotRaised(hass, cfg.robot_winter_entity, /winter|hiver/));
}

// The printers drawn after real ones (#93): chosen, or from the model's name.
const PRINTER_STYLES = ["bambu_x", "elegoo_c", "bambu_a", "elegoo_n"];
function printerStyleOf(cfg, st) {
  if (PRINTER_STYLES.includes(cfg.printer_style)) return cfg.printer_style;
  if (cfg.printer_style === "classic") return "";
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  const style = /(^|[._\s-])a1([._\s-]|$)|a1.?mini/.test(hay) ? "bambu_a"
    : /bambu|(^|[._\s-])(p1s|p1p|p2s|x1|x1c|x1e|x1.?carbon|h2d|h2s)([._\s-]|$)/.test(hay) ? "bambu_x"
    : /centauri/.test(hay) ? "elegoo_c"
    : /neptune/.test(hay) ? "elegoo_n" : "";
  // A layout set by hand wins over a guess that contradicts it.
  const open = style === "bambu_a" || style === "elegoo_n";
  if (style && ((cfg.printer_layout === "open" && !open) || (cfg.printer_layout === "enclosed" && open))) return "";
  return style;
}
// A filament box beside a printer (#93): one entity per spool. Bambu Lab keeps
// color, empty and active in attributes, Spoolman its filament_color_hex.
function spoolColorOf(a) {
  const c = String(a.color ?? a.filament_color_hex ?? a.color_hex ?? a.hex_color ?? "").trim();
  const m = /^#?([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(c);
  return m ? `#${m[1]}` : "#9e9e9e";
}
function printerAmsOf(hass, cfg) {
  const entries = entityEntries(cfg.ams_entities, 4);
  if (!entries.length) return null;
  // Unplugged (Elegoo's Canvas Connected off): the printer feeds its own spool.
  const link = cfg.ams_connected_entity ? stateObj(hass, cfg.ams_connected_entity) : null;
  if (link && ["off", "disconnected", "false"].includes(String(link.state).toLowerCase())) return null;
  // The active spool by number (Elegoo's Active Tray ID, 0 for the first).
  const act = cfg.ams_active_entity ? stateObj(hass, cfg.ams_active_entity) : null;
  const actIdx = act && /^\d+$/.test(String(act.state).trim()) ? Number(act.state) : -1;
  const slots = entries.map((e, i) => {
    const st = stateObj(hass, e.entity);
    const a = (st && st.attributes) || {};
    const raw = st ? String(st.state).trim().toLowerCase() : "";
    const empty = !st || a.empty === true || ["empty", "none", "unknown", "unavailable", ""].includes(raw);
    // Elegoo's CANVAS gives each tray a sensor whose state is its colour.
    const color = /^#?[0-9a-f]{6}([0-9a-f]{2})?$/i.test(raw) ? spoolColorOf({ color: raw }) : spoolColorOf(a);
    return { entity: e.entity, empty, color: empty ? "" : color, on: !empty && (a.active === true || a.in_use === true || i === actIdx) };
  });
  return { slots, pos: cfg.ams_position === "top" ? "top" : "side", active: slots.find((x) => x.on) || null, drying: !!cfg.ams_drying_entity && robotRaised(hass, cfg.ams_drying_entity, /dry|sech/) };
}

// What a robot that does both is set to do (#91): Dreame's cleaning_mode says
// sweeping, mopping, both, or mopping after sweeping; a mop intensity set to
// off means it only vacuums. Null when nothing says it: both, then.
function robotCleanModeOf(hass, cfg) {
  const id = cfg.robot_clean_mode_entity;
  const st = id ? stateObj(hass, id) : null;
  if (!st || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return null;
  const v = stripAccents(String(st.state)).trim().toLowerCase();
  if (/mop|water|wisch|serpill/.test(id) && !/mode/.test(id)) return ["off", "none", "no_water", "dry"].includes(v) ? "vacuum" : "both";
  if (/(sweep|vacuum|aspir|saug|vac)\w*[\s_+&-]*(and|et|und|then|puis|after|plus|\+|&)?[\s_+&-]*(mop|lav|wisch)|(mop|lav|wisch)\w*[\s_+&-]*(and|et|und|then|puis|after|apres|nach|\+|&)[\s_+&-]*(sweep|vacuum|aspir|saug)|both|combo/.test(v)) return "both";
  if (/mop|lavage|laver|wisch|serpill|fregar/.test(v)) return "mop";
  if (/sweep|vacuum|aspir|saug|^dry/.test(v)) return "vacuum";
  return null;
}

// The tank's level, when a number says it.
function robotWaterPct(hass, cfg) {
  const w = cfg.robot_water_entity ? numericEntity(hass, cfg.robot_water_entity) : null;
  return w ? Math.max(0, Math.min(100, Number(w.state))) : null;
}

// A station tank, clean or dirty water (#69): its level when a number says
// it, or whether its sensor is raised (the clean one empty, the dirty one
// full). Null when nothing says it.
function robotTank(hass, id) {
  if (!id) return null;
  const n = numericEntity(hass, id);
  if (n) return { pct: Math.max(0, Math.min(100, Number(n.state))), raised: null };
  const s = stateObj(hass, id);
  if (!s || ["unknown", "unavailable"].includes(String(s.state))) return null;
  // Taken out, or "not installed or full" (Dreame, #175): worth a look, in the
  // sensor's own words.
  const out = /(^|_)not_?(installed|available|present|attached)|missing|removed|absent/.test(stripAccents(String(s.state)).trim().toLowerCase().replace(/[\s-]+/g, "_"));
  return { pct: null, raised: out || robotRaised(hass, id, /empty|low|short|lack|vide|leer|full|plein|voll/), out };
}

// The job in hand, in the integration's words (#175): Dreame's task type.
const ROBOT_NO_TASK = ["unknown", "unavailable", "none", "idle", ""];
// The harder ones, that light the two ends of the robot's strip.
const ROBOT_BOOST_RE = /boost|intensi|pressuri[sz]ed|increased_drum|turbo/;
function robotTask(hass, cfg) {
  const s = cfg.robot_task_entity ? stateObj(hass, cfg.robot_task_entity) : null;
  return s && !ROBOT_NO_TASK.includes(String(s.state).trim().toLowerCase()) ? s : null;
}

function robotBattery(hass, cfg, st) {
  const b = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : null;
  if (b !== null) return b;
  const a = st && st.attributes ? Number(st.attributes.battery_level) : NaN;
  return Number.isFinite(a) ? a : null;
}

function robotBatteryIcon(pct, charging) {
  const step = Math.max(1, Math.min(10, Math.round(pct / 10)));
  if (charging) return step >= 10 ? "mdi:battery-charging-100" : `mdi:battery-charging-${step * 10}`;
  return step >= 10 ? "mdi:battery" : `mdi:battery-${step * 10}`;
}

// A pool pump: a sand filter with its multiport valve and its gauge, the pump
// and its strainer, and the pool the water goes back to. It filters or it
// rests, and sometimes it backwashes the filter into the drain or runs to
// keep the pipes from freezing. A chlorine dosing pump is an option: its tank
// and its long tube only show when one is given.
const POOL_ONLY_FIELDS = ["water_temperature_entity", "air_temperature_entity", "ph_entity", "redox_entity", "pool_layout", "shower_entity", "spot_count", "spot_random", "cover_submerged", "pool_heat_pump_entity", "pool_heat_pump_side", "ph_target_entity", "redox_target_entity",
  "filtration_time_entity", "pressure_entity", "pressure_alert", "pool_mode_entity", "chlorine_pump_entity",
  "chlorine_level_entity", "backwash_entity", "frost_entity", "pool_alert_entity"];
// A garden pond's pump, its fountain or its waterfall (HACF #264): a water
// pump, not a pet fountain nor a pool.
const POND_NAME_RE = /(^|[^a-z])pond|bassin.?(de.?)?jardin|(^|[^a-z])bassin(?!.*(pisc|pool))|teich|estanque|laghetto|vijver|(garden|jardin|garten|giardino|tuin).?(fountain|fontaine|brunnen|fuente|fontana|fontein)|(fountain|fontaine|brunnen|fuente|fontana|fontein).?(de.?|du.?|of.?the.?)?(garden|jardin|garten|giardino|tuin|bassin|pond)|springbrunnen|(^|[^a-z])cascade|waterfall|wasserfall|bachlauf|oase.?aquarius|heissner|pontec/;
const POOL_NAME_RE = /pool.?pump|swimming.?pool|(^|[^a-z])pool([^a-z]|$)|piscine|pompe.?(de.?)?piscine|oklyn|neopool|iopool|flipr|hayward|pentair|filter.?pump|(^|[^a-z])(exo|intex)([^a-z]|$)|poolstation|(^|[^a-z])pisc|schwimmbad|poolpumpe|filterpumpe|bomba.?de.?(piscina|filtra)|piscina|pompa.?(piscina|filtraz)|zwembad|zwempomp|bassengpump|poolpump|pompa.?basen|basen|baz(e|\u00e9)n|\u6cf3\u6c60|\u0431\u0430\u0441\u0441\u0435\u0439\u043d/;
const POOL_OFF_STATES = ["off", "false", "0", "stopped", "stop", "idle", "standby", "closed", "sleep", "sleeping", "paused", "disabled", "not_running", "inactive"];
// What a pump's state or status says, first match wins.
const POOL_WORDS = [
  ["error", /error|fault|alarm|defaut|failure|blocked|dry.?run|overload|panne|fehler/],
  ["backwash", /backwash|back.?wash|contre.?lavage|ruckspul|r\u00fcckspul|contralavado|controlavaggio|terugspoel/],
  ["frost", /frost|freez|gel|antigel|hors.?gel|frostschutz|antihielo|antigelo|vorst|^fp_mode$/],
  ["off", /^(off|stop(ped)?|idle|standby|arret|aus|apagad|spento|uit|false|0|sleep(ing)?|paused|disabled|not_running|inactive)$/],
  ["running", /^(on|true|1|running|run|filtering|filtration|filtrage|marche|en.?marche|ein|an|encendid|acceso|aan|boost|eco|manual|manuel)$/],
];
const POOL_LABELS = { off: "ac_off", running: "pool_filtering", chlorinating: "pool_chlorinating", backwash: "pool_backwash",
  frost: "pool_frost", error: "error", unav: "ev_offline", winter: "robot_winter" };
const POOL_COLORS = {
  off: "var(--disabled-text-color, #9e9e9e)", running: "#1e88e5", chlorinating: "#7cb342", backwash: "#8d6e63",
  frost: "#03a9f4", error: "#f44336", unav: "var(--disabled-text-color, #9e9e9e)", winter: "#4fa3d8",
};
// A pump draws hundreds of watts: below this one it is off.
const POOL_POWER_W = 50;
// The gauge reads up to 2.5 bar; a filter that needs washing is past 1.5.
const POOL_GAUGE_MAX_BAR = 2.5;
const POOL_PRESSURE_ALERT = 1.8;

// A pressure in bar, whichever unit Home Assistant shows it in.
function poolPressureBar(hass, entityId) {
  const v = numericState(hass, entityId);
  if (v === null) return null;
  const u = unitOf(hass, entityId).toLowerCase();
  return u === "psi" ? v / 14.5038 : u === "kpa" ? v / 100 : u === "mbar" || u === "hpa" ? v / 1000 : v;
}

function poolWord(v) {
  const s = stripAccents(String(v === undefined || v === null ? "" : v)).trim().toLowerCase();
  if (!s || ["unknown", "unavailable"].includes(s)) return "";
  const hit = POOL_WORDS.find(([, re]) => re.test(s));
  return hit ? hit[0] : "";
}

// An entity that says yes: on, true, a word that says so, a number above 0.
function poolOn(hass, entityId) {
  const s = stateObj(hass, entityId);
  if (!s) return false;
  const v = String(s.state).trim().toLowerCase();
  if (["on", "true", "1", "yes", "open", "running", "active"].includes(v)) return true;
  const n = Number(v);
  return Number.isFinite(n) && n > 0;
}

// The pool's heat pump (HACF #237): a switch, or a climate entity on when
// its mode is not off, running unless it says it is idle.
function poolHeatPumpOf(hass, entityId) {
  const s = stateObj(hass, entityId);
  if (!s) return { on: false, run: false };
  if (domainOf(entityId) === "climate") {
    const on = !["off", "unavailable", "unknown"].includes(String(s.state).toLowerCase());
    const act = String((s.attributes || {}).hvac_action || "").toLowerCase();
    return { on, run: on && !["idle", "off"].includes(act) };
  }
  const on = poolOn(hass, entityId);
  return { on, run: on };
}

// The pool's cover (HACF #217): how far it is closed, 0 to 100, and whether
// it is moving. A cover gives its position (100 is open in Home Assistant);
// without one, open or closed; a binary sensor is on when open.
function poolCoverOf(hass, cfg) {
  const s = cfg.cover_entity ? stateObj(hass, cfg.cover_entity) : null;
  if (!s) return null;
  const v = String(s.state).trim().toLowerCase();
  const moving = v === "opening" || v === "closing" ? v : null;
  const p = numberOrNull((s.attributes || {}).current_position);
  if (p !== null) return { pos: Math.max(0, Math.min(100, 100 - p)), moving };
  if (domainOf(cfg.cover_entity) === "sensor" || domainOf(cfg.cover_entity) === "number" || domainOf(cfg.cover_entity) === "input_number") {
    const n = numberOrNull(s.state);
    if (n !== null) return { pos: Math.max(0, Math.min(100, 100 - n)), moving };
  }
  const open = ["open", "on", "true", "opening"].includes(v);
  return { pos: open ? 0 : 100, moving };
}
// The spots' light: their colour when the light has one, white otherwise,
// shifting colours when its effect says so.
function poolSpotLight(hass, cfg) {
  const s = cfg.light_entity ? stateObj(hass, cfg.light_entity) : null;
  const a = (s && s.attributes) || {};
  // Colour-changing spots asked for in the card (HACF #224), whatever the light says.
  if (cfg.spot_random === true) return "random";
  if (/random|rainbow|cycle|multi|party|disco|aleat|zufall|arc.?en.?ciel|regenbogen/i.test(String(a.effect || ""))) return "random";
  const rgb = Array.isArray(a.rgb_color) && a.rgb_color.length === 3 ? a.rgb_color.map(Number) : null;
  if (rgb && rgb.every((n) => Number.isFinite(n)) && !(rgb[0] > 235 && rgb[1] > 235 && rgb[2] > 235)) return `rgb(${rgb.map((n) => Math.round(n)).join(",")})`;
  return "#fff3c4";
}
// The ranges a pool's water is in: pH 7.0 to 7.6, RedOx 650 to 750 mV.
const POOL_PH_RANGE = [7.0, 7.6];
const POOL_REDOX_RANGE = [650, 750];

// An appliance put away for the winter (a pool, a spa, the garden watering,
// a grill under its cover; dosing-tank-card #3, like the mower's #80):
// ticked in the card, or switched on from an on and off entity.
function seasonWinter(hass, cfg) {
  // robot_winter is what the editor wrote here before 5.1.1 (HACF #224).
  if (cfg.winter === true || cfg.robot_winter === true) return true;
  if (!cfg.winter_entity) return false;
  // Inverted (HACF #224): an entity that is on during the season, so off
  // means put away. Unknown or unavailable stays out of winter either way.
  if (cfg.winter_invert === true) {
    const s = stateObj(hass, cfg.winter_entity);
    if (!s || ["unknown", "unavailable", ""].includes(String(s.state).trim().toLowerCase())) return false;
    return !robotRaised(hass, cfg.winter_entity, /winter|hiver|season|saison/);
  }
  return robotRaised(hass, cfg.winter_entity, /winter|hiver/);
}
const poolWinter = seasonWinter;
// The types that can be put away for the winter, beside the robots.
const WINTER_TYPES = ["pool_pump", "irrigation", "spa", "pellet_grill"];
// What the pump does, from its own state, then from what raises something.
function poolModeOf(hass, cfg, st, watts) {
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  let mode = "";
  const plug = ["switch", "input_boolean"].includes(domainOf(cfg.state_entity));
  if (st && plug && watts !== null && !["unavailable", "unknown", ""].includes(raw)) {
    // A pump on a plug: the switch says it may run, the meter that it does.
    const th = parseFloat(cfg.power_on_threshold);
    mode = raw === "off" ? "off" : watts > (isFinite(th) ? th : POOL_POWER_W) ? "running" : "off";
  } else if (st && !["unavailable", "unknown", ""].includes(raw)) {
    mode = poolWord(raw);
    // A pump's mode (auto, a schedule) does not say whether it runs: its
    // meter does, when there is one.
    const isMode = ["select", "input_select"].includes(domainOf(cfg.state_entity));
    if (!mode && isMode) {
      const th = parseFloat(cfg.power_on_threshold);
      mode = watts !== null && watts > (isFinite(th) ? th : POOL_POWER_W) ? "running" : "off";
    }
    if (!mode) mode = POOL_OFF_STATES.includes(raw) ? "off" : "running";
  } else if (watts !== null) {
    const th = parseFloat(cfg.power_on_threshold);
    mode = watts > (isFinite(th) ? th : POOL_POWER_W) ? "running" : "off";
  } else return "unav";
  if (mode !== "error" && cfg.pool_alert_entity && poolOn(hass, cfg.pool_alert_entity)) mode = "error";
  if (mode !== "error" && cfg.pressure_entity) {
    const p = poolPressureBar(hass, cfg.pressure_entity);
    const lim = parseFloat(cfg.pressure_alert);
    if (p !== null && mode !== "off" && p >= (isFinite(lim) && lim > 0 ? lim : POOL_PRESSURE_ALERT)) mode = "error";
  }
  if (mode !== "error" && cfg.backwash_entity && poolOn(hass, cfg.backwash_entity)) mode = "backwash";
  if (["off", "running"].includes(mode) && cfg.frost_entity && poolOn(hass, cfg.frost_entity)) mode = "frost";
  return mode;
}

// Solar panels: on their frame on the ground or on the slope of a roof,
// with their inverter. The sun shines, a few clouds pass, or the moon is up;
// in production a gleam runs over the cells and the energy down the cable.
const SOLAR_ONLY_FIELDS = ["solar_layout", "energy_today_entity", "peak_power", "solar_alert_entity"];
const SOLAR_NAME_RE = /solar|onduleur|photovolt|(^|[^a-z])pv([^a-z]|$)|panneaux?.?solaires?|powerstream|hoymiles|enphase|envoy|apsystems|fronius|solaredge|growatt|solax|solis|sungrow|goodwe|foxess|sunsynk|kostal|(^|[^a-z])(sma|deye|sofar|tigo)([^a-z]|$)|^(?!.*(heat.?pump|compress|wash|fridge)).*inverter|wechselrichter|zonnepane|fotovolt|fotowolt|solcell|solpanel|\u592a\u9633\u80fd|\u0441\u043e\u043b\u043d\u0435\u0447/;
const SOLAR_LAYOUTS = ["ground", "roof"];
// What an inverter says when it is in trouble.
const ENERGY_ERROR_RE = /error|fault|alarm|defaut|panne|fehler|failure|storung|st\u00f6rung|guasto|averia|fout|abnormal/;
// The ways of saying there is none: Victron's no_alarm, a plain "No Error".
const ENERGY_NO_ERROR_RE = /^(no|not|kein|keine|aucune?|sans|pas)[\s_.-]*(d.)?(error|fault|alarm|defaut|fehler|erreur|panne|failure)/;
function energyErrorWord(raw) {
  return ENERGY_ERROR_RE.test(raw) && !ENERGY_NO_ERROR_RE.test(raw);
}
// Below this share of the panels' peak power, the sun is weak.
const SOLAR_LOW_SHARE = 0.15;
const SOLAR_LOW_W = 100;
const SOLAR_LABELS = { day: "solar_producing", low: "solar_low", night: "solar_night", error: "error", unav: "ev_offline" };
const SOLAR_COLORS = { day: "#f9a825", low: "#9e9d24", night: "#5c6bc0", error: "#f44336", unav: "var(--disabled-text-color, #9e9e9e)" };

// A home battery: a block on the wall with its gauge, or a portable station
// with its sockets. It charges in green, discharges in orange, and a dashed
// line marks the reserve it keeps for a power cut.
const BATTERY_ONLY_FIELDS = ["battery_layout", "charge_power_entity", "reserve_entity", "charge_limit_entity", "battery_capacity",
  "power_inverted", "battery_alert_entity"];
const BATTERY_NAME_RE = /home.?battery|house.?battery|powerwall|delta.?(pro|max|2)|ecoflow|power.?ocean|(^|[^a-z])stream.?(ultra|max|pro|ac|5000)([^a-z]|$)|bluetti|anker.?solix|solix|jackery|zendure|marstek|sonnen|senec|e3dc|sigen|pylontech|victron|(^|[^a-z])(sax|byd)([^a-z]|$)|power.?station|station.?(d.?)?energie|batterie.?(domestique|maison|murale|solaire)|hausbatterie|stromspeicher|heimspeicher|batteriespeicher|thuisbatterij|bateria.?domestica|batteria.?domestica|hemmabatteri|hjemmebatteri|magazyn.?energii|domaci.?baterie|\u5bb6\u7528\u7535\u6c60|\u0434\u043e\u043c\u0430\u0448\u043d.?\u0430\u043a\u043a\u0443\u043c/;
const BATTERY_STATION_RE = /delta|ecoflow|bluetti|jackery|anker|solix|zendure|river|power.?station|station/;
const BATTERY_LAYOUTS = ["wall", "station", "stream", "stream_x", "stream_5000", "powerocean"];
// Product names, the same in every language.
const BATTERY_MODEL_NAMES = { stream: "EcoFlow STREAM (Ultra, Pro, Max, AC)", stream_x: "EcoFlow STREAM Ultra X", stream_5000: "EcoFlow STREAM 5000", powerocean: "EcoFlow PowerOcean" };
// EcoFlow's home batteries by their names, the longest first. A stream alone
// says nothing: upstream, a video stream.
const BATTERY_STREAM_RE = /(^|[^a-z])stream.?(ultra|max|pro|ac|5000)([^a-z]|$)/;
const BATTERY_MODEL_RES = [
  ["powerocean", /power.?ocean/],
  ["stream_x", /(^|[^a-z])stream.?ultra.?x([^a-z]|$)/],
  ["stream_5000", /(^|[^a-z])stream.?(ac.?)?5000/],
  ["stream", BATTERY_STREAM_RE],
];
// Under this power either way, the battery rests: a station feeding its own
// screen or a router through draws a few watts.
const BATTERY_IDLE_W = 10;
const BATTERY_LOW_PCT = 10;
const BATTERY_LABELS = { charging: "ev_charging", discharging: "ev_discharging", idle: "bat_idle", full: "bat_full", low: "bat_low",
  error: "error", unav: "ev_offline" };
const BATTERY_COLORS = { charging: "#43a047", discharging: "#fb8c00", idle: "var(--disabled-text-color, #9e9e9e)",
  full: "var(--success-color, #43a047)", low: "#f44336", error: "#f44336", unav: "var(--disabled-text-color, #9e9e9e)" };

// A power in watts, in kilowatts from a thousand, signed when asked.
function energyPowerText(hass, w, signed) {
  const a = Math.abs(w);
  const num = a >= 1000 ? `${netNumber(hass, a / 1000, 2)}\u00a0kW` : `${Math.round(a)}\u00a0W`;
  if (!signed || Math.round(a) === 0) return num;
  return `${w < 0 ? "\u2212" : "+"}${num}`;
}

// What the panels do: the inverter's word for an error first, then the
// power against the sun.
function solarReadOf(hass, cfg, st) {
  const powerId = cfg.power_entity || (numericEntity(hass, cfg.state_entity) ? cfg.state_entity : "");
  const watts = powerId ? wattsOf(hass, powerId) : null;
  const raw = st ? stripAccents(String(st.state)).trim().toLowerCase() : "";
  const stOk = !!st && !["unavailable", "unknown", ""].includes(raw);
  const sun = stateObj(hass, "sun.sun");
  const sunUp = sun ? sun.state === "above_horizon" : null;
  let mode;
  if (watts === null && !stOk) mode = "unav";
  else if ((stOk && energyErrorWord(raw)) || (cfg.solar_alert_entity && evErrorOf(stateObj(hass, cfg.solar_alert_entity)).active)) mode = "error";
  else {
    const w = watts === null ? 0 : watts;
    const peak = parseFloat(cfg.peak_power);
    const low = isFinite(peak) && peak > 0 ? peak * SOLAR_LOW_SHARE : SOLAR_LOW_W;
    if (w > low) mode = "day";
    else if (sunUp === false) mode = "night";
    else if (w > 2 || sunUp === true) mode = "low";
    else mode = "night";
  }
  const sky = ["day", "low", "night"].includes(mode) ? mode : sunUp === false ? "night" : "day";
  return { mode, sky, watts, powerId };
}

function batteryLayoutOf(cfg, st) {
  if (BATTERY_LAYOUTS.includes(cfg.battery_layout)) return cfg.battery_layout;
  const hay = stripAccents(`${cfg.name || ""} ${cfg.state_entity || ""} ${cfg.battery_entity || ""} ${stHay(st)}`.toLowerCase());
  const model = BATTERY_MODEL_RES.find(([, re]) => re.test(hay));
  if (model) return model[0];
  return BATTERY_STATION_RE.test(hay) ? "station" : "wall";
}

// What the battery does: its level, the power going in or out, its word for
// an error, and whether it has reached the top it is allowed.
const BATTERY_NEGATIVE_CHARGE = ["powerwall", "fronius", "sonnenbatterie", "solarman", "goodwe", "foxess_modbus"];
function batteryReadOf(hass, cfg, st) {
  const levelId = cfg.battery_entity || (numericEntity(hass, cfg.state_entity) ? cfg.state_entity : "");
  const level = levelId ? numericState(hass, levelId) : null;
  let net = null;
  let powerId = "";
  const cin = cfg.charge_power_entity ? wattsOf(hass, cfg.charge_power_entity) : null;
  const cout = cfg.discharge_power_entity ? wattsOf(hass, cfg.discharge_power_entity) : null;
  if (cin !== null || cout !== null) {
    net = (cin || 0) - Math.abs(cout || 0);
    powerId = net < 0 ? cfg.discharge_power_entity || cfg.charge_power_entity : cfg.charge_power_entity || cfg.discharge_power_entity;
  } else if (cfg.power_entity) {
    const p = wattsOf(hass, cfg.power_entity);
    if (p !== null) {
      // Home Assistant's own convention, negative while charging, is what
      // Powerwall, Fronius, Sonnen, Solarman, GoodWe and FoxESS report;
      // power_inverted false overrides it.
      const reg = hass.entities && hass.entities[cfg.power_entity];
      // Fronius's own power_battery_charge says which way it means.
      const inverted = cfg.power_inverted !== undefined ? cfg.power_inverted : !!reg && BATTERY_NEGATIVE_CHARGE.includes(reg.platform) && !/charge|_in$|_out$/i.test(cfg.power_entity);
      net = inverted ? -p : p;
      powerId = cfg.power_entity;
    }
  }
  const raw = st ? stripAccents(String(st.state)).trim().toLowerCase() : "";
  const stOk = !!st && !["unavailable", "unknown", ""].includes(raw);
  const limit = cfg.charge_limit_entity ? numericState(hass, cfg.charge_limit_entity) : null;
  const top = limit !== null && limit > 0 && limit <= 100 ? limit : 100;
  const reserve = cfg.reserve_entity ? numericState(hass, cfg.reserve_entity) : null;
  let mode;
  if (level === null && net === null && !stOk) mode = "unav";
  else if ((stOk && energyErrorWord(raw)) || (cfg.battery_alert_entity && evErrorOf(stateObj(hass, cfg.battery_alert_entity)).active)) mode = "error";
  else {
    const th = parseFloat(cfg.power_on_threshold);
    const idleW = isFinite(th) && th >= 0 ? th : BATTERY_IDLE_W;
    if (net !== null) mode = net > idleW ? "charging" : net < -idleW ? "discharging" : "idle";
    // Words that name a charge without one going on: not_charging, To be
    // charged (GoodWe), fully_charged (Anker). Victron counts its phases.
    else if (stOk && /not.?charg|no.?charg|^to.?be/.test(raw)) mode = "idle";
    else if (stOk && /(^|[^a-z])full|fully|(^|[^s])charged$/.test(raw) && !/dis.?charged$/.test(raw)) mode = "full";
    else if (stOk && /dis.?charg|decharg|entlad|descarg|scaric|ontlad|urladd|utlad|aflad|rozlad|vybij|inverting|power.?assist/.test(raw)) mode = "discharging";
    else if (stOk && /charg|laden|ladt|cargand|carica|carregand|opladen|laddar|lader|ladowan|nabij|^bulk|^absorption|^equali[sz]e/.test(raw)) mode = "charging";
    else mode = "idle";
    if (mode === "idle" && level !== null && level >= top - 1) mode = "full";
  }
  const low = level !== null && !["unav", "error"].includes(mode) && level <= BATTERY_LOW_PCT;
  return { mode, level, net, powerId, top, reserve, low, levelId };
}
// An essential oil diffuser: its mist from a switch, a fan (Tuya, a low
// speed is its intermittent mode), a select (Meross: off, eco, on) or a
// humidifier entity; its light from a light entity, coloured; an empty tank
// from a sensor.
const DIFFUSER_ONLY_FIELDS = ["diffuser_layout", "tank_empty_entity"];
const DIFFUSER_LAYOUTS = ["drop", "cone", "stone", "flame", "nebulizer", "plugin"];
const DIFFUSER_NAME_RE = /diffus(er|eur|or|ore)|mosquit|moustique|muskiet|zanzar|mucken|mygg|komar|repell|relec|autan|aroma.?(diffus|therap)|airversa|mod100|(^|[._\s])spray(\s|$)|^(?!.*(coffee|cafe|espresso|kaffee|barista|jura|delonghi)).*((^|[._\s])(aroma|scent)([._\s]|$))|duftspender|essential.?oil|huiles?.?essentielles?|doftspridare|duftspreder/;
const DIFFUSER_LABELS = { mist: "dif_mist", low: "dif_low", inter: "dif_inter", empty: "dif_empty", off: "ac_off", unav: "ev_offline" };
const DIFFUSER_COLORS = { mist: "#26a69a", low: "#26a69a", inter: "#26a69a", empty: "#f44336", off: "var(--disabled-text-color, #9e9e9e)", unav: "var(--disabled-text-color, #9e9e9e)" };
// Meross's eco mode mists less, it does not pause (#53): a lower mist and a
// mist that comes and goes are two different things.
const DIFFUSER_INTER_RE = /interm|interval|pulse|cycle/;
const DIFFUSER_LOW_RE = /eco|low|small|gentle|weak|sleep|light|^1$|level_?1/;
function diffuserLightOf(hass, cfg) {
  const lst = cfg.light_entity ? stateObj(hass, cfg.light_entity) : null;
  if (!lst || !["on", "true"].includes(String(lst.state).toLowerCase())) return { lit: false, color: "" };
  const a = lst.attributes || {};
  if (Array.isArray(a.rgb_color) && a.rgb_color.length === 3) return { lit: true, color: `rgb(${a.rgb_color.map((v) => Math.round(Number(v) || 0)).join(",")})` };
  if (Array.isArray(a.hs_color) && a.hs_color.length === 2) return { lit: true, color: `hsl(${Math.round(a.hs_color[0])}, ${Math.round(a.hs_color[1])}%, 60%)` };
  return { lit: true, color: "#ffd180" };
}
function diffuserReadOf(hass, cfg, st, norm, powerDerived) {
  const raw = st ? stripAccents(String(st.state)).trim().toLowerCase() : "";
  const a = (st && st.attributes) || {};
  const dom = domainOf(cfg.state_entity);
  const tank = cfg.tank_empty_entity ? stateObj(hass, cfg.tank_empty_entity) : null;
  const tankRaw = tank ? String(tank.state).toLowerCase() : "";
  const tankNum = tank ? parseFloat(tank.state) : NaN;
  const empty = !!tank && (["on", "true", "empty", "low", "lack", "lack_water", "no_water"].includes(tankRaw) || (isFinite(tankNum) && tankNum <= 5));
  let mode;
  if (!powerDerived && (!st || ["unavailable", "unknown", ""].includes(raw))) mode = "unav";
  else {
    const on = powerDerived ? isActiveState(norm)
      : dom === "select" || dom === "input_select" ? !(AIR_STOP_RE.test(raw) || ["close", "closed"].includes(raw))
      : ["on", "true", "diffusing"].includes(raw) || isActiveState(norm);
    const pct = numberOrNull(a.percentage);
    const word = (dom === "select" || dom === "input_select") ? raw : String(a.preset_mode || a.mode || "").toLowerCase();
    const inter = DIFFUSER_INTER_RE.test(word) || (!(dom === "select" || dom === "input_select") && pct !== null && pct > 0 && pct <= 50 && !DIFFUSER_LOW_RE.test(word));
    const low = !inter && DIFFUSER_LOW_RE.test(word);
    mode = empty ? "empty" : !on ? "off" : inter ? "inter" : low ? "low" : "mist";
  }
  const light = diffuserLightOf(hass, cfg);
  return { mode, lit: mode !== "unav" && light.lit, lightColor: light.color };
}
function diffuserLayoutOf(cfg, st) {
  if (DIFFUSER_LAYOUTS.includes(cfg.diffuser_layout)) return cfg.diffuser_layout;
  const a = (st && st.attributes) || {};
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${a.friendly_name || ""} ${a[DEVICE_ATTR] || ""}`).toLowerCase();
  if (/mosquit|moustique|muskiet|zanzar|mucken|mygg|komar|repell|relec|autan|plug.?in/.test(hay)) return "plugin";
  if (/nebuli|waterless|sans.?eau/.test(hay)) return "nebulizer";
  if (/flame|flamme|flamm|llama|fiamma/.test(hay)) return "flame";
  if (/stone|galet|pebble|vitruvi|govee/.test(hay)) return "stone";
  if (/cone|cono|kegel|muji|ceramic|ceramique/.test(hay)) return "cone";
  return "drop";
}
// The cycle of a mist select: tapping the button picks the next option.
function diffuserControls(hass, cfg) {
  const dom = domainOf(cfg.state_entity);
  const st = stateObj(hass, cfg.state_entity);
  if (!st) return [];
  if ((dom === "select" || dom === "input_select") && Array.isArray(st.attributes.options) && st.attributes.options.length > 1) {
    const opts = st.attributes.options;
    const next = opts[(opts.indexOf(st.state) + 1) % opts.length];
    return [{ key: "dif_mode", entity: cfg.state_entity, icon: "mdi:weather-fog", label: t(hass, "dif_mode"), option: next }];
  }
  if (!cfg.toggle_entity && ["fan", "switch", "humidifier", "input_boolean"].includes(dom)) {
    return [{ key: "toggle", entity: cfg.state_entity, icon: "mdi:power", label: t(hass, "toggle"), on: String(st.state).toLowerCase() === "on" }];
  }
  return [];
}

// A lamp's switch, unless the card has a power switch of its own.
function lampControls(hass, cfg) {
  const st = stateObj(hass, cfg.state_entity);
  const out = [];
  // Its timer as a pill that shows the duration chosen and opens the list.
  const timer = lampTimerOptions(hass, cfg);
  if (timer) {
    out.push({ key: "lamp_timer", entity: timer.entity, icon: "mdi:timer-cog-outline", label: t(hass, "lamp_timer"), menu: true,
      text: screenSourceLabel(hass, stateObj(hass, timer.entity), timer.current) });
  }
  // Its music mode, its laser stars and its sounds (#181), while it is lit.
  if (st && String(st.state).toLowerCase() === "on") {
    for (const [field, icon, label] of [["music_entity", "mdi:music", "lamp_music"], ["laser_entity", "mdi:star-four-points", "lamp_laser"], ["sound_entity", "mdi:volume-high", "lamp_sound"]]) {
      const id = cfg[field], sw = id && ["switch", "input_boolean", "light"].includes(domainOf(id)) ? stateObj(hass, id) : null;
      if (sw) out.push({ key: field.replace("_entity", ""), entity: id, icon, label: t(hass, label), on: String(sw.state).toLowerCase() === "on" });
    }
  }
  // show_toggle: false leaves the switching to the drawing (HACF #127).
  if (!st || cfg.toggle_entity || cfg.show_toggle === false || !["light", "switch", "input_boolean"].includes(domainOf(cfg.state_entity))) return out;
  return out.concat([{ key: "toggle", entity: cfg.state_entity, icon: "mdi:lightbulb", label: t(hass, "toggle"), on: String(st.state).toLowerCase() === "on" }]);
}

// A screen's input, picked from a menu like a ventilation unit's mode (#60):
// the options of a select, or the sources a media player offers.
function screenSourceOptions(hass, cfg) {
  const id = cfg.source_entity;
  const st = id ? stateObj(hass, id) : null;
  if (!st || ["unavailable", "unknown"].includes(String(st.state).toLowerCase())) return null;
  const dom = domainOf(id);
  const a = st.attributes || {};
  if ((dom === "select" || dom === "input_select") && Array.isArray(a.options) && a.options.length > 1) {
    return { entity: id, current: st.state, options: a.options.filter((o) => String(o).trim() !== ""), dom, kind: "source" };
  }
  if (dom === "media_player" && Array.isArray(a.source_list) && a.source_list.length > 1) {
    return { entity: id, current: a.source, options: a.source_list, dom, kind: "source" };
  }
  return null;
}
// A source in words: a select's own translation, otherwise its name as given.
function screenSourceLabel(hass, st, option) {
  if (st && ["select", "input_select"].includes(domainOf(st.entity_id)) && typeof hass.formatEntityState === "function") {
    try {
      const own = hass.formatEntityState(st, option);
      if (own) return own;
    } catch (e) { /* its name, then */ }
  }
  return String(option);
}
// What a lamp lets you pick in its lines (#181): its effect from the light's
// own list, its scenes, a sound or a speed from a select. The effect is a menu
// on a star projector, on another lamp with show_effects.
const LAMP_LINE_MENUS = [["lp_scene", "scene_entity", "mdi:palette", "lamp_scene"], ["lp_diy", "diy_scene_entity", "mdi:palette-advanced", "lamp_diy_scene"],
  ["lp_sound", "sound_entity", "mdi:volume-high", "lamp_sound"], ["lp_speed", "rotation_entity", "mdi:rotate-3d-variant", "lamp_rotation"]];
const lampWants = (cfg, st, field) => (cfg[field] === undefined ? STAR_LAYOUTS.includes(lampLayoutOf(cfg, st)) : cfg[field] !== false);
const lampLit = (st) => !!st && String(st.state).toLowerCase() === "on";
// The colours ready to tap (#192), as [hue, saturation]; the whites come after,
// in kelvin for a light that has its own whites, as a plain white otherwise.
const LAMP_SWATCHES = [[0, 100], [22, 100], [40, 95], [56, 90], [135, 90], [172, 90], [198, 90], [226, 95], [265, 85], [300, 80], [335, 65]];
const LAMP_SWATCH_KELVIN = [2700, 4000, 6500];
const LAMP_COLOR_MODES = ["hs", "rgb", "rgbw", "rgbww", "xy"];
function rgbHs([r, g, b]) {
  const hi = Math.max(r, g, b), d = hi - Math.min(r, g, b);
  if (!d) return [0, 0];
  const h = hi === r ? ((g - b) / d) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round((h * 60 + 360) % 360), Math.round((d / hi) * 100)];
}
// The colour of a light (#192), picked from the card with show_color: only for
// a light that says it can take one.
function lampColorMenuOf(cfg, st) {
  if (cfg.show_color !== true || !lampLit(st) || domainOf(cfg.state_entity) !== "light") return null;
  const a = st.attributes || {}, modes = Array.isArray(a.supported_color_modes) ? a.supported_color_modes.map(String) : [];
  if (!modes.some((m) => LAMP_COLOR_MODES.includes(m))) return null;
  const white = ["color_temp", "white"].includes(String(a.color_mode));
  const l = lampReadOf(null, { ...cfg, light_color: undefined }, st);
  const hs = Array.isArray(a.hs_color) && a.hs_color.length === 2 ? a.hs_color.map((v) => Math.round(Number(v) || 0)) : rgbHs(l.rgb);
  const lo = numberOrNull(a.min_color_temp_kelvin) ?? 2000, hi = numberOrNull(a.max_color_temp_kelvin) ?? 6500;
  const kelvins = modes.includes("color_temp") ? [...new Set(LAMP_SWATCH_KELVIN.map((k) => Math.min(hi, Math.max(lo, k))))] : [];
  const near = (h, s) => !white && Math.min(Math.abs(hs[0] - h), 360 - Math.abs(hs[0] - h)) <= 6 && Math.abs(hs[1] - s) <= 8;
  const swatches = LAMP_SWATCHES.map(([h, s]) => ({ pick: `hs:${h},${s}`, rgb: hsRgb(h, s), on: near(h, s) }))
    .concat(kelvins.length ? kelvins.map((k) => ({ pick: `k:${k}`, rgb: kelvinRgb(k), label: `${k} K`, on: a.color_mode === "color_temp" && Math.abs((numberOrNull(a.color_temp_kelvin) ?? 0) - k) <= 60 }))
      : [{ pick: "hs:0,0", rgb: [255, 255, 255], on: !white && hs[1] <= 4 }]);
  return { kind: "lp_color", entity: cfg.state_entity, dom: "light", options: [], hs, white, rgb: l.rgb, swatches };
}
function lampLineMenusOf(hass, cfg) {
  const st = stateObj(hass, cfg.state_entity), out = {};
  if (!lampLit(st)) return out;
  const list = (st.attributes || {}).effect_list;
  if (domainOf(cfg.state_entity) === "light" && Array.isArray(list) && list.length > 1 && lampWants(cfg, st, "show_effects")) {
    out.lp_effect = { kind: "lp_effect", entity: cfg.state_entity, dom: "light", options: list.map(String), current: st.attributes.effect === null || st.attributes.effect === undefined ? "" : String(st.attributes.effect) };
  }
  const col = lampColorMenuOf(cfg, st);
  if (col) out.lp_color = col;
  for (const [kind, field] of LAMP_LINE_MENUS) {
    const id = cfg[field], o = id && ["select", "input_select"].includes(domainOf(id)) ? stateObj(hass, id) : null;
    const options = ((o && o.attributes) || {}).options;
    if (o && String(o.state).toLowerCase() !== "unavailable" && Array.isArray(options) && options.length) {
      out[kind] = { kind: "source", entity: id, dom: domainOf(id), options: options.filter((x) => String(x).trim() !== ""), current: String(o.state) };
    }
  }
  return out;
}
// Its sliders: its brightness, then its volume and its speed set by a number.
function lampSlidersOf(hass, cfg) {
  const st = stateObj(hass, cfg.state_entity), out = [];
  if (!lampLit(st)) return out;
  const bri = numberOrNull((st.attributes || {}).brightness);
  if (domainOf(cfg.state_entity) === "light" && bri !== null && lampWants(cfg, st, "show_brightness")) {
    out.push({ entity: cfg.state_entity, icon: "mdi:brightness-6", label: t(hass, "lamp_line_brightness"), min: 1, max: 100, step: 1, value: Math.max(1, Math.round(bri / 2.55)), unit: "%" });
  }
  for (const [field, icon, label] of [["sound_volume_entity", "mdi:volume-medium", "lamp_volume"], ["rotation_entity", "mdi:rotate-3d-variant", "lamp_rotation"]]) {
    const id = cfg[field], o = id && ["number", "input_number"].includes(domainOf(id)) ? stateObj(hass, id) : null;
    if (o && numberOrNull(o.state) !== null) out.push({ entity: id, icon, label: t(hass, label) });
  }
  return out;
}
// A switch of the lamp: on, off, or null when there is none to read.
function lampSwitchOn(hass, id) {
  const o = id && ["switch", "input_boolean", "light"].includes(domainOf(id)) ? stateObj(hass, id) : null, v = o ? String(o.state).toLowerCase() : "";
  return v === "on" ? true : v === "off" ? false : null;
}
// How fast the drawing turns: half to twice, from the number's own range.
function lampPaceOf(hass, cfg) {
  const id = cfg.rotation_entity, o = id && ["number", "input_number"].includes(domainOf(id)) ? stateObj(hass, id) : null, v = o ? numberOrNull(o.state) : null;
  if (v === null) return 1;
  const lo = numberOrNull(o.attributes.min) ?? 0, hi = numberOrNull(o.attributes.max) ?? 100;
  return hi > lo ? +(.5 + 1.5 * Math.min(1, Math.max(0, (v - lo) / (hi - lo)))).toFixed(2) : 1;
}
// A lamp's timer (HACF #125): a list of durations, picked from the card.
function lampTimerOptions(hass, cfg) {
  const id = cfg.timer_entity;
  const st = id ? stateObj(hass, id) : null;
  const a = (st && st.attributes) || {};
  if (!st || !["select", "input_select"].includes(domainOf(id)) || !Array.isArray(a.options) || a.options.length < 2) return null;
  return { entity: id, current: st.state, options: a.options.filter((o) => String(o).trim() !== ""), dom: domainOf(id), kind: "timer" };
}
// illustration_tap_action: a tap on the drawing alone, given as
// Home Assistant's action or as its name alone (toggle, more-info, none).
// Unset or "default", the drawing does what the card does.
function illustrationTapOf(cfg) {
  const a = cfg.illustration_tap_action;
  if (!a || a === "default") return null;
  return typeof a === "string" ? { action: a } : typeof a === "object" && a.action && a.action !== "default" ? a : null;
}
// A long press on the card, written like the drawing's tap: a word or an action.
function holdActionOf(cfg) {
  const a = cfg && cfg.hold_action;
  if (!a || a === "none" || a === "default") return null;
  const action = typeof a === "string" ? { action: a } : a;
  return action && typeof action === "object" && action.action && action.action !== "none" ? action : null;
}
// What keeps its own press: buttons, sliders, menus, lines that open something,
// a drawing whose own touch is a long press.
const HOLD_SKIP = "button, input, select, a, [role='button'], [role='option'], [role='tab'], .action-btn, .light-badge, .corner-btn, .info-line.clickable, .alerts-wrap, .sliders, .history-toggle, .h-periods, .history, [data-preset], [data-hold-own]";
// Between cycles, the machine waits for its settings (#79): nothing to pick
// while it runs, is paused or counts down to a delayed start.
const betweenCycles = (norm) => !isActiveState(norm) && !["paused", "delayed"].includes(norm);
// The programs a select offers, to pick one between cycles (#79).
function programMenuOf(hass, cfg, cap, norm) {
  const id = cfg.program_entity;
  if (!id || !cap || !cap.cycle || cap.printer3d || !["select", "input_select"].includes(domainOf(id)) || !betweenCycles(norm)) return null;
  const st = stateObj(hass, id);
  const opts = st && Array.isArray(st.attributes.options) ? st.attributes.options.map(String) : [];
  return opts.length > 1 ? { kind: "program", entity: id, dom: domainOf(id), options: opts, current: String(st.state) } : null;
}
// A delay set as the time to finish at (#99, Samsung): a time entity, unknown
// while nothing is set. The next 24 hours, half an hour apart, from the next
// half hour on. Home Assistant cannot set a time back to unknown, so None is
// shown and never offered.
function finishTimeMenu(id, st) {
  if (!st || String(st.state).toLowerCase() === "unavailable") return null;
  const pad = (n) => String(n).padStart(2, "0");
  const first = new Date();
  first.setMinutes(first.getMinutes() < 30 ? 30 : 60, 0, 0);
  const options = [...Array(48)].map((_, i) => { const d = new Date(first.getTime() + i * 1800000); return `${pad(d.getHours())}:${pad(d.getMinutes())}:00`; });
  const set = /^(\d{1,2}):(\d{2})/.exec(String(st.state));
  const current = set ? `${pad(+set[1])}:${set[2]}:00` : "";
  if (current && !options.includes(current)) options.unshift(current);
  return { kind: "delay", entity: id, dom: "time", finish: true, options: [...new Set(options)], current };
}
// A humidifier's modes, picked in the card (#89).
function humidifierModeMenuOf(hass, cfg) {
  const st = stateObj(hass, cfg.state_entity);
  if (!st || domainOf(cfg.state_entity) !== "humidifier" || ["off", ...HA_OFFLINE_STATES].includes(String(st.state).toLowerCase())) return null;
  const opts = Array.isArray(st.attributes.available_modes) ? st.attributes.available_modes.map(String) : [];
  return opts.length > 1 ? { kind: "hum_mode", entity: cfg.state_entity, dom: "humidifier", options: opts, current: String(st.attributes.mode) } : null;
}
// Its mist when that is a select (Tuya's spraying level).
function humidifierMistMenuOf(hass, cfg) {
  const id = cfg.mist_level_entity;
  if (!id || !["select", "input_select"].includes(domainOf(id))) return null;
  const main = stateObj(hass, cfg.state_entity), st = stateObj(hass, id);
  if (!st || (main && String(main.state).toLowerCase() === "off") || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return null;
  const opts = Array.isArray(st.attributes.options) ? st.attributes.options.map(String) : [];
  return opts.length > 1 ? { kind: "program", entity: id, dom: domainOf(id), options: opts, current: String(st.state) } : null;
}
// A delayed start set between cycles (#79): a number in seconds, minutes or
// hours by its unit, offered hour by hour up to a day, or a select's options.
function delayMenuOf(hass, cfg, cap, norm) {
  const id = cfg.delay_set_entity;
  if (!id || !cap || !cap.cycle || !betweenCycles(norm)) return null;
  const st = stateObj(hass, id);
  if (domainOf(id) === "time") return finishTimeMenu(id, st);
  if (!st || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return null;
  const dom = domainOf(id);
  if (["select", "input_select"].includes(dom)) {
    const opts = Array.isArray(st.attributes.options) ? st.attributes.options.map(String) : [];
    return opts.length > 1 ? { kind: "delay", entity: id, dom, options: opts, current: String(st.state) } : null;
  }
  if (!["number", "input_number"].includes(dom)) return null;
  const a = st.attributes;
  const unit = String(a.unit_of_measurement || "s").toLowerCase();
  const sec = /^h/.test(unit) ? 3600 : /^min/.test(unit) ? 60 : 1;
  const per = 3600 / sec;
  const min = Number.isFinite(parseFloat(a.min)) ? parseFloat(a.min) : 0;
  const max = Number.isFinite(parseFloat(a.max)) ? parseFloat(a.max) : 24 * per;
  const opts = min <= 0 ? ["0"] : [];
  for (let h = 1; h <= Math.min(24, Math.floor(max / per)); h++) if (h * per >= min) opts.push(String(h * per));
  const cur = parseFloat(st.state);
  return opts.length > 1 ? { kind: "delay", entity: id, dom, options: opts, current: Number.isFinite(cur) ? String(Math.round(cur)) : "", sec } : null;
}
// A robot's own cleaning routines (#91), picked in the card: one select, or a
// button each, as Dreame makes them. Never pressed, a button's state is unknown.
const SHORTCUT_PRESS = ["button", "input_button", "script"];
function shortcutMenuOf(hass, cfg, cap) {
  if (!cap || !cap.robot || !cfg.shortcut_entities) return null;
  const robot = stateObj(hass, cfg.state_entity);
  if (!robot || HA_OFFLINE_STATES.includes(String(robot.state).toLowerCase())) return null;
  const usable = (id) => { const st = stateObj(hass, id); return !!st && String(st.state).toLowerCase() !== "unavailable"; };
  const entries = entityEntries(cfg.shortcut_entities, 12);
  const sel = entries.map((e) => e.entity).find((id) => ["select", "input_select"].includes(domainOf(id)));
  if (sel) {
    const st = stateObj(hass, sel);
    if (!usable(sel)) return null;
    const opts = Array.isArray(st.attributes.options) ? st.attributes.options.map(String) : [];
    return opts.length ? { kind: "shortcut", entity: sel, dom: domainOf(sel), options: opts, current: String(st.state) } : null;
  }
  const buttons = entries.filter((e) => SHORTCUT_PRESS.includes(domainOf(e.entity)) && usable(e.entity));
  return buttons.length ? { kind: "shortcut", dom: "button", options: buttons.map((e) => e.entity), labels: Object.fromEntries(buttons.map((e) => [e.entity, e.label || ""])), current: "" } : null;
}
// A gas fireplace's flame height picked in the card (#130): IntelliFire's
// number from 1 to 5, or any number or input_number of a few steps.
function gasFlameMenuOf(hass, cfg) {
  const id = cfg.flame_height_entity;
  if (!id || !["number", "input_number"].includes(domainOf(id))) return null;
  const st = stateObj(hass, id);
  if (!st || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return null;
  const a = st.attributes || {};
  const min = Number.isFinite(parseFloat(a.min)) ? parseFloat(a.min) : 1;
  const max = Number.isFinite(parseFloat(a.max)) ? parseFloat(a.max) : 5;
  const step = parseFloat(a.step) > 0 ? parseFloat(a.step) : 1;
  const opts = [];
  for (let v = min; v <= max + 1e-9 && opts.length <= 12; v += step) opts.push(String(Math.round(v * 100) / 100));
  if (opts.length < 2 || opts.length > 12) return null;
  const cur = parseFloat(st.state);
  return { kind: "gf_flame", entity: id, dom: domainOf(id), options: opts, current: Number.isFinite(cur) ? String(Math.round(cur * 100) / 100) : "", max: opts[opts.length - 1] };
}
// A climate entity's preset (#150), or a pilot wire's mode (HACF #255): the
// presets the entity lists or a select's options, picked from its line.
function presetMenuOf(hass, id, kind) {
  const st = id ? stateObj(hass, id) : null;
  if (!st || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return null;
  const dom = domainOf(id);
  if (dom === "climate") {
    const opts = Array.isArray(st.attributes.preset_modes) ? st.attributes.preset_modes.map(String) : [];
    return opts.length > 1 ? { kind, entity: id, dom, options: opts, current: String(st.attributes.preset_mode ?? "") } : null;
  }
  if (!["select", "input_select"].includes(dom)) return null;
  const opts = Array.isArray(st.attributes.options) ? st.attributes.options.map(String) : [];
  return opts.length > 1 ? { kind, entity: id, dom, options: opts, current: String(st.state) } : null;
}
// The pilot wire's own entity, or else the select or the climate entity the
// card reads its mode from.
const pilotMenuOf = (hass, cfg) => presetMenuOf(hass, cfg.pilot_mode_entity
  || (["select", "input_select", "climate"].includes(domainOf(cfg.state_entity)) ? cfg.state_entity : null), "pilot");
// A pilot wire's mode in words: Comfort, Eco, Frost protection, Off, and
// NodOn's comfort -1 and -2; a preset the wire does not know, as the
// integration says it.
function pilotLabel(hass, st, option, cfg) {
  const m = towelModeOf(option);
  if (!m) return st && domainOf(st.entity_id || "") === "climate" ? attrLabel(hass, st, "preset_mode", option, cfg) : String(option);
  const step = /-\s*([12])\s*$/.exec(String(option));
  return t(hass, TW_LABELS[m]) + (step ? ` -${step[1]}` : "");
}
// A thermostat's setpoint, a step down and a step up (#150): on its climate
// entity, or on the number it is written to. Not while it is off, nor on a
// range (heat_cool), which has no single setpoint.
function thermostatControls(hass, cfg) {
  const power = thermostatPower(hass, cfg);
  const steps = thermostatSteps(hass, cfg);
  return power ? [...steps.slice(0, 1), power, ...steps.slice(1)] : steps;
}
// Its on/off button, when asked for with show_toggle: true: a stray tap must
// not cut the heating of a card that never had the button. It goes back to
// the mode it was last seen in, so a schedule (auto) stays a schedule.
const hvacModeSeen = new Map();
function hvacModeRemembered(id, mode) {
  const key = `ha-appliance-card:hvac:${id}`;
  if (mode) {
    if (hvacModeSeen.get(id) === mode) return mode;
    hvacModeSeen.set(id, mode);
    try { if (globalThis.localStorage) globalThis.localStorage.setItem(key, mode); } catch (e) { /* kept for the page only */ }
    return mode;
  }
  if (hvacModeSeen.has(id)) return hvacModeSeen.get(id);
  try { return (globalThis.localStorage && globalThis.localStorage.getItem(key)) || ""; } catch (e) { return ""; }
}
function thermostatPower(hass, cfg) {
  const id = cfg.state_entity;
  if (cfg.show_toggle !== true || cfg.toggle_entity || domainOf(id) !== "climate") return null;
  const st = stateObj(hass, id);
  if (!st || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return null;
  const modes = Array.isArray((st.attributes || {}).hvac_modes) ? st.attributes.hvac_modes.map(String) : [];
  const live = modes.filter((m) => m !== "off");
  if (!modes.includes("off") || !live.length) return null;
  const on = String(st.state) !== "off";
  if (on) hvacModeRemembered(id, String(st.state));
  const back = [hvacModeRemembered(id), "heat", "auto", "heat_cool"].find((m) => live.includes(m)) || live[0];
  return { key: "th_power", entity: id, icon: "mdi:power", label: t(hass, "toggle"), on, option: on ? "off" : back };
}
function thermostatSteps(hass, cfg) {
  const tid = cfg.target_temperature_entity;
  const id = tid && ["number", "input_number"].includes(domainOf(tid)) ? tid : domainOf(cfg.state_entity) === "climate" ? cfg.state_entity : null;
  const st = id ? stateObj(hass, id) : null;
  if (!st || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return [];
  const climate = domainOf(id) === "climate", a = st.attributes || {};
  if (climate && String(st.state).toLowerCase() === "off") return [];
  const cur = climate ? numberOrNull(a.temperature) : numberOrNull(st.state);
  if (cur === null) return [];
  const unit = String((climate ? hass.config && hass.config.unit_system && hass.config.unit_system.temperature : a.unit_of_measurement) || "");
  const step = numberOrNull(climate ? a.target_temp_step : a.step) || (/F/.test(unit) ? 1 : 0.5);
  const lo = numberOrNull(climate ? a.min_temp : a.min), hi = numberOrNull(climate ? a.max_temp : a.max);
  const dec = String(step).includes(".") ? String(step).split(".")[1].length : 0;
  const at = (x) => String(Number((Math.round(Math.min(hi ?? Infinity, Math.max(lo ?? -Infinity, x)) / step) * step).toFixed(dec)));
  return [{ key: "th_down", entity: id, icon: "mdi:minus", label: t(hass, "th_down"), value: at(cur - step) },
    { key: "th_up", entity: id, icon: "mdi:plus", label: t(hass, "th_up"), value: at(cur + step) }];
}
// A floor's heating and cooling (#151): the climate entity's modes, when it
// has both.
function floorHvacMenuOf(hass, cfg) {
  const st = domainOf(cfg.state_entity) === "climate" ? stateObj(hass, cfg.state_entity) : null;
  if (!st || HA_OFFLINE_STATES.includes(String(st.state).toLowerCase())) return null;
  const modes = Array.isArray(st.attributes.hvac_modes) ? st.attributes.hvac_modes.map(String) : [];
  return modes.includes("cool") && modes.length > 1 ? { kind: "floor_hvac", entity: cfg.state_entity, dom: "climate", hvac: true, options: modes, current: String(st.state) } : null;
}
const HVAC_LABELS = { off: "ac_off", heat: "ac_heating", cool: "ac_cooling", auto: "ac_auto", heat_cool: "ac_auto", dry: "ac_drying", fan_only: "ac_fan_only" };
const hvacLabel = (hass, mode) => (HVAC_LABELS[mode] ? t(hass, HVAC_LABELS[mode]) : String(mode));
// How a line's menu says an option: a program cleaned up, a delay as its
// length and the time it would start.
function lineMenuLabel(hass, cfg, menu, option) {
  if (menu.kind === "program") return programLabel(hass, stateObj(hass, menu.entity), option, cfg);
  if (menu.kind === "lp_effect") return option;
  if (menu.kind === "source") return screenSourceLabel(hass, stateObj(hass, menu.entity), option);
  if (menu.kind === "gf_flame") return `${option} / ${menu.max}`;
  if (menu.kind === "hum_mode") return attrLabel(hass, stateObj(hass, menu.entity), "mode", option, cfg);
  if (menu.kind === "pilot") return pilotLabel(hass, stateObj(hass, menu.entity), option, cfg);
  if (menu.kind === "floor_hvac") return hvacLabel(hass, option);
  if (menu.kind === "th_preset") return attrLabel(hass, stateObj(hass, menu.entity), "preset_mode", option, cfg);
  if (menu.kind === "shortcut" && menu.dom === "button") {
    if (menu.labels[option]) return menu.labels[option];
    const st = stateObj(hass, option);
    return stripDeviceName(hass, st && st.attributes.friendly_name, option, cfg.name).replace(/^(shortcut|raccourci)[\s_:-]+/i, "");
  }
  if (menu.finish) {
    if (!option) return t(hass, "delay_none");
    const [h, m] = option.split(":").map(Number), at = new Date();
    at.setHours(h, m, 0, 0);
    return clockTime(at, hass);
  }
  if (!menu.sec) return option;
  const s = parseFloat(option) * menu.sec;
  return s > 0 ? `${formatDuration(s, hass)} \u00b7 ${formatEta(s, hass)}` : t(hass, "delay_none");
}
// The menu a card opens from its buttons, if any.
function cardMenuOf(hass, cfg, cap) {
  if (cap && cap.screen) return screenSourceOptions(hass, cfg);
  if (cap && cap.lamp) return lampTimerOptions(hass, cfg);
  if (cap && cap.hrv) return hrvModeOptions(hass, cfg);
  return null;
}
function cardMenuLabel(hass, menu, option) {
  const st = stateObj(hass, menu.entity);
  if (menu.kind === "speed") return `${t(hass, "hrv_speed")} ${option}`;
  return menu.kind === "source" || menu.kind === "timer" ? screenSourceLabel(hass, st, option) : hrvModeLabel(hass, st, option);
}
function screenControls(hass, cfg) {
  const menu = screenSourceOptions(hass, cfg);
  const out = menu ? [{ key: "screen_source", entity: menu.entity, icon: "mdi:video-input-hdmi", label: t(hass, "screen_source"), menu: true }] : [];
  // A wall tablet's own buttons (#62): its screen, its screensaver, and a
  // reload of its page and a restart of its app, each only when there is
  // something to drive it.
  if (screenIsTablet(cfg, stateObj(hass, cfg.state_entity))) {
    const sw = (id) => ["switch", "input_boolean", "light"].includes(domainOf(id || ""));
    const on = (id) => { const st = stateObj(hass, id); return !!st && String(st.state).toLowerCase() === "on"; };
    if (!cfg.toggle_entity && sw(cfg.state_entity)) out.push({ key: "tab_screen", entity: cfg.state_entity, icon: "mdi:power", label: t(hass, "tab_screen"), on: on(cfg.state_entity) });
    if (sw(cfg.screensaver_entity)) out.push({ key: "tab_saver", entity: cfg.screensaver_entity, icon: "mdi:weather-night", label: t(hass, "screen_saver"), on: on(cfg.screensaver_entity) });
    if (cfg.reload_entity) out.push({ key: "tab_reload", entity: cfg.reload_entity, icon: "mdi:refresh", label: t(hass, "tab_reload") });
    if (cfg.restart_entity) out.push({ key: "tab_restart", entity: cfg.restart_entity, icon: "mdi:restart", label: t(hass, "tab_restart") });
  }
  // A computer's tower on a plug of its own has a switch of its own (HACF).
  if (cfg.tower_entity && ["switch", "input_boolean"].includes(domainOf(cfg.tower_entity))
    && screenLayoutOf(cfg, stateObj(hass, cfg.state_entity)) === "computer") {
    const ts = stateObj(hass, cfg.tower_entity);
    out.push({ key: "tower", entity: cfg.tower_entity, icon: "mdi:desktop-tower", label: t(hass, "tower_toggle"), on: !!ts && String(ts.state).toLowerCase() === "on" });
  }
  return out;
}

// A ventilation unit's controls: its mode, picked from a menu in the card
// (#54), and its humidity control switch.
function hrvControls(hass, cfg) {
  const out = [];
  const menu = hrvModeOptions(hass, cfg);
  if (menu) out.push(menu.kind === "speed" ? { key: "hrv_speed", entity: menu.entity, icon: "mdi:fan", label: t(hass, "hrv_speed"), menu: true }
    : { key: "hrv_mode", entity: menu.entity, icon: "mdi:tune-variant", label: t(hass, "hrv_mode"), menu: true });
  const hst = cfg.humidity_control_entity ? stateObj(hass, cfg.humidity_control_entity) : null;
  if (hst) out.push({ key: "hrv_humidity", entity: cfg.humidity_control_entity, icon: "mdi:water-percent", label: t(hass, "hrv_humidity"), on: ["on", "true"].includes(String(hst.state).toLowerCase()) });
  return out;
}

