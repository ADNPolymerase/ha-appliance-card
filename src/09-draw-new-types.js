// Drawings added in 3.10.0 after the HACF thread: a booster set and a sump
// pump, a pool robot, underfloor heating on hot water or electric, a spa, a
// sauna, an aquarium, a Linky meter and a Christmas tree. Drawn in SVG on a 120 x 135 field; what
// moves moves only on a machine carrying nt-on, staggered through --d0, and
// the robot's cable and the sump's float follow their SMIL animations.
const NT_TYPES = ["heated_blanket", "gas_cylinder", "bbq_thermometer", "workshop_tool", "steamer", "canister_vacuum", "water_dispenser", "power_strip", "food_processor", "frozen_treat", "drying_rack", "valve", "fingerbot", "cover", "pellet_grill", "water_pump", "floor_heating", "spa", "sauna", "aquarium", "meter", "christmas_tree", "mobility", "irrigation", "litter_box", "detector", "speaker", "console", "streamer", "climate_sensor", "storage_tank", "fresh_water_station", "solar_thermal", "wood_stove", "humidifier", "filament_dryer", "gas_fireplace"];
// How many spools a filament dryer holds (#93).
const FD_COUNTS = [1, 2, 4];
const FD_COLORS = ["#43a047", "#fb8c00", "#8e24aa", "#eceff1"];
const CONSOLE_LAYOUTS = ["ps1", "ps2", "ps3", "ps4", "ps4_pro", "ps5", "xbox", "xbox_360", "xbox_one", "xbox_series_x", "xbox_series_s", "switch", "switch_2", "switch_lite", "ps_vita", "nes", "snes", "n64", "gamecube", "wii", "megadrive", "arcade_bartop", "arcade_upright", "pincab", "racing_sim"];
const IRRIGATION_LAYOUTS = ["sprinkler", "tap", "drip", "flowers"];
// A tap timer: the generic one or Sonoff's, on a brick wall, white render or
// a standpipe (#85).
const TAP_MODELS = ["generic", "sonoff"];
const TAP_WALLS = ["brick", "render", "none"];
const LITTER_LAYOUTS = ["globe", "box"];
const DETECTOR_LAYOUTS = ["smoke", "co", "leak", "door", "vibration", "glass"];
// The models drawn for each new detector, the first one when none is known.
const DETECTOR_MODELS = { door: ["sonoff", "aqara", "hue", "thirdreality", "ikea"], vibration: ["aqara", "tuya"], glass: ["ring", "ajax"] };
// The door a contact sits on: a wooden door (default), the same with its top
// panel glazed, an interior glass door,
// an entrance door, plain or with its glass strip, a sliding glass patio door
// or a sliding barn door. A window keeps its sash.
const DOOR_STYLES = ["wood", "glass_top", "glass", "external", "external_glass", "sliding_glass", "sliding_wood", "pocket", "garage", "gate", "sliding_gate"];
// A gate: one leaf or two, and the side it opens to (the hinge of one leaf,
// where a sliding gate goes).
const gateLeavesOf = (cfg) => (Number(cfg.gate_leaves) === 2 ? 2 : 1);
const gateSideOf = (cfg) => (cfg.gate_side === "right" ? "right" : "left");
// The window a contact sits on (HACF #176): one sash, two, a sliding window
// or a small one; and the colour of its frame, white or anthracite.
const WINDOW_STYLES = ["casement", "double", "sliding", "small", "tilt"];
const FRAME_COLORS = ["white", "anthracite"];
// A finger bot's drawing (HACF #163), its colour, how long a press shows and
// the power that means its plug is charging it.
const FINGERBOT_LAYOUTS = ["plus", "switchbot", "classic"];
// A motorised shut-off valve (#123): Aqara's box or the Tuya capsule.
const VALVE_LAYOUTS = ["aqara", "tuya"];
// A wall drying rack with a contact sensor (#124): a fold-down box, an
// accordion under a shelf, or a tilting wooden frame.
const RACK_LAYOUTS = ["box", "accordion", "frame"];
// A power strip with a switch per socket: Shelly's Power Strip 4 (white or
// black), or a plain one, its USB ports switched on their own when it has
// them. Up to six sockets, one entity each.
const STRIP_LAYOUTS = ["shelly", "classic", "plug"];
// The strip lying, or standing with each socket's name and state beside it.
const STRIP_ORIENTATIONS = ["horizontal", "vertical"];
const STRIP_MAX = 6;
// A socket drawing a few watts is at work; below, it is only switched on.
const STRIP_RUN_W = 2;
const STRIP_NAME_RE = /multiprise|power.?strip|(^|[^a-z])pstrip|shellypstrip|s4pl|steckdosenleiste|mehrfachsteckdose|regleta|multipresa|ciabatta|stekkerdoos|grenuttag|grenuttak|stikdase|listwa.?zasil|prodluzovaci|elosztosor|socket.?strip|outlet.?strip/;
// A plug on its own, in the card's languages and by the usual models: a
// Shelly Plug, a Tapo P100/P110, a Nous A1, a Meross, a Sonoff S26/S40, an
// Eve Energy, an AVM FRITZ!DECT 200.
const PLUG_NAME_RE = /smart.?plug|(^|[^a-z])plug([^a-z]|$)|(^|[^a-z])prise(s)?([^a-z]|$)|prise.?connect|(^|[^a-z])steckdose([^a-z]|$)|zwischenstecker|smart.?steckdose|(^|[^a-z])enchufe|(^|[^a-z])presa(.?smart|.?intelligente)?([^a-z]|$)|(^|[^a-z])stekker|slimme.?stekker|(^|[^a-z])stopcontact|smartplug|shelly.?plug|tapo.?p1\d\d|(^|[^a-z])p1[01]0([^a-z]|$)|nous.?a1|meross.?mss|sonoff.?s(26|40|60)|eve.?energy|fritz.?dect.?2\d\d/;
// A kitchen robot on its plug (HACF #170): Thermomix TM31 or TM6.
const FP_LAYOUTS = ["tm31", "tm6"];
const FP_COOK_W = 600;
// A propane cylinder on a level sensor (#154): the European 5, 11 and 33 kg
// steel bottles, drawn in their own size and colour, low then almost empty
// at two levels in %.
const GAS_LAYOUTS = ["5kg", "11kg", "33kg"];
// Width and full height in the drawing, after the real ratios (5 kg 229 x
// 505 mm, 11 kg 300 x 610 mm, 33 kg 318 x 1300 mm).
const GAS_SIZES = { "5kg": [46, 101], "11kg": [55, 112], "33kg": [29, 119] };
const GAS_COLORS = { grey: "#8f8b78", red: "#c8312b", green: "#3f8f4a", blue: "#2f6fb0", yellow: "#e0b32a", white: "#eceff1" };
const GAS_LOW = 20;
const GAS_CRITICAL = 10;
const GAS_NAME_RE = /propan|(^|[^a-z])(lpg|gpl|glp)([^a-z]|$)|butan|gas.?(cylinder|bottle|tank.?level|level)|bouteille.?(de.?)?gaz|gasflasche|bombola.?(del.?|a.?)?gas|bombona|gasfles|gasolflaska|gassflaske|gasflaske|butla.?gaz|mopeka|epttech|lpg.?2412/;
function gasLayoutOf(cfg, st) {
  if (GAS_LAYOUTS.includes(String(cfg.gas_layout))) return String(cfg.gas_layout);
  const cap = numberOrNull(cfg.gas_capacity);
  if (cap !== null && cap > 0) return cap >= 20 ? "33kg" : cap <= 7 ? "5kg" : "11kg";
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /(^|[^0-9])3[35].?kg|(^|[^0-9])3[35]([^0-9]|$)/.test(hay) ? "33kg" : /(^|[^0-9.])5.?kg|(^|[^0-9])[56]([^0-9]|$)/.test(hay) ? "5kg" : "11kg";
}
const gasCapacityOf = (cfg, layout) => { const n = numberOrNull(cfg.gas_capacity); return n !== null && n > 0 ? n : parseFloat(layout); };
// A BBQ thermometer (#156): Weber's iGrill Mini (one probe) and iGrill 2/3,
// a MEATER and its block, or a box with a screen (Inkbird, ThermoPro).
const BBQ_LAYOUTS = ["igrill_mini", "igrill", "meater", "display"];
const BBQ_NAME_RE = /^(?!.*(oven|(^|[^a-z])four([^a-z]|$)|backofen|horno|forno|piekarnik|ugn|trouba|suto)).*(igrill|meater|inkbird|(^|[^a-z])(ibt|ibbq)|thermopro|fireboard|tappecue|weber.?connect|meat.?(thermo|probe)|bbq.?(thermo|probe)|grill.?thermo|thermo.?sonde|sonde.?(de.?)?(viande|cuisson)|fleisch.?thermo|braten.?thermo|grill.?thermometer|termometro.?(de.?|per.?(la.?)?)?(carne|barbacoa)|vlees.?thermo|kott.?termo|stek.?termo|termometr.?do.?mies)/;
function bbqLayoutOf(cfg, st) {
  if (BBQ_LAYOUTS.includes(cfg.bbq_layout)) return cfg.bbq_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.probe_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/meater/.test(hay)) return "meater";
  if (/igrill.?mini|(^|[^a-z])mini([^a-z]|$)/.test(hay)) return "igrill_mini";
  if (/igrill|weber/.test(hay)) return cfg.probe_2_entity ? "igrill" : "igrill_mini";
  if (/inkbird|ibt|ibbq|thermopro|fireboard|screen|display|lcd/.test(hay)) return "display";
  return cfg.probe_2_entity ? "display" : "igrill_mini";
}
// A heated blanket (#157): over a bed, its two sides heated apart on a
// double one, or a throw. Its level from a number or a select, its own or
// the state's; on a plug alone, heating above the threshold, keeping warm
// below it while the plug is on.
const BLANKET_LAYOUTS = ["bed", "throw"];
const BLANKET_COLORS = { cream: "#e8dcc4", grey: "#a3a8ad", navy: "#3a4c70", red: "#8a3440", sage: "#93a88e", white: "#eef0f1" };
const BLANKET_NAME_RE = /heat(ed|ing)?.?(blanket|throw|under.?blanket|mattress.?(pad|cover|topper)|over.?blanket)|electric.?(blanket|throw)|(^|[^a-z])under.?blanket|couverture.?chauffante|surmatelas.?chauffant|chauffe.?lit|plaid.?chauffant|heizdecke|w(a|ae)rme.?unterbett|heiz.?unterbett|manta.?(electrica|termica)|calienta.?camas|termocoperta|scalda.?letto|coperta.?(elettrica|termica)|elektrische.?deken|warmte.?deken|elektrisk.?filt|varme.?filt|varme.?teppe|varme.?t(a|ae)ppe|elektrisk.?t(a|ae)ppe|koc.?elektryczny|elektricka.?deka|vyhrivaci.?deka|elektromos.?takaro|elektrikli.?battaniye|isitmali.?battaniye|\u7535\u70ed\u6bef|\u96fb\u71b1\u6bef|\u044d\u043b\u0435\u043a\u0442\u0440\u043e\u043e\u0434\u0435\u044f\u043b/;
function blanketLayoutOf(cfg, st) {
  if (BLANKET_LAYOUTS.includes(cfg.blanket_layout)) return cfg.blanket_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /throw|plaid|uberwurf|ueberwurf|plaid|manta.?de.?sofa|sofa|couch|canape/.test(hay) && !cfg.zone_2_entity && !cfg.heat_level_2_entity ? "throw" : "bed";
}
// Two sides heated apart: a second state or a second level.
const blanketDual = (cfg) => !!(cfg.zone_2_entity || cfg.heat_level_2_entity);
// Workshop tools, a food steamer and a canister vacuum (HACF #260), read
// from their plug: dark when off, a lit switch when ready, at work above the
// power threshold. What turns turns, the dust flies, only while it runs.
const TOOL_LAYOUTS = ["compressor", "drill_press", "table_saw", "miter_saw", "cnc", "lathe", "router_table", "dust_extractor", "sandblaster", "planer", "band_saw", "scroll_saw", "bench_grinder", "belt_grinder", "press", "welder", "plasma_cutter", "battery_charger"];
// The power from which a tool is at work, when the card sets none (HACF
// #264): a welder or a plasma cutter idles on its fan, a battery charger
// keeps a few watts once the pack is full; the others draw nothing until
// their motor starts.
const TOOL_ON_W = { planer: 50, band_saw: 30, scroll_saw: 15, bench_grinder: 30, belt_grinder: 40, press: 50, welder: 150, plasma_cutter: 300, battery_charger: 10 };
// What a tool at work says, when it is more than running.
const TOOL_RUN_LABELS = { welder: "tool_welding", plasma_cutter: "tool_cutting", bench_grinder: "tool_grinding", belt_grinder: "tool_grinding", press: "tool_pressing", compressor: "tool_compressing", dust_extractor: "tool_extracting", cnc: "tool_carving", sandblaster: "tool_blasting", steamer: "steamer_steaming", canister_vacuum: "vac_vacuuming" };
// A tool by its name, loose: the type is already a workshop tool.
const TOOL_LAYOUT_RES = [
  ["battery_charger", /charg|(^|[^a-z])lade|ladegerat|carica|cargador|carregador|oplad|laddare|lader|ladowark|nabijec|tolto|sarj|dc18r|al18|(^|[^a-z])(akku|battery|batterie|accu)([^a-z]|$)/],
  ["plasma_cutter", /plasma|plazm/],
  ["welder", /weld|soud|schwei(ss|\u00df)|soldad|saldat|lasapp|svets|sveis|svejs|spawar|svarec|svarov|hegeszt|kaynak|(^|[^a-z])(mig|mag|mma|tig|arc)([^a-z0-9]|$)/],
  ["belt_grinder", /belt|a.?bande|meuleuse.?stationnaire|bandschleif|lijadora.?de.?banda|(smeriglia|levigat)trice.?a.?nastro|bandsli|bandsch|tasmow|pasova.?brus|szalagcsiszol|serit.?zimpara|2x72|knife.?grind/],
  ["bench_grinder", /grind|touret|meul|schleif|esmeril|mola|smerigl|slijp|slip|sliber|szlifier|brusk|koszoru|taslama|tasl/],
  ["planer", /planer|jointer|rabot|degauchi|hobel|cepill|regruesa|pialla|schaaf|vandikte|hyvel|hovel|hovl|strugar|grubosc|srovnav|tloustkov|gyalu|planya/],
  ["scroll_saw", /scroll|chantourn|dekupier|calar|traforo|figuurza|lovsag|lovsav|wyrzynar|lupink|dekopir|kil.?testere/],
  ["band_saw", /band.?saw|ruban|bandsag|bandsa[ev]|bandsav|cinta|sega.?a.?nastro|lintzaag|pila.?tasm|pasova.?pila|szalagfur|serit.?testere/],
  ["press", /(^|[^a-z])(shop.?)?press(e)?([^a-z]|$)|hydraul|werkstattpresse|prensa|pressa|(^|[^a-z])(pers|lis|prasa|pres)([^a-z]|$)|verkstadspress|verkstedpresse|vaerkstedspresse|werkplaatspers/],
  ["sandblaster", /sand.?blast|sablage|sableuse|sandstrahl|chorread|sabbiat|straalcabine|blaster|piaskow|piskov|homokszor|kumlama/],
  ["dust_extractor", /dust|cyclone|zyklon|absaug|aspir|depoussi|shop.?vac|odpylacz|odsavac|elszivo|toz.?emici|camvac|festool.?ct/],
  ["router_table", /router.?table|defonceuse|frastisch|mesa.?de.?fresadora|freestafel|frasbord|fresebord|fraesebord|frezark.?stol|marozasztal|freze.?tezgah/],
  ["cnc", /(^|[^a-z])cnc|shapeoko|x.?carve|onefinity|sainsmart|genmitsu|(^|[^0-9])3018|grbl|carvera|fraiseuse|frezar|cnc.?fras/],
  ["lathe", /lathe|tour.?a.?bois|(^|[^a-z])tour([^a-z]|$)|drechsel|torno|tornio|draaibank|svarv|dreiebenk|drejebaenk|tokark|soustruh|eszterga|torna/],
  ["miter_saw", /mitr?e.?saw|miter|onglet|kapp|ingleta|troncatrice|afkort|kapsa|ukosnic|pokosov|gervago|gonye/],
  ["table_saw", /table.?saw|scie.?(sur.?)?table|tischkreis|sierra.?de.?mesa|sega.?da.?banco|tafelzaag|bordscirkel|bordsirkel|bordrundsav|pilarka|stolni.?pila|korfuresz|tezgah.?testere|sawstop|(^|[^a-z])scie([^a-z]|$)|(^|[^a-z])saw([^a-z]|$)/],
  ["drill_press", /drill|perceuse|bohr|taladro|trapano|boormachine|borr|wiertark|vrtack|furogep|matkap/],
  ["compressor", /compress|kompres|sprezark|compresor/],
];
// A workshop tool by its name, for the card left on auto: strict enough that a
// heat pump's compressor or a network router stay what they are.
const TOOL_NAME_RE = /planer|jointer|raboteuse|degauchisseuse|abricht|dickenhobel|band.?saw|scie.?a.?ruban|bandsage|scroll.?saw|scie.?a.?chantourner|dekupiersage|hydraulic.?press|shop.?press|presse.?(d.?atelier|hydraulique)|werkstattpresse|welder|welding|poste.?a.?souder|schwei(ss|\u00df)gerat|plasma.?cut|decoupeur.?plasma|plasmaschneid|bench.?grinder|touret|doppelschleif|belt.?grinder|meuleuse.?(a.?bande|stationnaire)|bandschleif|(makita|dewalt|milwaukee|ryobi|hikoki|festool|metabo|parkside|einhell|worx).{0,12}(charg|lade)|(charg|lade)[a-z]{0,8}.?(makita|dewalt|milwaukee|ryobi|hikoki|festool|metabo|parkside|einhell|worx)|soldadora|sierra.?de.?cinta|cepilladora|esmeriladora|cortadora.?(de.?)?plasma|prensa.?(hidraulica|de.?taller)|saldatrice|sega.?a.?nastro|pialla.?a.?filo|mola.?da.?banco|taglio.?plasma|pressa.?(idraulica|da.?officina)|seghetto.?da.?traforo|lasapparaat|lintzaag|vlakbank|vandiktebank|figuurzaag|werkbankslijper|plasmasnijder|werkplaatspers|bandslijper|chargeur.?(d.?)?outil|tool.?(battery.?)?charger|air.?compressor|compresseur.?(d.?)?(air|atelier|garage)|luftkompressor|druckluft.?kompressor|compresor.?de.?aire|drill.?press|perceuse.?(a.?)?colonne|saulenbohr|table.?saw|scie.?(sur.?)?table|scie.?(a.?)?onglet|tischkreissage|kappsage|mitre?.?saw|(^|[^a-z])cnc([^a-z]|$)|shapeoko|x.?carve|onefinity|wood.?lathe|tour.?a.?bois|drechselbank|router.?table|table.?de.?defonceuse|frastisch|dust.?(collector|extractor)|aspirateur.?(d.?)?atelier|absauganlage|shop.?vac|sand.?blast|sableuse|cabine.?de.?sablage|sandstrahl/;
const STEAMER_NAME_RE = /^(?!.*(garment|cloth|vetement|defroiss|kleider|iron|fer.?a)).*(cuit.?vapeur|food.?steamer|(^|[^a-z])steamer([^a-z]|$)|dampfgarer|vaporera|vaporiera|stoomkoker|angkokare|dampkoker|dampkoger|parowar|parni.?hrnec|parolo|buharli.?pisirici)/;
const CANISTER_NAME_RE = /canister|aspirateur.?traineau|(^|[^a-z])traineau|bodenstaubsauger|aspiradora.?de.?trineo|aspirapolvere.?a.?traino|sledestofzuiger|golvdammsugare|gulvstovsuger|numatic|cylinder.?vacuum/;
function toolLayoutOf(cfg, st) {
  if (TOOL_LAYOUTS.includes(cfg.tool_layout)) return cfg.tool_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.power_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  const hit = TOOL_LAYOUT_RES.find(([, re]) => re.test(hay));
  return hit ? hit[0] : "compressor";
}
// A water dispenser, chiller and carbonator (#140): a steel box under the
// sink with its CO2 cylinder and three-way tap, or a standing column.
const WD_LAYOUTS = ["under_sink", "column"];
// From its plug: the compressor cools from about 30 W, the carbonator pump
// adds well over 100 W.
const WD_COOL_W = 30;
const WD_CARB_W = 150;
const WD_NAME_RE = /water.?(dispenser|cooler|chiller)|erogatore|refrigeratore.?(d.?)?acqua|gasatore|frigogasatore|fontaine.?(a.?eau|d.?eau)|distributeur.?(d.?)?eau|refroidisseur.?d.?eau|wasserspender|wassersprudler|sprudler|dispensador.?de.?agua|enfriador.?de.?agua|waterdispenser|waterkoeler|vattenautomat|vattenkylare|dystrybutor.?wody|vodni.?automat|vizadagolo|carbonat|selfizz|glacier.?box/;
// A Ninja CREAMi or SLUSHi, or any ice cream or slush maker (HACF #217).
const FT_NAME_RE = /creami|slushi|ice.?cream.?maker|soft.?serve|slush(ie|y)?.?(machine|maker)|sorbeti?ere|turbine.?a.?glace|machine.?a.?(glace|granite)|eismaschine|softeis|heladera|maquina.?de.?helado|gelatiera|ijsmachine|glassmaskin|granizad/;
const FP_NAME_RE = /thermomix|(^|[^a-z])tm ?(31|5|6|7)([^0-9]|$)|monsieur.?cuisine|robot.?cuiseur|robot.?menager|kuchenmaschine|food.?processor|kitchen.?robot|cook.?expert|i.?companion|cookeo/;
const RACK_NAME_RE = /^(?!.*(filament|cheveux|hair|tumble|seche.?linge)).*(drying.?rack|clothes.?(rack|horse|airer|dryer.?rack)|(^|[^a-z])airer|etendoir|etendage|sechoir.?(mural|a.?linge)|waschestander|trockengestell|tendedero|stendibiancheria|stendino|droogrek|torkstall|torkstallning|t\u00f8rkestativ|torkestativ|torrestativ|suszarka.?(na.?pranie|scienna))/;
const VALVE_HANDLE_COLORS = ["red", "blue", "yellow", "black"];
const VALVE_FLUIDS = ["water", "gas"];
// How long a valve read from a switch is drawn turning after it changed.
const VALVE_SWING_MS = 2500;
// Named as a shut-off valve, never a garden one nor a radiator's.
const VALVE_NAME_RE = /^(?!.*(swv|irrig|garden|jardin|arros|sprink|thermostat|trv|radiat|heiz|chauff)).*(vc.?x01|valve.?controller|shut.?off|absperr|wasserventil|gasventil|hauptventil|vanne.?(d.?)?(arrivee|coupure|eau|gaz|motoris|principale)|electrovanne|manipulat|(water|gas|main).?valve|valvola|valvula|afsluiter|kulventil|zawor)/;
const FINGERBOT_COLORS = ["white", "black"];
const FB_PRESS_MS = 4000;
const FB_CLICK_MS = 15000;
const FB_CHARGE_W = 0.5;
// A finger bot by its name: Fingerbot, Adaprox, SwitchBot's Bot.
const FINGERBOT_NAME_RE = /finger.?bot|adaprox|switch.?bot.?bot|(^|[._\s])bot([._\s]|$)|button.?push(er)?|knopfdrucker|pousse.?bouton|appuie.?bouton/;
const GRILL_LAYOUTS = ["timberline", "drum", "cart", "vertical"];
const SPEAKER_LAYOUTS = ["turntable", "hifi", "dab_radio", "clock_radio", "cd_player", "cassette_deck", "jukebox", "smart", "homepod_mini", "sonos_one", "sonos_era100", "sonos_era300", "sonos_move", "soundbar", "bose_wave", "bose_500", "bose_soundlink", "bose_soundbar", "bookshelf", "echo_dot", "nest_mini", "sonos_five", "sonos_play", "sonos_roam", "sonos_ray", "sonos_amp", "sonos_port", "bose_ultra", "bose_portable", "bose_amp", "echo_dot_max", "focal_bird", "focal_od6", "denon_avr", "avr", "wiim_amp", "smart_clock"];
// Streaming boxes (#97). The app a box is in: its colour and its mark, read
// from the app's name or its package. A launcher is the home screen.
const STR_APPS = [
  [/netflix/, "#000000", "#e50914", "N", "netflix"],
  [/youtube.?music/, "#ff0000", "#ffffff", "\u266b", "youtubemusic"],
  [/youtube/, "#ffffff", "#ff0000", "\u25b6", "youtube"],
  [/disney.?(\+|plus)|^disney$/, "#0b2c8f", "#ffffff", "D+"],
  [/prime|amazon.?video|amazonvideo|(^|[^a-z])aiv([^a-z]|$)/, "#00a8e1", "#ffffff", "prime"],
  [/apple.?music|^(musique|music|musik|musica|muziek)$/, "#fa2d48", "#ffffff", "\u266b", "applemusic"],
  [/podcast/, "#8e44c9", "#ffffff", "\u25c9", "applepodcasts"],
  [/^(photos|fotos|foto|bilder)$|com\.apple\.(tv)?photos/, "#ffffff", "#ff9500", "\u2740"],
  [/^fitness$|com\.apple\.fitness/, "#0b0d0f", "#a6ff00", "\u25ce"],
  [/^arcade$|apple.?arcade/, "#ff2d55", "#ffffff", "A", "applearcade"],
  [/app.?store/, "#0d84ff", "#ffffff", "A", "appstore"],
  [/facetime/, "#34c759", "#ffffff", "FT"],
  [/^(reglages|settings|einstellungen|ajustes|impostazioni|instellingen)$|com\.apple\.(tv)?settings/, "#8e8e93", "#ffffff", "\u2699"],
  [/apple.?tv|com\.apple\.tv|tv\+/, "#111214", "#ffffff", "tv", "appletv"],
  [/plex/, "#282a2d", "#e5a00d", "\u276f", "plex"],
  [/spotify/, "#121212", "#1db954", "\u266b", "spotify"],
  [/deezer/, "#a238ff", "#ffffff", "\u266b", "deezer"],
  [/twitch/, "#9146ff", "#ffffff", "T", "twitch"],
  [/canal/, "#0b0d0f", "#ffffff", "C+"],
  [/molotov/, "#1d1d1b", "#ffffff", "M"],
  [/france.?tv|francetv/, "#1d3fbb", "#ffffff", "f.tv"],
  [/tfou/, "#ff7a00", "#ffffff", "TFOU"],
  [/okoo/, "#ff4f9a", "#ffffff", "okoo"],
  [/red.?bull/, "#001e3c", "#ffcc00", "RB"],
  [/(^|[^a-z])nhl([^a-z]|$)/, "#000000", "#ffffff", "NHL"],
  [/(^|[^a-z])fis([^a-z]|$)/, "#003d7c", "#ffffff", "FIS"],
  [/nordvpn/, "#4687ff", "#ffffff", "VPN", "nordvpn"],
  [/retroarch/, "#2b2b2b", "#ffffff", "RA", "retroarch"],
  [/(^|[^a-z])max([^a-z]|$)|hbo/, "#002be7", "#ffffff", "max", "max"],
  [/crunchyroll/, "#f47521", "#ffffff", "C", "crunchyroll"],
  [/karafun/, "#7b2cbf", "#ffffff", "\u266a"],
  [/kodi|xbmc/, "#17b2e7", "#ffffff", "K", "kodi"],
  [/arte/, "#f15a29", "#ffffff", "arte"],
  [/tf1/, "#0b3c8c", "#ffffff", "TF1"],
  [/(^|[^a-z0-9])m6([^a-z0-9]|$)|6play/, "#e4004b", "#ffffff", "M6"],
  [/paramount/, "#0064ff", "#ffffff", "P+"],
  [/dazn/, "#0c161c", "#f8ff13", "DAZN"],
  [/rakuten/, "#bf0000", "#ffffff", "R", "rakuten"],
  [/pluto/, "#2d2d2d", "#fff200", "P"],
  [/vlc/, "#f48b00", "#ffffff", "\u25b6", "vlcmediaplayer"],
  [/orange|tv.?d.?orange/, "#ff7900", "#ffffff", "TV"],
];
const STR_HOME_RE = /launcher|leanback|home.?screen|(^|[^a-z])home([^a-z]|$)|tvlauncher|accueil/;
// What a package calls itself when no name is given: the known ones by their
// own name, the others by the last word of the package.
const STR_APP_NAMES = [[/netflix/, "Netflix"], [/youtube.?music|youtube\.tv\.music/, "YouTube Music"], [/youtube/, "YouTube"], [/disney/, "Disney+"], [/amazonvideo|amazon\.avod|aiv/, "Prime Video"],
  [/com\.apple\.tv/, "Apple TV"], [/plexapp/, "Plex"], [/spotify/, "Spotify"], [/deezer/, "Deezer"], [/twitch/, "Twitch"], [/canal/, "myCANAL"], [/molotov/, "Molotov"], [/francetv|france\.tv/, "france.tv"],
  [/hbo|wbd\.max|\.max\./, "Max"], [/crunchyroll/, "Crunchyroll"], [/xbmc|kodi/, "Kodi"], [/arte/, "ARTE"], [/tf1/, "TF1+"], [/m6|6play/, "M6+"], [/paramount/, "Paramount+"], [/dazn/, "DAZN"]];
function strAppName(raw) {
  const s = String(raw || "").trim();
  if (!s || !/^[a-z0-9_]+(\.[a-z0-9_]+)+$/i.test(s)) return s;
  const hit = STR_APP_NAMES.find(([re]) => re.test(s.toLowerCase()));
  if (hit) return hit[1];
  const last = s.split(".").filter((w) => !/^(android|tv|app|apps|mobile|ninja|livingroom|leanback|com|org|net)$/i.test(w)).pop() || s.split(".").pop();
  return last.charAt(0).toUpperCase() + last.slice(1);
}
function strAppLook(name, known = false) {
  const s = stripAccents(String(name || "")).toLowerCase();
  if (!s || STR_HOME_RE.test(s)) return null;
  const hit = STR_APPS.find(([re]) => re.test(s));
  if (hit) return { bg: hit[1], fg: hit[2], mark: hit[3], logo: hit[4] || "" };
  if (known) return null;
  const first = String(name).trim().charAt(0).toUpperCase();
  return { bg: "#455a64", fg: "#ffffff", mark: /[A-Z0-9]/.test(first) ? first : "\u25b6" };
}
// A streaming box by its name or its device's model: an Apple TV, a Fire TV,
// a Chromecast or a Google TV Streamer, a Shield, a Roku, a Xiaomi box, a
// Freebox player, an operator's set-top box, an Android box or an HDMI stick.
const STREAMER_LAYOUTS = ["apple_tv", "fire_tv_cube", "fire_tv_stick", "google_tv_streamer", "chromecast", "shield", "shield_pro", "roku", "mi_box", "freebox", "decoder", "bluray", "dvd", "vhs", "box", "stick"];
const STREAMER_NAME_RE = /blu.?ray|(^|[^a-z])(dvd|vhs|vcr)([^a-z]|$)|magnetoscope|video.?(cassette.?)?recorder|videorecorder|videorekorder|videoregistratore|videograbadora|videogravador|magnetowid|apple.?tv|appletv|chromecast|google.?tv|fire.?tv|fire.?stick|firestick|amazon.{0,3}aft[a-z0-9]+|nvidia.?shield|shield.?(android.?)?tv|(^|[^a-z])shield([^a-z]|$)|(^|[^a-z])roku|mi.?box|xiaomi.?(tv.?)?box|(^|[^a-z])tv.?box|android.?(tv.?)?box|freebox.?(player|pop|mini|delta|revolution|ultra)|free.?player|livebox.?(tv|play)|liveboxtv|orange.?tv|decodeur|decoder|set.?top|(^|[^a-z])stb([^a-z]|$)|bbox.?(tv|miami|4k|player|decodeur)|sfr.?(tv|decodeur)|tivo|sky.?q([^a-z]|$)|magenta.?tv|(^|[^a-z])onn([^a-z]|$)|homatics|formuler|zappiti|dune.?hd|enigma2|osmc|coreelec|libreelec|streaming.?(box|stick|player)/;
function streamerLayoutOf(cfg, st) {
  if (STREAMER_LAYOUTS.includes(cfg.streamer_layout)) return cfg.streamer_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  const re = [["apple_tv", /apple.?tv|appletv/], ["fire_tv_cube", /fire.?tv.?cube|amazon.{0,3}(aftr|aftga)/], ["fire_tv_stick", /fire.?tv|fire.?stick|firestick|amazon.{0,3}aft/],
    ["google_tv_streamer", /google.?tv.?streamer|tv.?streamer/], ["chromecast", /chromecast|google.?tv/], ["shield_pro", /shield.?(android.?)?(tv.?)?pro/], ["shield", /shield|nvidia/],
    ["stick", /roku.*stick|stick.*roku|streaming.?stick/], ["roku", /roku/], ["mi_box", /mi.?box|xiaomi|tv.?box.?s([^a-z]|$)/], ["freebox", /freebox|free.?player/],
    ["vhs", /(^|[^a-z])(vhs|vcr)([^a-z]|$)|magnetoscope|video.?(cassette.?)?recorder|videorecorder|videorekorder|videoregistratore|videograbadora|videogravador|magnetowid|videobandspelare/], ["bluray", /blu.?ray|uhd.?(player|lecteur)|ubp.?x|dp.?ub|bdp/], ["dvd", /(^|[^a-z])dvd/],
    ["decoder", /livebox|orange|decodeur|decoder|set.?top|(^|[^a-z])stb([^a-z]|$)|bbox|sfr|tivo|sky.?q|magenta|enigma2|formuler|zappiti|dune.?hd/], ["stick", /stick|dongle/]];
  const hit = re.find(([, r]) => r.test(hay));
  return hit ? hit[0] : "box";
}
// The colour of an operator's light, or a stick's: Orange, Bouygues, SFR, Roku.
function streamerBrandOf(cfg, st) {
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /livebox|orange/.test(hay) ? "#ff7900" : /bbox|bouygues/.test(hay) ? "#00a6e0" : /sfr/.test(hay) ? "#e2001a" : /roku/.test(hay) ? "#6f2da8" : "";
}
// A temperature and humidity sensor by its name or its device's model: Sonoff's
// disc, square and screens, Aqara's cushion, the Tuya round screen, a stick.
const THS_LAYOUTS = ["disc", "square", "cushion", "stick", "lcd_stand", "lcd_probe", "lcd_round", "co2_eink", "co2_box", "co2_netatmo", "co2_netatmo_module", "switchbot_co2", "switchbot_pro", "switchbot_meter", "switchbot_plus", "switchbot_outdoor"];
const THS_NAME_RE = /snzb.?02|wsdcgq|lumi.?(weather|sensor.?ht)|(^|[^a-z0-9])ts0201([^a-z0-9]|$)|zg.?227|(^|[^a-z0-9])th01([^a-z0-9]|$)|temp(erature)?.?(and.?|&.?)?humidity.?sensor|thermo.?hygro/;
function thsLayoutOf(cfg, st) {
  if (THS_LAYOUTS.includes(cfg.climate_sensor_layout)) return cfg.climate_sensor_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  // SwitchBot's meters (#121), by their model: WoTHPc for the Meter Pro CO2,
  // WoIOSensorTH for the Indoor/Outdoor Meter. The Meter Pro and the Meter
  // Pro CO2 may report the same model, so a CO2 reading tells them apart.
  if (/switch.?bot|wothp|woiosensor|wosensorth/.test(hay)) {
    const co2 = !!cfg.co2_entity || (st && st.attributes && st.attributes.device_class === "carbon_dioxide");
    if (/woiosensor|indoor.?outdoor|outdoor|exterieur|aussen/.test(hay)) return "switchbot_outdoor";
    if (co2 || /wothpc|co2/.test(hay)) return "switchbot_co2";
    if (/wothp|meter.?pro/.test(hay)) return "switchbot_pro";
    if (/plus|wosensorthp/.test(hay)) return "switchbot_plus";
    return "switchbot_meter";
  }
  // A CO2 monitor (#108): Aranet4, AirGradient, Netatmo's indoor station or
  // its additional module (the one without a pressure or a noise reading).
  if (/aranet/.test(hay)) return "co2_eink";
  if (/airgradient|air.?gradient/.test(hay)) return "co2_box";
  if (/netatmo|namain|namodule4|smart.?indoor/.test(hay)) return /namodule4|indoor.?module|module.?interieur|additional|zusatz/.test(hay) ? "co2_netatmo_module" : "co2_netatmo";
  if (st && st.attributes && (st.attributes.device_class === "carbon_dioxide" || cfg.co2_entity)) return "co2_eink";
  const re = [["lcd_probe", /snzb.?02.?(ld|wd)/], ["lcd_stand", /snzb.?02.?d/], ["disc", /snzb.?02.?p|zg.?227/], ["square", /snzb.?02/], ["cushion", /wsdcgq|lumi.?(weather|sensor.?ht)|aqara/],
    ["stick", /(^|[^a-z0-9])th01([^a-z0-9]|$)/], ["lcd_round", /ts0201|with.?display/]];
  const hit = re.find(([, r]) => r.test(hay));
  return hit ? hit[0] : "disc";
}
// Its colour, read in Celsius: cold, comfortable, warm, hot.
const thsColor = (c) => c === null || c === undefined ? "#9aa0a6" : c < 16 ? "#2f8fe0" : c < 26 ? "#43a047" : c < 30 ? "#fb8c00" : "#e53935";
const MOBILITY_LAYOUTS = ["scooter", "offroad", "ebike", "gyropode", "motorcycle", "charger"];
const PUMP_LAYOUTS = ["booster", "sump", "circulator"];
const CIRC_MODELS = ["grundfos", "wilo", "dab", "generic"];
const FLOOR_LAYOUTS = ["water", "electric"];
const SPK_RADIO_URI_RE = /^(x-rincon-mp3radio|x-sonosapi-stream|x-sonosapi-radio|x-sonosapi-hls)|^radio[:/]/i;
const HUMIDIFIER_ONLY_FIELDS = ["mist_level_entity", "low_water_entity", "tank_lifted_entity", "night_light_entity"];
const NT_ONLY_FIELDS = {
  heated_blanket: ["blanket_layout", "blanket_color", "heat_level_entity", "zone_2_entity", "heat_level_2_entity", "remaining_time_2_entity", "blanket_controls"],
  filament_dryer: ["spool_count", "spool_colors"],
  humidifier: HUMIDIFIER_ONLY_FIELDS,
  water_pump: ["pump_layout", "pressure_entity", "level_entity", "high_level_entity", "level_max", "head_entity", "control_mode_entity", "circulator_model", "max_speed"],
  floor_heating: ["floor_layout", "cooling_entity"],
  spa: ["bubbles_entity"],
  christmas_tree: ["tree_palette", "presents"],
  mobility: ["mobility_layout"],
  irrigation: ["irrigation_layout", "zone_entity", "rain_delay_entity", "soil_moisture_entity", "next_run_entity", "tap_model", "tap_wall", "watering_duration_entity"],
  litter_box: ["litter_layout", "waste_drawer_entity", "litter_level_entity", "pet_weight_entity", "visits_entity", "cat_present_entity", "last_use_entity"],
  detector: ["detector_layout", "detector_model", "door_style", "window_style", "frame_color", "vibration_entity", "glass_break_entity", "co_level_entity", "co_entity", "tamper_entity"],
  valve: ["valve_layout", "valve_fluid", "valve_handle_color", "leak_entity"],
  drying_rack: ["rack_layout", "rack_color"],
  power_strip: ["strip_layout", "strip_orientation", "outlets", "usb_entity"],
  food_processor: ["food_layout", "thermomix_color"],
  canister_vacuum: ["vacuum_color"],
  workshop_tool: ["tool_layout", "tool_pressure_entity", "tool_progress_entity", "tank_color", "battery_color"],
  frozen_treat: ["frozen_layout", "frozen_flavor"],
  water_dispenser: ["water_dispenser_layout", "dispensing_entity", "dispense_mode_entity", "refill_entity", "water_total_entity", "co2_cylinder_entity", "maintenance_entity", "cooling_threshold", "carbonation_threshold"],
  gas_fireplace: ["flame_entity", "flame_height_entity", "thermostat_entity", "pilot_entity"],
  fingerbot: ["fingerbot_layout", "fingerbot_color", "bot_mode_entity", "lower_entity", "upper_entity", "sustain_entity", "reverse_entity", "touch_entity"],
  speaker: ["speaker_layout", "speaker_color", "alarms_entity", "timers_entity", "alarm_volume_entity"],
  console: ["console_layout", "game_entity", "playtime_entity", "playtime_left_entity", "system_entity", "image_entity", "arcade_color", "arcade_p1_color", "arcade_p2_color"],
  streamer: ["streamer_layout", "app_entity"],
  climate_sensor: ["climate_sensor_layout", "co2_entity", "co2_warning", "co2_alert", "netatmo_color"],
  cover: ["cover_layout", "cover_color", "fabric_color", "fabric_stripes", "cover_wall", "light_entity"],
  pellet_grill: ["grill_layout", "large_temperature", "grill_state_entity", "pellet_level_entity", "probe_entity", "probe_target_entity", "probe_2_entity", "probe_2_target_entity", "probe_state_entity", "probe_alarm_entity", "timer_end_entity", "timer_complete_entity", "super_smoke_entity", "keep_warm_entity"],
  storage_tank: ["temperature_entities", "charge_entity", "charge_min_temp", "charge_max_temp", "tank_volume", "sources", "consumers"],
  fresh_water_station: ["primary_temperature_entity", "cold_water_temperature_entity", "circulation_entity", "circulation_mode_entity", "supply_margin"],
  solar_thermal: ["collector_style", "collector_temperature_entity", "tank_temperature_entity", "collector_shutdown_entity", "tank_full_entity", "stagnation_temp", "heat_power_entity"],
  wood_stove: ["water_jacket", "burning_temp", "embers_temp", "temperature_scale", "flow_temperature_entity", "valve_entity", "last_fire_entity", "overheat_temp"],
  meter: ["clamp_2_entity", "clamp_3_entity", "clamp_1_name", "clamp_2_name", "clamp_3_name", "tariff_entity", "high_power", "meter_layout", "today_entity", "total_entity", "export_total_entity", "meter_direction"],
};
// Optional readings on the older types: each is a line when its entity is
// set. A level is a caution when low, an open window or an unlocked ride too.
const OPT_LINES = {
  oven: [{ field: "meat_probe_entity", key: "opt_meat_probe", icon: "mdi:thermometer-probe", label: "sec_meat_probe", domains: ["sensor"], target: "meat_probe_target_entity", targetLabel: "sec_meat_probe_target" }],
  washer: [
    { field: "detergent_level_entity", key: "opt_detergent", icon: "mdi:bottle-tonic-outline", label: "sec_detergent", domains: ["sensor", "binary_sensor", "number"], level: true },
    { field: "softener_level_entity", key: "opt_softener", icon: "mdi:flower-outline", label: "sec_softener", domains: ["sensor", "binary_sensor", "number"], level: true },
    { field: "wash_temperature_entity", key: "opt_wash_temp", icon: "mdi:thermometer-water", label: "sec_wash_temp", domains: ["sensor", "select", "number"] },
    { field: "spin_speed_entity", key: "opt_spin", icon: "mdi:rotate-right", label: "sec_spin", domains: ["sensor", "select", "number"] }],
  water_heater: [
    { field: "heater_mode_entity", key: "opt_heater_mode", icon: "mdi:tune-variant", label: "sec_heater_mode", domains: ["sensor", "select", "input_select", "water_heater"] },
    { field: "showers_entity", key: "opt_showers", icon: "mdi:shower-head", label: "sec_showers", domains: ["sensor"] }],
  space_heater: [
    { field: "pilot_mode_entity", key: "opt_pilot", icon: "mdi:sine-wave", label: "sec_pilot_mode", domains: ["select", "sensor", "input_select", "climate"], pilot: true },
    { field: "window_entity", key: "opt_window", icon: "mdi:window-open-variant", label: "sec_window", domains: ["binary_sensor"], window: true }],
  towel_warmer: [
    { field: "pilot_mode_entity", key: "opt_pilot", icon: "mdi:sine-wave", label: "sec_pilot_mode", domains: ["select", "sensor", "input_select", "climate"], pilot: true },
    { field: "window_entity", key: "opt_window", icon: "mdi:window-open-variant", label: "sec_window", domains: ["binary_sensor"], window: true }],
  mobility: [
    { field: "range_entity", key: "opt_range", icon: "mdi:map-marker-distance", label: "sec_range", domains: ["sensor"] },
    { field: "vehicle_lock_entity", key: "opt_lock", icon: "mdi:lock", label: "sec_vehicle_lock", domains: ["lock", "binary_sensor", "switch"], lock: true }],
  spa: [
    { field: "water_ph_entity", key: "opt_ph", icon: "mdi:ph", label: "section_ph", domains: ["sensor"] },
    { field: "water_chlorine_entity", key: "opt_chlorine", icon: "mdi:flask-outline", label: "sec_water_chlorine", domains: ["sensor"] }],
  aquarium: [
    { field: "water_ph_entity", key: "opt_ph", icon: "mdi:ph", label: "section_ph", domains: ["sensor"] },
    { field: "aquarium_filter_entity", key: "opt_aq_filter", icon: "mdi:pump", label: "sec_aq_filter", domains: ["switch", "binary_sensor", "sensor"], running: true }],
};
function optLines(hass, cfg, type) {
  const out = [];
  for (const o of OPT_LINES[type] || []) {
    const id = cfg[o.field];
    const s = id ? stateObj(hass, id) : null;
    if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) continue;
    const raw = String(s.state).trim().toLowerCase();
    const binary = ["binary_sensor", "switch", "input_boolean"].includes(domainOf(id));
    let value, icon = o.icon, caution = false;
    // A pilot wire's mode in words, and its menu (HACF #255).
    if (o.pilot) {
      const pm = pilotMenuOf(hass, cfg);
      out.push({ key: o.key, icon, label: t(hass, o.label), entity: id, menu: pm ? "pilot" : "",
        value: keepTogether(pilotLabel(hass, s, domainOf(id) === "climate" ? s.attributes.preset_mode : s.state, cfg)) });
      continue;
    }
    if (o.window) {
      const open = NT_ON.includes(raw);
      value = t(hass, open ? "mb_open" : "mb_closed"); caution = open; if (!open) icon = "mdi:window-closed-variant";
    } else if (o.lock) {
      // A binary sensor of class lock is on when unlocked; Bosch's lock_enabled,
      // with no class on purpose, is on when the lock is on.
      const lockSt = stateObj(hass, id);
      const lockClass = domainOf(id) === "binary_sensor" && (!lockSt || !lockSt.attributes || lockSt.attributes.device_class === "lock" || !lockSt.attributes.device_class && !/lock.?enabled|enabled|active/.test(id));
      const locked = ["locked", "on", "true", "1"].includes(raw) && !lockClass;
      const unlocked = lockClass ? NT_ON.includes(raw) : !locked;
      value = t(hass, unlocked ? "lock_unlocked" : "lock_locked"); icon = unlocked ? "mdi:lock-open-variant" : "mdi:lock"; caution = unlocked;
    } else if (o.running) {
      const on = NT_ON.includes(raw) || raw === "running";
      value = t(hass, on ? "opt_running" : "opt_stopped"); caution = !on;
    } else if (o.level && binary) {
      const low = NT_ON.includes(raw);
      value = t(hass, low ? "opt_low" : "opt_ok"); caution = low;
    } else {
      value = formatInfoValue(s, hass, null, cfg, id);
      const v = numberOrNull(s.state);
      if (o.level && v !== null && (unitOf(hass, id) || "%") === "%") caution = v <= 15;
      const tv = o.target ? numericState(hass, cfg[o.target]) : null;
      if (tv !== null) value = `${value} / ${formatInfoValue(stateObj(hass, cfg[o.target]), hass, null, cfg, cfg[o.target])}`;
    }
    out.push({ key: o.key, icon, label: t(hass, o.label), value: keepTogether(String(value)), entity: id, caution });
  }
  return out;
}
// By name, in the languages the card speaks; "whirlpool" is left out, it is a
// maker of washing machines too.
const NT_NAME_RES = [
  ["filament_dryer", /filament.?dry|dry.?box|filament.?(trockner|droger)|sech\w*.?(de.?)?(filament|bobine)|space.?pi|sunlu.?(s[124]|fd)|polydryer|filadryer/],
  // Not its domain alone, humidifier.basement may well dry the basement.
  ["humidifier", /^(?!.*(dehumid|deshumid|entfeucht|deumidif|ontvocht|avfukt|affugt|osuszacz|odvlh)).*(humidifier(?!\.)|humidificateur|luftbefeuchter|humidificador|umidificatore|luchtbevochtiger|luftfuktare|luftfukter|luftfugter|nawilzacz|zvlhcovac|\u52a0\u6e7f)/],
  ["fresh_water_station", /frischwasser|fresh.?water.?(station|module)|freshwater|station.?(d.?)?eau.?(fraiche|chaude)|module.?(d.?)?eau.?chaude|(^|[^a-z])fws([^a-z]|$)/],
  ["storage_tank", /pufferspeicher|(^|[^a-z])puffer|buffer.?tank|ballon.?tampon|thermal.?store|schichtspeicher|serbatoio.?(inerziale|di.?accumulo)|deposito.?de.?inercia|buffertank|zbiornik.?buforowy/],
  ["solar_thermal", /solar.?therm|solarthermie|solaire.?thermique|thermique.?solaire|kollektor|collector.?temp|capteur.?solaire|solar.?pump|solarpumpe|solar.?collector/],
  ["pellet_grill", /traeger|timberline|ironwood|woodridge|pit.?boss|prime.?polaris|recteq|rec.?tec.?grill|camp.?chef|woodwind|z.?grills|green.?mountain.?grill|(^|[^a-z])gmg([^a-z]|$)|grilla|pifire|smokefire|searwood|pellet.?(grill|smoker)|grill.?a.?pellet|(barbecue|fumoir).?(a.?)?granul/],
  ["heated_blanket", BLANKET_NAME_RE],
  ["bbq_thermometer", BBQ_NAME_RE],
  ["gas_cylinder", GAS_NAME_RE],
  // A gas fireplace (#130), before the wood stove that also says fireplace.
  ["gas_fireplace", /intellifire|gas.?fire.?place|fire.?place.?gas|heat.?(n|and|&).?glo|mertik|gaskamin|gas.?kamin|chemin\w*.?(au.?)?gaz|foyer.?(au.?)?gaz|insert.?gaz|haard.?gas|gashaard/],
  ["wood_stove", /^(?!.*(pellet|granul)).*((^|[^a-z])kamin|wood.?(stove|burner)|log.?(stove|burner)|poele.?(a.?)?bois|cheminee|holzofen|kachelofen|estufa.?de.?lena|stufa.?a.?legna|houtkachel|braskamin|vedovn|braendeovn|brandeovn|piec.?na.?drewno|fireplace)/],
  ["console", /sim.?racing|racing.?sim|sim.?rig|playseat|next.?level.?racing|trak.?racer|simulateur.?(de.?)?(course|conduite|pilotage)|rennsimulator|simulador.?de.?(carreras|conduccion)|simulatore.?di.?guida|racesimulator|used.?screen.?time|suspend.?software|playstation|(^|[^a-z])ps[1-5]([^a-z0-9]|$)|xbox|nintendo|gamecube|(^|[^a-z])(n64|snes|nes|wii|switch.?lite)([^a-z0-9]|$)|nintendo.?switch.?2|switch.?2.?(console|oled)|mega.?drive|genesis|console|konsole|consola|konsol/],
  ["streamer", STREAMER_NAME_RE],
  ["climate_sensor", THS_NAME_RE],
  ["litter_box", /scoopfree|purobot|litter|litiere|katzenklo|arenero|lettiera|kattlada|kuweta|kattebak|kattesand|(^|[^a-z])pura.?(x|max)/],
  ["irrigation", /arrosage|arroseur|watering|bhyve|netro|gardena(?!.?(sileno|mow))|irrigat|sprinkler|bewasserung|(^|[^a-z])riego|beregening|bevattning|vanning|vanding|nawadnian|zavlaz|opensprinkler|linktap|hydrawise|rachio|rain.?bird/],
  ["power_strip", STRIP_NAME_RE],
  ["fingerbot", FINGERBOT_NAME_RE],
  ["valve", VALVE_NAME_RE],
  ["drying_rack", RACK_NAME_RE],
  ["water_dispenser", WD_NAME_RE],
  // Hi-fi by its name (HACF #263, #264): a jukebox, a record player, a hi-fi
  // system, a DAB+ or clock radio, a CD player, a cassette deck.
  ["speaker", /(^|[^a-z])juke.?box|rock.?ola|wurlitzer|seeburg|turn.?table|platine.?(vinyle|disque|cd|k7|cassette)|tourne.?disque|plattenspieler|giradischi|tocadiscos|platenspeler|(^|[^a-z])hi.?fi|chaine.?(stereo|audio)|stereoanlage|kompaktanlage|minicadena|equipo.?de.?musica|impianto.?stereo|radio.?reveil|clock.?radio|radiowecker|radio.?despertador|radiosveglia|wekkerradio|klockradio|radiobudzik|(^|[^a-z])dab([^a-z+]|\+|$)|cd.?(player|spieler|speler)|lecteur.?(de.?)?cd|lettore.?cd|reproductor.?de.?cd|tape.?deck|tapedeck|cassette.?deck|kassettendeck|lecteur.?(de.?)?(k7|cassette)/],
  ["frozen_treat", FT_NAME_RE],
  ["food_processor", FP_NAME_RE],
  ["workshop_tool", TOOL_NAME_RE],
  ["steamer", STEAMER_NAME_RE],
  ["canister_vacuum", CANISTER_NAME_RE],
  ["detector", /x.?sense|smoke|fumee|detecteur.?(de.?)?(fumee|co|fuite)|monoxyde|carbon.?monoxide|(^|[^a-z])co.?(alarm|detector)|rauchmelder|detector.?de.?humo|rilevatore|rookmelder|brandvarnare|roykvarsler|roegalarm|czujnik.?dymu|water.?leak|fuite.?d.?eau|wassermelder|leak.?sensor/],
  ["christmas_tree", /christmas|xmas|(^|[^a-z])sapin|(^|[^a-z])noel([^a-z]|$)|weihnacht|tannenbaum|navidad|natale|kerstboom|julgran|juletre|juletrae|choink|vanocni.?strom/],
  ["aquarium", /aquari|akwari|akvari/],
  ["mobility", /ctek(?!.?chargestorm)|noco|optimate|tecmate|accumate|battery.?(charger|tender|maintainer)|trickle.?charg|chargeur.?(de.?)?batter|batterieladeg|erhaltungslad|caricabatter|cargador.?de.?bater|acculader|prostownik|druppellad|cowboy|vanmoof|(^|[.])niu([._\s]|$)|trottinette|e-?scooter|(^|[^a-z])scooter([^a-z]|$)|ninebot|(^|[^a-z])(velo|e-?bike|ebike|vae|pedelec)([^a-z]|$)|gyropode|gyroroue|monowheel|hoverboard|(^|[^a-z])moto([^a-z]|$)|motorcycle|super.?soco|sur.?ron|ausom|dualtron|kaabo|patinete|monopattino|hulajnoga|elsparkcykel|elsparkesykkel|kolobezka/],
  ["sauna", /sauna|saunum|huum|harvia|(^|[^a-z])(tylo|effe)([^a-z]|$)/],
  ["spa", /balboa|spanet|arctic.?spa|(^|[^a-z])(spa|gecko|jacuzzi|hot.?tub|bain.?nordique|whirlpoolwanne)([^a-z]|$)/],
  ["meter", /linky|compteur.?(electrique|edf|enedis)|smart.?meter|(^|[\s.])(electricity|gas|water).?meter|p1.?meter|(^|[^a-z])dsmr([^a-z]|$)|shelly.?(pro.?)?3?em([^a-z]|$)|tibber.?pulse|iammeter|ksem|homewizard.?(p1|kwh|energy)|(^|[^a-z])(teleinfo|papp|sinsts)([^a-z]|$)/],
  ["floor_heating", /plancher.?chauffant|underfloor|floor.?heat|fussbodenheizung|suelo.?radiante|pavimento.?radiante|vloerverwarming|golvvarme|gulvvarme|ogrzewanie.?podlog|podlahov/],
  ["water_pump", /grundfos|wilo|(^|[^a-z])alpha[23]([^a-z]|$)|surpresseur|booster|relevage|(^|[^a-z])sump|pompe.?(a.?eau|de.?puits|immergee)|water.?pump|well.?pump|(^|[^a-z])forage|tauchpumpe|hauswasser|hebeanlage/],
];
// A meter's drawing: the one chosen, else its unit and its name (#68). A
// Linky stays a Linky; gas and water by their device class or their name;
// otherwise the European electricity meter it always was.
const METER_LAYOUTS = ["linky", "box", "dome", "gas", "water", "clamp"];
function meterLayoutOf(cfg, st) {
  if (METER_LAYOUTS.includes(cfg.meter_layout)) return cfg.meter_layout;
  const a = (st && st.attributes) || {};
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.total_entity || ""} ${cfg.name || ""} ${a.friendly_name || ""} ${a[DEVICE_ATTR] || ""}`).toLowerCase();
  // Current clamps in the panel (HACF #249): a second clamp, or the name.
  if (cfg.clamp_2_entity || cfg.clamp_3_entity || /clamp|pince|(^|[^a-z])tores?([^a-z]|$)/.test(hay)) return "clamp";
  if (/linky|teleinfo|papp|sinsts/.test(hay)) return "linky";
  if (a.device_class === "gas" || /(^|[^a-z])(gas|gaz)([^a-z]|$)|gazpar/.test(hay)) return "gas";
  if (a.device_class === "water" || /water|(^|[^a-z])eau([^a-z]|$)|wasser|agua|acqua|water_meter/.test(hay)) return "water";
  // An index in kWh is drawn on the drums (#68).
  if (/wh$/i.test(String(a.unit_of_measurement || ""))) return "box";
  return "linky";
}
// The new drawings, picked or read from the name, the device class.
function irrigationLayoutOf(cfg, st) {
  if (IRRIGATION_LAYOUTS.includes(cfg.irrigation_layout)) return cfg.irrigation_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/goutte|drip|potager|vegetable|gemuse|huerto|(^|[^a-z])orto([^a-z]|$)|moestuin|kokska|warzyw/.test(hay)) return "drip";
  if (/massif|parterre|flower|fleur|blumen|flores|aiuola|bloem|rabatt|kwiat/.test(hay)) return "flowers";
  return /gardena|linktap|sonoff|(^|[^a-z])swv|robinet|(^|[^a-z])tap([^a-z]|$)|faucet|wasserhahn|grifo|rubinetto|kraan|kran|timer|valve|vanne/.test(hay) ? "tap" : "sprinkler";
}
function tapModelOf(cfg, st) {
  if (TAP_MODELS.includes(cfg.tap_model)) return cfg.tap_model;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /sonoff|(^|[^a-z])swv/.test(hay) ? "sonoff" : "generic";
}
function litterLayoutOf(cfg, st) {
  if (LITTER_LAYOUTS.includes(cfg.litter_layout)) return cfg.litter_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /petkit|pura|(^|[^a-z])box([^a-z]|$)|caja|scooper/.test(hay) ? "box" : "globe";
}
// Whether a detector's state is an alarm: on, or a word that says one, never
// a clear, an idle or an unavailable.
function detAlarmOf(raw) {
  return (NT_ON.includes(raw) || /alarm|smoke|detect|leak|wet|fuite|fumee|emergency|warning|mild|heavy|critical|danger/.test(raw)) && !/^(off|ok|clear|dry|normal|idle|test)$|^(no|not|un)[ _-]?|inactive/.test(raw);
}
// Its drawing: the one chosen, else its name. SwitchBot's says so, the first
// Fingerbot is the Adaprox one without Plus; a touch switch is the Plus's.
function valveLayoutOf(cfg, st) {
  if (VALVE_LAYOUTS.includes(cfg.valve_layout)) return cfg.valve_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /tuya|moes|zemismart|_tz[e3]|manipulat|nous|avatto|girier/.test(hay) && !/aqara|lumi/.test(hay) ? "tuya" : "aqara";
}
// What it shuts off: the fluid chosen, gas by its device class or its name,
// else water.
function valveFluidOf(cfg, st) {
  if (VALVE_FLUIDS.includes(cfg.valve_fluid)) return cfg.valve_fluid;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""}`).toLowerCase();
  return (st && st.attributes.device_class === "gas") || /(^|[^a-z])(gas|gaz)([^a-z]|$)/.test(hay) ? "gas" : "water";
}
// Its handle: the colour chosen, yellow on a gas valve, else red.
function valveHandleOf(cfg, st) {
  if (VALVE_HANDLE_COLORS.includes(cfg.valve_handle_color)) return cfg.valve_handle_color;
  return valveFluidOf(cfg, st) === "gas" ? "yellow" : "red";
}
function wdLayoutOf(cfg, st) {
  if (WD_LAYOUTS.includes(cfg.water_dispenser_layout)) return cfg.water_dispenser_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /column|colonne|cooler|fontaine|freestanding|standing|colonna|saule|columna|zuil/.test(hay) ? "column" : "under_sink";
}
function ftLayoutOf(cfg, st) {
  if (FT_LAYOUTS.includes(cfg.frozen_layout)) return cfg.frozen_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.power_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/slushi|slush/.test(hay)) return /duo|double|twin|fs4/.test(hay) ? "slushi_duo" : "slushi";
  if (/swirl|nc7/.test(hay)) return /scoop|nc702/.test(hay) ? "creami_scoop_swirl" : "creami_swirl";
  if (/(^|[^a-z])xl|nc6/.test(hay)) return "creami_xl";
  if (/deluxe|nc5/.test(hay)) return "creami_deluxe";
  return /nc302/.test(hay) ? "creami_bar" : "creami";
}
function fpLayoutOf(cfg, st) {
  if (FP_LAYOUTS.includes(cfg.food_layout)) return cfg.food_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /tm ?31|tm ?21|tm ?3/.test(hay) ? "tm31" : "tm6";
}
function stripLayoutOf(cfg, st) {
  if (STRIP_LAYOUTS.includes(cfg.strip_layout)) return cfg.strip_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/pstrip|s4pl/.test(hay)) return "shelly";
  // A single smart plug (HACF #263): one socket at most, a plug's name and no
  // strip's.
  const one = !(Array.isArray(cfg.outlets) && cfg.outlets.length > 1);
  if (one && !STRIP_NAME_RE.test(hay) && PLUG_NAME_RE.test(hay)) return "plug";
  return /shelly/.test(hay) ? "shelly" : "classic";
}
// The sockets: the list given, else the state entity alone. A socket without
// a power entity of its own takes the sensor named after its switch, as
// Zigbee2MQTT and Shelly name them (switch.x_l1, sensor.x_l1_power).
// A socket left empty in the list keeps its place, so the next ones stay
// where they are on the strip.
function stripOutlets(hass, cfg) {
  const given = (Array.isArray(cfg.outlets) ? cfg.outlets : []).slice(0, STRIP_MAX).map((o) => (typeof o === "string" ? { entity: o } : o || {}));
  const list = given.some((o) => o.entity) ? given : cfg.state_entity ? [{ entity: cfg.state_entity }] : [];
  return list.map((o) => {
    if (!o.entity) return { empty: true };
    const own = `sensor.${String(o.entity).split(".")[1] || ""}_power`;
    return { ...o, power_entity: o.power_entity || (hass && hass.states && hass.states[own] ? own : "") };
  });
}
function rackLayoutOf(cfg, st) {
  if (RACK_LAYOUTS.includes(cfg.rack_layout)) return cfg.rack_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /accordion|accordeon|ziehharmonika|extensible|scissor/.test(hay) ? "accordion" : /wood|bois|holz|frame|cadre|ladder|echelle/.test(hay) ? "frame" : "box";
}
function fingerbotLayoutOf(cfg, st) {
  if (FINGERBOT_LAYOUTS.includes(cfg.fingerbot_layout)) return cfg.fingerbot_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/switch.?bot|wohand|(^|[._\s])bot([._\s]|$)/.test(hay) && !/finger/.test(hay)) return "switchbot";
  if (!cfg.touch_entity && /adaprox/.test(hay) && !/plus/.test(hay)) return "classic";
  return "plus";
}
function detectorLayoutOf(cfg, st) {
  if (DETECTOR_LAYOUTS.includes(cfg.detector_layout)) return cfg.detector_layout;
  const dc = String((st && st.attributes.device_class) || "");
  if (dc === "moisture") return "leak";
  if (["door", "window", "opening", "garage_door"].includes(dc)) return "door";
  if (dc === "vibration") return "vibration";
  if (dc === "carbon_monoxide" || dc === "gas") return "co";
  if (dc === "smoke") return "smoke";
  // A CO alarm next to it makes it the smoke half of a combined alarm, before
  // a "smoke_co" name could guess a CO alarm.
  if (cfg.co_entity) return "smoke";
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/glass.?break|bris|verre|vitre|glasbruch|glass/.test(hay)) return "glass";
  if (/vibrat|shock|tilt/.test(hay)) return "vibration";
  if (/contact|opening|ouverture|(^|[^a-z])(door|porte|window|fenetre)([^a-z]|$)/.test(hay)) return "door";
  if (/leak|fuite|water|(^|[^a-z])eau([^a-z]|$)|wasser|fuga|perdita|lekk|lack|moisture|flood/.test(hay)) return "leak";
  if (/(^|[^a-z])co([^a-z0-9]|$)|monox|carbon|(^|[^a-z])gas([^a-z]|$)|(^|[^a-z])gaz([^a-z]|$)/.test(hay)) return "co";
  return "smoke";
}
// The door a contact is on: picked, else a sliding or a barn door read in the
// name; any other door stays the wooden one.
function doorStyleOf(cfg) {
  if (DOOR_STYLES.includes(cfg.door_style)) return cfg.door_style;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""}`).toLowerCase();
  if (/galandage|pocket|einschub|inbouwschuif|a.?scomparsa|empotrad/.test(hay)) return "pocket";
  if (/sectional|sectionnel|sektional|sezional|seccional|garage.?door|porte.?de.?garage|garagentor|garagedeur|puerta.?de.?garaje|porta.?da.?garage/.test(hay)) return "garage";
  // A driveway gate, sliding or swinging.
  if (/portail|(^|[^a-z])gate|einfahrtstor|hoftor|gartentor|(^|[^a-z])tor([^a-z]|$)|cancello|portao|verja|(^|[^a-z])hek([^a-z]|$)|grind|brama|(^|[^a-z])port([^a-z]|$)/.test(hay)) {
    return /sliding|coulissant|schiebe|scorrevole|corredera|deslizante|schuif|skjut|skyve|skyde|przesuw|posuvn/.test(hay) ? "sliding_gate" : "gate";
  }
  if (/barn|grange|scheune|schuur|granero|fienile|stodol/.test(hay)) return "sliding_wood";
  if (/sliding|patio|schuif|schiebe|coulissant|baie.?vitree|corredera|scorrevole|skjut|skyve|skyde|przesuw|posuvn|toloajto/.test(hay)) return "sliding_glass";
  return "";
}
// The seconds since a contact changed, while its door is still moving; 0 after.
function doorTransOf(st) {
  const since = st && st.last_changed ? (Date.now() - Date.parse(st.last_changed)) / 1000 : NaN;
  return since >= 0 && since < DOOR_TRANS_S ? Math.max(.001, since) : 0;
}
// The window: picked, else read in the name; one sash when nothing says otherwise.
function windowStyleOf(cfg) {
  if (WINDOW_STYLES.includes(cfg.window_style)) return cfg.window_style;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""}`).toLowerCase();
  if (/sliding|coulissant|schiebe|schuif|corredera|scorrevole|de.?correr|skjut|skyve|skyde|przesuw|posuvn|tolo/.test(hay)) return "sliding";
  if (/double|deux.?battants|2.?vantaux|french|zweiflug|doppel|dos.?hojas|due.?ante|dubbel|duas.?folhas|dwuskrzyd|dvoukrid|ketszarnyu/.test(hay)) return "double";
  if (/soufflet|abattant|hopper|tilt|kipp|basculant|abatible|uchyln|sklopn|bukoablak|bundhaengt|bundh.ngt|vippe/.test(hay)) return "tilt";
  if (/petite|small|klein|pequena|piccola|lucarne|vasistas|(^|[^a-z])wc([^a-z]|$)|toilet/.test(hay)) return "small";
  return "casement";
}
// The frame: picked, else anthracite for a garage door and the usual one for the rest.
function frameColorOf(cfg, style) {
  if (FRAME_COLORS.includes(cfg.frame_color)) return cfg.frame_color;
  return style === "garage" ? "anthracite" : "";
}
// Its model: picked, else read from the brand in its name or attributes.
function detectorModelOf(cfg, st, layout) {
  const list = DETECTOR_MODELS[layout];
  if (!list) return "";
  if (list.includes(cfg.detector_model)) return cfg.detector_model;
  const a = (st && st.attributes) || {};
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)} ${a.manufacturer || ""} ${a.model || ""}`).toLowerCase();
  const brand = /aqara|lumi|xiaomi|mijia/.test(hay) ? "aqara" : /(^|[^a-z])hue([^a-z]|$)|philips|signify/.test(hay) ? "hue"
    : /tuya|moes|zemismart|smart.?life/.test(hay) ? "tuya" : /ajax/.test(hay) ? "ajax" : /(^|[^a-z])ring([^a-z]|$)/.test(hay) ? "ring"
    : /third.?reality|3rds/.test(hay) ? "thirdreality" : /ikea|parasoll|myggbett/.test(hay) ? "ikea"
    : /sonoff|snzb|ewelink/.test(hay) ? "sonoff" : "";
  return list.includes(brand) ? brand : list[0];
}
function speakerLayoutOf(cfg, st) {
  if (SPEAKER_LAYOUTS.includes(cfg.speaker_layout)) return cfg.speaker_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  // The Wi-Fi ones the device registry names (#95): Bose before its soundbar,
  // whose name also says Ultra.
  // Focal and Denon (HACF #172): the Bird on its tripod, the 100 OD6 on its
  // wall bracket, an AV receiver.
  if (/turn.?table|platine.?(vinyle|disque)|(^|[^a-z])vinyl|tourne.?disque|plattenspieler|giradischi|tocadiscos|platenspeler|gramophone/.test(hay)) return "turntable";
  if (/(^|[^a-z])juke.?box|rock.?ola|wurlitzer|seeburg/.test(hay)) return "jukebox";
  if (/lenovo.?smart.?clock|smart.?clock|lenovo.?clock/.test(hay)) return "smart_clock";
  // Hi-fi of HACF #264: a cassette deck, a CD player, a clock radio, a DAB+
  // radio, a micro system. The deck and the player before the system they
  // may be part of, the clock radio before the radio.
  if (/cassette|tape.?deck|tapedeck|platine.?k7|(^|[^a-z])k7([^a-z]|$)|kassette|casete|cassetta|magnetophon|walkman/.test(hay)) return "cassette_deck";
  if (/cd.?(player|spieler|speler|spelare|spiller|afspiller)|lecteur.?(de.?)?cd|platine.?cd|reproductor.?(de.?)?cd|lettore.?cd|odtwarzacz.?cd|discman|(^|[^a-z])(cd|dcd)([^a-z]|$)/.test(hay)) return "cd_player";
  if (/radio.?reveil|reveil|clock.?radio|alarm.?clock|radiowecker|wecker|despertador|radiosveglia|sveglia|wekkerradio|wekker|klockradio|radiobudzik/.test(hay)) return "clock_radio";
  if (/(^|[^a-z])hi.?fi|chaine.?(stereo|audio)|(micro|mini).?(chaine|system|cadena|anlage)|stereo.?(anlage|set|installatie|anlaggning|anlaeg|anlegg)|kompaktanlage|(micro|mini)?cadena|equipo.?de.?musica|impianto.?stereo|music.?system|(^|[^a-z])ceol([^a-z]|$)|d.?m4\d|mcr.?[bn]\d|ux.?[dg]\d/.test(hay)) return "hifi";
  if (/(^|[^a-z])dab([^a-z]|$)|dab.?(\+|plus)|digital.?radio|radio.?numerique|web.?radio|internet.?radio|pure.?evoke|(^|[^a-z])evoke([^a-z]|$)|roberts|sangean|tivoli|(^|[^a-z])radio([^a-z]|$)/.test(hay)) return "dab_radio";
  if (/(^|[^a-z])wiim([^a-z]|$)/.test(hay)) return "wiim_amp";
  if (/(^|[^a-z])(denon|marantz)([^a-z]|$)/.test(hay) && !/denon.?home|heos/.test(hay)) return "denon_avr";
  // Any other AV receiver (#129): its maker, its series, or what it is.
  if (/(^|[^a-z])(avr|yamaha(?!.*(musiccast|soundbar|wx|sr.?b))|onkyo|pioneer|integra|anthem|arcam|rx.?[va]\d|tx.?nr|vsx|str.?d[nh])|avc.?x|receiver|ampli.?(tuner|av|home)|home.?cinema/.test(hay)) return "avr";
  if (/focal/.test(hay) && /od.?\d|outdoor|exterieur|jardin|garden|terrasse/.test(hay)) return "focal_od6";
  if (/(little.?|super.?|power.?)?bird([^a-z]|$)|focal/.test(hay)) return "focal_bird";
  if (/bose/.test(hay) && /lifestyle.?ultra/.test(hay)) return "bose_ultra";
  if (/bose/.test(hay) && /music.?amp|amplifier|amplificateur/.test(hay)) return "bose_amp";
  if (/bose/.test(hay) && /portable/.test(hay)) return "bose_portable";
  if (/bose/.test(hay) && /soundbar|barre.?de.?son|tv.?speaker|(^|[^a-z])(smart.?soundbar|ultra)([^a-z]|$)/.test(hay)) return "bose_soundbar";
  if (/sonos.?ray|(^|[^a-z])ray([^a-z]|$)/.test(hay)) return "sonos_ray";
  if (/soundbar|barre.?de.?son|(^|[^a-z])(beam|arc|playbar|playbase)([^a-z]|$)/.test(hay)) return "soundbar";
  if (/sonos.?(connect.?)?amp([^a-z]|$)/.test(hay)) return "sonos_amp";
  if (/sonos.?(port|connect)([^a-z]|$)/.test(hay)) return "sonos_port";
  if (/roam/.test(hay)) return "sonos_roam";
  if (/sonos.?(five|play.?5)|(^|[^a-z])five([^a-z]|$)/.test(hay)) return "sonos_five";
  if (/(^|[^a-z])wave([^a-z]|$)|soundtouch.?wave/.test(hay)) return "bose_wave";
  if (/soundlink|(^|[^a-z])(flex|revolve)([^a-z]|$)/.test(hay)) return "bose_soundlink";
  if (/bose/.test(hay)) return "bose_500";
  if (/homepod.?mini/.test(hay)) return "homepod_mini";
  if (/sonos.?move|portable|(^|[^a-z])(jbl|ue.?boom|boombox)/.test(hay)) return "sonos_move";
  if (/era.?300/.test(hay)) return "sonos_era300";
  if (/era.?100/.test(hay)) return "sonos_era100";
  if (/sonos.?(one|play.?1|symfonisk)/.test(hay)) return "sonos_one";
  if (/sonos.?play([^a-z0-9:]|$)/.test(hay)) return "sonos_play";
  if (/dot.?max/.test(hay)) return "echo_dot_max";
  if (/echo.?dot|(^|[^a-z])dot([^a-z]|$)/.test(hay)) return "echo_dot";
  if (/nest.?mini|google.?home.?mini|home.?mini/.test(hay)) return "nest_mini";
  if (/bookshelf|sonos.?play.?3|(^|[^a-z])(kef|denon|yamaha|marantz|monitor)([^a-z]|$)|bibliotheque|regallautsprecher/.test(hay)) return "bookshelf";
  return "smart";
}
// A console's model, by its name: the generation of a PlayStation, which
// Xbox, which Switch, the retro ones; a brand alone draws its latest.
function consoleLayoutOf(cfg, st) {
  if (CONSOLE_LAYOUTS.includes(cfg.console_layout)) return cfg.console_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  // An arcade cabinet (HACF #198): standing on the floor, or on a table.
  const re = [["racing_sim", /sim.?racing|racing.?sim|sim.?rig|(^|[^a-z])cockpit|playseat|next.?level.?racing|trak.?racer|fanatec|simucube|(^|[^a-z])moza([^a-z]|$)|rennsim|simulateur|simulador|simulatore|racesimulator|racingsimulator|symulator/], ["pincab", /pincab|pinball|flipper|pinup|popper|vpin|visual.?pin/], ["arcade_upright", /upright|borne.?(debout|sur.?pied)|stand.?up.?(arcade|cabinet)|arcade.?cabinet/], ["arcade_bartop", /bartop|arcade|recalbox|batocera|retropie|(^|[^a-z])mame([^a-z]|$)|(^|[^a-z])borne([^a-z]|$)/], ["ps_vita", /vita/], ["ps4_pro", /ps.?4.?pro|playstation.?4.?pro/], ["ps1", /(^|[^a-z])(ps.?1|psx|psone)([^0-9]|$)|playstation.?1([^0-9]|$)/], ["ps2", /ps.?2([^0-9]|$)|playstation.?2/],
    ["ps3", /ps.?3([^0-9]|$)|playstation.?3/], ["ps4", /ps.?4([^0-9]|$)|playstation.?4/], ["ps5", /ps.?5([^0-9]|$)|playstation/],
    ["xbox_series_s", /series.?s([^a-z]|$)|xbox.?s([^a-z]|$)/], ["xbox_series_x", /series.?x|xbox.?x([^a-z]|$)/], ["xbox_360", /360/], ["xbox_one", /xbox.?one/],
    ["switch_lite", /switch.?lite|(^|[^a-z])lite([^a-z]|$)/], ["switch_2", /switch.?2/], ["gamecube", /gamecube|game.?cube|(^|[^a-z])ngc([^a-z]|$)/], ["n64", /n64|nintendo.?64/],
    ["snes", /snes|super.?(nes|nintendo|famicom)/], ["nes", /(^|[^a-z])(nes|famicom)([^a-z]|$)/], ["wii", /(^|[^a-z])wii([^a-z]|$)/], ["megadrive", /mega.?drive|genesis|sega/],
    ["xbox_series_x", /xbox/], ["switch", /switch|nintendo/]];
  const hit = re.find(([, r]) => r.test(hay));
  return hit ? hit[0] : "ps5";
}
// A line read from any entity, as Home Assistant prints its state.
function ntLine(hass, cfg, key, icon, labelKey, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s || String(s.state) === "" || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return null;
  return { key, icon, label: t(hass, labelKey), value: keepTogether(formatInfoValue(s, hass, null, cfg, id)), entity: id };
}
// A pellet grill's drawing: the one chosen, else its name. Traeger's lids have
// no chimney; recteq's stand on a cart; the rest are drums.
function grillLayoutOf(cfg, st) {
  if (GRILL_LAYOUTS.includes(cfg.grill_layout)) return cfg.grill_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/vertical|lockhart|smoke.?vault/.test(hay)) return "vertical";
  if (/recteq|rec.?tec|patio.?legend|deck.?boss|backyard.?beast|bullseye/.test(hay)) return "cart";
  if (/traeger|timberline|ironwood|woodridge|westwood|smokefire|searwood/.test(hay)) return "timberline";
  return "drum";
}
// An electric ride's drawing: the one chosen, else its name.
function mobilityLayoutOf(cfg, st) {
  if (MOBILITY_LAYOUTS.includes(cfg.mobility_layout)) return cfg.mobility_layout;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/ctek(?!.?chargestorm)|noco|optimate|tecmate|accumate|battery.?(charger|tender|maintainer)|trickle.?charg|chargeur.?(de.?)?batter|batterieladeg|erhaltungslad|caricabatter|cargador.?de.?bater|acculader|prostownik|druppellad/.test(hay)) return "charger";
  if (/ausom|dualtron|kaabo|off.?road|tout.?terrain|gelande|todoterreno|fuoristrada|teren/.test(hay)) return "offroad";
  if (/gyropode|gyroroue|monowheel|hoverboard|segway.?pt|one.?wheel/.test(hay)) return "gyropode";
  if (/(^|[^a-z])moto([^a-z]|$)|motorcycle|motorrad|motocicl|motocykl|super.?soco|sur.?ron|talaria|horwin|zero.?s/.test(hay)) return "motorcycle";
  if (/(^|[^a-z])(velo|e-?bike|ebike|vae|pedelec|bike|fahrrad|bici|fiets|cykel|sykkel|rower|kolo)([^a-z]|$)/.test(hay)) return "ebike";
  return "scooter";
}
const ROBOT_POOL_RE = /pool|piscine|dolphin|maytronics|aiper|zodiac|polaris|beatbot|wybot|bwt.?(d|p)\d|pool.?robot|schwimmbad|piscina|zwembad|basen/;

const TREE_PALETTES = {
  multicolor: { balls: ["#c62828", "#1565c0", "#f9a825", "#ec407a", "#00897b", "#6a1b9a", "#ef6c00", "#b0bec5", "#e91e63", "#43a047", "#26c6da"], lights: ["#ff5252", "#ffd740", "#40c4ff", "#69f0ae", "#ff80ab", "#b388ff", "#ff9100", "#18ffff"], tinsel: ["#e53935", "#cfd8dc"], star: ["#fff59d", "#f9a825", "#f57f17"], pot: ["#d32f2f", "#8e1b1b"], gifts: ["#c62828", "#1565c0", "#00897b", "#8e24aa"], ribbons: ["#ffd54f", "#ffffff", "#ffeb3b", "#ffd54f"] },
  red_gold: { balls: ["#c62828", "#f9a825", "#b71c1c", "#ffca28"], lights: ["#ffe0a3"], tinsel: ["#f9a825"], star: ["#fff59d", "#f9a825", "#f57f17"], pot: ["#d32f2f", "#8e1b1b"], gifts: ["#c62828", "#f9a825", "#b71c1c", "#c62828"], ribbons: ["#ffd54f", "#c62828", "#ffd54f", "#ffd54f"] },
  red_silver: { balls: ["#c62828", "#cfd8dc", "#b71c1c", "#eceff1"], lights: ["#f1f8ff"], tinsel: ["#cfd8dc"], star: ["#ffffff", "#b0bec5", "#78909c"], pot: ["#eceff1", "#b0bec5"], gifts: ["#c62828", "#eceff1", "#b71c1c", "#cfd8dc"], ribbons: ["#eceff1", "#c62828", "#eceff1", "#c62828"] },
  gold_silver: { balls: ["#f9a825", "#cfd8dc", "#e6c77a", "#eceff1"], lights: ["#ffe0a3"], tinsel: ["#f9a825", "#cfd8dc"], star: ["#fff59d", "#f9a825", "#f57f17"], pot: ["#f5d77e", "#b4842a"], gifts: ["#f9a825", "#eceff1", "#e6c77a", "#cfd8dc"], ribbons: ["#ffffff", "#f9a825", "#ffffff", "#f9a825"] },
  blue_silver: { balls: ["#1565c0", "#cfd8dc", "#42a5f5", "#eceff1"], lights: ["#e3f2fd"], tinsel: ["#cfd8dc"], star: ["#ffffff", "#b0bec5", "#78909c"], pot: ["#eceff1", "#b0bec5"], gifts: ["#1565c0", "#eceff1", "#42a5f5", "#1565c0"], ribbons: ["#eceff1", "#1565c0", "#eceff1", "#eceff1"] },
  white_silver: { balls: ["#ffffff", "#cfd8dc", "#e3f2fd", "#eceff1"], lights: ["#f1f8ff"], tinsel: ["#ffffff"], star: ["#ffffff", "#b0bec5", "#78909c"], pot: ["#ffffff", "#cfd8dc"], gifts: ["#ffffff", "#cfd8dc", "#e3f2fd", "#eceff1"], ribbons: ["#b0bec5", "#ffffff", "#90a4ae", "#90a4ae"] },
  red_green: { balls: ["#c62828", "#2e7d32", "#f9a825", "#b71c1c"], lights: ["#ffe0a3", "#ff5252", "#69f0ae"], tinsel: ["#f9a825", "#e53935"], star: ["#fff59d", "#f9a825", "#f57f17"], pot: ["#d32f2f", "#8e1b1b"], gifts: ["#c62828", "#2e7d32", "#f9a825", "#c62828"], ribbons: ["#ffd54f", "#ffd54f", "#c62828", "#ffffff"] },
};
const TREE_PRESENTS = ["auto", "show", "hide"];
// Presents under the tree on Christmas Eve and Christmas Day, unless asked
// otherwise.
function treePresents(cfg) {
  const p = cfg.presents === true ? "show" : cfg.presents === false ? "hide" : TREE_PRESENTS.includes(cfg.presents) ? cfg.presents : "auto";
  if (p !== "auto") return p === "show";
  const d = new Date(Date.now());
  return d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25);
}
function pumpLayoutOf(cfg, st) {
  if (PUMP_LAYOUTS.includes(cfg.pump_layout)) return cfg.pump_layout;
  if (cfg.level_entity || cfg.high_level_entity) return "sump";
  if (cfg.head_entity || cfg.control_mode_entity || CIRC_MODELS.includes(cfg.circulator_model)) return "circulator";
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/relevage|sump|tauch|hebe|vide.?cave|drain|eaux.?usees|crue/.test(hay)) return "sump";
  return /circulat|umwalz|circolat|grundfos|alpha|magna|wilo|stratos|yonos|evosta|heizungspumpe/.test(hay) ? "circulator" : "booster";
}
// A circulator's maker, for the colour of its head: the one chosen, else its
// name (#88).
function circModelOf(cfg, st) {
  if (CIRC_MODELS.includes(cfg.circulator_model)) return cfg.circulator_model;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.power_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  if (/grundfos|alpha|magna|\bups/.test(hay)) return "grundfos";
  if (/wilo|stratos|yonos|\bpara\b/.test(hay)) return "wilo";
  if (/\bdab\b|evosta/.test(hay)) return "dab";
  return "generic";
}
function floorLayoutOf(cfg) {
  return FLOOR_LAYOUTS.includes(cfg.floor_layout) ? cfg.floor_layout : "water";
}

const NT_ON = ["on", "true", "1", "yes", "heat", "heating", "open", "running", "pumping", "auto", "home"];
// Running or not: the state entity's own word, a thermostat's action, and a
// plug's power above its threshold when there is one. Null when nothing
// answers.
function ntRunning(hass, cfg, st, watts, threshold) {
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  const dead = !st || ["unavailable", "unknown", "none", ""].includes(raw);
  const metered = cfg.power_entity && watts !== null && isFinite(threshold);
  if (dead && !metered) return null;
  if (!dead) {
    const dom = domainOf(cfg.state_entity);
    if (["climate", "water_heater"].includes(dom)) {
      if (raw === "off") return false;
      // A water heater says it in its state (Gecko: Heating, Cooling, Idle).
      const act = String((st.attributes || {}).hvac_action || "").toLowerCase() || (dom === "water_heater" && ["heating", "cooling", "idle"].includes(raw) ? raw : "");
      if (act) return act === "heating" || act === "preheating" || act === "cooling";
      if (metered) return watts >= threshold;
      // No action at all (Tuya, Intex): it runs until the setpoint is reached.
      const cur = numberOrNull((st.attributes || {}).current_temperature), aim = numberOrNull((st.attributes || {}).temperature);
      if (cur !== null && aim !== null && raw === "heat") return cur < aim;
      if (cur !== null && aim !== null && raw === "cool") return cur > aim;
      return true;
    }
    if (!NT_ON.includes(raw) && !(numberOrNull(st.state) > 0)) return false;
  }
  return metered ? watts >= threshold : true;
}
function ntOnOff(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  return !!s && NT_ON.includes(String(s.state).trim().toLowerCase());
}
// The temperature: its own entity, or the thermostat's.
function ntTemp(hass, cfg, st) {
  if (cfg.temperature_entity) {
    const v = tempState(hass, cfg.temperature_entity);
    return v === null ? null : { v, text: tempText(hass, cfg, cfg.temperature_entity, v, temperatureUnit(hass, cfg.temperature_entity)) };
  }
  const v = st ? numberOrNull((st.attributes || {}).current_temperature) : null;
  if (v === null) return null;
  const unit = (hass && hass.config && hass.config.unit_system && hass.config.unit_system.temperature) || "\u00b0C";
  return { v, text: tempText(hass, cfg, null, v, unit) };
}
// What the humidifier integrations differ on (#89). VeSync keeps a number for
// its mist and a select for its night light; Tuya a select with level_1 to
// level_n, and a water level in words; SwitchBot empty, low, medium or high,
// and its mist in the mode; Xiaomi a water tank that is on when it is in place.
const HUM_OFF_WORDS = ["off", "false", "0", "none", ""];
function humWordLevel(raw) {
  if (/empty|lack|shortage|no.?water|vide/.test(raw)) return 0;
  if (/low|quiet|silent|faible|sleep|night|min/.test(raw)) return .25;
  if (/medium|mid|moyen/.test(raw)) return .55;
  if (/high|strong|turbo|boost|max|full|fort|plein/.test(raw)) return .9;
  return null;
}
// A level among a select's or an enum sensor's own options, its rank too.
function humOptionLevel(s) {
  const raw = String(s.state).trim().toLowerCase();
  const opts = (Array.isArray(s.attributes.options) ? s.attributes.options : []).map((o) => String(o).trim().toLowerCase()).filter((o) => !HUM_OFF_WORDS.includes(o));
  const i = opts.indexOf(raw);
  if (HUM_OFF_WORDS.includes(raw)) return { frac: 0, rank: 0 };
  const word = humWordLevel(raw);
  if (word !== null) return { frac: word, rank: i >= 0 ? i + 1 : 0 };
  return i >= 0 ? { frac: (i + 1) / opts.length, rank: i + 1 } : null;
}
function humMistOf(hass, cfg, attrs) {
  const s = cfg.mist_level_entity ? stateObj(hass, cfg.mist_level_entity) : null;
  if (s && !HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) {
    const v = numberOrNull(s.state);
    if (v !== null) {
      const max = numberOrNull(s.attributes.max) || 9;
      // A level reads L5; a motor's 1200 rpm is no level.
      return { frac: v / max, level: max <= 20 ? Math.round(v) : "" };
    }
    const o = humOptionLevel(s);
    if (o) return { frac: o.frac, level: o.rank || "" };
  }
  // SwitchBot and Xiaomi set their mist with the mode.
  const m = humWordLevel(String(attrs.mode || "").toLowerCase());
  return { frac: m, level: "" };
}
function humWaterOf(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return null;
  const v = numberOrNull(s.state);
  if (v === null) { const o = humOptionLevel(s); return o ? o.frac : null; }
  const max = numberOrNull(s.attributes.max);
  return Math.max(0, Math.min(1, v / (max || 100)));
}
// Xiaomi's water tank is a connectivity sensor, on while it is in place;
// VeSync's is a problem sensor, on once lifted.
function humTankOut(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return false;
  if (["connectivity", "plug", "presence"].includes(s.attributes.device_class)) return String(s.state).toLowerCase() === "off";
  return heatActive(hass, id);
}
// A Dyson Humidify+Cool: 358, 358E, 358K or 520 in the device registry, PH01
// to PH05 in a name (#96).
const DYSON_HUMIDIFY_RE = /humidify|(^|[^a-z0-9])(358[a-z]?|ph0[1-5]|ph[12])($|[^a-z0-9])/;
// The other Dyson columns, by the type code of the device registry or the name
// on the box. Filterless ones first: an AM09 is a Hot+Cool too.
const DYSON_LAYOUT_RES = [
  // A Purifier Big+Quiet and a Pure Cool Me are not rings at all (#141).
  ["cone", /big.{0,3}quiet|(^|[^a-z0-9])(664[a-z]?|bp0[2-6])($|[^a-z0-9])/],
  ["dome", /cool.?me|(^|[^a-z0-9])bp01($|[^a-z0-9])/],
  ["ring_tower", /(^|[^a-z0-9])am0?7($|[^a-z0-9])/],
  ["ring_heater", /(^|[^a-z0-9])(am0?[459]|hf1)($|[^a-z0-9])/],
  ["ring_desk", /(^|[^a-z0-9])(469|520|dp0[1-4]|cf1|am0?6)($|[^a-z0-9])|desk/],
  ["ring_heat", /(^|[^a-z0-9])(455|527[a-z]?|hp0[0-9]|hp[12])($|[^a-z0-9])|hot.{0,5}cool/],
];
// The gold drum of the Formaldehyde and De-NOx machines.
const DYSON_GOLD_RE = /formaldehyde|de.?nox|(^|[^a-z0-9])(358e|438e|527e|ph0?[245]|hp09|hp2|tp09)($|[^a-z0-9])/;
const PURIFIER_LAYOUTS = ["cylinder", "box", "ring", "ring_heat", "ring_humidify", "ring_desk", "ring_heater", "ring_tower", "cone", "dome"];
// Which Dyson column a card draws, from its entities and its name.
function dysonLayoutOf(cfg, name, dom) {
  if (cfg.humidifier_entity || DYSON_HUMIDIFY_RE.test(name)) return "ring_humidify";
  const hit = DYSON_LAYOUT_RES.find(([, re]) => re.test(name));
  if (hit) return hit[0];
  return cfg.heater_entity || dom === "climate" ? "ring_heat" : "ring";
}
// When its next deep clean is due, in days: from a timestamp, or from a count
// of hours, minutes or days. Null when the sensor says nothing.
function deepCleanDays(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return null;
  if (s.attributes.device_class === "timestamp") {
    const at = Date.parse(s.state);
    return isFinite(at) ? (at - Date.now()) / 86400000 : null;
  }
  const v = numberOrNull(s.state);
  if (v === null) return null;
  const unit = String(s.attributes.unit_of_measurement || "h").trim().toLowerCase();
  return /^d/.test(unit) ? v : /^min/.test(unit) ? v / 1440 : /^s/.test(unit) ? v / 86400 : v / 24;
}
function relativeDays(hass, days) {
  const n = Math.max(1, Math.ceil(days));
  try { return new Intl.RelativeTimeFormat(lang(hass), { numeric: "always" }).format(n, "day"); } catch (e) { return `${n} d`; }
}
// The humidifier half of a purifier: its entity says whether it humidifies and
// what it aims at, the tank and the deep clean are entities of their own.
function purifierHumidifierOf(hass, cfg, tr) {
  const out = { on: false, lines: [], water: null, tankOut: false, low: false };
  const hs = cfg.humidifier_entity ? stateObj(hass, cfg.humidifier_entity) : null;
  if (hs && !HA_OFFLINE_STATES.includes(String(hs.state).toLowerCase())) {
    const a = hs.attributes || {};
    const action = String(a.action || "").toLowerCase();
    out.on = String(hs.state).toLowerCase() === "on" && !["off", "idle"].includes(action);
    const target = cfg.target_humidity_entity ? numericState(hass, cfg.target_humidity_entity) : numberOrNull(a.humidity);
    const auto = /auto/i.test(String(a.mode || ""));
    if (String(hs.state).toLowerCase() === "on" && (target !== null || auto)) {
      out.lines.push({ key: "pf_target_humidity", icon: "mdi:water-percent", label: tr(hass, "section_target_humidity"),
        value: [auto ? tr(hass, "pf_auto") : "", target !== null ? `${Math.round(target)} %` : ""].filter(Boolean).map(keepTogether).join(" \u00b7 "), entity: cfg.humidifier_entity });
    }
  }
  out.water = humWaterOf(hass, cfg.water_level_entity);
  out.tankOut = humTankOut(hass, cfg.tank_lifted_entity);
  const lowRaw = cfg.low_water_entity ? String((stateObj(hass, cfg.low_water_entity) || {}).state || "").trim().toLowerCase() : "";
  out.low = (!!cfg.low_water_entity && !/^(ok|normal|sufficient|full|good)$/.test(lowRaw) && heatActive(hass, cfg.low_water_entity)) || (out.water !== null && out.water <= .05);
  if (out.tankOut) out.lines.push({ key: "pf_tank", icon: "mdi:cup-off-outline", label: tr(hass, "section_tank"), value: tr(hass, "hum_lifted"), entity: cfg.tank_lifted_entity, warn: true });
  else if (out.low) out.lines.push({ key: "pf_tank", icon: "mdi:water-off-outline", label: tr(hass, "section_tank"), value: tr(hass, "hum_low_water"), entity: cfg.low_water_entity || cfg.water_level_entity, warn: true });
  else if (out.water !== null) out.lines.push({ key: "pf_tank", icon: "mdi:waves-arrow-up", label: tr(hass, "section_tank"), value: keepTogether(`${Math.round(out.water * 100)} %`), entity: cfg.water_level_entity });
  const days = deepCleanDays(hass, cfg.deep_clean_entity);
  if (days !== null) {
    out.lines.push({ key: "pf_deep_clean", icon: "mdi:spray-bottle", label: tr(hass, "pf_deep_clean"),
      value: days <= 0 ? tr(hass, "pf_clean_due") : relativeDays(hass, days), entity: cfg.deep_clean_entity, warn: days <= 0 });
  }
  return out;
}
// A purifier's filters, one or two (a Dyson's HEPA and carbon). A percentage
// is the life left, or worn out when the entity says usage; hours or days are
// shown as they come. Each is named by the word in its entity.
const PF_FILTER_CARBON_RE = /carbon|charbon|charcoal|kohle|carbone|carvao|koolstof|kolfilter|kulfilter|kullfilter|wegl|uhlik|aktivszen|\u70ad|\u0443\u0433\u043e\u043b/;
function purifierFilterLines(hass, cfg, tr) {
  const ids = [cfg.filter_life_entity, cfg.filter2_life_entity];
  const two = !!ids[0] && !!ids[1];
  const lines = [];
  ids.forEach((id, i) => {
    const s = id ? stateObj(hass, id) : null;
    if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return;
    const f = numericState(hass, id);
    if (f === null) return;
    const hay = stripAccents(`${id} ${(s.attributes || {}).friendly_name || ""}`.toLowerCase());
    const label = /hepa/.test(hay) ? tr(hass, "filter_hepa") : PF_FILTER_CARBON_RE.test(hay) ? tr(hass, "filter_carbon")
      : two && i === 1 ? tr(hass, "filter_2") : tr(hass, "filter");
    const unit = unitOf(hass, id) || "";
    const worn = /usage|used/i.test(id);
    const line = { key: i ? "pf_filter2" : "pf_filter", icon: PF_FILTER_CARBON_RE.test(hay) ? "mdi:air-filter" : "mdi:air-purifier", label, entity: id };
    if (unit === "%" || (!unit && /life|remain|vie/i.test(id))) {
      const pct = Math.max(0, Math.min(100, worn ? 100 - f : f));
      lines.push({ ...line, value: `${Math.round(pct)} %`, warn: pct <= 15 });
    } else {
      lines.push({ ...line, value: keepTogether(formatInfoValue(s, hass, null, cfg, id)) });
    }
  });
  return lines;
}
// A Google Home speaker's alarms and timers (#136), from the sensors of
// ha-google-home, which sit on a device of their own. An alarm: its time, its
// days and its label, its icon lit while it is set. A timer: its label or its
// length, how much is left as a bar and a countdown the card ticks itself.
// A tap arms the delete, a second one deletes.
const SPK_LIST_MAX = 4;
function spkWeekday(hass, d) {
  try { return new Date(Date.UTC(2024, 0, d)).toLocaleDateString(timeLocale(hass), { weekday: "short", timeZone: "UTC" }); } catch (e) { return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][d - 1]; }
}
// Days 1 (Monday) to 7: every day, a run of three or more as a range, else a list.
function spkDays(hass, tr, rec) {
  const days = [...new Set((Array.isArray(rec) ? rec : []).map(Number).filter((d) => d >= 1 && d <= 7))].sort((a, b) => a - b);
  if (!days.length) return "";
  if (days.length === 7) return tr(hass, "spk_every_day");
  const runs = [];
  for (const d of days) {
    const last = runs[runs.length - 1];
    if (last && d === last[1] + 1) last[1] = d; else runs.push([d, d]);
  }
  return runs.map(([a, b]) => (b - a >= 2 ? `${spkWeekday(hass, a)}\u2013${spkWeekday(hass, b)}` : a === b ? spkWeekday(hass, a) : `${spkWeekday(hass, a)}, ${spkWeekday(hass, b)}`)).join(", ");
}
function spkSeconds(v) {
  const m = String(v || "").trim().match(/^(?:(\d+)\s*day[s]?,\s*)?(\d+):(\d{1,2}):(\d{1,2})(?:\.\d+)?$/);
  if (m) return (Number(m[1] || 0) * 86400) + Number(m[2]) * 3600 + Number(m[3]) * 60 + Number(m[4]);
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
// A length as the timer was set: 15 min, 1 h 30, 45 s.
function spkLength(s) {
  if (!(s > 0)) return "";
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.round(s % 60);
  if (h) return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  if (m) return sec ? `${m} min ${sec} s` : `${m} min`;
  return `${sec} s`;
}
// What is left, ticking: 9:51, 1:02:05.
function spkCountdown(s) {
  const v = Math.max(0, Math.round(s)), h = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60), sec = v % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}
function speakerAlarmsOf(hass, cfg, tr, now = Date.now()) {
  const lines = [], sliders = [];
  const listOf = (id, key) => {
    const s = id ? stateObj(hass, id) : null;
    const list = s && Array.isArray((s.attributes || {})[key]) ? s.attributes[key] : [];
    return list.filter((x) => x && typeof x === "object").slice().sort((a, b) => Number(a.fire_time || 0) - Number(b.fire_time || 0)).slice(0, SPK_LIST_MAX);
  };
  for (const al of listOf(cfg.alarms_entity, "alarms")) {
    const status = String(al.status || "set").toLowerCase();
    const at = Number(al.fire_time) * 1000;
    const time = Number.isFinite(at) && at > 0 ? clockTime(new Date(at), hass) : String(al.local_time || "").slice(11, 16);
    let when = spkDays(hass, tr, al.recurrence);
    if (!when && Number.isFinite(at) && at > 0) {
      try { when = new Date(at).toLocaleDateString(timeLocale(hass), { weekday: "short", day: "numeric", month: "short" }); } catch (e) { when = ""; }
    }
    const ringing = status === "ringing", snoozed = status === "snoozed";
    const value = [ringing ? tr(hass, "spk_ringing") : snoozed ? tr(hass, "spk_snoozed") : when, al.label ? String(al.label) : ""].filter(Boolean).join(" \u00b7 ");
    lines.push({ key: `spk_alarm_${al.alarm_id || time}`, icon: ringing ? "mdi:alarm-light" : snoozed ? "mdi:alarm-snooze" : status === "inactive" ? "mdi:alarm-off" : "mdi:alarm",
      label: time, value, entity: cfg.alarms_entity, wrap: true, warn: ringing, caution: snoozed, lit: status === "set", dim: status === "inactive",
      del: al.alarm_id ? { service: "delete_alarm", entity: cfg.alarms_entity, id: { alarm_id: String(al.alarm_id) } } : null });
  }
  for (const tm of listOf(cfg.timers_entity, "timers")) {
    const status = String(tm.status || "set").toLowerCase();
    const dur = spkSeconds(tm.duration);
    const paused = status === "paused", ringing = status === "ringing";
    const fire = Number(tm.fire_time) * 1000;
    const left = paused ? spkSeconds(tm.remaining) : Number.isFinite(fire) && fire > 0 ? (fire - now) / 1000 : null;
    const label = tm.label ? String(tm.label) : spkLength(dur) || tr(hass, "section_timers");
    const pct = dur > 0 && left !== null ? Math.max(0, Math.min(100, left / dur * 100)) : null;
    lines.push({ key: `spk_timer_${tm.timer_id || label}`, icon: ringing ? "mdi:timer-alert-outline" : paused ? "mdi:timer-pause-outline" : "mdi:timer-outline",
      label, value: ringing ? tr(hass, "spk_ringing") : left !== null ? spkCountdown(left) : "", entity: cfg.timers_entity, warn: ringing, caution: paused, lit: !paused && !ringing,
      bar: pct, tick: !paused && !ringing && dur > 0 && fire > 0 ? { fire, dur } : null,
      del: tm.timer_id ? { service: "delete_timer", entity: cfg.timers_entity, id: { timer_id: String(tm.timer_id) } } : null });
  }
  const vol = cfg.alarm_volume_entity ? stateObj(hass, cfg.alarm_volume_entity) : null;
  if (vol && !HA_OFFLINE_STATES.includes(String(vol.state).toLowerCase()) && ["number", "input_number"].includes(domainOf(cfg.alarm_volume_entity))) {
    sliders.push({ entity: cfg.alarm_volume_entity, icon: "mdi:alarm-note", label: tr(hass, "section_alarm_volume") });
  }
  return { lines, sliders };
}
function humDisplayOn(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return true;
  return !HUM_OFF_WORDS.includes(String(s.state).trim().toLowerCase());
}
// A humidifier's night light: off, dim or bright, from a select, a light's
// brightness, a number or a plain switch.
function humidifierNightOf(hass, cfg) {
  const s = cfg.night_light_entity ? stateObj(hass, cfg.night_light_entity) : null;
  if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return "off";
  const raw = String(s.state).trim().toLowerCase();
  if (["off", "false", "0", "none", ""].includes(raw)) return "off";
  const dom = domainOf(cfg.night_light_entity);
  if (dom === "light") { const b = numberOrNull(s.attributes.brightness); return b !== null && b < 128 ? "dim" : "bright"; }
  const n = numberOrNull(s.state);
  if (n !== null) {
    const opts = (Array.isArray(s.attributes.options) ? s.attributes.options : []).map(Number).filter(Number.isFinite);
    const max = numberOrNull(s.attributes.max) || (opts.length ? Math.max(...opts) : 100);
    return n / max < .5 ? "dim" : "bright";
  }
  return /dim|low|soft|faible|doux|med/.test(raw) ? "dim" : "bright";
}
function ntTarget(hass, cfg, st) {
  if (cfg.target_temperature_entity) return numericState(hass, cfg.target_temperature_entity);
  return st ? numberOrNull((st.attributes || {}).temperature) : null;
}
function ntValueText(hass, cfg, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s || numberOrNull(s.state) === null) return null;
  return formatInfoValue(s, hass, null, cfg, id);
}

// Drawing helpers
let ntN = 0;
const ntId = () => `nt${++ntN}`;
const NT_FONT = `font-family="Roboto, 'Segoe UI', Helvetica, Arial, sans-serif"`;
const ntV = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const ntBlur = (id, s) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
const ntShadow = (cx, cy, rx) => softShadow(cx, cy - .6, +(rx * .8).toFixed(1), 4, .26);
const ntFoot = (pts, op = .22) => { const id = ntId(); return `<filter id="${id}" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="1.5"/></filter><polygon points="${pts}" fill="#000" opacity="${op}" filter="url(#${id})"/>`; };
// A display in large bold figures, so the value and its unit read at card size.
const ntLcd = (x, y, w, h, text, lit, color = "#4fc3f7", fs = 8.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.8" fill="#141a21" stroke="#0a0d11" stroke-width=".5"/>` +
  `<rect x="${x + .8}" y="${y + .8}" width="${w - 1.6}" height="${(h * .38).toFixed(2)}" rx="1.2" fill="#fff" opacity=".05"/>` +
  (text ? `<text x="${x + w / 2}" y="${(y + h / 2 + fs * .36).toFixed(2)}" font-size="${fs}" font-weight="700" text-anchor="middle" fill="${lit ? color : "#5d6773"}" ${NT_FONT}>${esc(text)}</text>` : "");
const ntFlake = (x, y, r, color, w = .8) =>
  `<path d="M${x} ${y - r}v${2 * r}M${x - r} ${y}h${2 * r}M${x - r * .7} ${y - r * .7}l${r * 1.4} ${r * 1.4}M${x + r * .7} ${y - r * .7}l${-r * 1.4} ${r * 1.4}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
// The text of a display fits its width: a long reading is drawn smaller.
const ntFit = (text, width, fs) => Math.min(fs, (width - 3) / Math.max(1, String(text || "").length * .6));

// Booster set: the pump on its pressure tank and its electronic controller
function ntBooster(c) {
  const m = ntId(), t = ntId(), cs = ntId(), b = ntId(), p = ntId(), pv = ntId();
  const on = c.on;
  const fins = [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${62 + i * 5}" y="51.5" width="1.6" height="21" rx=".8" fill="#123f78" opacity=".5"/>`).join("");
  const slots = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M100 ${54 + i * 3}h5.4" stroke="#7a838f" stroke-width="1" stroke-linecap="round"/>`).join("");
  const txt = c.lcd || "";
  return `<defs>${ntV(m, "#62a8f0", "#1b56a0")}${ntV(t, "#3f8fe4", "#16457f")}${ntV(cs, "#e3e7ec", "#8b95a1")}${ntV(b, "#f5d77e", "#b4842a")}${ntV(p, "#5a636e", "#262b31")}${ntV(pv, "#eceff2", "#b6bec8")}</defs>
${ntShadow(63, 107.2, 44)}
<path d="M24 98 v9 h9 v-9 M92 98 v9 h9 v-9" fill="#3f4752"/>
<rect x="16" y="80" width="94" height="20" rx="10" fill="url(#${t})"/>
<rect x="24" y="82.6" width="78" height="3" rx="1.5" fill="#fff" opacity=".28"/>
<path d="M30 80.4v19.2M96 80.4v19.2" stroke="#0f3563" stroke-width=".7"/>
<rect x="34" y="74" width="72" height="6" rx="1.2" fill="#555e69"/>
<g class="nta-vib">
<rect x="58" y="50" width="42" height="24" rx="4" fill="url(#${m})"/>${fins}
<rect x="58" y="51.5" width="42" height="3" fill="#fff" opacity=".2"/>
<rect x="97.5" y="51.5" width="9.5" height="21" rx="3" fill="#353c46"/>${slots}
<rect x="67" y="42.5" width="20" height="8.2" rx="1.5" fill="#2b3139"/>
<rect x="70" y="44.2" width="6" height="4.6" rx="1" fill="${on ? "#43a047" : "#59626e"}"/>
<circle cx="82" cy="46.5" r="1.4" fill="${on ? "#76ff03" : "#59626e"}"/>
<path d="M38 50 Q34 46 41 46 H53 Q59 46 59 52 V71 Q59 76 53 76 H41 Q35 76 35 70 Z" fill="url(#${cs})"/>
<path d="M38 52 Q38 48 42 48 H48" stroke="#fff" stroke-width="1" opacity=".6" fill="none"/>
<rect x="55.5" y="47.5" width="4.4" height="28" rx="1" fill="#7a848f"/>
<circle cx="57.7" cy="51" r="1" fill="#4a525e"/><circle cx="57.7" cy="72" r="1" fill="#4a525e"/>
<circle cx="46" cy="62" r="5.2" fill="#9aa3ae" stroke="#6d7682" stroke-width=".6"/><circle cx="46" cy="62" r="1.6" fill="#59626e"/>
<rect x="37" y="74" width="5" height="3" rx=".6" fill="url(#${b})"/>
</g>
<rect x="0" y="57.5" width="36" height="9" fill="url(#${p})"/>
<rect x="20" y="56" width="8" height="12" rx="1" fill="url(#${b})"/><path d="M22 56v12M24 56v12M26 56v12" stroke="#9a7020" stroke-width=".5"/>
<rect x="42.5" y="30" width="7" height="17" fill="url(#${pv})" stroke="#9aa3ae" stroke-width=".5"/>
<rect x="62" y="17" width="58" height="7" fill="url(#${pv})" stroke="#9aa3ae" stroke-width=".5"/>
<g class="nt-run"><path class="nta-flow" d="M1 62H35" stroke="#81d4fa" stroke-width="2.4" stroke-dasharray="4 4" fill="none"/>
<path class="nta-flow" d="M46 46V32" stroke="#81d4fa" stroke-width="2.2" stroke-dasharray="4 4" fill="none"/>
<path class="nta-flow" d="M69 20.5H119" stroke="#81d4fa" stroke-width="2.4" stroke-dasharray="4 4" fill="none"/></g>
<rect x="28" y="4" width="41" height="28" rx="3" fill="#eef1f4" stroke="#aab2bc" stroke-width=".6"/>
<rect x="28" y="4" width="41" height="4" rx="2" fill="#1e88e5"/>
${ntLcd(31, 9.5, 35, 13, txt, true, on ? "#4fc3f7" : "#90a4ae", ntFit(txt, 35, 8.6))}
<circle cx="34" cy="27" r="1.3" fill="#43a047"/><circle cx="52" cy="27" r="1.3" fill="${on ? "#43a047" : "#b0b7c1"}"/>`;
}

// Sump pit in cross-section: the float pivots on its cable with the water
function ntSump(c) {
  const s = ntId(), w = ntId(), con = ntId(), pu = ntId(), pv = ntId();
  const angleOf = (y) => Math.max(-8, Math.min(90, Math.asin(Math.max(-1, Math.min(1, (86 - y + 1) / 24))) * 180 / Math.PI));
  // The water: the level read when there is one, high on an alarm, falling
  // while it pumps, mid-pit at rest.
  const known = c.level !== null && c.level !== undefined;
  const lv = known ? 108 - Math.max(0, Math.min(1, c.level)) * 80 : c.alarm ? 40 : 64;
  const moving = c.on && !known && !c.alarm;
  const water = moving
    ? `<rect x="31" y="62" width="58" height="46" fill="url(#${w})"><animate attributeName="y" values="62;88;62" keyTimes="0;.7;1" dur="7s" repeatCount="indefinite"/><animate attributeName="height" values="46;20;46" keyTimes="0;.7;1" dur="7s" repeatCount="indefinite"/></rect>`
    : `<rect x="31" y="${lv.toFixed(1)}" width="58" height="${(108 - lv).toFixed(1)}" fill="url(#${w})"/><path d="M31 ${lv.toFixed(1)}h58" stroke="#b3e5fc" stroke-width=".8"/>`;
  const swing = moving ? `<animateTransform attributeName="transform" type="rotate" values="${angleOf(62)} 52 86;${angleOf(88)} 52 86;${angleOf(62)} 52 86" keyTimes="0;.7;1" dur="7s" repeatCount="indefinite"/>` : "";
  const soil = [[8, 40], [14, 70], [6, 96], [18, 110], [100, 44], [108, 66], [114, 90], [102, 104], [20, 54], [112, 30], [9, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="1" fill="#4e342e" opacity=".5"/>`).join("");
  const grass = Array.from({ length: 24 }, (_, i) => { const x = i * 5 + 1; return x > 23 && x < 97 ? "" : `<path d="M${x} 24 l1 -3.4 M${x + 2} 24 l-.6 -2.6" stroke="#558b2f" stroke-width=".8"/>`; }).join("");
  const txt = c.lcd || "";
  return `<defs>${ntV(s, "#8d6e63", "#5d4037")}${ntV(w, "#4fc3f7", "#0d5c9e")}${ntV(con, "#c4c7cc", "#9a9ea6")}${ntV(pu, "#4a5b55", "#1d2623")}${ntV(pv, "#eceff2", "#b6bec8")}</defs>
<rect x="0" y="24" width="120" height="96" fill="url(#${s})"/>${soil}
<rect x="0" y="21.5" width="24" height="3.5" fill="#7cb342"/><rect x="96" y="21.5" width="24" height="3.5" fill="#7cb342"/>${grass}
<rect x="26" y="24" width="68" height="90" fill="url(#${con})"/>
<rect x="31" y="26" width="58" height="82" fill="#3a4148"/><rect x="31" y="26" width="58" height="6" fill="#000" opacity=".25"/>
${water}
<path d="M31 46h9" stroke="#ef5350" stroke-width=".9" stroke-dasharray="1.6 1"/><text x="33" y="44.6" font-size="5" font-weight="700" fill="#ef5350" ${NT_FONT}>max</text>
<path d="M31 90h9" stroke="#ffb74d" stroke-width=".9" stroke-dasharray="1.6 1"/><text x="33" y="88.6" font-size="5" font-weight="700" fill="#ffb74d" ${NT_FONT}>min</text>
<rect x="0" y="29" width="32" height="7" fill="url(#${pv})" stroke="#9aa3ae" stroke-width=".5"/>
<g class="nta-fall"><circle cx="33" cy="38" r="1.1" fill="#81d4fa"/></g><g class="nta-fall ntd2"><circle cx="33.6" cy="38" r=".9" fill="#81d4fa"/></g>
<rect x="57" y="7" width="6" height="71" fill="url(#${pv})" stroke="#9aa3ae" stroke-width=".5"/>
<rect x="57" y="6" width="63" height="6" fill="url(#${pv})" stroke="#9aa3ae" stroke-width=".5"/>
<g class="nt-run"><path class="nta-flow" d="M60 76V9H119" stroke="#81d4fa" stroke-width="2.4" stroke-dasharray="4 4" fill="none"/></g>
<rect x="54.5" y="48" width="11" height="10" rx="1.4" fill="#37474f"/><path d="M60 56.5v-6.5M57.6 52.4 60 50l2.4 2.4" stroke="#cfd8dc" stroke-width=".9" fill="none" stroke-linecap="round"/>
<rect x="24" y="19.5" width="72" height="5" rx="1" fill="#5b6470"/><path d="M30 20.5v3M36 20.5v3M42 20.5v3M48 20.5v3M70 20.5v3M76 20.5v3M82 20.5v3M88 20.5v3" stroke="#3a414b" stroke-width="1.2"/>
<g class="nta-vib">
<path d="M55 80 Q55 75 60 75 Q65 75 65 80 Z" fill="#2c3834"/>
<rect x="52" y="79" width="16" height="22" rx="2.4" fill="url(#${pu})"/>
<rect x="53.5" y="81" width="2" height="18" rx="1" fill="#fff" opacity=".18"/>
<rect x="50" y="100" width="20" height="8" rx="1.4" fill="#37474f"/>
<path d="M53 101.5v5M56 101.5v5M59 101.5v5M62 101.5v5M65 101.5v5M68 101.5v5" stroke="#90a4ae" stroke-width=".8"/>
</g>
<g transform="rotate(${moving ? 0 : angleOf(lv).toFixed(1)} 52 86)">${swing}
<path d="M52 86 H32" stroke="#212121" stroke-width=".9"/>
<ellipse cx="28" cy="86" rx="5.4" ry="3.6" fill="#ffca28" stroke="#c49000" stroke-width=".5"/><ellipse cx="26.6" cy="84.8" rx="2" ry=".9" fill="#fff" opacity=".6"/>
</g>
<rect x="11.5" y="17" width="3" height="6" fill="#5b6470"/>
<rect x="0" y="2" width="27" height="16" rx="2" fill="#eceff2" stroke="#aab2bc" stroke-width=".5"/>
${ntLcd(2, 4.2, 23, 11.6, txt, true, c.alarm ? "#ff5252" : "#4fc3f7", ntFit(txt, 23, 7.6))}
${c.alarm ? `<rect x="29" y="9" width="7" height="3" rx=".6" fill="#5b6470"/><path d="M29.6 9 Q32.5 1.5 35.4 9 Z" fill="#e53935"/><circle class="nta-beacon" cx="32.5" cy="6" r="6" fill="#ff5252" opacity=".5"/>` : ""}`;
}

// Pool robot: the cable from the deck follows it to and fro
function ntPoolRobot(c) {
  const tp = ntId(), w = ntId(), bd = ntId(), dk = ntId();
  const on = c.on, x0 = 34, x1 = 88;
  const cable = (x) => `M90 21 C83 21 80 27 76 35.5 C${x + 16} 42 ${x + 7} 62 ${x} 79`;
  const keys = "0;.45;.5;.95;1";
  const cablePath = on
    ? `<path d="${cable(x0)}" stroke="#263238" stroke-width="1.2" fill="none"><animate attributeName="d" values="${[x0, x1, x1, x0, x0].map(cable).join(";")}" keyTimes="${keys}" dur="9s" repeatCount="indefinite"/></path>`
    : `<path d="${cable(46)}" stroke="#263238" stroke-width="1.2" fill="none"/>`;
  const brush = (cx) => `<g transform="translate(${cx} 1)"><g class="nta-spin"><circle r="4.2" fill="#1e88e5"/>${[0, 45, 90, 135].map((a) => `<path d="M-4 0H4" transform="rotate(${a})" stroke="#90caf9" stroke-width=".9"/>`).join("")}</g><circle r="1.2" fill="#0d47a1"/></g>`;
  const robot = `<rect x="-15" y="-2" width="30" height="8.2" rx="4" fill="#263238"/>
<path class="nta-flow-fast" d="M-12 6H12" stroke="#78909c" stroke-width="1.6" stroke-dasharray="1.6 1.6"/>
${brush(-13.5)}${brush(13.5)}
<path d="M-15 -1 Q-15 -14 0 -14 Q15 -14 15 -1 Z" fill="url(#${bd})" stroke="#90a4ae" stroke-width=".5"/>
<path d="M-15 -3 H15" stroke="#1e88e5" stroke-width="2"/>
<rect x="-7" y="-11" width="14" height="5" rx="1.5" fill="#37474f"/><path d="M-5.5 -8.5h11" stroke="#78909c" stroke-width=".6" stroke-dasharray="1 .8"/>
<path d="M-6 -13.4 Q0 -21 6 -13.4" stroke="#455a64" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<circle cx="10" cy="-6.5" r="1" fill="${on ? "#76ff03" : "#78909c"}"/>`;
  const anim = on ? `<animateTransform attributeName="transform" type="translate" values="${x0} 98;${x1} 98;${x1} 98;${x0} 98;${x0} 98" keyTimes="${keys}" dur="9s" repeatCount="indefinite"/>` : "";
  const flip = on ? `<animateTransform attributeName="transform" type="scale" values="1 1;1 1;-1 1;-1 1;1 1" keyTimes="${keys}" calcMode="discrete" dur="9s" repeatCount="indefinite"/>` : "";
  const bubbles = [0, 1, 2].map((i) => `<circle class="nta-rise ntd${i + 1}" cx="${-2 + i * 2}" cy="-16" r="${1 - i * .15}" fill="#e1f5fe" opacity="0"/>`).join("");
  const caust = [14, 30, 52, 70, 92].map((x, i) => `<path class="nta-caust ntd${i + 1}" d="M${x} 102 q3 -2 6 0 q3 2 6 0" stroke="#e1f5fe" stroke-width=".8" fill="none"/>`).join("");
  const txt = on ? c.lcd || "" : "";
  // Put away for the winter: the water lowered under its cover, snow on the
  // cover and the deck, the robot out of the pool.
  if (c.winter) return `<defs><pattern id="${tp}" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#8fd0ec"/><path d="M5 0V5M0 5H5" stroke="#6fbbe0" stroke-width=".5"/></pattern>
${ntV(w, "#4fc3f7", "#0277bd")}${ntV(dk, "#efe5d0", "#d6c7a7")}</defs>
<rect x="0" y="20" width="120" height="8" fill="url(#${dk})"/><rect x="0" y="27" width="120" height="1.2" fill="#b9a988"/>
<rect x="6" y="28" width="108" height="80" fill="#cfd8dc"/><rect x="8" y="28" width="104" height="78" fill="url(#${tp})"/>
<rect x="8" y="58" width="104" height="48" fill="url(#${w})" opacity=".45"/>
<rect x="8" y="28" width="104" height="78" fill="#4b5d68" opacity=".32"/>
<rect x="6" y="106" width="108" height="3" fill="#90a4ae"/>
<path d="M2 26 Q60 50 118 26 L118 32 Q60 56 2 32 Z" fill="#2f5446" stroke="#1f3a30" stroke-width=".7"/>
<path d="M18 31 V36 M38 36.6 V41.6 M60 38.6 V43.6 M82 36.6 V41.6 M102 31 V36" stroke="#4d7a68" stroke-width=".9"/>
<path d="M6 27.6 Q60 51 114 27.6 Q60 43 6 27.6 Z" fill="#f7fbfd" stroke="#d6e6ef" stroke-width=".4"/>
<ellipse cx="60" cy="40.6" rx="20" ry="3" fill="#ffffff" opacity=".9"/>
${ntSnowCap(0, 120, 19.6, 2.6)}
<g transform="translate(26 20) scale(1.35)"><rect x="-13" y="-6.4" width="26" height="6.4" rx="3.2" fill="#263238"/><circle cx="-10" cy="-1.2" r="2.6" fill="#1e88e5"/><circle cx="10" cy="-1.2" r="2.6" fill="#1e88e5"/><path d="M-13 -5.6 Q-13 -16 0 -16 Q13 -16 13 -5.6 Z" fill="#cfd8dc" stroke="#90a4ae" stroke-width=".5"/><path d="M-13 -7.4 H13" stroke="#1e88e5" stroke-width="1.6"/><path d="M-12.4 -8.6 Q-13 -18.4 0 -18.6 Q13 -18.4 12.4 -8.6 Q9 -11.4 5 -10.4 Q1 -12 -3 -10.6 Q-8 -11.8 -12.4 -8.6 Z" fill="#ffffff" stroke="#b9cfdc" stroke-width=".5"/><path d="M-12.6 -8.8 Q-14 -6 -12.8 -4" stroke="#ffffff" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>
<rect x="86" y="5" width="32" height="16" rx="2" fill="#eceff2" stroke="#aab2bc" stroke-width=".5"/>
${ntLcd(88.5, 7, 27, 11.6, "", false, "#4fc3f7", 7.8)}
<circle cx="116" cy="19" r=".9" fill="#9aa1ab"/>${ntSnowCap(86, 118, 4.6, 1.8)}`;
  return `<defs><pattern id="${tp}" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#8fd0ec"/><path d="M5 0V5M0 5H5" stroke="#6fbbe0" stroke-width=".5"/></pattern>
${ntV(w, "#4fc3f7", "#0277bd")}${ntV(bd, "#ffffff", "#b0bec5")}${ntV(dk, "#efe5d0", "#d6c7a7")}</defs>
<rect x="0" y="20" width="120" height="8" fill="url(#${dk})"/><rect x="0" y="27" width="120" height="1.2" fill="#b9a988"/>
<rect x="6" y="28" width="108" height="80" fill="#cfd8dc"/>
<rect x="8" y="28" width="104" height="78" fill="url(#${tp})"/>
<rect x="8" y="35" width="104" height="71" fill="url(#${w})" opacity=".72"/>
<path class="nta-bob" d="M8 35 q6.5 -1.6 13 0 t13 0 t13 0 t13 0 t13 0 t13 0 t13 0 t13 0" stroke="#e1f5fe" stroke-width="1.2" fill="none"/>
${caust}
<rect x="6" y="106" width="108" height="3" fill="#90a4ae"/>
${cablePath}
<ellipse cx="76" cy="35.4" rx="3" ry="1.8" fill="#ffca28" stroke="#c49000" stroke-width=".4"/>
<g transform="translate(${on ? x0 : 46} 98)">${anim}<g>${flip}${robot}<g class="nt-run">${bubbles}</g></g></g>
<rect x="86" y="5" width="32" height="16" rx="2" fill="#eceff2" stroke="#aab2bc" stroke-width=".5"/>
${ntLcd(88.5, 7, 27, 11.6, txt, on, "#4fc3f7", ntFit(txt, 27, 7.8))}
<circle cx="116" cy="19" r=".9" fill="${on ? "#76ff03" : "#9aa1ab"}"/>`;
}

// Underfloor heating: a corner of the room, the tiles cut open over the loop
function ntFloor(c) {
  const wl = ntId(), tl = ntId(), gl = ntId();
  const on = c.on, electric = c.electric;
  // A water floor that cools (#151): cold water in the loop, the floor and
  // the air above it in blue, a snowflake on the thermostat.
  const cool = !!c.cool && !electric;
  const P = (u, v) => [22 + 96 * u - 20 * v, 60 + 36 * v];
  const pt = (u, v) => P(u, v).map((x) => x.toFixed(1)).join(" ");
  const poly = (pts, fill, extra = "") => `<polygon points="${pts.map(([u, v]) => pt(u, v)).join(" ")}" fill="${fill}" ${extra}/>`;
  const grout = [1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${pt(i / 8, 0)} L${pt(i / 8, 1)}" stroke="#bfb5a4" stroke-width=".5"/>`).join("") +
    [1, 2, 3, 4].map((j) => `<path d="M${pt(0, j / 5)} L${pt(1, j / 5)}" stroke="#bfb5a4" stroke-width=".5"/>`).join("");
  const u0 = .4, v0 = .34;
  const runs = [.44, .54, .64, .74, .84, .94];
  let d = `M${pt(.47, runs[0])}`;
  runs.forEach((v, i) => {
    const end = i % 2 ? .47 : .95;
    d += ` L${pt(end, v)}`;
    if (i < runs.length - 1) d += ` Q${pt(end === .95 ? 1.01 : .41, (v + runs[i + 1]) / 2)} ${pt(end, runs[i + 1])}`;
  });
  const pipeColor = electric ? (on ? "#ff7043" : "#8d6e63") : cool ? "#29b6f6" : (on ? "#e53935" : "#b0857c");
  const mesh = electric
    ? Array.from({ length: 7 }, (_, i) => { const u = u0 + (1 - u0) * (i + .5) / 7; return `<path d="M${pt(u, v0)} L${pt(u, 1)}" stroke="#fff" stroke-width=".35" opacity=".8"/>`; }).join("") +
      Array.from({ length: 6 }, (_, j) => { const v = v0 + (1 - v0) * (j + .5) / 6; return `<path d="M${pt(u0, v)} L${pt(1, v)}" stroke="#fff" stroke-width=".35" opacity=".8"/>`; }).join("")
    : "";
  const layers = electric
    ? [[0, 2, "#d9cfbf"], [2, 4, "#9e9e9e"], [4, 12, "#a8a196"], [12, 17, "#f2e3a0"], [17, 20, "#8a8f96"]]
    : [[0, 2, "#d9cfbf"], [2, 11, "#a8a196"], [11, 17, "#f2e3a0"], [17, 20, "#8a8f96"]];
  const front = layers.map(([a, b, col]) => `<rect x="2" y="${96 + a}" width="96" height="${b - a}" fill="${col}"/>`).join("") +
    layers.map(([a, b, col]) => `<polygon points="98 ${96 + a} 118 ${60 + a} 118 ${60 + b} 98 ${96 + b}" fill="${col}" opacity=".78"/>`).join("");
  const dots = electric
    ? Array.from({ length: 12 }, (_, i) => `<circle cx="${7 + i * 8}" cy="99" r=".9" fill="${pipeColor}"/>`).join("")
    : Array.from({ length: 12 }, (_, i) => `<circle cx="${7 + i * 8}" cy="102.5" r="1.7" fill="${i % 2 ? (on ? "#1e88e5" : "#7f97ad") : pipeColor}" stroke="#fff" stroke-width=".3"/>`).join("");
  const studs = electric ? "" : Array.from({ length: 16 }, (_, i) => `<rect x="${3 + i * 6}" y="105.5" width="3" height="1.4" rx=".5" fill="#e0cf7c"/>`).join("");
  const manifold = electric ? "" : `<rect x="18" y="20" width="9" height="11" rx="2" fill="${cool ? "#0277bd" : "#c62828"}"/><circle cx="22.5" cy="25.5" r="3" fill="${cool ? "#81d4fa" : "#ef9a9a"}"/>
<g class="${on ? "nta-spin-slow" : ""}">${ntFlake(22.5, 25.5, 2.2, cool ? "#01579b" : "#b71c1c", .7)}</g>
<rect x="27" y="24" width="33" height="3.6" rx="1.2" fill="${cool ? "#0288d1" : "#d32f2f"}"/>
<rect x="27" y="36" width="33" height="3.6" rx="1.2" fill="#1e88e5"/>
${[0, 1, 2, 3].map((k) => { const x = 33 + k * 7.5; return `<rect x="${x - 1.4}" y="15.5" width="2.8" height="8.5" rx="1" fill="#e3f2fd" stroke="#90a4ae" stroke-width=".4"/>
<rect class="nta-bob" x="${x - 1}" y="${on ? 17.6 : 21.4}" width="2" height="2" fill="${cool ? "#0288d1" : "#e53935"}"/>
<circle cx="${x + 2.6}" cy="41.6" r="1.6" fill="#263238"/>
<path d="M${x - 1.2} 27.6 V60" stroke="${cool ? "#29b6f6" : on ? "#ef5350" : "#c08a84"}" stroke-width="1.6"/><path d="M${x + 1.2} 39.6 V60" stroke="${on ? "#42a5f5" : "#8fa6bb"}" stroke-width="1.6"/>`; }).join("")}`;
  const waves = [[.18, .3], [.5, .2], [.75, .5], [.32, .7], [.62, .8], [.88, .15]].map(([u, v], i) => { const [x, y] = P(u, v); return `<path class="nta-heat ntd${i + 1}" d="M${x.toFixed(1)} ${y.toFixed(1)} q-1.6 -2.6 0 -5.2 q1.6 -2.6 0 -5.2" stroke="${cool ? "#81d4fa" : "#ff8a65"}" stroke-width="1.1" fill="none" stroke-linecap="round" opacity="0"/>`; }).join("");
  const txt = c.lcd || "";
  return `<defs>${ntV(wl, "#f5f7fa", "#e3e8ee")}${ntV(tl, "#f1ece3", "#ddd4c4")}${ntBlur(gl, 1.1)}</defs>
<polygon points="22 4 118 4 118 60 22 60" fill="url(#${wl})"/>
<rect x="22" y="56" width="96" height="4" fill="#fff" stroke="#d7dce3" stroke-width=".4"/>
${manifold}
${poly([[0, 0], [1, 0], [1, 1], [0, 1]], `url(#${tl})`)}${grout}
<g class="nt-run">${poly([[0, 0], [1, 0], [1, 1], [0, 1]], cool ? "#4fc3f7" : "#ff7043", `class="nta-warm" opacity=".1"`)}</g>
${poly([[u0, v0], [1, v0], [1, 1], [u0, 1]], electric ? "#9e9e9e" : "#a8a196")}
${mesh}
<g class="nt-run"><path d="${d}" stroke="${pipeColor}" stroke-width="${electric ? 3.4 : 4.4}" fill="none" opacity=".45" filter="url(#${gl})"/></g>
<path d="${d}" stroke="${pipeColor}" stroke-width="${electric ? 1.1 : 2.2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${electric ? "" : `<g class="nt-run"><path class="nta-flow" d="${d}" stroke="${cool ? "#e1f5fe" : "#ffcdd2"}" stroke-width=".8" stroke-dasharray="2 5" fill="none"/></g>`}
<polygon points="${pt(u0, v0)} ${pt(1, v0)} ${P(1, v0)[0].toFixed(1)} ${(P(1, v0)[1] + 1.8).toFixed(1)} ${P(u0, v0)[0].toFixed(1)} ${(P(u0, v0)[1] + 1.8).toFixed(1)}" fill="#a39886"/>
<polygon points="${pt(u0, v0)} ${pt(u0, 1)} ${(P(u0, 1)[0] + 1.6).toFixed(1)} ${P(u0, 1)[1].toFixed(1)} ${(P(u0, v0)[0] + 1.6).toFixed(1)} ${(P(u0, v0)[1] + 1.8).toFixed(1)}" fill="#b8ad9b"/>
${front}${dots}${studs}
<g class="nt-run">${waves}</g>
<rect x="82" y="14" width="33" height="30" rx="3" fill="#ffffff" stroke="#c3c9d1" stroke-width=".6"/>
${ntLcd(84.5, 17, 28, 13, txt, true, cool ? "#4fc3f7" : on ? "#ffb74d" : "#90a4ae", ntFit(txt, 28, 7.4))}
${cool ? ntFlake(89.6, 36.6, 2.6, "#29b6f6", .8) : `<path d="M89 39 q-2 -2.6 0 -5 q.6 2 2 2.4 q1 1.4 0 2.6 Z" fill="${on ? "#ff7043" : "#c3c9d1"}"/>`}
<circle cx="101" cy="37" r="2.2" fill="#eceff1" stroke="#b0bec5" stroke-width=".4"/><circle cx="108" cy="37" r="2.2" fill="#eceff1" stroke="#b0bec5" stroke-width=".4"/>
<path d="M99.8 37h2.4M106.8 37h2.4M108 35.8v2.4" stroke="#607d8b" stroke-width=".5"/>
${electric ? `<path d="M98.5 44 V58" stroke="#78909c" stroke-width=".9"/>` : ""}`;
}

// Square spa, three-quarter view
function ntSpa(c) {
  const wa = ntId(), rim = ntId(), cl = ntId(), gl = ntId(), sd = ntId();
  const P = (u, v) => [30 + 80 * u - 22 * v, 40 + 22 * v];
  const pt = (u, v) => P(u, v).map((x) => x.toFixed(1)).join(" ");
  const roundQuad = (a0, a1, b0, b1, dy = 0) => {
    const k = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].map(([u, v]) => { const [x, y] = P(u, v); return [x, y + dy]; });
    const lerp = (a, b, q) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q];
    let d = "";
    k.forEach((p, i) => { const prev = k[(i + 3) % 4], next = k[(i + 1) % 4]; const a = lerp(p, prev, .16), b = lerp(p, next, .16); d += `${i ? "L" : "M"}${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)} `; });
    return d + "Z";
  };
  const glow = c.lit || c.bubbles;
  const slatsF = Array.from({ length: 13 }, (_, i) => `<path d="M${14 + i * 6} 63.5 V96" stroke="#3e3128" stroke-width=".6" opacity=".55"/>`).join("");
  const slatsS = Array.from({ length: 5 }, (_, i) => { const q = (i + 1) / 6; return `<path d="M${(88 + 22 * q).toFixed(1)} ${(63.5 - 22 * q).toFixed(1)} V${(96 - 22 * q).toFixed(1)}" stroke="#2f251e" stroke-width=".6" opacity=".55"/>`; }).join("");
  const bubbles = [[.3, .4], [.5, .3], [.7, .45], [.4, .62], [.62, .66], [.22, .55], [.8, .6], [.52, .5]].map(([u, v], i) => { const [x, y] = P(u, v); return `<circle class="nta-pop ntd${(i % 6) + 1}" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" r="${1.4 + (i % 3) * .5}" fill="none" stroke="#e0f7fa" stroke-width=".7" opacity="0"/>`; }).join("");
  const steam = [[.35, .4], [.55, .35], [.72, .5]].map(([u, v], i) => { const [x, y] = P(u, v); return `<path class="nta-steam ntd${i + 1}" d="M${x.toFixed(1)} ${(y - 2).toFixed(1)} q-2 -3 0 -6 q2 -3 0 -6" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" opacity="0"/>`; }).join("");
  const jets = [.25, .4, .6, .75].map((u) => { const [x, y] = P(u, .14); return `<circle cx="${x.toFixed(1)}" cy="${(y + .8).toFixed(1)}" r=".8" fill="#78909c"/>`; }).join("");
  const [hx1, hy1] = P(.12, .15), [hx2, hy2] = P(.86, .15);
  const [gx, gy] = P(.5, .52);
  const txt = c.lcd || "";
  return `<defs>${ntV(wa, glow ? "#4dd0e1" : "#4f8fa3", glow ? "#0097a7" : "#1f5568")}${ntV(rim, "#f4f6f8", "#cfd6dd")}${ntV(cl, "#6d5848", "#4a3b30")}${ntBlur(gl, 3)}${ntV(sd, "#5a483b", "#3a2e26")}</defs>
${ntFoot("7 97.2 89 97.2 111.5 74.8 30 74.8")}${ntFoot("9.5 106 40 106 49 96.8 20 96.8")}
<polygon points="88 62 110 40 110 74 88 96" fill="url(#${sd})"/>${slatsS}
<rect x="8" y="62" width="80" height="34" fill="url(#${cl})"/>${slatsF}
<rect x="8" y="62" width="4" height="34" fill="#3a2e26"/><rect x="84" y="62" width="4" height="34" fill="#3a2e26"/>
<polygon points="8 62 88 62 88 64.4 8 64.4" fill="#9ea7b0"/>
<polygon points="20 89 48 89 39 98 11 98" fill="#8a7260"/>
<polygon points="11 98 39 98 39 105 11 105" fill="#5a483b"/><path d="M11 101.5h28" stroke="#2f251e" stroke-width=".45" opacity=".6"/>
<polygon points="39 98 48 89 48 96 39 105" fill="#3f322a"/>
<polygon points="20 82 48 82 43.5 86.5 15.5 86.5" fill="#9a8270"/>
<polygon points="15.5 86.5 43.5 86.5 43.5 93.5 15.5 93.5" fill="#5a483b"/><path d="M15.5 90h28" stroke="#2f251e" stroke-width=".45" opacity=".6"/>
<polygon points="43.5 86.5 48 82 48 89 43.5 93.5" fill="#3f322a"/>
<path d="M20 82H48M11 98H39" stroke="#b39d8a" stroke-width=".5"/>
<polygon points="88 62 110 40 110 42.4 88 64.4" fill="#8a939c"/>
<polygon points="${pt(0, 0)} ${pt(1, 0)} ${pt(1, 1)} ${pt(0, 1)}" fill="url(#${rim})" stroke="#aab4be" stroke-width=".5"/>
<path d="${roundQuad(.07, .93, .12, .88)}" fill="#dfe8ed" stroke="#b0bec5" stroke-width=".5"/>
${jets}
<path d="${roundQuad(.1, .9, .18, .85, 2)}" fill="url(#${wa})"/>
${glow ? `<ellipse class="nta-glow" cx="${gx.toFixed(1)}" cy="${(gy + 2).toFixed(1)}" rx="20" ry="5" fill="#b2ebf2" filter="url(#${gl})"/>` : ""}
<path d="${roundQuad(.17, .83, .3, .74, 2)}" fill="none" stroke="#ffffff" stroke-width=".6" opacity=".35"/>
<rect x="${(hx1 - 3).toFixed(1)}" y="${(hy1 - 1.4).toFixed(1)}" width="7" height="3" rx="1.5" fill="#37474f"/>
<rect x="${(hx2 - 3).toFixed(1)}" y="${(hy2 - 1.4).toFixed(1)}" width="7" height="3" rx="1.5" fill="#37474f"/>
${c.bubbles ? `<g class="nt-run">${bubbles}</g>` : ""}${c.steam ? `<g class="nt-run">${steam}</g>` : ""}
<rect x="58" y="67" width="27" height="15" rx="1.8" fill="#263238"/>
${ntLcd(59.5, 68.5, 24, 12, txt, true, c.heating ? "#ffb74d" : "#80deea", ntFit(txt, 24, 8.6))}`;
}

// Sauna cabin with a glass door: the stones glow and steam rises inside
// A pellet smoker in three-quarter view (#101), after Traeger's photographs of
// the Timberline: the barrel lid with its end cap, the steel shelf across the
// front, the hopper with its wooden board and controller. Drawn on the
// photograph's own 900 grid. The display and the pellet window are larger than
// life so they read at card size.
function ntPelletTimberline(c) {
  const lid = ntId(), cap = ntId(), box = ntId(), side = ntId(), steel = ntId(), wood = ntId(), gl = ntId(), win = ntId(), pel = ntId();
  const st = c.st || "off", hot = ["ignite", "preheat", "cook"].includes(st);
  const edge = `stroke="#5f666e" stroke-width="2.4" stroke-linejoin="round"`;
  const lvl = c.pellet === null || c.pellet === undefined ? null : Math.max(0, Math.min(100, c.pellet));
  const yl = lvl === null ? 0 : 486 - lvl * .86;
  const wisps = { ignite: 2, preheat: 3, cook: 4, cool: 2 }[st] || 0;
  const count = c.smoke && hot ? 7 : wisps;
  const smoke = [78, 69, 85, 61, 74, 90, 65].slice(0, count).map((x, i) =>
    `<path class="ntg-smoke ntd${(i % 6) + 1}${c.smoke && hot ? " ntg-dense" : ""}" d="M${x} 13 q-3.4 -4.5 0 -9 q3.4 -4.5 0 -9" stroke="#aab2ba" stroke-width="${c.smoke && hot ? 3.4 : 2.4}" fill="none" stroke-linecap="round" opacity="0"/>`).join("");
  const flecks = lvl === null ? "" : [[622, 470], [650, 486], [680, 462], [706, 490], [731, 472], [640, 452], [694, 440], [720, 452], [610, 490], [664, 430]]
    .filter(([, y]) => y > yl + 8).map(([x, y]) => `<rect x="${x}" y="${y}" width="15" height="6" rx="3" fill="#7d4e1d" transform="rotate(${(x * 7) % 60 - 30} ${x} ${y})"/>`).join("");
  const screen = c.alert ? "#ffd9d3" : "#dceefc", ink = c.alert ? "#c62828" : "#14232e";
  const lit = st !== "off" && !c.unav;
  const txt = lit ? c.lcd || "" : "";
  return `<defs>${ntV(lid, "#50565d", "#1f2125")}${ntV(cap, "#3b4047", "#191b1e")}${ntV(box, "#34383e", "#17191c")}${ntV(side, "#24272b", "#101214")}${ntV(wood, "#e6ab62", "#c98a3f")}${ntV(pel, "#d59a4d", "#a66d2a")}${ntBlur(gl, 7)}
<linearGradient id="${steel}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d0d6"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#aeb6be"/></linearGradient>
<clipPath id="${win}"><polygon points="602,400 750,408 750,503 602,486"/></clipPath></defs>
${ntFoot("15 110 66 118 110 100 56 91")}
<g transform="translate(1.25 2.1) scale(.13)">
<polygon points="320,478 352,482 322,640 300,636" fill="#25282c" ${edge}/>
<circle cx="301" cy="650" r="17" fill="#17191c" ${edge}/>
<polygon points="225,644 322,512 322,566 228,664" fill="#2c3035"/>
<polygon points="615,505 645,510 712,680 690,690" fill="#25282c" ${edge}/>
<ellipse cx="702" cy="672" rx="40" ry="54" fill="#17191c" ${edge}/><ellipse cx="702" cy="672" rx="19" ry="28" fill="#2c3035"/>
<polygon points="600,634 655,578 668,640 612,714" fill="url(#${steel})"/>
<path d="M618 650 l14 -18 l9 8 l10 -14" stroke="#7d868f" stroke-width="3.4" fill="none"/>
<polygon points="78,240 196,210 196,262 80,262" fill="url(#${steel})" stroke="#8c959e" stroke-width="2"/>
<path d="M112 244v10M136 240v14M160 235v19" stroke="#6f7881" stroke-width="5" stroke-linecap="round"/>
<polygon points="142,262 196,262 196,302" fill="#aeb6be"/>
<polygon points="228,420 284,430 178,732 136,722" fill="#24272b" ${edge}/>
<path d="M225 330 L572 372 L574 506 L520 500 L262 470 Q226 420 225 330 Z" fill="url(#${box})" ${edge}/>
<polygon points="768,196 825,170 825,502 768,528" fill="url(#${side})" ${edge}/>
<polygon points="578,183 768,196 768,528 574,505" fill="url(#${box})" ${edge}/>
<polygon points="590,186 768,200 768,224 590,212" fill="#23262a"/>
<polygon points="607,178 670,155 815,163 768,194" fill="url(#${wood})"/><polygon points="607,178 768,194 768,203 607,187" fill="#9c6227"/>
<polygon points="136,722 176,730 170,756 134,746" fill="#111315"/>
<circle cx="154" cy="756" r="23" fill="#17191c" ${edge}/><circle cx="154" cy="756" r="8" fill="#6f7881"/>
<polygon points="512,350 562,356 614,772 568,780" fill="#24272b" ${edge}/>
</g>
<g class="nt-run">${smoke}</g>
<g transform="translate(1.25 2.1) scale(.13)">
<path d="M596 38 Q620 36 636 52 C652 80 660 150 660 236 L570 308 L576 150 C578 110 585 70 596 38 Z" fill="url(#${cap})" ${edge}/>
<path d="M608 66 L648 88 L652 122 L604 104 Z" fill="#101214" stroke="#50565d" stroke-width="2.4"/>
<path d="M200 284 C195 190 205 90 245 48 Q258 32 280 30 L596 38 C585 70 578 110 576 150 L570 308 Z" fill="url(#${lid})" ${edge}/>
<path d="M226 150 C232 90 250 56 284 46 L560 52" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".1"/>
<circle cx="592" cy="60" r="3.4" fill="#e8ecef"/><circle cx="589" cy="74" r="3.4" fill="#e8ecef"/><circle cx="586" cy="88" r="3.4" fill="#e8ecef"/>
${lit && !c.small ? "" : `<path d="M318 98 L356 74 L380 86 L408 66 L442 94 L454 86" stroke="#6b7279" stroke-width="3.6" fill="none" stroke-linejoin="round"/>`}
<polygon points="200,284 570,308 570,350 205,316" fill="#15171a" ${edge}/>
${hot ? `<path class="nta-glow" d="M206 287 L564 311" stroke="#ff7a1a" stroke-width="11" stroke-linecap="round" filter="url(#${gl})"/>` : ""}
${c.warm && hot ? `<path class="nta-glow" d="M210 306 L560 330" stroke="#ffb74d" stroke-width="16" stroke-linecap="round" filter="url(#${gl})"/>` : ""}
<path d="M264 264v-14M432 290v-14" stroke="#8c959e" stroke-width="9"/>
<path d="M254 262 L446 292" stroke="#8c959e" stroke-width="24" stroke-linecap="round"/>
<path d="M254 259 L446 289" stroke="url(#${steel})" stroke-width="18" stroke-linecap="round"/>
<circle cx="448" cy="292" r="9" fill="#f28c28"/>
<polygon points="175,322 218,311 545,338 722,350 745,358" fill="#e4e8ec"/>
<polygon points="175,322 745,358 745,386 718,384 178,346" fill="url(#${steel})" stroke="#8c959e" stroke-width="2"/>
<polygon points="730,386 745,386 745,414" fill="#aeb6be"/>
${c.small || c.probeTemp === null || c.probeTemp === undefined ? `<polygon points="296,418 458,440 458,472 296,450" fill="#121416"/>
<polygon points="310,428 440,446 440,462 310,444" fill="#b4582a" stroke="#f0d8c6" stroke-width="2.4"/>
<path d="M322 437 L428 451" stroke="#fff" stroke-width="5" stroke-dasharray="15 5"/>` : ""}
<polygon points="598,226 758,236 758,348 598,340" fill="#101214" stroke="#50565d" stroke-width="2.4"/>
<polygon points="606,306 750,314 750,342 606,334" fill="#d9dee3"/>
<circle cx="634" cy="321" r="11" fill="url(#${steel})" stroke="#6f7881" stroke-width="2"/>
<path d="M660 322h14M682 323h14" stroke="#4b5259" stroke-width="6" stroke-linecap="round"/>
<rect x="710" y="317" width="30" height="13" rx="3" fill="#d32f2f"/>
${c.probe ? `<path d="M608 332 C592 452 492 448 486 322" stroke="${c.probeDone ? "#66bb6a" : "#e8ecef"}" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="608" cy="332" r="6.5" fill="#8c959e"/>` : ""}
${lvl === null ? "" : `<polygon points="602,400 750,408 750,503 602,486" fill="#0d0e10"/><g clip-path="url(#${win})"><path d="M602 ${yl} q37 -7 74 3 t74 5 V510 H602 Z" fill="url(#${pel})"/>${flecks}</g><polygon points="602,400 750,408 750,503 602,486" fill="none" stroke="${lvl <= 15 ? "#e53935" : "#7d868f"}" stroke-width="4"/>`}
<ellipse cx="582" cy="828" rx="59" ry="61" fill="#17191c" ${edge}/>
${Array.from({ length: 16 }, (_, i) => `<path d="M582 770v9" stroke="#3a3f45" stroke-width="5" transform="rotate(${i * 22.5} 582 828)"/>`).join("")}
<circle cx="582" cy="828" r="36" fill="#23262a"/><circle cx="582" cy="828" r="31" fill="none" stroke="#f59e2a" stroke-width="5"/>
</g>
<rect x="80.1" y="33" width="18.6" height="8.6" rx="1" fill="${lit ? screen : "#0b0d0f"}" stroke="#000" stroke-width=".3"${c.alert ? ` class="nta-glow"` : ""}/>
${txt ? `<text x="89.4" y="${(37.3 + ntFit(txt, 18.6, 7.6) * .36).toFixed(2)}" font-size="${ntFit(txt, 18.6, 7.6).toFixed(2)}" font-weight="700" text-anchor="middle" fill="${ink}" ${NT_FONT}>${esc(txt)}</text>` : ""}
${grillTemps(c, 50, 26, 19, 49.5, 52.2, "light")}`;
}
// What the three drawings below share: the smoke, the display, the window
// on the pellets and the shading, on the 120 x 135 field.
function grillSmoke(c, xs, y) {
  const hot = ["ignite", "preheat", "cook"].includes(c.st);
  const dense = c.smoke && hot;
  const count = dense ? xs.length : ({ ignite: 2, preheat: 3, cook: 4, cool: 2 }[c.st] || 0);
  return `<g class="nt-run">${xs.slice(0, count).map((x, i) => `<path class="ntg-smoke ntd${(i % 6) + 1}${dense ? " ntg-dense" : ""}" d="M${x} ${y} q-3.4 -4.5 0 -9 q3.4 -4.5 0 -9" stroke="#aab2ba" stroke-width="${dense ? 3.4 : 2.4}" fill="none" stroke-linecap="round" opacity="0"/>`).join("")}</g>`;
}
function grillLcd(c, x, y, w, h) { const out = grillLcdRaw(c, x, y, w, h); return out ? ntKeep(out) : ""; }
function grillLcdRaw(c, x, y, w, h) {
  const lit = c.st !== "off" && !c.unav;
  const txt = lit ? c.lcd || "" : "";
  const fs = ntFit(txt, w, 7.6);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${!lit ? "#0b0d0f" : c.alert ? "#ffd9d3" : "#dceefc"}" stroke="#000" stroke-width=".3"${c.alert ? ` class="nta-glow"` : ""}/>${txt ? `<text x="${x + w / 2}" y="${(y + h / 2 + fs * .36).toFixed(2)}" font-size="${fs.toFixed(2)}" font-weight="700" text-anchor="middle" fill="${c.alert ? "#c62828" : "#14232e"}" ${NT_FONT}>${esc(txt)}</text>` : ""}`;
}
function grillWindow(c, x, y, w, h) {
  if (c.pellet === null || c.pellet === undefined) return "";
  const lvl = Math.max(0, Math.min(100, c.pellet)), cp = ntId(), pel = ntId();
  const top = y + h - h * lvl / 100;
  return `<defs>${ntV(pel, "#d59a4d", "#a66d2a")}<clipPath id="${cp}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8"/></clipPath></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="#0d0e10"/><g clip-path="url(#${cp})"><path d="M${x} ${top.toFixed(1)} q${w / 4} -1.2 ${w / 2} .3 t${w / 2} .3 V${y + h} H${x} Z" fill="url(#${pel})"/></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="none" stroke="${lvl <= 15 ? "#e53935" : "#7d868f"}" stroke-width=".55"/>`;
}
const grillHot = (c) => ["ignite", "preheat", "cook"].includes(c.st);
// The temperatures, large enough to read across the room: the grill's on the
// body in the colour of what it is doing, the probe's on a badge of its own
// with a gauge towards its target. The controller then shows the setpoint.
function grillTemps(c, x, y, fs, px, py, ink, plate) {
  if (c.st === "off" || c.unav || c.small) return "";
  const t = c.temp === null || c.temp === undefined ? null : Math.round(c.temp);
  const near = c.aim > 0 && Math.abs(c.temp - c.aim) <= Math.max(6, c.aim * .04);
  const hot = grillHot(c), light = ink === "light";
  const col = c.alert ? (light ? "#ff8a80" : "#c62828") : c.st === "cool" ? (light ? "#81d4fa" : "#0277bd") : hot && near ? (light ? "#a5e6a8" : "#2e7d32") : hot ? (light ? "#ffb74d" : "#d84315") : (light ? "#eef2f5" : "#263238");
  const halo = light ? "#000" : "#fff";
  const big = t === null ? "" : `${plate ? `<rect x="${x - fs * 1.32}" y="${y - fs * .93}" width="${fs * 2.64}" height="${fs * 1.14}" rx="2.4" fill="#101214" opacity=".78"/>` : ""}<text x="${x}" y="${y}" font-size="${fs}" font-weight="800" text-anchor="middle" fill="${col}" stroke="${halo}" stroke-opacity=".45" stroke-width="1.5" style="paint-order:stroke" ${NT_FONT}>${t}\u00b0</text>`;
  if (c.probeTemp === null || c.probeTemp === undefined) return big;
  const w = 30, h = 11.5, x0 = px - w / 2, pv = Math.round(c.probeTemp);
  const pct = c.probeAim > 0 ? Math.max(0, Math.min(1, c.probeTemp / c.probeAim)) : null;
  const done = c.probeDone || (pct !== null && pct >= 1);
  return `${big}<rect x="${x0}" y="${py}" width="${w}" height="${h}" rx="3" fill="#101214" stroke="${done ? "#66bb6a" : "#5f666e"}" stroke-width=".6"/>
<path d="M${x0 + 6} ${py + 2.2}v5" stroke="#e8ecef" stroke-width="1.5" stroke-linecap="round"/><circle cx="${x0 + 6}" cy="${py + 8}" r="1.9" fill="${done ? "#66bb6a" : "#ff8a65"}"/>
<text x="${x0 + 18.5}" y="${py + (pct === null ? 8.4 : 7.4)}" font-size="9" font-weight="800" text-anchor="middle" fill="${done ? "#a5e6a8" : "#fff"}" ${NT_FONT}>${pv}\u00b0</text>
${pct === null ? "" : `<rect x="${x0 + 10}" y="${py + 8.9}" width="17" height="1.3" rx=".6" fill="#3a3f45"/><rect x="${x0 + 10}" y="${py + 8.9}" width="${(17 * pct).toFixed(1)}" height="1.3" rx=".6" fill="${done ? "#66bb6a" : "#ff8a65"}"/>`}`;
}
const GRILL_EDGE = `stroke="#5f666e" stroke-width="2.4" stroke-linejoin="round"`;
// A classic drum on legs, as Pit Boss and Z Grills build it: the hopper and
// its controller on the left, the chimney on the right.
function ntPelletDrum(c) {
  const lid = ntId(), cap = ntId(), box = ntId(), steel = ntId(), gl = ntId();
  const edge = GRILL_EDGE;
  return `<defs>${ntV(lid, "#50565d", "#1f2125")}${ntV(cap, "#3b4047", "#191b1e")}${ntV(box, "#34383e", "#17191c")}${ntBlur(gl, 7)}
<linearGradient id="${steel}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d0d6"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#aeb6be"/></linearGradient></defs>
${ntFoot("14 112 96 116 112 104 34 98")}
<g transform="translate(1.25 2.1) scale(.13)">
<polygon points="300,560 340,560 318,770 286,770" fill="#1c1e22"/><polygon points="600,560 640,560 668,770 636,770" fill="#1c1e22"/>
<circle cx="303" cy="782" r="17" fill="#17191c" ${edge}/><circle cx="652" cy="782" r="17" fill="#17191c" ${edge}/>
<polygon points="222,690 740,690 770,722 196,722" fill="#2c3035" ${edge}/>
<path d="M250 706H728" stroke="#50565d" stroke-width="3" stroke-dasharray="12 8"/>
<polygon points="212,500 272,500 232,812 190,812" fill="#24272b" ${edge}/>
<polygon points="672,500 732,500 782,812 740,812" fill="#24272b" ${edge}/>
<circle cx="208" cy="826" r="23" fill="#17191c" ${edge}/><circle cx="208" cy="826" r="8" fill="#6f7881"/>
<circle cx="762" cy="818" r="46" fill="#17191c" ${edge}/><circle cx="762" cy="818" r="24" fill="#c9d0d6"/><circle cx="762" cy="818" r="9" fill="#17191c"/>
<path d="M628 566 q0 -22 26 -22 q26 0 26 22" stroke="#aeb6be" stroke-width="4" fill="none"/>
<polygon points="622,566 686,566 678,642 630,642" fill="url(#${steel})" stroke="#8c959e" stroke-width="2"/>
<rect x="648" y="128" width="40" height="150" fill="url(#${box})" ${edge}/>
<rect x="634" y="112" width="68" height="20" rx="4" fill="#111315" ${edge}/>
</g>
${grillSmoke(c, [86.5, 84, 89, 85, 88, 83, 90], 15)}
<g transform="translate(1.25 2.1) scale(.13)">
<polygon points="682,418 866,418 884,446 682,446" fill="#3b4047" ${edge}/>
<path d="M610 500 L610 300 C610 256 590 224 560 216 L600 216 Q650 222 674 274 C686 306 688 400 688 500 Z" fill="url(#${cap})" ${edge}/>
<path d="M216 500 L216 330 C216 250 262 214 336 214 L560 216 C590 224 610 256 610 300 L610 500 Z" fill="url(#${lid})" ${edge}/>
<path d="M240 300 C246 262 276 236 330 232 L548 234" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".1"/>
<circle cx="412" cy="258" r="13" fill="#d9dee3"/>
<path d="M216 372 L610 372 L688 372" stroke="#0c0d0f" stroke-width="5"/>
${grillHot(c) ? `<path class="nta-glow" d="M222 373 L606 373" stroke="#ff7a1a" stroke-width="11" stroke-linecap="round" filter="url(#${gl})"/>` : ""}
${c.warm && grillHot(c) ? `<path class="nta-glow" d="M226 392 L602 392" stroke="#ffb74d" stroke-width="16" stroke-linecap="round" filter="url(#${gl})"/>` : ""}
<path d="M312 340v-20M508 340v-20" stroke="#8c959e" stroke-width="9"/>
<path d="M300 322 Q410 306 520 322" stroke="url(#${steel})" stroke-width="18" stroke-linecap="round" fill="none"/>
<polygon points="210,500 690,500 690,540 210,540" fill="#17191c" ${edge}/>
<polygon points="34,316 62,288 240,288 224,316" fill="#3b4047" ${edge}/>
<polygon points="34,316 224,316 224,596 42,596" fill="url(#${box})" ${edge}/>
<rect x="52" y="334" width="156" height="128" rx="6" fill="#101214" stroke="#50565d" stroke-width="2.4"/>
<circle cx="80" cy="440" r="11" fill="url(#${steel})" stroke="#6f7881" stroke-width="2"/><path d="M108 441h14M130 441h14" stroke="#7d868f" stroke-width="6" stroke-linecap="round"/><rect x="160" y="434" width="34" height="13" rx="3" fill="#d32f2f"/>
${c.probe ? `<path d="M210 450 C226 520 258 516 262 392" stroke="${c.probeDone ? "#66bb6a" : "#e8ecef"}" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="210" cy="450" r="6.5" fill="#8c959e"/>` : ""}
</g>
${grillLcd(c, 9.4, 46.8, 21, 9.4)}${grillWindow(c, 9.6, 64.5, 20.4, 12)}
${grillTemps(c, 56, 65, 16, 62, 76, "light")}`;
}
// A recteq on its cart: the lid black above, steel below, the two horn
// handles, the hopper on the right and a shelf under the frame.
function ntPelletCart(c) {
  const lid = ntId(), low = ntId(), cap = ntId(), box = ntId(), steel = ntId(), gl = ntId();
  const edge = GRILL_EDGE;
  const horn = (x, f) => `<path d="M${x} 320 C${x + f * 30} 300 ${x + f * 66} 336 ${x + f * 104} 316" stroke="url(#${steel})" stroke-width="13" stroke-linecap="round" fill="none"/>`;
  return `<defs>${ntV(lid, "#3f444a", "#14161a")}${ntV(low, "#f1f3f5", "#b4bcc4")}${ntV(cap, "#c7ced5", "#8e979f")}${ntV(box, "#34383e", "#17191c")}${ntBlur(gl, 7)}
<linearGradient id="${steel}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d0d6"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#aeb6be"/></linearGradient></defs>
${ntFoot("14 112 102 114 114 104 34 98")}
${grillSmoke(c, [70, 62, 76, 56, 66, 80, 59], 25)}
<g transform="translate(1.25 2.1) scale(.13)">
<polygon points="268,590 306,590 306,770 274,770" fill="#1c1e22"/><polygon points="664,590 702,590 708,770 672,770" fill="#1c1e22"/>
<circle cx="290" cy="782" r="17" fill="#17191c" ${edge}/><circle cx="690" cy="782" r="17" fill="#17191c" ${edge}/>
<polygon points="168,694 776,694 796,728 150,728" fill="#2c3035" ${edge}/>
<path d="M186 711H764" stroke="#7d868f" stroke-width="3" stroke-dasharray="10 6"/>
<polygon points="158,540 206,540 182,812 142,812" fill="#24272b" ${edge}/>
<polygon points="742,540 790,540 826,812 786,812" fill="#24272b" ${edge}/>
<circle cx="160" cy="826" r="23" fill="#17191c" ${edge}/><circle cx="160" cy="826" r="8" fill="#6f7881"/>
<circle cx="806" cy="826" r="23" fill="#17191c" ${edge}/><circle cx="806" cy="826" r="8" fill="#6f7881"/>
<path d="M212 568 q0 -20 22 -20 q22 0 22 20" stroke="#aeb6be" stroke-width="4" fill="none"/>
<polygon points="206,568 262,568 256,636 212,636" fill="url(#${steel})" stroke="#8c959e" stroke-width="2"/>
<polygon points="630,296 668,262 838,262 816,296" fill="#50565d" ${edge}/>
<polygon points="630,296 816,296 816,482 630,482" fill="url(#${box})" ${edge}/>
<polygon points="816,296 838,262 838,446 816,482" fill="#17191c" ${edge}/>
<rect x="646" y="312" width="156" height="128" rx="6" fill="#101214" stroke="#50565d" stroke-width="2.4"/>
<circle cx="674" cy="418" r="11" fill="url(#${steel})" stroke="#6f7881" stroke-width="2"/><path d="M700 419h14M722 419h14" stroke="#7d868f" stroke-width="6" stroke-linecap="round"/><rect x="752" y="412" width="34" height="13" rx="3" fill="#d32f2f"/>
<path d="M556 482 L556 300 C556 240 536 196 498 186 L560 188 Q612 196 636 262 C646 300 648 400 648 482 Z" fill="url(#${cap})" ${edge}/>
<path d="M126 482 L126 300 C126 232 164 186 238 186 L498 186 C536 196 556 240 556 300 L556 482 Z" fill="url(#${low})" ${edge}/>
<path d="M126 360 L126 300 C126 232 164 186 238 186 L498 186 C536 196 556 240 556 300 L556 360 Z" fill="url(#${lid})" stroke="#5f666e" stroke-width="2.4"/>
<path d="M148 290 C152 244 186 208 240 204 L490 206" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".1"/>
<circle cx="340" cy="228" r="24" fill="#e6eaee" stroke="#8c959e" stroke-width="3"/><path d="M340 228 L352 214" stroke="#c62828" stroke-width="4"/>
${grillHot(c) ? `<path class="nta-glow" d="M132 361 L552 361" stroke="#ff7a1a" stroke-width="11" stroke-linecap="round" filter="url(#${gl})"/>` : ""}
${c.warm && grillHot(c) ? `<path class="nta-glow" d="M136 386 L548 386" stroke="#ffb74d" stroke-width="16" stroke-linecap="round" filter="url(#${gl})"/>` : ""}
${horn(182, 1)}${horn(392, 1)}
<polygon points="118,482 820,482 820,560 118,560" fill="#17191c" ${edge}/>
<rect x="404" y="506" width="90" height="28" rx="3" fill="#2c3035" stroke="#8c959e" stroke-width="2"/>
${c.probe ? `<path d="M640 430 C624 530 560 540 546 392" stroke="${c.probeDone ? "#2e7d32" : "#4b5259"}" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="640" cy="430" r="6.5" fill="#8c959e"/>` : ""}
</g>
${grillLcd(c, 86.4, 43.8, 21, 9.4)}${grillWindow(c, 86.6, 65.4, 20.4, 8.6)}
${grillTemps(c, 44, 63, 16, 62, 76, "dark")}`;
}
// A vertical smoker: the tall cabinet behind its glass door, the racks, the
// chimney on top and the shelf at its side.
function ntPelletVertical(c) {
  const body = ntId(), sd = ntId(), glass = ntId(), steel = ntId(), glow = ntId();
  const edge = GRILL_EDGE, hot = grillHot(c);
  const racks = [300, 360, 420, 480, 540].map((y) => `<path d="M344 ${y}H606" stroke="#c9d0d6" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${362 + i * 32} ${y - 4}v8" stroke="#8c959e" stroke-width="2.4"/>`).join("")}`).join("");
  return `<defs>${ntV(body, "#3b4047", "#191b1e")}${ntV(sd, "#25282c", "#101214")}${ntV(glass, "#5a6168", "#2d3136")}
<radialGradient id="${glow}" cx=".5" cy=".82" r=".9"><stop offset="0" stop-color="#ff8a3d" stop-opacity="${hot ? .85 : 0}"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
<linearGradient id="${steel}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d0d6"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#aeb6be"/></linearGradient></defs>
${ntFoot("30 113 88 115 104 106 46 102")}
<g transform="translate(1.25 2.1) scale(.13)">
<polygon points="418,66 498,66 498,92 418,92" fill="#111315" ${edge}/><rect x="434" y="90" width="48" height="76" fill="url(#${sd})" ${edge}/>
</g>
${grillSmoke(c, [61, 58.5, 63.5, 60, 62.5, 57.5, 64.5], 10)}
<g transform="translate(1.25 2.1) scale(.13)">
<polygon points="330,664 382,664 342,800 300,800" fill="#24272b" ${edge}/>
<polygon points="568,664 620,664 660,800 618,800" fill="#24272b" ${edge}/>
<circle cx="322" cy="818" r="24" fill="#17191c" ${edge}/><circle cx="322" cy="818" r="8" fill="#6f7881"/>
<circle cx="640" cy="818" r="24" fill="#17191c" ${edge}/><circle cx="640" cy="818" r="8" fill="#6f7881"/>
<polygon points="700,364 868,352 886,376 700,392" fill="#3b4047" ${edge}/>
<polygon points="292,152 342,112 736,112 680,152" fill="#50565d" ${edge}/>
<polygon points="680,152 736,112 736,632 680,672" fill="url(#${sd})" ${edge}/>
<rect x="292" y="152" width="388" height="520" rx="16" fill="url(#${body})" ${edge}/>
<rect x="324" y="258" width="304" height="310" rx="10" fill="#101214" stroke="#50565d" stroke-width="3"/>
<rect x="336" y="270" width="280" height="286" rx="6" fill="url(#${glass})"/>
${racks}
<rect x="336" y="270" width="280" height="286" rx="6" fill="url(#${glow})"${hot ? ` class="nta-warm"` : ""}/>
${c.warm && hot ? `<rect class="nta-glow" x="336" y="470" width="280" height="86" fill="#ffb74d" opacity=".5"/>` : ""}
<path d="M352 282 L420 282 L352 420 Z" fill="#fff" opacity=".1"/>
<rect x="638" y="296" width="22" height="200" rx="9" fill="url(#${steel})" stroke="#8c959e" stroke-width="2"/>
<circle cx="342" cy="210" r="11" fill="url(#${steel})" stroke="#6f7881" stroke-width="2"/><rect x="600" y="202" width="34" height="14" rx="3" fill="#d32f2f"/>
${c.probe ? `<path d="M600 240 C690 260 660 430 606 420" stroke="${c.probeDone ? "#66bb6a" : "#e8ecef"}" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="600" cy="240" r="6.5" fill="#8c959e"/>` : ""}
</g>
${grillLcd(c, 49.6, 23.6, 28, 9.8)}${grillWindow(c, 44.4, 78, 38.6, 8.4)}
${grillTemps(c, 63, 54, 18, 63, 60, "light", true)}`;
}
const GRILL_DRAW = { timberline: ntPelletTimberline, drum: ntPelletDrum, cart: ntPelletCart, vertical: ntPelletVertical };
function ntPelletGrill(c) { return (GRILL_DRAW[c.layout] || ntPelletTimberline)(c); }
function ntSauna(c) {
  const g = ntId(), cp = ntId(), gl = ntId(), inside = ntId(), st = ntId();
  const on = c.on;
  const planks = Array.from({ length: 14 }, (_, i) => { const y = 24 + i * 6; return `<rect x="10" y="${y}" width="90" height="6" fill="${i % 2 ? "#c48d58" : "#cf9963"}"/><path d="M12 ${y + 3} q14 -1.2 28 0 t28 0 t30 .4" stroke="#a8713f" stroke-width=".35" fill="none" opacity=".7"/>`; }).join("");
  const side = Array.from({ length: 14 }, (_, i) => `<polygon points="100 ${24 + i * 6} 112 ${16 + i * 6} 112 ${22 + i * 6} 100 ${30 + i * 6}" fill="${i % 2 ? "#9c6b3f" : "#a87447"}"/>`).join("");
  const stones = [[42, 79], [46, 78], [50, 79.4], [44, 76], [48, 75.6], [46.2, 73.8], [40.6, 76.6], [51.4, 76.4]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${on ? ["#ff7043", "#ff8a65", "#f4511e"][i % 3] : ["#78716c", "#8b8580", "#6b6560"][i % 3]}" stroke="${on ? "#bf360c" : "#57524d"}" stroke-width=".4"/>`).join("");
  const steam = [[44, 70], [48, 69], [40, 71], [50, 66]].map(([x, y], i) => `<path class="nta-steam ntd${i + 1}" d="M${x} ${y} q-2 -3 0 -6 q2 -3 0 -6" stroke="#fff3e0" stroke-width="2" fill="none" stroke-linecap="round" opacity="0"/>`).join("");
  // The dial reads from 0 to 120 degrees over 240 of its turn.
  const deg = c.temp === null || c.temp === undefined ? -120 : -120 + Math.max(0, Math.min(120, c.temp)) * 2;
  const txt = c.lcd || "";
  return `<defs>${ntV(g, on ? "#a35a26" : "#4b3223", on ? "#6d3b19" : "#2b1d14")}${ntBlur(gl, 2.4)}<clipPath id="${cp}"><rect x="18" y="32" width="36" height="71"/></clipPath>${ntV(st, "#5d6670", "#363c43")}
<radialGradient id="${inside}" cx=".5" cy=".1" r=".9"><stop offset="0" stop-color="#ffcc80" stop-opacity="${on ? .75 : 0}"/><stop offset="1" stop-color="#ffcc80" stop-opacity="0"/></radialGradient></defs>
${ntFoot("8 110.6 101.5 110.6 113.5 101.6 21 101.6")}
${side}
<path d="M7 18 L19 10 L115 10 L103 18 Z" fill="#7b4f2d"/><path d="M103 18 L115 10 L115 16 L103 24 Z" fill="#5b3a22"/>
<rect x="7" y="18" width="96" height="6" fill="#8d5a34"/>
${planks}
<rect x="15" y="29" width="42" height="77" rx="1" fill="#8d5a34"/>
<g clip-path="url(#${cp})">
<rect x="18" y="32" width="36" height="71" fill="url(#${g})"/>
${Array.from({ length: 12 }, (_, i) => `<path d="M18 ${36 + i * 6}h36" stroke="#000" stroke-width=".4" opacity=".25"/>`).join("")}
<rect x="18" y="32" width="36" height="71" fill="url(#${inside})"/>
<rect x="18" y="58" width="36" height="4" fill="#d9a46d"/><rect x="18" y="62" width="36" height="7" fill="#b07a46"/>
<path d="M18 64.5h36M18 67h36" stroke="#8d5a34" stroke-width=".4"/>
<rect x="18" y="84" width="20" height="3.4" fill="#d9a46d"/><rect x="18" y="87.4" width="20" height="15.6" fill="#b07a46"/>
<path d="M22 78 h8 l-1 6 h-6 Z" fill="#a1663a" stroke="#6d4123" stroke-width=".4"/><path d="M22.4 80h7.2M22.7 82.4h6.6" stroke="#cfd8dc" stroke-width=".6"/>
<path d="M28 79 L33 70" stroke="#6d4123" stroke-width=".9" stroke-linecap="round"/>
<rect x="39" y="80" width="14" height="23" rx="1" fill="url(#${st})"/>
${[41.5, 44.5, 47.5, 50.5].map((x) => `<path d="M${x} 81v21" stroke="#22272c" stroke-width=".8"/>`).join("")}
${on ? `<ellipse class="nta-glow" cx="46" cy="77" rx="9" ry="5" fill="#ff7043" filter="url(#${gl})"/>` : ""}
${stones}<g class="nt-run">${steam}</g>
</g>
<rect x="18" y="32" width="36" height="71" fill="#3b2412" opacity="${on ? .18 : .35}"/>
<path d="M20 34 L30 34 L20 60 Z" fill="#fff" opacity=".14"/>
<rect x="19.6" y="50" width="3.6" height="26" rx="1.6" fill="#e2b07a" stroke="#8d5a34" stroke-width=".5"/>
<rect x="63" y="32" width="33" height="25" rx="2.2" fill="#263238"/>
${ntLcd(65.5, 35, 28, 13, txt, true, on ? "#ff9800" : "#90a4ae", ntFit(txt, 28, 9.4))}
<circle cx="70" cy="52.6" r="1.4" fill="${on ? "#ff7043" : "#546e7a"}"/><circle cx="79.5" cy="52.6" r="1.4" fill="#546e7a"/><circle cx="89" cy="52.6" r="1.4" fill="#546e7a"/>
<circle cx="79.5" cy="77" r="11" fill="#8d5a34"/><circle cx="79.5" cy="77" r="9.2" fill="#fbf3e6"/>
${Array.from({ length: 11 }, (_, i) => `<path d="M79.5 69.4 V71.2" stroke="#6d4c41" stroke-width=".6" transform="rotate(${-120 + i * 24} 79.5 77)"/>`).join("")}
<path d="M73 77.5 A6.6 6.6 0 0 1 75 72" stroke="#42a5f5" stroke-width="1" fill="none"/><path d="M84 72 A6.6 6.6 0 0 1 86 77.5" stroke="#ef5350" stroke-width="1" fill="none"/>
<text x="79.5" y="83.6" font-size="3.6" text-anchor="middle" fill="#6d4c41" font-weight="700" ${NT_FONT}>\u00b0C</text>
<path d="M79.5 77 V69.8" stroke="#c62828" stroke-width=".9" stroke-linecap="round" transform="rotate(${deg} 79.5 77)"/><circle cx="79.5" cy="77" r="1.2" fill="#3e2723"/>
<rect x="9" y="106" width="92" height="4" fill="#6d4123"/>`;
}

// Planted aquarium on its cabinet
function ntAquarium(c) {
  const wa = ntId(), cab = ntId(), sand = ntId(), ray = ntId(), gl = ntId();
  const on = c.on;
  const neon = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="2.8" ry="1" fill="#cfd8dc"/><path d="M-2.4 -.2 H1.8" stroke="#00b0ff" stroke-width=".7"/><path d="M-2.6 .35 H0" stroke="#ff1744" stroke-width=".6"/><path d="M2.6 0 l1.4 -1 v2 Z" fill="#cfd8dc"/></g>`;
  const angel = `<g transform="translate(46 50)"><path d="M6 0 L0 -4.5 L-2 -12 L-3.2 -3.5 L-7 -1.2 L-7.6 1.2 L-3.2 3.5 L-2 12 L0 4.5 Z" fill="#eceff1" stroke="#90a4ae" stroke-width=".4"/><path d="M-.2 -4.4 V4.4 M-3 -3 V3 M2.6 -2.4 V2.4" stroke="#37474f" stroke-width=".9"/><circle cx="3.6" cy="-.6" r=".7" fill="#212121"/></g>`;
  const platy = `<g transform="translate(34 70)"><path d="M4 0 Q0 -3 -3 0 Q0 3 4 0 Z" fill="#ff8f00"/><path d="M-3 0 L-6 -2.4 L-6 2.4 Z" fill="#ffb300"/><circle cx="2.4" cy="-.4" r=".5" fill="#212121"/></g>`;
  const grassLeaves = [18, 21, 24, 27, 30].map((x, i) => `<path class="nta-sway ntd${i + 1}" d="M${x} 82 C${x - 3} 66 ${x + 3} 52 ${x - 1} 36" stroke="${["#2e7d32", "#43a047", "#388e3c"][i % 3]}" stroke-width="1.3" fill="none"/>`).join("");
  const redPlant = `<g class="nta-sway ntd3"><path d="M82 82 V48" stroke="#8d3a2b" stroke-width=".8"/>${[50, 56, 62, 68, 74].map((y) => `<ellipse cx="79.6" cy="${y}" rx="2.6" ry="1" fill="#e64a19" transform="rotate(-20 79.6 ${y})"/><ellipse cx="84.4" cy="${y + 1.5}" rx="2.6" ry="1" fill="#ff7043" transform="rotate(20 84.4 ${y + 1.5})"/>`).join("")}</g>`;
  const carpet = Array.from({ length: 20 }, (_, i) => `<circle cx="${40 + i * 2.2}" cy="${81.6 - (i % 3) * .5}" r="1.1" fill="${i % 2 ? "#66bb6a" : "#7cb342"}"/>`).join("");
  const bubbles = [0, 1, 2, 3].map((i) => `<circle class="nta-rise ntd${i + 1}" cx="${64 + (i % 2) * .8}" cy="76" r="${(.9 - i * .1).toFixed(1)}" fill="#e1f5fe" opacity="0"/>`).join("");
  return `<defs>${ntV(wa, on ? "#b3e5fc" : "#2c3f4c", on ? "#1976d2" : "#0f1d27")}${ntV(cab, "#5d4037", "#3e2723")}${ntV(sand, "#e8d6ad", "#c2a76f")}${ntBlur(gl, 1.4)}
<linearGradient id="${ray}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
${ntShadow(60, 111.4, 47)}
<rect x="16" y="88" width="88" height="23" rx="1.5" fill="url(#${cab})"/>
<path d="M60 90v19" stroke="#2b1b17" stroke-width=".7"/><circle cx="57.4" cy="99" r="1" fill="#bcaaa4"/><circle cx="62.6" cy="99" r="1" fill="#bcaaa4"/>
<rect x="13" y="20" width="94" height="5" rx="1.5" fill="#263238"/>
<rect x="16" y="24.4" width="88" height="1.3" rx=".6" fill="${on ? "#e3f2fd" : "#455a64"}"/>
${on ? `<rect x="16" y="24" width="88" height="2.4" fill="#e3f2fd" filter="url(#${gl})"/>` : ""}
<rect x="14" y="26" width="92" height="60" fill="url(#${wa})"/>
${on ? `<g class="nta-rays"><polygon points="28 26 36 26 30 84 20 84" fill="url(#${ray})"/><polygon points="54 26 61 26 58 84 48 84" fill="url(#${ray})"/><polygon points="82 26 88 26 90 84 80 84" fill="url(#${ray})"/></g>` : ""}
<path d="M14 40 q10 -6 20 0 t20 0 t20 0 t20 0 t12 -2 V86 H14 Z" fill="#000" opacity="${on ? .06 : .2}"/>
<rect x="17" y="34" width="2.8" height="34" rx="1.4" fill="#cfd8dc" opacity=".7"/><rect x="17.4" y="34" width="2" height="5" rx="1" fill="${c.heater ? "#ff5722" : "#78909c"}"/>
<rect x="96" y="32" width="8" height="30" rx="1.5" fill="#263238"/><path d="M97.6 36v22M100 36v22M102.4 36v22" stroke="#455a64" stroke-width=".7"/>
${grassLeaves}${redPlant}
<path d="M88 84 C86 74 92 70 98 66 M92 74 L99 72 M90 78 L84 70" stroke="#6d4c41" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M30 86 Q30 76 38 75 Q46 76 46 86 Z" fill="#78909c"/><path d="M33 80 Q37 77 41 79" stroke="#b0bec5" stroke-width=".6" fill="none"/>
<path d="M14 82 q6 -2 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t8 0 V86 H14 Z" fill="url(#${sand})"/>${carpet}
<circle cx="64" cy="83" r="1.6" fill="#90a4ae"/><g class="nt-run">${bubbles}</g>
<g class="nta-swim">${angel}</g>
<g class="nta-swimB"><g>${neon(76, 44)}${neon(80, 41)}${neon(83, 45.6)}${neon(78, 48)}${neon(86, 42.4)}</g></g>
<g class="nta-swim ntd3">${platy}</g>
${on ? "" : `<rect x="14" y="26" width="92" height="60" fill="#06121b" opacity=".35"/>`}
<path d="M20 28 L30 28 L18 60 Z" fill="#fff" opacity=".1"/>
<rect x="13" y="85" width="94" height="4" rx="1" fill="#263238"/>
<rect x="13.4" y="25.4" width="93.2" height="60.4" fill="none" stroke="#90a4ae" stroke-width=".7" opacity=".7"/>
${c.lcd ? `<rect x="71" y="64" width="31" height="13" rx="2" fill="#eceff1" stroke="#90a4ae" stroke-width=".5"/>${ntLcd(72.5, 65.4, 28, 10.2, c.lcd, true, "#69f0ae", ntFit(c.lcd, 28, 7.2))}` : ""}`;
}

// Linky meter on its wall
// The meter's pulse LED: red on what is drawn, green on what is fed in (#77),
// and the arrow that points back to the grid.
function ntPulse(c) { return c.exp ? "#00e676" : "#ff1744"; }
function ntExportArrow(x, y) {
  return `<path d="M${x} ${y} l3.6 -2.6 v1.6 h4 v2 h-4 v1.6 Z" fill="#2e7d32"/>`;
}
function ntLinky(c) {
  const b = ntId(), cv = ntId(), sc = ntId(), sh = ntId();
  const val = c.lcd || "";
  return `<defs>${ntV(b, "#d9e36a", "#bccb3d")}${ntV(cv, "#c3d03f", "#a4b22c")}${ntV(sc, "#c7d1b8", "#a8b598")}<filter id="${sh}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.8"/></filter></defs>
<rect x="33.6" y="8" width="56" height="106" rx="8" fill="#000" opacity=".22" filter="url(#${sh})"/>
<rect x="32" y="6" width="56" height="106" rx="8" fill="url(#${b})" stroke="#9aa82a" stroke-width=".6"/>
<path d="M36 10 H50" stroke="#fff" stroke-width="1.4" opacity=".55" stroke-linecap="round"/>
<rect x="37" y="14" width="46" height="28" rx="2.4" fill="#5a6347"/>
<rect x="39" y="16" width="42" height="24" rx="1.4" fill="url(#${sc})"/>
<text x="41.5" y="23.4" font-size="6" font-weight="700" fill="#1f2a18" ${NT_FONT}>${esc(c.label || "")}</text>
${c.tariff ? `<text x="78.5" y="23.4" font-size="4.6" text-anchor="end" fill="#1f2a18" ${NT_FONT}>${esc(c.tariff)}</text>` : ""}
<text x="60" y="35.4" font-size="${ntFit(val, 42, 10).toFixed(1)}" font-weight="700" text-anchor="middle" fill="#1f2a18" ${NT_FONT}>${esc(val)}</text>
<circle cx="45" cy="50" r="3.6" fill="#eef3c7" stroke="#8c9a24" stroke-width=".6"/><path d="M43.2 50h3.6M45 48.2v3.6" stroke="#4b5320" stroke-width=".7"/>
<circle cx="56" cy="50" r="3.6" fill="#eef3c7" stroke="#8c9a24" stroke-width=".6"/><path d="M54.2 50h3.6" stroke="#4b5320" stroke-width=".7"/>
<circle cx="74" cy="50" r="2.4" fill="${c.exp ? "#0d3d1a" : "#5d1010"}"/>${c.unav || c.still ? "" : `<circle class="${c.heavy ? "nta-blinkfast" : "nta-blink"}" cx="74" cy="50" r="2.4" fill="${ntPulse(c)}"/>`}${c.exp ? ntExportArrow(62.4, 50) : ""}
<text x="74" y="57.4" font-size="3.6" text-anchor="middle" fill="#4b5320" ${NT_FONT}>1 Wh</text>
<path d="M32 62 H88" stroke="#8c9a24" stroke-width=".7"/>
<rect x="34" y="64" width="52" height="40" rx="4" fill="url(#${cv})"/>
<text x="60" y="84" font-size="11" font-weight="700" font-style="italic" text-anchor="middle" fill="#ffffff" ${NT_FONT}>linky</text>
<path d="M45 87.4 Q60 92 76 86" stroke="#ffffff" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<circle cx="38.6" cy="68.4" r="1.4" fill="#8c9a24"/><circle cx="81.4" cy="68.4" r="1.4" fill="#8c9a24"/>
<path d="M81.4 69.8 q2 6 -1 10" stroke="#1565c0" stroke-width=".5" fill="none"/><rect x="78.8" y="79.4" width="3.6" height="2.4" rx=".5" fill="#1565c0"/>
<path d="M48 112 V122" stroke="#5d4037" stroke-width="3"/><path d="M56 112 V122" stroke="#1565c0" stroke-width="3"/><path d="M64 112 V122" stroke="#5d4037" stroke-width="3"/><path d="M72 112 V122" stroke="#1565c0" stroke-width="3"/>`;
}

// A meter's index on rolling drums: whole units in white on black, the
// fraction in red, the last drum turning while something flows (#68).
function ntDrums(x, y, cw, h, text, dec, on) {
  const [ip, fp = ""] = String(text || "").split(".");
  const whole = ip.replace(/\D/g, "").slice(-5).padStart(5, "0");
  const frac = fp.replace(/\D/g, "").slice(0, dec).padEnd(dec, "0");
  const cells = (whole + frac).split("");
  const cid = ntId();
  let out = `<defs><clipPath id="${cid}"><rect x="${x + (cells.length - 1) * cw + .4}" y="${y + .4}" width="${cw - .8}" height="${h - .8}"/></clipPath></defs>`;
  cells.forEach((d, i) => {
    const red = i >= 5;
    const cx = x + i * cw;
    out += `<rect x="${cx + .4}" y="${y + .4}" width="${cw - .8}" height="${h - .8}" rx=".6" fill="${red ? "#b71c1c" : "#15191d"}"/>`;
    if (i === cells.length - 1) {
      // The last drum: ten figures stacked, rolling up while on.
      const col = Array.from({ length: 11 }, (_, k) => `<text x="${cx + cw / 2}" y="${(y + h * .76 + k * h).toFixed(2)}" font-size="${(h * .72).toFixed(2)}" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>${(Number(d) + k) % 10}</text>`).join("");
      out += `<g clip-path="url(#${cid})"><g class="${on ? "nta-roll" : ""}" style="--roll:${-10 * h}px">${col}</g></g>`;
    } else {
      out += `<text x="${cx + cw / 2}" y="${(y + h * .76).toFixed(2)}" font-size="${(h * .72).toFixed(2)}" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>${d}</text>`;
    }
  });
  return out + `<rect x="${x}" y="${y}" width="${cells.length * cw}" height="${h}" rx="1" fill="none" stroke="#0b0d10" stroke-width=".8"/>
<rect x="${x}" y="${y}" width="${cells.length * cw}" height="${(h * .35).toFixed(2)}" fill="#fff" opacity=".08"/>`;
}
const ntCable = (x0, n) => Array.from({ length: n }, (_, i) => `<path d="M${x0 + i * 8} 108 V122" stroke="${i % 2 ? "#1565c0" : "#5d4037"}" stroke-width="3"/>`).join("");
// Two current clamps in the electrical panel (HACF #249): breakers on their
// DIN rail, an energy meter module (Shelly Pro EM and the like) beside them,
// and two cables each running down through its clamp, the clamp's lead back
// to the module. The current runs down a cable while it draws, up while it
// feeds in; each clamp says its name and its power.
// Where each cable leaves its breaker and runs through its clamp, for one,
// two or three clamps (a Shelly EM has two, a Pro 3EM three).
const CLAMP_SPOTS = { 1: { bx: [40], cx: [40], k: 1 }, 2: { bx: [40, 72], cx: [30, 72], k: 1 }, 3: { bx: [40, 56, 72], cx: [22, 50, 78], k: .78 } };
function ntClampCable(bx, cx) {
  if (bx === cx) return `<path d="M${bx} 45 V128" fill="none" stroke="#6d4c41" stroke-width="3.2"/>`;
  const d = cx < bx ? -1 : 1;
  return `<path d="M${bx} 45 V50 Q${bx} 54 ${bx + d * 4} 54 H${cx - d * 2} Q${cx} 54 ${cx} 56 V128" fill="none" stroke="#6d4c41" stroke-width="3.2" stroke-linejoin="round"/>`;
}
function ntClampOne(ch, cx, g, i, k) {
  if (!ch) return "";
  const run = ch.flow !== "none" && !ch.unav;
  const dur = ch.heavy ? 0.5 : 1.3;
  const flowAnim = run ? `<path d="M${cx} 56 V96" stroke="#ffd54f" stroke-width="1.5" stroke-dasharray="2.4 5.6" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="${ch.flow === "export" ? "0;8" : "0;-8"}" dur="${dur}s" repeatCount="indefinite"/></path>` : "";
  const name = String(ch.name || "").slice(0, 14);
  const lw = k < 1 ? 26 / k : 38;
  return `${flowAnim}
<path d="M${cx + 6 * k} 66 C${cx + 6 * k} 58 ${87 + i * 5} 58 ${88 + i * 5} 47" fill="none" stroke="#3a4047" stroke-width="1.1"/>
<g${k < 1 ? ` transform="translate(${cx} 66) scale(${k}) translate(${-cx} -66)"` : ""}>
<path d="M${cx - 10} 66 h20 a3.6 3.6 0 0 1 3.6 3.6 v16.8 a3.6 3.6 0 0 1 -3.6 3.6 h-20 a3.6 3.6 0 0 1 -3.6 -3.6 v-16.8 a3.6 3.6 0 0 1 3.6 -3.6 z M${cx - 4} 72.4 v11.2 h8 v-11.2 z" fill="url(#${g})" fill-rule="evenodd" stroke="#0d0f11" stroke-width=".5"/>
<path d="M${cx - 13.6} 78 h4 M${cx + 9.6} 78 h4" stroke="#6b757e" stroke-width=".8"/>
<text x="${cx}" y="88.6" font-size="3" font-weight="700" text-anchor="middle" fill="#cfd6dc" ${NT_FONT}>50A</text>
<rect x="${(cx - lw / 2).toFixed(1)}" y="97" width="${lw.toFixed(1)}" height="22" rx="2.4" fill="#fff" stroke="#b9c1c9" stroke-width=".6"/>
<text x="${cx}" y="105.6" font-size="${ntFit(name, lw, 6.4).toFixed(1)}" font-weight="600" text-anchor="middle" fill="#455a64" ${NT_FONT}>${esc(name)}</text>
<text x="${cx}" y="115" font-size="${ntFit(ch.text || "", lw, 7.6).toFixed(1)}" font-weight="800" text-anchor="middle" fill="${ch.unav ? "#90a4ae" : ch.flow === "export" ? "#2e7d32" : ch.heavy ? "#c62828" : "#263238"}" ${NT_FONT}>${esc(ch.text || "")}</text></g>`;
}
function ntMeterClamp(c) {
  const pn = ntId(), cl = ntId(), sh = ntId();
  const brk = (x, w = 10) => `<rect x="${x}" y="19" width="${w}" height="26" rx="1" fill="#fbfcfd" stroke="#b9c1c9" stroke-width=".5"/><rect x="${x + w / 2 - 2}" y="26" width="4" height="8.4" rx=".8" fill="#37474f"/><rect x="${x + 1}" y="39" width="${w - 2}" height="3.4" rx=".5" fill="#e3e8ec"/>`;
  const chs = (Array.isArray(c.chs) ? c.chs : []).filter(Boolean).slice(0, 3);
  const spot = CLAMP_SPOTS[Math.max(1, chs.length)];
  return `<defs>${ntV(pn, "#f7f9fa", "#dde3e8")}${ntV(cl, "#3a3f45", "#16191c")}${ntBlur(sh, 2)}</defs>
<rect x="7.4" y="5.4" width="108" height="126" rx="5" fill="#000" opacity=".16" filter="url(#${sh})"/>
<rect x="6" y="4" width="108" height="126" rx="5" fill="url(#${pn})" stroke="#a7b0b9" stroke-width=".7"/>
<rect x="11" y="9" width="98" height="116" rx="2.4" fill="#e6eaee" stroke="#c9d0d6" stroke-width=".5"/>
<rect x="13" y="29.4" width="94" height="5.2" fill="#aab2b9"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${15 + i * 8.4}" y="31.2" width="4" height="1.6" rx=".6" fill="#8d969e"/>`).join("")}
${brk(14, 18)}${spot.bx.slice(0, Math.max(1, chs.length)).map((x) => brk(x - 5)).join("")}
<rect x="84" y="18" width="18" height="28" rx="1.2" fill="#2b3036" stroke="#15181b" stroke-width=".5"/>
<rect x="86" y="21" width="14" height="7" rx=".8" fill="#3c434a"/>
<text x="93" y="26.2" font-size="3.4" font-weight="700" text-anchor="middle" fill="#cfd6dc" ${NT_FONT}>EM</text>
<circle cx="88.4" cy="33" r="1.1" fill="${c.unav ? "#555" : "#00e676"}"${c.unav ? "" : ' class="nta-blink"'}/>
${[0, 1, 2].map((i) => `<circle cx="${88 + i * 5}" cy="43" r="1.4" fill="#1b1f23" stroke="#5b636b" stroke-width=".4"/>`).join("")}
${chs.map((ch, i) => ntClampCable(spot.bx[i], spot.cx[i])).join("")}
${chs.map((ch, i) => ntClampOne({ ...ch, unav: c.unav || ch.unav }, spot.cx[i], cl, i, spot.k)).join("")}`;
}
// A digital electricity meter on its wall: its display, a pulse LED, its
// plate and its cables.
function ntMeterBox(c) {
  const b = ntId(), sh = ntId();
  return `<defs>${ntV(b, "#f5f7f9", "#d3d9df")}${ntBlur(sh, 2.2)}</defs>
<rect x="31.6" y="9.4" width="60" height="98" rx="6" fill="#000" opacity=".2" filter="url(#${sh})"/>
<rect x="30" y="8" width="60" height="98" rx="6" fill="url(#${b})" stroke="#a7b0b9" stroke-width=".7"/>
<path d="M34 12 H52" stroke="#fff" stroke-width="1.4" opacity=".7" stroke-linecap="round"/>
<rect x="35" y="15" width="50" height="30" rx="2.6" fill="#3c4550"/>
${ntLcd(37, 17, 46, 17, c.lcd, !c.unav, "#9be7ff", ntFit(c.lcd, 46, 10))}
${c.today ? `<text x="60" y="41.4" font-size="${ntFit(c.today, 44, 5).toFixed(1)}" text-anchor="middle" fill="#c8d2dc" ${NT_FONT}>${esc(c.today)}</text>` : ""}
<circle cx="42" cy="54" r="2.4" fill="${c.exp ? "#0d3d1a" : "#4a1010"}"/>${c.unav || c.still ? "" : `<circle class="${c.heavy ? "nta-blinkfast" : "nta-blink"}" cx="42" cy="54" r="2.4" fill="${ntPulse(c)}"/>`}${c.exp ? ntExportArrow(47.4, 54) : ""}
<text x="42" y="61" font-size="3.4" text-anchor="middle" fill="#5d6773" ${NT_FONT}>imp/kWh</text>
<rect x="64" y="51" width="8" height="5" rx="2.5" fill="#9aa4ae"/><rect x="75" y="51" width="8" height="5" rx="2.5" fill="#9aa4ae"/>
<rect x="38" y="66" width="44" height="24" rx="2" fill="#e9edf0" stroke="#b9c1c9" stroke-width=".5"/>
<text x="42" y="74" font-size="4.6" font-weight="700" fill="#37414b" ${NT_FONT}>kWh</text>
<text x="42" y="80" font-size="3" fill="#6b7580" ${NT_FONT}>230 V  50 Hz  5(60) A</text>
${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<rect x="${55 + i * 2.1}" y="83" width="${i % 3 ? .9 : 1.5}" height="5" fill="#37414b"/>`).join("")}
<rect x="34" y="94" width="52" height="12" rx="3" fill="#c7ced5" stroke="#a7b0b9" stroke-width=".5"/>
${ntCable(48, 4)}`;
}
// A North American meter: a glass dome on its socket box, a dial plate and a
// display under the glass.
function ntMeterDome(c) {
  const box = ntId(), gl = ntId(), sh = ntId(), rim = ntId();
  return `<defs>${ntV(box, "#c9d0d6", "#9aa4ad")}${ntV(rim, "#eef1f3", "#a9b2ba")}${ntBlur(sh, 2.2)}
<radialGradient id="${gl}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".5" stop-color="#dbeaf3" stop-opacity=".25"/><stop offset="1" stop-color="#9fb8c8" stop-opacity=".4"/></radialGradient></defs>
<rect x="27.6" y="13.4" width="68" height="94" rx="8" fill="#000" opacity=".2" filter="url(#${sh})"/>
<rect x="26" y="12" width="68" height="94" rx="8" fill="url(#${box})" stroke="#8a949d" stroke-width=".7"/>
<circle cx="60" cy="56" r="31" fill="url(#${rim})" stroke="#7d8790" stroke-width=".8"/>
<circle cx="60" cy="56" r="27" fill="#f6f8f9"/>
<text x="60" y="38" font-size="5" font-weight="700" text-anchor="middle" fill="#37414b" ${NT_FONT}>kWh</text>
<text x="60" y="43" font-size="3" text-anchor="middle" fill="#6b7580" ${NT_FONT}>CL200  240V  3W</text>
${ntLcd(44, 46, 32, 14, c.lcd, !c.unav, "#9be7ff", ntFit(c.lcd, 32, 8))}
${c.today ? `<text x="60" y="68" font-size="${ntFit(c.today, 40, 4.4).toFixed(1)}" text-anchor="middle" fill="#37414b" ${NT_FONT}>${esc(c.today)}</text>` : ""}
<rect x="57.4" y="72" width="5.2" height="2.6" rx=".6" fill="${c.exp ? "#0d3d1a" : "#3b1010"}"/>${c.unav || c.still ? "" : `<rect class="${c.heavy ? "nta-blinkfast" : "nta-blink"}" x="57.4" y="72" width="5.2" height="2.6" rx=".6" fill="${ntPulse(c)}"/>`}${c.exp ? ntExportArrow(64.4, 73.3) : ""}
<circle cx="60" cy="56" r="27" fill="url(#${gl})"/>
<path d="M41 40 A24 24 0 0 1 58 31" stroke="#fff" stroke-width="2.2" fill="none" opacity=".7" stroke-linecap="round"/>
<rect x="54" y="106" width="12" height="16" fill="#8a949d"/><rect x="52" y="104" width="16" height="4" rx="1" fill="#7a848d"/>`;
}
// A diaphragm gas meter: its two pipes on top, its window of drums.
function ntGas(c) {
  const b = ntId(), sh = ntId(), p = ntId();
  const pipe = (x) => `<rect x="${x}" y="-6" width="9" height="30" fill="url(#${p})"/><rect x="${x - 2}" y="18" width="13" height="8" rx="1.4" fill="#b8892f" stroke="#8a6420" stroke-width=".5"/>`;
  return `<defs>${ntV(b, "#ecebe3", "#cdc9bb")}${ntBlur(sh, 2.4)}<linearGradient id="${p}" x1="0" x2="1"><stop offset="0" stop-color="#a6adb4"/><stop offset=".45" stop-color="#e3e7ea"/><stop offset="1" stop-color="#8d959c"/></linearGradient></defs>
${pipe(32)}${pipe(79)}
<rect x="23.6" y="27.4" width="76" height="80" rx="7" fill="#000" opacity=".2" filter="url(#${sh})"/>
<rect x="22" y="26" width="76" height="80" rx="7" fill="url(#${b})" stroke="#a8a291" stroke-width=".8"/>
<path d="M26 31 H58" stroke="#fff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>
<rect x="29" y="38" width="62" height="20" rx="3" fill="#3a3f45"/>
${ntDrums(31, 41.5, 7.25, 13, c.counter, 3, c.on && !c.unav)}
<text x="88" y="64" font-size="4.6" font-weight="700" text-anchor="end" fill="#4a4538" ${NT_FONT}>m\u00b3</text>
<text x="31" y="64" font-size="3.4" fill="#6f6857" ${NT_FONT}>G4  Qmax 6 m\u00b3/h</text>
${c.lcd ? `<text x="60" y="76" font-size="${ntFit(c.lcd, 56, 7).toFixed(1)}" font-weight="700" text-anchor="middle" fill="#4a4538" ${NT_FONT}>${esc(c.lcd)}</text>` : ""}
${c.today ? `<text x="60" y="86" font-size="${ntFit(c.today, 56, 5).toFixed(1)}" text-anchor="middle" fill="#6f6857" ${NT_FONT}>${esc(c.today)}</text>` : ""}
<rect x="30" y="92" width="60" height="8" rx="2" fill="#dcd7c8" stroke="#b5ae9b" stroke-width=".5"/>`;
}
// A water meter on its pipe: brass body, a dial with its drums, the litre
// dials and the star that turns as soon as water runs.
function ntWater(c) {
  const br = ntId(), sh = ntId(), p = ntId();
  const on = c.on && !c.unav;
  const dial = (x, y) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#fff" stroke="#b71c1c" stroke-width=".6"/><g class="${on ? "nta-spin" : ""}"><path d="M${x} ${y + .6} L${x} ${y - 3}" stroke="#b71c1c" stroke-width=".9" stroke-linecap="round"/></g>`;
  const star = `<g class="${on ? "nta-spin" : ""}"><path d="M60 82 l1.3 -3.4 1.3 3.4 3.4 -1.3 -2.1 3 2.1 3 -3.4 -1.3 -1.3 3.4 -1.3 -3.4 -3.4 1.3 2.1 -3 -2.1 -3 3.4 1.3 Z" fill="#c62828"/><circle cx="60" cy="84.4" r=".9" fill="#fff"/></g>`;
  return `<defs><radialGradient id="${br}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#f3d27c"/><stop offset=".6" stop-color="#c9952f"/><stop offset="1" stop-color="#8f6519"/></radialGradient>${ntBlur(sh, 2.4)}
<linearGradient id="${p}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7ea"/><stop offset=".5" stop-color="#b4bcc3"/><stop offset="1" stop-color="#7f878e"/></linearGradient></defs>
<rect x="-2" y="68" width="36" height="12" fill="url(#${p})"/><rect x="86" y="68" width="36" height="12" fill="url(#${p})"/>
<path d="M22 65 h8 l2 4 v10 l-2 4 h-8 l-2 -4 v-10 Z" fill="#c9952f" stroke="#8f6519" stroke-width=".5"/><path d="M90 65 h8 l2 4 v10 l-2 4 h-8 l-2 -4 v-10 Z" fill="#c9952f" stroke="#8f6519" stroke-width=".5"/>
<ellipse cx="61.6" cy="77.4" rx="31" ry="30" fill="#000" opacity=".2" filter="url(#${sh})"/>
<circle cx="60" cy="74" r="31" fill="url(#${br})" stroke="#7a5512" stroke-width=".8"/>
<circle cx="60" cy="74" r="25.5" fill="#1e5aa8"/>
<circle cx="60" cy="74" r="23.6" fill="#f8f8f3"/>
<text x="60" y="59" font-size="4.4" font-weight="700" text-anchor="middle" fill="#1e3a68" ${NT_FONT}>m\u00b3</text>
${ntDrums(43.6, 61, 4.1, 7.6, c.counter, 3, on)}
${dial(49, 77)}${dial(71, 77)}
${star}
<path d="M44 57 A22 22 0 0 1 60 51" stroke="#fff" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/>
${c.lcd ? `<text x="60" y="114" font-size="${ntFit(c.lcd, 80, 7).toFixed(1)}" font-weight="700" text-anchor="middle" fill="#37414b" ${NT_FONT}>${esc(c.lcd)}</text>` : ""}
${c.today ? `<text x="60" y="122" font-size="${ntFit(c.today, 80, 5).toFixed(1)}" text-anchor="middle" fill="#6b7580" ${NT_FONT}>${esc(c.today)}</text>` : ""}`;
}

// Christmas tree: the lights, the baubles and the star in a palette
function ntTree(c) {
  const gr = ntId(), st = ntId(), gl = ntId(), pot = ntId();
  const on = c.on;
  const pal = TREE_PALETTES[c.palette] || TREE_PALETTES.multicolor;
  const tier = (yt, yb, w) => {
    let d = `M60 ${yt} L${60 + w} ${yb}`;
    const n = Math.round(w / 3.6);
    for (let i = 1; i <= 2 * n; i++) { const x = 60 + w - (i * w) / n; d += ` L${x.toFixed(1)} ${i % 2 ? yb - 3.4 : yb}`; }
    return `<path d="${d} Z" fill="url(#${gr})" stroke="#1b5e20" stroke-width=".5" stroke-linejoin="round"/>` +
      [-.6, -.3, .3, .6].map((k) => `<path d="M60 ${yt + 4} L${(60 + w * k).toFixed(1)} ${yb - 3}" stroke="#66bb6a" stroke-width=".6" opacity=".45"/>`).join("");
  };
  const tiers = [[52, 94, 44], [38, 78, 35], [24, 62, 26], [12, 45, 17]];
  let k = 0;
  const lights = tiers.map(([, yb, w]) => {
    const a = [60 - w * .78, yb - 14], m = [60 + w * .1, yb - 1], b = [60 + w * .82, yb - 7];
    const q = (s) => [(1 - s) ** 2 * a[0] + 2 * (1 - s) * s * m[0] + s * s * b[0], (1 - s) ** 2 * a[1] + 2 * (1 - s) * s * m[1] + s * s * b[1]];
    const tinsel = `<path d="M${(60 - w * .7).toFixed(1)} ${yb - 5} Q60 ${yb - 14} ${(60 + w * .72).toFixed(1)} ${yb - 12}" stroke="${pal.tinsel[k % pal.tinsel.length]}" stroke-width="1.4" stroke-dasharray="1.4 .6" fill="none" opacity=".85"/>`;
    const wire = `<path d="M${a[0].toFixed(1)} ${a[1]} Q${m[0].toFixed(1)} ${m[1]} ${b[0].toFixed(1)} ${b[1]}" stroke="#2e5e2e" stroke-width=".7" fill="none" opacity=".9"/>`;
    const bulbs = [.12, .3, .48, .66, .84].map((s) => {
      const [x, y] = q(s); const col = pal.lights[k % pal.lights.length]; const dl = `ntd${(k++ % 6) + 1}`;
      return on
        ? `<circle class="nta-twinkle ${dl}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${col}" opacity=".7" filter="url(#${gl})"/><circle class="nta-twinkle ${dl}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.3" fill="${col}"/>`
        : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.3" fill="#b0b5bb" stroke="#7d8590" stroke-width=".3"/>`;
    }).join("");
    return tinsel + wire + bulbs;
  }).join("");
  const balls = [[44, 92], [76, 91], [60, 86], [33, 93], [87, 93], [49, 75], [72, 74], [40, 77], [80, 77], [55, 60], [67, 58], [46, 62], [74, 61], [60, 44], [54, 46], [66, 47]]
    .map(([x, y], i) => `<rect x="${x - .8}" y="${y - 3.6}" width="1.6" height="1.2" fill="#bdbdbd"/><circle cx="${x}" cy="${y}" r="2.6" fill="${pal.balls[i % pal.balls.length]}"/><circle cx="${x - .8}" cy="${y - .9}" r=".8" fill="#fff" opacity=".75"/>`).join("");
  let star = "";
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 3.2 : 7.4, ang = -Math.PI / 2 + i * Math.PI / 5; star += `${i ? "L" : "M"}${(60 + r * Math.cos(ang)).toFixed(1)} ${(10 + r * Math.sin(ang)).toFixed(1)}`; }
  const G = pal.gifts, R = pal.ribbons, edge = `stroke="#263238" stroke-width=".5" stroke-opacity=".7"`;
  const bow = (x, y, col) => `<path d="M${x} ${y} q-4 -4 -5 0 q4 1 5 0 q4 -4 5 0 q-4 1 -5 0" fill="${col}" stroke="#263238" stroke-width=".35" stroke-opacity=".6"/>`;
  const presents = c.presents
    ? `<rect x="9" y="106" width="9" height="7" rx=".8" fill="${G[2]}" ${edge}/><path d="M13.5 106v7M9 109.5h9" stroke="${R[2]}" stroke-width="1"/>
<rect x="18" y="100" width="20" height="13" rx="1" fill="${G[0]}" ${edge}/><path d="M28 100v13M18 106.5h20" stroke="${R[0]}" stroke-width="1.6"/>${bow(28, 100, R[0])}
<rect x="82" y="96" width="18" height="17" rx="1" fill="${G[1]}" ${edge}/><path d="M91 96v17M82 104.5h18" stroke="${R[1]}" stroke-width="1.6"/>${bow(91, 96, R[1])}
<rect x="101" y="105" width="9" height="8" rx=".8" fill="${G[3]}" ${edge}/><path d="M105.5 105v8" stroke="${R[3]}" stroke-width="1.2"/>`
    : "";
  return `<defs>${ntV(gr, "#43a047", "#1b5e20")}${ntV(st, pal.star[0], pal.star[1])}${ntBlur(gl, 1.4)}${ntV(pot, pal.pot[0], pal.pot[1])}</defs>
${ntShadow(60, 113.2, 48)}
<rect x="56" y="92" width="8" height="8" fill="#6d4c41"/>
<path d="M46 98 H74 L71 112 H49 Z" fill="url(#${pot})" stroke="#263238" stroke-width=".5" stroke-opacity=".6"/><rect x="45" y="97" width="30" height="3" rx="1" fill="${pal.star[1]}"/>
${tiers.map(([yt, yb, w]) => tier(yt, yb, w)).join("")}
${balls}${lights}
${on ? `<circle class="nta-glow" cx="60" cy="10" r="9" fill="${pal.star[0]}" filter="url(#${gl})"/>` : ""}
<path d="${star}Z" fill="${on ? `url(#${st})` : "#d6d9dd"}" stroke="${on ? pal.star[2] : "#9aa1ab"}" stroke-width=".5"/>
${presents}`;
}

// Electric rides on their charger (#72): a scooter, an off-road scooter like
// the Ausom DT2 Pro, an e-bike, a gyropode and an electric motorcycle, front
// to the left. The charger's light is red while it charges, green once
// full; the current runs from the charger to the vehicle.
// A wheel: tyre, rim, hub; knobs for an off-road tyre, spokes for a bike.
function mobWheel(cx, cy, r, o = {}) { const out = mobWheelRaw(cx, cy, r, o); return out ? ntKeep(out) : ""; }
function mobWheelRaw(cx, cy, r, o = {}) {
  const t = o.tyre || "#1e2226";
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${t}"/>`;
  if (o.knobby) {
    const n = 18;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const x = cx + Math.cos(a) * (r - .2), y = cy + Math.sin(a) * (r - .2);
      s += `<rect x="${(x - 1.6).toFixed(2)}" y="${(y - 1.1).toFixed(2)}" width="3.2" height="2.2" rx=".6" fill="${t}" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})"/>`;
    }
  }
  const rim = o.rim || r * .58;
  if (o.spokes) {
    s += `<circle cx="${cx}" cy="${cy}" r="${r - 1.8}" fill="none" stroke="#8a939d" stroke-width=".9"/>`;
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<path d="M${cx} ${cy} L${(cx + Math.cos(a) * (r - 2)).toFixed(2)} ${(cy + Math.sin(a) * (r - 2)).toFixed(2)}" stroke="#a7aeb6" stroke-width=".35"/>`; }
    s += `<circle cx="${cx}" cy="${cy}" r="2.2" fill="#3b4148"/>`;
    return s;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${rim}" fill="${o.rimColor || "#4a525b"}"/>`;
  if (o.disc) s += `<circle cx="${cx}" cy="${cy}" r="${rim * .82}" fill="none" stroke="#b9c0c8" stroke-width="1.2" stroke-dasharray="1.4 .8"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rim * .38}" fill="#22272c"/><circle cx="${cx}" cy="${cy}" r="${rim * .14}" fill="#9aa3ad"/>`;
  return s;
}

// The charger on the floor, its cable to the vehicle's port; its light red
// while charging, green once full, dark when the plug is off.
function mobCharger(x, port, c) {
  const led = c.st === "charging" ? "#ff5252" : c.st === "full" ? "#43a047" : "#3a4048";
  const [px, py] = port;
  // Unplugged, its cable lies on the floor and its plug is free.
  const lying = c.st === "off";
  const cable = lying ? `M${x} 104 C${x - 6} 107.4 ${x - 14} 107.4 ${x - 20} 106.6` : `M${px} ${py} C${px + 2} ${py + 14} ${x - 10} 104 ${x} 103`;
  return `<path d="${cable}" stroke="#2a2f35" stroke-width="1.6" fill="none" stroke-linecap="round"/>
${c.st === "charging" ? `<path class="nta-feed" d="${cable}" stroke="#ffca28" stroke-width=".9" fill="none" stroke-dasharray="2 4"/>` : ""}
${lying ? `<rect x="${x - 25}" y="104.6" width="5.4" height="3.4" rx="1" fill="#2a2f35"/>` : ""}
<circle cx="${px}" cy="${py}" r="1.5" fill="#15181c"/>
<rect x="${x}" y="98" width="20" height="10" rx="2.2" fill="#24292e"/><rect x="${x + 1}" y="98.8" width="18" height="2.4" rx="1.2" fill="#fff" opacity=".08"/>
<circle class="${c.st === "charging" ? "nta-led" : ""}" cx="${x + 16}" cy="101.6" r="1.3" fill="${led}"/>
<path d="M${x + 20} 104 C${x + 26} 104 ${x + 28} 106 116 106" stroke="#2a2f35" stroke-width="1.3" fill="none"/>`;
}

// Unplugged, the ride is greyed out.
const mobGrey = (c) => (c.st === "off" ? ' opacity=".5" style="filter:grayscale(1)"' : "");

// One bar of four: the real level when it is known (a bar per quarter, the
// next one blinking while it charges), else the bars filling from 0 to 4 in
// turn while it charges, all four once full, none lit when nothing says.
function mobBar(c, i, lit, dim) {
  if (c.level !== null && c.level !== undefined) {
    const n = c.st === "full" ? 4 : Math.max(0, Math.min(4, Math.ceil(c.level / 25)));
    const low = n <= 1 && c.st !== "charging";
    if (i < n) return `fill="${low ? "#e53935" : lit}"`;
    if (c.st === "charging" && i === n) return `class="nta-next" fill="${lit}"`;
    return `fill="${dim}"`;
  }
  if (c.st === "charging") return `class="nta-bar${i + 1}" fill="${lit}"`;
  return `fill="${c.st === "full" ? lit : dim}"`;
}

// The battery gauge over the vehicle, four bars read by mobBar.
function mobGauge(cx, cy, c) {
  const bars = [0, 1, 2, 3].map((i) => `<rect x="${cx - 9.2 + i * 4.4}" y="${cy - 2.6}" width="3.6" height="5.2" rx=".6" ${mobBar(c, i, "#43a047", "#dfe3e7")}/>`).join("");
  return `<rect x="${cx - 11}" y="${cy - 4.4}" width="20" height="8.8" rx="2" fill="#fff" stroke="#9aa3ad" stroke-width=".8"/><rect x="${cx + 9}" y="${cy - 1.6}" width="1.6" height="3.2" rx=".6" fill="#9aa3ad"/>${bars}
${c.st === "charging" ? `<path class="nta-led" d="M${cx + 15} ${cy - 5} l-3 5.4 h2.4 l-1.4 4.6 l4 -6 h-2.4 l1.6 -4 Z" fill="#ffb300" stroke="#e65100" stroke-width=".3"/>` : ""}`;
}

// A commuter scooter, Segway / Ninebot style, front to the left.
function mobScooter(c) {
  const g = ntId();
  return `<defs>${ntV(g, "#7d858e", "#4c535b")}</defs>${ntShadow(58, 110, 46)}<g${mobGrey(c)}>
${mobWheel(22, 98, 10)}${mobWheel(94, 98, 10)}
<path d="M84 88 Q94 82 104 90 L104 92 Q94 86 86 91 Z" fill="#1f2328"/>
<path d="M28 90 L34 84 H86 L88 90 Q87 93 84 93 H32 Q29 93 28 90 Z" fill="#23272c"/>
<path d="M40 86.4 H80" stroke="#5a626b" stroke-width="1.6" stroke-linecap="round"/>
<path d="M22 98 L27 74 L33 84" stroke="url(#${g})" stroke-width="5" fill="none" stroke-linejoin="round"/>
<path d="M27 76 L37 20" stroke="#1e2226" stroke-width="3.6" stroke-linecap="round"/>
<path d="M36 22 L37 16" stroke="#1e2226" stroke-width="3" stroke-linecap="round"/>
<path d="M33 16.6 L44 15" stroke="#1e2226" stroke-width="3" stroke-linecap="round"/><path d="M40 15.4 L46 14.6" stroke="#3b4148" stroke-width="3.4" stroke-linecap="round"/>
<path d="M34 24 Q30 34 31 46" stroke="#e53935" stroke-width=".7" fill="none"/>
<rect x="23.6" y="80" width="3.4" height="4" rx="1" fill="#f5f5f5" opacity=".85"/>
<rect x="100" y="89" width="3" height="1.6" rx=".6" fill="#e53935"/>
</g>${mobCharger(60, [38, 88], c)}${mobGauge(78, 52, c)}`;
}

// Ausom DT2 Pro: dual motors, off-road tyres, swing arms, yellow touches.
function mobOffroad(c) {
  const g = ntId(), d = ntId();
  return `<defs>${ntV(g, "#5c636b", "#2f3439")}${ntV(d, "#4a5057", "#24282c")}</defs>${ntShadow(60, 110, 50)}<g${mobGrey(c)}>
${mobWheel(20, 96, 12, { knobby: true, disc: true })}${mobWheel(98, 96, 12, { knobby: true, disc: true })}
<path d="M88 84 L98 96" stroke="#3a4046" stroke-width="5" stroke-linecap="round"/>
<path d="M90 84 Q100 74 110 84 L110 87 Q100 79 92 88 Z" fill="#2a2f34"/>
<path d="M30 92 L36 82 H86 L90 90 Q89 94 85 94 H33 Q30 94 30 92 Z" fill="url(#${d})"/>
<text x="62" y="91.6" font-size="3.2" font-weight="700" text-anchor="middle" fill="#c9ced3" font-family="Arial, sans-serif" letter-spacing=".3">AUSOM</text>
<path d="M80 82 L82 74 H90" stroke="#2a2f34" stroke-width="2.4" fill="none" stroke-linejoin="round"/>
<path d="M20 96 L28 80" stroke="#3a4046" stroke-width="4.4" stroke-linecap="round"/>
<path d="M27 82 L33 77 L37 83" stroke="url(#${g})" stroke-width="5.6" fill="none" stroke-linejoin="round"/>
<path d="M25.4 86.4 L29 80.6" stroke="#ffb300" stroke-width="2.2" stroke-dasharray="1 .7"/>
<path d="M31 78 L40 18" stroke="url(#${g})" stroke-width="4.6" stroke-linecap="round"/>
<circle cx="33.4" cy="62" r="2.4" fill="#ffb300"/><circle cx="33.4" cy="62" r=".9" fill="#c77800"/>
<path d="M36 40 L37.4 32" stroke="#ffb300" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
<path d="M33 16.4 L47 14" stroke="#1e2226" stroke-width="3" stroke-linecap="round"/><path d="M42 14.8 L49 13.6" stroke="#3b4148" stroke-width="3.6" stroke-linecap="round"/>
<rect x="37" y="11.6" width="5" height="3.4" rx=".8" fill="#14181c"/><rect x="37.8" y="12.4" width="3.4" height="1.8" rx=".4" fill="${c.st === "off" ? "#2b3138" : "#4fc3f7"}"/>
<circle cx="33" cy="26" r="1.8" fill="#fffde7" stroke="#2a2f34" stroke-width=".6"/>
<rect x="107" y="85" width="3" height="1.8" rx=".6" fill="#e53935"/>
</g>${mobCharger(62, [42, 89], c)}${mobGauge(80, 50, c)}`;
}

// An e-bike: its battery along the down tube, the motor at the cranks.
function mobEbike(c) {
  const f = "#2e7d6b";
  // The down tube runs from the head tube (46,62) to the cranks (60,92); the
  // battery lies on its upper side, along it.
  const ang = (Math.atan2(30, 14) * 180 / Math.PI).toFixed(1);
  const bars = [0, 1, 2, 3].map((i) => `<rect x="${4 + i * 2}" y="-1.6" width="1.3" height="3.2" rx=".4" ${mobBar(c, i, "#69f0ae", "#4a525b")}/>`).join("");
  return `${ntShadow(60, 110, 52)}<g${mobGrey(c)}>
${mobWheel(24, 92, 17, { spokes: true })}${mobWheel(96, 92, 17, { spokes: true })}
<path d="M24 92 L46 62 L82 62 L96 92 M46 62 L60 92 L82 62 M60 92 L96 92" stroke="${f}" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<g transform="translate(55.6 76.4) rotate(${ang})"><rect x="-13" y="-3.4" width="24" height="6.8" rx="2.6" fill="#30363c"/><rect x="-11" y="-2.6" width="16" height="1.2" rx=".6" fill="#fff" opacity=".12"/>${bars}</g>
<path d="M46 62 L44 50 Q44 47 47 47 H52" stroke="#1e2226" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 47 H54" stroke="#3b4148" stroke-width="3.2" stroke-linecap="round"/>
<path d="M82 62 L85 48" stroke="#9aa3ad" stroke-width="2.2" stroke-linecap="round"/>
<path d="M79 47 Q86 44.6 93 46.4 Q93 48.6 88 48.6 H81 Q78.6 48.4 79 47 Z" fill="#1e2226"/>
<circle cx="60" cy="92" r="4.6" fill="#3b4148"/><circle cx="60" cy="92" r="2" fill="#6c757e"/>
<path d="M60 92 L64 98" stroke="#22272c" stroke-width="1.6"/><rect x="62" y="97" width="5" height="1.6" rx=".6" fill="#22272c"/>
<circle cx="43" cy="57" r="1.8" fill="#fffde7" stroke="#2a2f34" stroke-width=".5"/>
<path d="M88 66 L92 66" stroke="#e53935" stroke-width="1.6" stroke-linecap="round"/>
</g>${mobCharger(70, [52, 78], c)}${mobGauge(98, 30, c)}`;
}

// A self-balancing gyropode (Segway PT): two wheels side by side, a platform
// between them, a tall stem and its handlebar.
function mobGyropode(c) {
  const g = ntId();
  return `<defs>${ntV(g, "#e9edf1", "#a9b2bc")}</defs>${ntShadow(52, 110, 30)}<g${mobGrey(c)}>
${mobWheel(52, 92, 17, { rim: 9.6 })}
<path d="M34 96 H70 Q72 96 72 98 V101 Q72 103 70 103 H34 Q32 103 32 101 V98 Q32 96 34 96 Z" fill="#22272c"/>
<rect x="34" y="92.6" width="36" height="4" rx="1.4" fill="#3b4148"/>
<path d="M44 80 Q52 76 60 80 L58 94 H46 Z" fill="url(#${g})" stroke="#8a939d" stroke-width=".6"/>
<path d="M52 82 L56 22" stroke="#2a2f34" stroke-width="3.6" stroke-linecap="round"/>
<path d="M48 22 H64" stroke="#2a2f34" stroke-width="3.2" stroke-linecap="round"/><path d="M47 22 H51 M61 22 H65" stroke="#4a525b" stroke-width="4" stroke-linecap="round"/>
<rect x="53.4" y="25" width="5" height="3.4" rx=".8" fill="#14181c"/><rect x="54.2" y="25.8" width="3.4" height="1.8" rx=".4" fill="${c.st === "off" ? "#2b3138" : "#4fc3f7"}"/>
</g>${mobCharger(82, [58, 88], c)}${mobGauge(84, 50, c)}`;
}

// An electric motorcycle, neo-retro like the Super Soco TC Max: round
// headlight, a tank that holds the battery, flat ribbed seat, silver swing
// arm and the motor in the rear hub. Front to the left like the others.
function mobAlloy(cx, cy, r) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b1f23"/><circle cx="${cx}" cy="${cy}" r="${r - 2.6}" fill="#2c3238"/><circle cx="${cx}" cy="${cy}" r="${r - 3.4}" fill="#14171a"/>`;
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + Math.cos(a - .12) * (r - 3.4), y1 = cy + Math.sin(a - .12) * (r - 3.4);
    const x2 = cx + Math.cos(a + .12) * (r - 3.4), y2 = cy + Math.sin(a + .12) * (r - 3.4);
    s += `<path d="M${cx} ${cy} L${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="#3d444c"/>`;
  }
  return s;
}
function mobMotorcycle(c) {
  const b = ntId(), sv = ntId(), sh = ntId();
  // Low and long: the seat about 1.3 wheels high, as on the real bike.
  return `<defs>${ntV(b, "#4a525b", "#16191c")}${ntV(sv, "#e9edf1", "#9aa3ad")}${ntV(sh, "#30363c", "#111316")}</defs>${ntShadow(60, 110, 56)}<g${mobGrey(c)}>
${mobAlloy(22, 92, 16)}<circle cx="22" cy="92" r="7.6" fill="none" stroke="#c4cbd2" stroke-width="1.4" stroke-dasharray="1.6 .9"/><circle cx="22" cy="92" r="2.2" fill="#9aa3ad"/>
${mobAlloy(98, 92, 16)}<circle cx="98" cy="92" r="6.8" fill="url(#${sv})"/><circle cx="98" cy="92" r="3" fill="#5a636c"/>
<path d="M85 76 Q98 66 112 77 L111 80 Q98 70 87 79 Z" fill="#1f2328"/>
<rect x="107" y="75" width="6" height="4.4" rx=".8" fill="#e9edf1" stroke="#9aa3ad" stroke-width=".4"/>
<path d="M64 86 L98 92" stroke="url(#${sv})" stroke-width="4.4" stroke-linecap="round"/>
<path d="M78 66 L82 84" stroke="#e9edf1" stroke-width="2.6" stroke-linecap="round"/><path d="M78.6 68.6 L81.6 81" stroke="#e53935" stroke-width="1.6" stroke-dasharray="1 .8"/>
<path d="M36 56 L22 92" stroke="#1f2328" stroke-width="4" stroke-linecap="round"/><path d="M27.6 77 L23 90" stroke="#c4cbd2" stroke-width="2.6" stroke-linecap="round"/>
<path d="M76 62 L106 61 L103 67 H78 Z" fill="#1f2328"/><path d="M103 66 L108 75" stroke="#1f2328" stroke-width="1.8" stroke-linecap="round"/>
<path d="M105 60.6 L109.6 61.4 L108.8 64.4 L104.4 63.8 Z" fill="#e53935"/>
<path d="M38 58 L54 54 Q70 52 78 58 L80 70 L76 84 H50 Q42 82 40 72 Z" fill="url(#${b})"/>
<path d="M44 72 H79 L76 84 H50 Q45 81 44 72 Z" fill="url(#${sv})"/>
<text x="64" y="81" font-size="4.4" font-weight="700" font-style="italic" text-anchor="middle" fill="#5a636c" font-family="Arial, sans-serif">TC</text>
<path d="M48 60 Q60 56 72 60" stroke="#fff" stroke-width=".8" fill="none" opacity=".18"/>
<circle cx="58" cy="65" r="2.4" fill="#2a3036" stroke="#7d868f" stroke-width=".5"/>
<path d="M70 57 Q72 54 78 54 H101 Q107 54.4 107 58 L106 61.4 H72 Q69 60.6 70 57 Z" fill="url(#${sh})"/>
${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${79 + i * 3.6} 55 V61" stroke="#4a525b" stroke-width=".5"/>`).join("")}
<path d="M72 54.8 H105" stroke="#c4cbd2" stroke-width=".6"/>
<path d="M37 55 L42 46 M42 46 L49 47" stroke="#1f2328" stroke-width="2.2" stroke-linecap="round"/><path d="M46 46.8 L51 47.6" stroke="#3b4148" stroke-width="3" stroke-linecap="round"/>
<path d="M41 47 L38 38" stroke="#1f2328" stroke-width="1"/><circle cx="37.6" cy="36.4" r="2.6" fill="#2a2f34" stroke="#9aa3ad" stroke-width=".6"/>
<ellipse cx="30.6" cy="62" rx="4.4" ry="5.4" fill="#2a2f34" stroke="#c4cbd2" stroke-width=".9"/><ellipse cx="28.4" cy="62" rx="2" ry="4.2" fill="#fffde7"/>
<path d="M62 86 L66 86" stroke="#9aa3ad" stroke-width="1.8" stroke-linecap="round"/>
</g>${mobCharger(70, [76, 74], c)}${mobGauge(88, 30, c)}`;
}

// A battery charger on a smart plug (HACF #209), drawn generic: a gauge of
// four segments that fills one at a time and starts again while it charges,
// full while it maintains, a green maintenance light, the mode lights chosen
// (motorcycle, car, AGM, lithium, winter). Beside it what it charges: a
// battery on its own, a motorcycle (under the seat), a car or a van (hood
// up). The current runs down the red lead and back up the black.
const CHARGER_TARGETS = ["battery", "motorcycle", "car", "van"];
const CHARGER_ON_W = 15;
// The colour of the motorcycle, the car or the van (HACF #249): light, dark
// and outline. Unset, a red motorcycle, a blue car, a white van.
const VEHICLE_COLORS = {
  red: ["#ef5350", "#a51e1e", "#7a1414"], blue: ["#64b5f6", "#1565c0", "#0d47a1"], white: ["#f7f9fa", "#b4bcc3", "#7b868f"],
  black: ["#4a5058", "#16191c", "#000000"], grey: ["#c3cad0", "#6f7880", "#4b535a"], green: ["#66bb6a", "#2e7d32", "#1b5e20"],
  yellow: ["#ffe082", "#f9a825", "#b07800"], orange: ["#ffb74d", "#ef6c00", "#a84800"],
};
const VEHICLE_COLOR_NAMES = Object.keys(VEHICLE_COLORS);
const CHARGER_MODES = ["moto", "car", "agm", "lithium", "cold"];
function chgLed(x, y, on, col, pulse, r = 1.3) {
  return `${on ? `<circle cx="${x}" cy="${y}" r="${(r * 2.3).toFixed(2)}" fill="${col}" opacity=".3"${pulse ? ' class="nta-led"' : ""}/>` : ""}<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? col : "#4b5157"}" stroke="${on ? "#fff" : "#5d646a"}" stroke-opacity="${on ? .5 : 1}" stroke-width=".35"${on && pulse ? ' class="nta-led"' : ""}/>`;
}
function chgBox(c) {
  const on = c.st !== "off", care = c.st === "full", g = ntId();
  let o = `<defs>${ntV(g, "#3b4045", "#17191b")}</defs>
<rect x="4" y="4" width="66" height="32" rx="9" fill="url(#${g})" stroke="#0e0f10" stroke-width=".6"/>
<rect x="11" y="6.5" width="56" height="4" rx="2" fill="#fff" opacity=".05"/>
<circle cx="17" cy="20" r="5.2" fill="#1b1d1f" stroke="#3a3f43" stroke-width=".5"/>
<path d="M15 17.6 A3 3 0 1 0 19 17.6 M17 15.8 v3.4" fill="none" stroke="${on ? "#f2913a" : "#6b7177"}" stroke-width=".8" stroke-linecap="round"/>`;
  for (let i = 0; i < 4; i++) {
    const x = 27 + i * 8.2;
    o += `<rect x="${x.toFixed(1)}" y="11" width="7.2" height="5" rx="1" fill="#3c4247" stroke="#15171a" stroke-width=".3"/><rect x="${x.toFixed(1)}" y="11" width="7.2" height="5" rx="1" ${mobBar(c, i, "#7ed957", "#3c4247")}/>`;
  }
  o += `<text x="43.4" y="9.6" font-size="2.2" text-anchor="middle" fill="#8a9298" ${NT_FONT}>25 \u00b7 50 \u00b7 75 \u00b7 100 %</text>
${chgLed(64, 13.5, care, "#7ed957", care)}<g fill="none" stroke="#9aa2a8" stroke-width=".4"><rect x="61.6" y="17.8" width="4.6" height="2.6" rx=".3"/><path d="M66.2 18.6 v1"/></g>`;
  const modes = Array.isArray(c.modes) ? c.modes : [];
  CHARGER_MODES.forEach((k, i) => { o += chgLed(29 + i * 8, 31, on && modes.includes(k), "#fff4d6", false, 1.05); });
  o += `<g fill="none" stroke="#aab1b7" stroke-width=".42" stroke-linecap="round"><circle cx="27.6" cy="26" r=".85"/><circle cx="30.4" cy="26" r=".85"/><path d="M27.6 26 l1.3-1.6 h1.2 M35.2 26.4 h3.6 v-.9 l-.7-.9 h-2.2 l-.7 .9 z M61 24 v4 M59.3 25 l3.4 2 M59.3 27 l3.4-2"/></g>
<text x="45" y="27" font-size="2.2" font-weight="700" text-anchor="middle" fill="#aab1b7" ${NT_FONT}>AGM</text><text x="53" y="27" font-size="2.2" font-weight="700" text-anchor="middle" fill="#aab1b7" ${NT_FONT}>Li</text>`;
  return o;
}
function chgClamp(x, y, a, red, k) {
  const f = red ? "#d42f2f" : "#2a2d30", e = red ? "#8f1d1d" : "#111", h = red ? "#ef6b6b" : "#4a4e52";
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><rect x="-3.2" y="-13" width="6.4" height="13" rx="3" fill="${f}" stroke="${e}" stroke-width=".5"/><rect x="-1.4" y="-11" width="1.1" height="8" rx=".5" fill="${h}"/><path d="M-3.2 -1 h6.4" stroke="${e}" stroke-width=".6"/></g>`;
}
// A small battery seen from the side, under a hood or a seat.
function chgBatSmall(x, y, w, h) {
  const g = ntId(), t = w * .16;
  return `<defs>${ntV(g, "#4a5056", "#25292d")}</defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="url(#${g})" stroke="#15181a" stroke-width=".4"/><rect x="${x}" y="${y}" width="${w}" height="${(h * .22).toFixed(2)}" rx=".8" fill="#5d646b"/>
<rect x="${(x + w * .2 - t / 2).toFixed(2)}" y="${(y - t * .6).toFixed(2)}" width="${t.toFixed(2)}" height="${(t * .65).toFixed(2)}" rx=".4" fill="#d1ab55"/><rect x="${(x + w * .8 - t / 2).toFixed(2)}" y="${(y - t * .6).toFixed(2)}" width="${t.toFixed(2)}" height="${(t * .65).toFixed(2)}" rx=".4" fill="#d1ab55"/>
<rect x="${(x + w * .12).toFixed(2)}" y="${(y + h * .45).toFixed(2)}" width="${(w * .76).toFixed(2)}" height="${(h * .18).toFixed(2)}" fill="#f2913a" opacity=".85"/>`;
}
const chgWheel = (x, y, r) => ntKeep(`<circle cx="${x}" cy="${y}" r="${r}" fill="#1e2226"/><circle cx="${x}" cy="${y}" r="${(r * .62).toFixed(2)}" fill="#9aa3ad"/><circle cx="${x}" cy="${y}" r="${(r * .5).toFixed(2)}" fill="none" stroke="#6b737b" stroke-width=".6" stroke-dasharray="1.2 1"/><circle cx="${x}" cy="${y}" r="${(r * .2).toFixed(2)}" fill="#4a525b"/>`);
// What sits beside the charger: its drawing, where its + and - are, the
// clamps' size, where the charger stands and how big it is.
const CHG_TARGET_DRAW = {
  battery() {
    const f = ntId(), tp = ntId(), sd = ntId();
    return { svg: `<defs>${ntV(f, "#3d4349", "#1e2226")}${ntV(tp, "#5f666d", "#40464c")}${ntV(sd, "#2a2f34", "#15181b")}</defs>${ntShadow(64, 114, 42)}
<path d="M88 80 L100 70 L100 101 L88 112 Z" fill="url(#${sd})"/>
<rect x="28" y="80" width="60" height="32" rx="1.6" fill="url(#${f})" stroke="#111315" stroke-width=".5"/>
<path d="M28 80 L40 70 L100 70 L88 80 Z" fill="url(#${tp})" stroke="#2a2f34" stroke-width=".5"/>
<rect x="47" y="74.4" width="4" height="2.2" rx=".6" fill="#1d2125"/><rect x="77" y="74.4" width="4" height="2.2" rx=".6" fill="#1d2125"/>
<path d="M49 75.4 V67 Q49 62.6 53.4 62.6 H74.6 Q79 62.6 79 67 V75.4" fill="none" stroke="#15181b" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M49 75.4 V67 Q49 62.6 53.4 62.6 H74.6 Q79 62.6 79 67 V75.4" fill="none" stroke="#3d4349" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M51 66 Q51 64.2 53.4 64.2 H74.6" fill="none" stroke="#6b737b" stroke-width=".5"/>
<circle cx="71" cy="77.2" r="1.7" fill="#2f8f3a" stroke="#1d5c25" stroke-width=".4"/><circle cx="70.5" cy="76.7" r=".5" fill="#c8f0c0"/>
<ellipse cx="42" cy="75.6" rx="3.4" ry="1.3" fill="#c0392b"/><rect x="39.6" y="71.6" width="4.8" height="4" fill="#d1ab55"/><ellipse cx="42" cy="71.6" rx="2.4" ry=".9" fill="#e9cc85"/>
<ellipse cx="86" cy="75.6" rx="3.4" ry="1.3" fill="#26292d"/><rect x="83.6" y="71.6" width="4.8" height="4" fill="#d1ab55"/><ellipse cx="86" cy="71.6" rx="2.4" ry=".9" fill="#e9cc85"/>
<rect x="28" y="86" width="60" height="5" fill="#f2913a"/>
<text x="58" y="102" font-size="9" font-weight="800" text-anchor="middle" fill="#e8ebee" ${NT_FONT}>12V</text>
<text x="58" y="108.5" font-size="3.6" font-weight="700" text-anchor="middle" fill="#9aa2a9" letter-spacing=".4" ${NT_FONT}>AGM</text>
<text x="34" y="98" font-size="5" font-weight="700" fill="#e05252" ${NT_FONT}>+</text><text x="80" y="98" font-size="5" font-weight="700" fill="#c3c9ce" ${NT_FONT}>\u2212</text>`, p: [42, 72], m: [86, 72], k: 1, at: [0, 0], cs: 1.3 };
  },
  motorcycle(col) {
    const [v0, v1, v2] = VEHICLE_COLORS[col] || VEHICLE_COLORS.red;
    const tk = ntId(), ch = ntId(), en = ntId(), fr = "#26292d";
    // A classic roadster at its real proportions: wheels about 45 % of the
    // wheelbase, the seat about one and a quarter wheels high; the shock in
    // front of the wheel and the exhaust, on its axis to the swingarm.
    const shock = `<g transform="translate(88 77) rotate(-6.2)"><path d="M0 0 V18.4" stroke="${fr}" stroke-width="1.8" stroke-linecap="round"/><path d="M0 3 L1.8 4.2 L-1.8 5.6 L1.8 7 L-1.8 8.4 L1.8 9.8 L-1.8 11.2 L1.8 12.6 L0 13.6" fill="none" stroke="#f2b632" stroke-width="1"/><rect x="-1.4" y="13.6" width="2.8" height="3" rx=".6" fill="#7d868f"/></g>`;
    return { svg: `<defs>${ntV(tk, v0, v1)}${ntV(ch, "#f2f5f7", "#9aa3ad")}${ntV(en, "#626a72", "#2c3136")}</defs>${ntShadow(60, 114, 50)}
${chgWheel(24, 96, 16)}${chgWheel(96, 96, 16)}
<path d="M70 93 L96 96" stroke="${fr}" stroke-width="3.4" stroke-linecap="round"/>
<path d="M66 75 L104 75 M73 91 L98 77" stroke="${fr}" stroke-width="2" stroke-linecap="round"/>
<path d="M41 70 L69 75 L71 93 M42 73 L47 97 L71 97" fill="none" stroke="${fr}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M9 89 A17 17 0 0 1 34 80" fill="none" stroke="${v1}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M41 65 L24 96" stroke="${fr}" stroke-width="3.6" stroke-linecap="round"/><path d="M33.4 79.6 L25.4 93.6" stroke="url(#${ch})" stroke-width="2.6" stroke-linecap="round"/>
<path d="M49 92 Q48 103 62 103 L84 100" fill="none" stroke="url(#${ch})" stroke-width="2.4" stroke-linecap="round"/>
<path d="M82 97 L109 91 Q112 91 112 94 L112 96 Q112 99 109 99 L84 102 Z" fill="url(#${ch})" stroke="#6b737b" stroke-width=".5"/>
<path d="M48 79 L69 79 L70 96 Q59 99 49 96 Z" fill="url(#${en})" stroke="#1d2125" stroke-width=".5"/>
${[0, 1, 2, 3].map((i) => `<path d="M49.4 ${82 + i * 3} H68.6" stroke="#868f97" stroke-width=".8"/>`).join("")}
<circle cx="64" cy="92" r="3.2" fill="#3a4047" stroke="url(#${ch})" stroke-width=".9"/>
<path d="M70 77 L88 77 L80 90 L72 91 Z" fill="#17191b"/>
${chgBatSmall(72, 80, 10, 7)}
<path d="M63 75 Q65 70.6 74 70.6 L100 71.4 Q106 71.4 108 75 L106 78 L64 78 Z" fill="#1b1d20"/><path d="M68 72.4 Q84 71 102 72.8" stroke="#fff" stroke-width=".6" opacity=".18" fill="none"/>
${shock}
<path d="M104 74 L115 77.6 L113 81 L102 77.6 Z" fill="${v1}"/><rect x="112" y="77.6" width="3.6" height="2.4" rx=".6" fill="#ff5252"/>
<path d="M41 71 Q45 61 58 61 L64 62.4 Q70.6 65.6 69 73 L67.4 78 L44 78 Q39.4 75.4 41 71 Z" fill="url(#${tk})" stroke="${v2}" stroke-width=".6"/>
<path d="M46 67 Q53 62.8 63 64.6" fill="none" stroke="#fff" stroke-width="1.1" opacity=".5"/>
<path d="M41 65 L40 59 L46 57.6" fill="none" stroke="${fr}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 57.6 l3 -.6" stroke="#3a3f44" stroke-width="2.6" stroke-linecap="round"/>
<path d="M40.4 60 L38 54" stroke="${fr}" stroke-width=".7"/><ellipse cx="37.4" cy="53" rx="2.2" ry="1.4" fill="#3a3f44"/>
<path d="M37 66.4 L40.6 66.4" stroke="${fr}" stroke-width="1.6"/><circle cx="33.6" cy="66.6" r="4.6" fill="#2c3136" stroke="url(#${ch})" stroke-width="1.1"/><circle cx="32.6" cy="66.6" r="2.9" fill="#fffde7"/>`, p: [74, 79.4], m: [80, 79.4], k: .46, at: [48, -6], cs: 1 };
  },
  car(col) {
    const [v0, v1, v2] = VEHICLE_COLORS[col] || VEHICLE_COLORS.blue;
    const bd = ntId(), gl = ntId();
    return { svg: `<defs>${ntV(bd, v0, v1)}${ntV(gl, "#e3f2fd", "#90caf9")}</defs>${ntShadow(61, 114, 56)}
<path d="M6 103 L6 91 Q6 87 10 86 L44 82 L57 66 Q61 62 68 62 L95 62 Q103 62 107 69 L113 82 Q116 86 116 92 L116 103 Z" fill="url(#${bd})" stroke="${v2}" stroke-width=".7"/>
<path d="M47 82 L58 68 Q61 65 66 65 L80 65 L80 82 Z" fill="url(#${gl})" stroke="${v2}" stroke-width=".5"/>
<path d="M84 65 L95 65 Q100 65 103 71 L108 82 L84 82 Z" fill="url(#${gl})" stroke="${v2}" stroke-width=".5"/>
<path d="M82 64 V100 M49 84 V100" stroke="${v2}" stroke-width=".5" opacity=".6"/><rect x="72" y="86" width="6" height="1.4" rx=".7" fill="${v2}"/><rect x="99" y="86" width="6" height="1.4" rx=".7" fill="${v2}"/>
<path d="M6 97 H116" stroke="${v2}" stroke-width=".5" opacity=".5"/>
<circle cx="28" cy="101" r="13" fill="#1a2a3a"/><circle cx="94" cy="101" r="13" fill="#1a2a3a"/>${chgWheel(28, 101, 11)}${chgWheel(94, 101, 11)}
<path d="M7 89 L14 88 L14 92 L7 93 Z" fill="#fffde7" stroke="#90a4ae" stroke-width=".4"/><path d="M112 84 L116 85 L116 90 L113 90 Z" fill="#e53935"/>
<rect x="10" y="80" width="33" height="6" fill="#263238"/>
<rect x="28" y="76" width="12" height="8" rx="1" fill="#455a64"/><circle cx="34" cy="76" r="2.4" fill="#ffca28" stroke="#455a64" stroke-width=".5"/>
${chgBatSmall(13, 75, 12, 8)}
<path d="M44 82 L14 60 L16 57.5 L46 80 Z" fill="url(#${bd})" stroke="${v2}" stroke-width=".6"/><path d="M44 82 L14 60 L15 61.8 L43 83.4 Z" fill="${v2}" opacity=".55"/>
<path d="M22 81 L20 64" stroke="#b0bec5" stroke-width=".8"/>`, p: [15.4, 74], m: [22.6, 74], k: .5, at: [46, -6], cs: 1 };
  },
  van(col) {
    const [v0, v1, v2] = VEHICLE_COLORS[col] || VEHICLE_COLORS.white;
    const bd = ntId(), gl = ntId();
    return { svg: `<defs>${ntV(bd, v0, v1)}${ntV(gl, "#e3f2fd", "#90caf9")}</defs>${ntShadow(61, 114, 56)}
<path d="M6 103 L6 90 Q6 86 10 85 L27 80 L39 51 Q41 46 47 46 L110 46 Q116 46 116 52 L116 103 Z" fill="url(#${bd})" stroke="${v2}" stroke-width=".7"/>
<path d="M30 80 L41 52 Q42 49 46 49 L52 49 L52 80 Z" fill="url(#${gl})" stroke="${v2}" stroke-width=".5"/>
<path d="M55 50 L68 50 L68 70 L55 70 Z" fill="url(#${gl})" stroke="${v2}" stroke-width=".5"/>
<path d="M53 48 V100 M70 48 V100 M112 48 V100" stroke="${v2}" stroke-width=".5" opacity=".7"/><path d="M70 60 H116" stroke="#9aa3ab" stroke-width=".5" opacity=".6"/>
<rect x="61" y="76" width="6" height="1.4" rx=".7" fill="${v2}"/><rect x="74" y="76" width="6" height="1.4" rx=".7" fill="${v2}"/>
<rect x="72" y="64" width="38" height="5" rx="1" fill="#1e88e5"/>
<path d="M50 46 V43 H108 V46" fill="none" stroke="#5d676f" stroke-width="1"/>
<path d="M6 96 H116" stroke="${v2}" stroke-width=".5" opacity=".5"/>
<circle cx="28" cy="101" r="13" fill="#2b3238"/><circle cx="94" cy="101" r="13" fill="#2b3238"/>${chgWheel(28, 101, 11)}${chgWheel(94, 101, 11)}
<path d="M7 88 L15 86.5 L15 91 L7 92 Z" fill="#fffde7" stroke="#90a4ae" stroke-width=".4"/><rect x="113" y="74" width="3" height="10" fill="#e53935"/>
<rect x="9" y="79" width="20" height="6" fill="#263238"/>
${chgBatSmall(11, 74, 11, 8)}
<path d="M30 79 L8 62 L10 59.6 L32 77 Z" fill="url(#${bd})" stroke="${v2}" stroke-width=".6"/><path d="M30 79 L8 62 L9 63.8 L29 80.4 Z" fill="${v2}" opacity=".5"/>
<path d="M18 80 L16 66" stroke="#b0bec5" stroke-width=".8"/>`, p: [13.2, 73.2], m: [19.8, 73.2], k: .46, at: [47, -8], cs: 1 };
  },
};
function mobBatCharger(c) {
  const T = (CHG_TARGET_DRAW[c.target] || CHG_TARGET_DRAW.battery)(c.vcolor);
  const f = (n) => +n.toFixed(2), tip = (x, y, a, k) => [f(x + 13 * k * Math.sin(a * Math.PI / 180)), f(y - 13 * k * Math.cos(a * Math.PI / 180))];
  const [ax, ay] = T.at, cs = T.cs, tp = tip(T.p[0], T.p[1], -18, T.k), tm = tip(T.m[0], T.m[1], 18, T.k);
  const r0 = [f(ax + 16 * cs), f(ay + 36 * cs)], b0 = [f(ax + 24 * cs), f(ay + 36 * cs)];
  // The red lead drawn from the battery up, so the current running to its
  // start goes down to the battery; the black from the charger down, so it
  // comes back up.
  const red = `M${tp[0]} ${tp[1]} C${f(tp[0] - 10)} ${f(tp[1] - 10)} ${f(r0[0] - 2)} ${f(r0[1] + 12)} ${r0[0]} ${r0[1]}`;
  const blk = `M${b0[0]} ${b0[1]} C${f(b0[0] + 4)} ${f(b0[1] + 12)} ${f(tm[0] - 4)} ${f(tm[1] - 14)} ${tm[0]} ${tm[1]}`;
  const cab = (d) => `<path d="${d}" fill="none" stroke="#7a8288" stroke-width="2.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#1c1e20" stroke-width="1.8" stroke-linecap="round"/>`;
  const flowing = c.st === "charging" || c.st === "full", cls = c.st === "full" ? "nta-feedslow" : "nta-feed";
  const flow = (d) => `<path class="${cls}" d="${d}" fill="none" stroke="#ffcf6b" stroke-width=".9" stroke-dasharray="2 4" stroke-linecap="round"/>`;
  return `${T.svg}${cab(blk)}${cab(red)}${flowing ? flow(red) + flow(blk) : ""}
${chgClamp(T.p[0], T.p[1], -18, true, T.k)}${chgClamp(T.m[0], T.m[1], 18, false, T.k)}
<g transform="translate(${ax} ${ay}) scale(${cs})">${chgBox(c)}</g>`;
}

// Watering, a self-cleaning litter box, a smoke, CO or leak detector and a
// speaker.
// A round island of lawn, seen in three-quarter view: its edge of soil, its
// tufts and a few flowers, all kept inside it.
function ntLawnDisc(cx, cy, rx, ry) {
  const g = ntId(), so = ntId();
  const tufts = [];
  for (let i = 0; i < 34; i++) {
    const a = (i * 137.5) * Math.PI / 180, q = Math.sqrt(((i * 61) % 97) / 97) * .86;
    const x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q;
    tufts.push(`<path d="M${(x - 1.4).toFixed(1)} ${y.toFixed(1)} l.7 -2.6 l.7 2 l.7 -2.8 l.7 3.4" fill="none" stroke="${i % 3 ? "#3f7d2c" : "#86c262"}" stroke-width=".7" stroke-linejoin="round"/>`);
  }
  const flowers = [[-.62, .1, "#fff59d"], [.58, -.34, "#f8bbd0"], [.7, .42, "#fff"], [-.3, .56, "#fff59d"]].map(([u, v, col]) => {
    const x = cx + u * rx, y = cy + v * ry;
    return `<g>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${(x + Math.cos(k * 1.256) * 1.3).toFixed(1)}" cy="${(y + Math.sin(k * 1.256) * .8).toFixed(1)}" r=".9" fill="${col}"/>`).join("")}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".7" fill="#ffb300"/></g>`;
  }).join("");
  return `<defs><radialGradient id="${g}" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#9ccc65"/><stop offset=".7" stop-color="#6fa646"/><stop offset="1" stop-color="#4f8a34"/></radialGradient>${ntV(so, "#7a5638", "#4e3524")}</defs>
${ntFoot(`${cx - rx + 4} ${cy + ry + 6} ${cx + rx - 4} ${cy + ry + 6} ${cx + rx} ${cy + 4} ${cx - rx} ${cy + 4}`, .25)}
<path d="M${cx - rx} ${cy} V${cy + 6} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + 6} V${cy} Z" fill="url(#${so})"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${g})"/>
<path d="M${cx - rx + 6} ${cy - 3} A${rx - 6} ${ry - 3} 0 0 1 ${cx + rx * .3} ${cy - ry + 1.6}" fill="none" stroke="#c5e1a5" stroke-width="1" opacity=".6"/>
${tufts.join("")}${flowers}`;
}
// The rain while the watering waits for the weather: the robot mower's cloud
// and its slanted drops, each splashing on the ground.
const ntRainCloud = (ground, dx = 0, sc = 1.25) => { const g = ntId(), dr = ntId(); let drops = ""; const x0 = 15 + dx, w = 72 * sc, n = Math.round(14.4 * sc);
  for (let i = 0; i < n; i++) { const x = +(x0 + w * .12 + ((i * 37) % 76) / 76 * w * .76).toFixed(1), d = 7 / (10 + ((i * 7) % 5)), dl = -((i * 0.23) % d), st = `animation-duration:${d.toFixed(2)}s;animation-delay:${dl.toFixed(2)}s`;
    drops += `<path class="nta-rdrop" style="${st}" d="M${x} ${(-9 + 25 * sc).toFixed(1)} l-1.9 8.8" stroke="url(#${dr})" stroke-width="1.1" stroke-linecap="round"/><ellipse class="nta-rsplash" style="${st}" cx="${x - 16}" cy="${ground + (i % 4) * 3}" rx="4" ry="1.3" fill="none" stroke="#b4d7f5" stroke-width=".9"/>`; }
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="26" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d7dde2"/><stop offset=".55" stop-color="#a9b2ba"/><stop offset="1" stop-color="#7f8a94"/></linearGradient>
<linearGradient id="${dr}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a0c8f0" stop-opacity="0"/><stop offset="1" stop-color="#96c3f0" stop-opacity=".95"/></linearGradient></defs>${drops}
<g transform="translate(${x0} -9) scale(${sc})"><path d="M12 25.5 C5 25.5 3 18 9 15.5 C8 9 15 6 20 9 C23 2 35 0 40 7 C45 3 54 6 54 12 C61 11 67 16 64 21 C66 24 63 25.5 60 25.5 Z" fill="url(#${g})"/><path d="M14 13 C15 10 18 9 21 10.5 M27 7 C30 4 35 4 38 7.5" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.4" stroke-linecap="round"/></g>`; };
// The soil probe: a stake in the lawn, its gauge how wet the ground is.
const ntSoil = (x, y, m) => m === null || m === undefined ? "" : `<ellipse cx="${x + 3.5}" cy="${y + 23}" rx="4" ry="1.3" fill="#2e5a20" opacity=".6"/>
<rect x="${x}" y="${y}" width="7" height="22" rx="3.5" fill="#eceff1" stroke="#90a4ae" stroke-width=".6"/>
<rect x="${x + 1.6}" y="${y + 2}" width="3.8" height="18" rx="1.9" fill="#37474f"/>
<rect x="${x + 1.6}" y="${(y + 2 + 18 * (1 - m)).toFixed(1)}" width="3.8" height="${(18 * m).toFixed(1)}" rx="1.9" fill="${m < 0.25 ? "#ffb300" : "#29b6f6"}"/>
<path d="M${x + 3.5} ${y - 8} q-3 4 0 5.6 q3 -1.6 0 -5.6 Z" fill="${m < 0.25 ? "#ffb300" : "#29b6f6"}"/>`;
// Water thrown in an arc: a fine mist along it and the drops flying in it.
const ntJet = (d, i) => `<path d="${d}" fill="none" stroke="#e1f5fe" stroke-width="4" stroke-linecap="round" opacity=".55"/>
<path class="nta-flow ntd${i + 1}" d="${d}" fill="none" stroke="#4fc3f7" stroke-width="1.8" stroke-dasharray="0 4" stroke-linecap="round"/>
<path class="nta-flow ntd${i + 1}" d="${d}" fill="none" stroke="#0288d1" stroke-width=".9" stroke-dasharray="0 6" stroke-linecap="round" opacity=".7"/>`;
// A pop-up spray head in the middle of the lawn: the riser comes up and
// throws its fan of jets, the head sinks back flush with the grass when it
// stops.
function ntIrrSprinkler(c) {
  const bd = ntId(), cap = ntId(), mi = ntId();
  const ends = [[6, 100], [24, 112], [44, 116], [76, 116], [96, 112], [114, 100]];
  const top = [60, 82];
  const arcs = ends.map(([x, y], i) => [`M${top[0]} ${top[1]} Q${(top[0] + (x - top[0]) * .55).toFixed(1)} ${-22 + Math.abs(x - 60) * .5} ${x} ${y}`, i]);
  return `<defs>${ntV(bd, "#4a5560", "#1e2328")}<radialGradient id="${cap}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#8d9aa6"/><stop offset="1" stop-color="#37424c"/></radialGradient>${ntBlur(mi, 2.4)}</defs>
${c.rain ? ntRainCloud(100) : ""}
${ntLawnDisc(60, 104, 58, 18)}
${ntSoil(100, 84, c.moist)}
<g class="nt-run">${arcs.map(([d, i]) => ntJet(d, i)).join("")}
${ends.map(([x, y], i) => `<circle cx="${x}" cy="${y - 3}" r="5" fill="#e1f5fe" opacity=".55" filter="url(#${mi})"/>
<circle class="nta-fall ntd${(i % 6) + 1}" cx="${x + 1.5}" cy="${y - 10}" r="1.2" fill="#4fc3f7"/>`).join("")}</g>
<ellipse cx="60" cy="105" rx="13" ry="4" fill="#2f5e22" opacity=".55"/>
<ellipse cx="60" cy="104" rx="10" ry="3.2" fill="url(#${cap})"/>
${c.on ? `<rect x="55.4" y="88" width="9.2" height="16" fill="url(#${bd})"/><path d="M57.2 90 V102" stroke="#8d9aa6" stroke-width=".9" opacity=".8"/>
<path d="M53 88 Q60 80 67 88 V91 H53 Z" fill="url(#${cap})"/><ellipse cx="60" cy="83.4" rx="3.6" ry="1.6" fill="#263238"/><circle cx="60" cy="83" r="1" fill="#81d4fa"/>` : `<ellipse cx="60" cy="103.4" rx="5" ry="1.5" fill="#1e2328"/><circle cx="60" cy="103.2" r=".9" fill="#8d9aa6"/>`}
${c.lcd ? `<rect x="44" y="113" width="32" height="10" rx="5" fill="#1e2328" opacity=".82"/><text x="60" y="120.2" font-size="${ntFit(c.lcd, 30, 6.4).toFixed(1)}" font-weight="700" text-anchor="middle" fill="#b3e5fc" ${NT_FONT}>${esc(c.lcd)}</text>` : ""}`;
}
// The wall behind the tap: brick, white render, or none (a standpipe).
function ntIrrWall(wall) {
  if (wall === "none") return "";
  const wl = ntId();
  const [wm, wdef] = ntFade(60, 40, 74, 62);
  if (wall === "render") {
    const dots = Array.from({ length: 140 }, (_, i) => {
      const x = ((i * 53) % 140) - 10, y = ((i * 37) % 106) - 10;
      return `<circle cx="${x}" cy="${y}" r="${(i % 3) * .25 + .35}" fill="${i % 2 ? "#cfc8bc" : "#fff"}" opacity=".7"/>`;
    }).join("");
    return `<defs>${ntV(wl, "#f7f4ee", "#e2ddd3")}</defs>${wdef}<g mask="url(#${wm})"><rect x="-10" y="-10" width="140" height="106" fill="url(#${wl})"/>${dots}</g>`;
  }
  const bricks = [];
  for (let r = 0; r < 9; r++) {
    const y = -10 + r * 11;
    bricks.push(`<path d="M-10 ${y} H130" stroke="#b9a07c" stroke-width=".8"/>`);
    for (let x = (r % 2 ? -4 : 8); x < 130; x += 24) bricks.push(`<path d="M${x} ${y} V${y + 11}" stroke="#b9a07c" stroke-width=".8"/>`);
  }
  return `<defs>${ntV(wl, "#eadcc6", "#d2bf9f")}</defs>${wdef}<g mask="url(#${wm})"><rect x="-10" y="-10" width="140" height="106" fill="url(#${wl})"/>${bricks.join("")}</g>`;
}

// The tap and its timer: the generic green one, or Sonoff's black box with
// its orange tabs and its green ring.
function ntIrrTap(c) {
  const br = ntId(), gd = ntId(), sb = ntId(), ss = ntId(), nt = ntId(), bx = ntId(), bs = ntId(), pp = ntId(), ch = ntId(), hc = ntId();
  const [gm, gdef] = ntFade(60, 110, 72, 22);
  const sonoff = c.model === "sonoff";
  const wall = c.wall || "brick";
  // The garden tap: a chrome rosette on the wall (an elbow on its standpipe
  // without one), a brass pipe with its hexagonal valve body and its red
  // quarter-turn lever, bending down to the threaded spout the timer screws on.
  const pipeD = wall === "none" ? "M43.5 22 V18 Q43.5 14 47.5 14 H58 Q62 14 62 18 V27" : "M42 14 H58 Q62 14 62 18 V27";
  const tap = `${wall === "none" ? "" : `<ellipse cx="42.6" cy="14.6" rx="5.4" ry="7.4" fill="#000" opacity=".18"/><ellipse cx="42" cy="14" rx="4.4" ry="6.6" fill="url(#${ch})" stroke="#7d868e" stroke-width=".4"/><ellipse cx="42.6" cy="14" rx="2.2" ry="3.4" fill="#aab3ba"/>`}
<path d="${pipeD}" fill="none" stroke="#6b4c10" stroke-width="6.4" stroke-linejoin="round"/>
<path d="${pipeD}" fill="none" stroke="#d4a537" stroke-width="5" stroke-linejoin="round"/>
<path d="${pipeD}" transform="translate(-.6 -.9)" fill="none" stroke="#fff1b8" stroke-width="1.2" stroke-linejoin="round" opacity=".75"/>
<path d="M48 9.6 H56 L57.4 14 L56 18.4 H48 L46.6 14 Z" fill="url(#${br})" stroke="#6b4c10" stroke-width=".5"/>
<path d="M48 9.6 V18.4 M56 9.6 V18.4" stroke="#8a6418" stroke-width=".4"/><path d="M48.4 10.6 H55.6" stroke="#fff1b8" stroke-width=".7" opacity=".8"/>
<rect x="51" y="5" width="2" height="5" fill="#8a6418"/><circle cx="52" cy="5" r="1.4" fill="#b0802a"/>
<path d="M44 3.2 Q44 1.6 45.6 1.6 H58.4 Q60 1.6 60 3.2 V4.4 Q60 6 58.4 6 H45.6 Q44 6 44 4.4 Z" fill="#d32f2f" stroke="#8e1b1b" stroke-width=".4"/><path d="M45.4 2.6 H58.6" stroke="#ff8a80" stroke-width=".6" opacity=".8"/>
${[0, 1, 2].map((i) => `<path d="M59.2 ${22.4 + i * 1.5} H64.8" stroke="#8a6418" stroke-width=".45"/>`).join("")}`;
  // Without a wall the tap stands on a pipe from the ground.
  // Without a wall the tap stands on a pipe coming out of the ground: the
  // hole behind it, the pipe in front of the tap's elbow, a wider collar
  // where they join.
  const stand = wall === "none" ? `<ellipse cx="43.5" cy="97.6" rx="7" ry="2.2" fill="#4e3d2c"/><ellipse cx="43.5" cy="97.2" rx="5" ry="1.4" fill="#2f241a"/>
<rect x="40.5" y="21" width="6" height="77" fill="url(#${pp})"/><path d="M42.3 22 V97" stroke="#fff" stroke-width="1" opacity=".35"/>
<path d="M40.5 98 A3 1 0 0 0 46.5 98" fill="url(#${pp})"/>
<rect x="39" y="17.6" width="9" height="6" rx="1.4" fill="url(#${pp})" stroke="#6f777e" stroke-width=".4"/><path d="M39.6 19.2 H47.4" stroke="#fff" stroke-width=".7" opacity=".5"/>` : "";
  let box;
  if (sonoff) {
    // The black box: a knurled nut on the tap, ribs down its side, the
    // green ring of its button, the orange tab and the outlet.
    const ribs = Array.from({ length: 8 }, (_, i) => `<path d="M${77 + i * 1.1} ${35.4 + i * .3} V${71.6 - i * .3}" stroke="#121416" stroke-width=".5"/>`).join("");
    const knurl = Array.from({ length: 8 }, (_, i) => `<path d="M${55.4 + i * 1.8} 26.6 V33" stroke="#0e0f11" stroke-width=".6"/>`).join("");
    box = `<rect x="54.6" y="26" width="15" height="7.6" rx="1.6" fill="url(#${nt})"/>${knurl}<path d="M55.4 27 H68.8" stroke="#6b7076" stroke-width=".6"/>
<path d="M68 32 H74 L83.6 34.2 Q86.2 34.8 86.2 37.4 V69.6 Q86.2 72.2 83.6 72.8 L74 75 H68 Z" fill="url(#${ss})" stroke="#0e0f11" stroke-width=".5"/>${ribs}
<rect x="47" y="32" width="29" height="43" rx="2.6" fill="url(#${sb})" stroke="#0e0f11" stroke-width=".5"/>
<path d="M49.4 34 V73 M73.6 34 V73" stroke="#4a4f55" stroke-width=".5" opacity=".7"/>
<text x="61.5" y="52" font-size="4.2" font-weight="700" text-anchor="middle" fill="#cfd3d6" ${NT_FONT}>SONOFF</text>
<text x="61.5" y="55.6" font-size="1.6" text-anchor="middle" fill="#8d9298" ${NT_FONT}>Zigbee Smart Water Valve</text>
<ellipse cx="81.2" cy="53.5" rx="2.7" ry="3.6" fill="none" stroke="${c.on ? "#69f0ae" : "#2e7d32"}" stroke-width="1.1" class="${c.on ? "nta-glow" : ""}"/>
<ellipse cx="81.2" cy="53.5" rx="1.6" ry="2.3" fill="#9aa0a6"/>
${c.on ? `<ellipse cx="81.2" cy="53.5" rx="4.4" ry="5.4" fill="#69f0ae" opacity=".25"/>` : ""}
<rect x="62" y="70.4" width="2.4" height="1.6" rx=".6" fill="#ff6d00"/>
<path d="M60 75 H73 L71.6 79 H61.4 Z" fill="#ff6d00"/><path d="M66 79 V82" stroke="#e65100" stroke-width="1.6"/>
<rect x="52" y="75" width="8" height="6" fill="#7d858c"/>${[0, 1, 2].map((i) => `<path d="M52 ${76.2 + i * 1.6} H60" stroke="#5d656c" stroke-width=".5"/>`).join("")}
`;
  } else {
    box = `<rect x="56.6" y="26.4" width="10.8" height="5.4" rx="1.2" fill="#26a69a"/><path d="M57.4 27.6 H66.6" stroke="#80cbc4" stroke-width=".6"/>
${ntRoundBox(47, 31, 34, 42, 6, 8, `url(#${bx})`, `url(#${bs})`, "#7ed37f", "#17511b")}
<path d="M51 35.6 Q64 32.6 77 35.6" fill="none" stroke="#fff" stroke-width="1.3" opacity=".45" stroke-linecap="round"/>
<rect x="50.6" y="38" width="26.8" height="15.4" rx="2.4" fill="#1b2a1c"/>
${ntLcd(51.6, 39, 24.8, 13.4, c.lcd || "--", c.on, "#b9f6ca", ntFit(c.lcd || "--", 24, 7))}
<circle cx="57" cy="62" r="3.6" fill="#e8f5e9" stroke="#17511b" stroke-width=".5"/><circle cx="71" cy="62" r="3.6" fill="#e8f5e9" stroke="#17511b" stroke-width=".5"/>
<path d="M55.4 62 h3.2 M69.4 62 h3.2 M71 60.4 v3.2" stroke="#2a7a2e" stroke-width=".9"/>
<rect x="59.6" y="73" width="9" height="5.4" rx="1.4" fill="#ffb300"/><rect x="60.8" y="77.6" width="6.6" height="4" fill="#ffca28"/>`;
  }
  const hx = sonoff ? 56 : 64.1;
  const hy = 88.5;
  const hose = `M${hx} ${hy} C${hx} 102 50 106 40 110 C28 115 34 121 56 119 C72 117 84 112 91 109.4`;
  // The hose's quick connector on the outlet: a grey collar and its ribs.
  const coupler = `<rect x="${hx - 4.2}" y="${sonoff ? 80.6 : 81.2}" width="8.4" height="7.6" rx="1.6" fill="url(#${hc})" stroke="#2b2e32" stroke-width=".4"/>
${[0, 1, 2].map((i) => `<path d="M${hx - 3.6} ${(sonoff ? 82.4 : 83) + i * 1.8} H${hx + 3.6}" stroke="#2b2e32" stroke-width=".4" opacity=".7"/>`).join("")}
<path d="M${hx - 3} ${hy} H${hx + 3}" stroke="#1d1f22" stroke-width="1"/>`;
  return `<defs>${ntV(br, "#f6dc8c", "#a8781e")}${ntV(gd, "#c9c2b6", "#a59d8f")}${ntV(sb, "#3a3e43", "#202326")}${ntV(nt, "#2b2e32", "#111315")}
<linearGradient id="${ss}" x1="0" x2="1"><stop offset="0" stop-color="#2a2d31"/><stop offset="1" stop-color="#16181a"/></linearGradient>
<radialGradient id="${ch}" cx=".4" cy=".35"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#8d969e"/></radialGradient><linearGradient id="${hc}" x1="0" x2="1"><stop offset="0" stop-color="#4a4f55"/><stop offset=".45" stop-color="#9aa1a8"/><stop offset="1" stop-color="#3a3e43"/></linearGradient>${ntV(bx, "#5cbf5f", "#2a7a2e")}${ntV(bs, "#2a7a2e", "#17511b")}<linearGradient id="${pp}" x1="0" x2="1"><stop offset="0" stop-color="#9aa3ab"/><stop offset=".4" stop-color="#d9dee2"/><stop offset="1" stop-color="#7d868e"/></linearGradient></defs>${gdef}
${ntIrrWall(wall)}
<g mask="url(#${gm})"><rect x="-10" y="96" width="140" height="30" fill="url(#${gd})"/><path d="M-10 96.5 H130" stroke="#8d8577" stroke-width="1"/>
${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-6 + i * 26} 125 L${6 + i * 26} 97" stroke="#9a9283" stroke-width=".7"/>`).join("")}<path d="M-10 110 H130" stroke="#9a9283" stroke-width=".7"/></g>
${tap}${stand}${c.winter ? "" : `${box}
<ellipse cx="88" cy="114" rx="30" ry="4" fill="#000" opacity=".12"/>
<path d="${hose}" fill="none" stroke="${sonoff ? "#1c1d1f" : "#1b5e20"}" stroke-width="5.6" stroke-linecap="round"/>
<path d="${hose}" fill="none" stroke="${sonoff ? "#3b3e42" : "#43a047"}" stroke-width="3.8" stroke-linecap="round"/>
<path class="nt-run nta-flow" d="${hose}" fill="none" stroke="#b3e5fc" stroke-width="1.2" stroke-dasharray="3 5"/>
${coupler}
<g transform="rotate(-14 96 108)"><rect x="90" y="105" width="11" height="6" rx="2" fill="${sonoff ? "#ff6d00" : "#ffb300"}"/><path d="M100 105.4 L106 104 V112 L100 110.6 Z" fill="${sonoff ? "#212121" : "#f57c00"}"/></g>
<g class="nt-run">${[["M106 105 Q114 99 125 101", 0], ["M106 107 Q115 103 125 107", 2], ["M106 109 Q114 108 124 114", 4]].map(([d, i]) => ntJet(d, i)).join("")}
<path d="M106 107 L126 98 L126 116 Z" fill="#e1f5fe" opacity=".35"/></g>`}
${sonoff && c.lcd && !c.winter ? `<rect x="6" y="101" width="30" height="10" rx="5" fill="#1e2328" opacity=".82"/><text x="21" y="108.2" font-size="${ntFit(c.lcd, 28, 6.4).toFixed(1)}" font-weight="700" text-anchor="middle" fill="#b3e5fc" ${NT_FONT}>${esc(c.lcd)}</text>` : ""}`;
}

// A vegetable patch: a raised wooden bed in three-quarter view, rows of
// lettuces, tomatoes and carrots, a black drip line along each row whose
// emitters drip and darken the soil while it waters.
function ntIrrDrip(c) {
  const wd = ntId(), wds = ntId(), so = ntId(), wet = ntId();
  // The bed: front x 14..106, top y 66, front face to 92; depth (10, -16).
  const fx0 = 6, fx1 = 92, ty = 74, by = 98, dx = 18, dy = -40;
  const P = (u, w) => [fx0 + u + dx * w, ty + dy * w]; // u across, w 0 front .. 1 back
  const rows = [.2, .5, .8];
  const plant = (kind, x, y, s) => {
    if (kind === "lettuce") return `<g transform="translate(${x} ${y}) scale(${s})">${[[-3, 0], [3, 0], [0, -2.5], [-1.6, 1.6], [1.6, 1.6]].map(([a, b], i) => `<ellipse cx="${a}" cy="${b - 2}" rx="3.6" ry="2.6" fill="${["#7cb342", "#9ccc65", "#689f38", "#aed581", "#8bc34a"][i]}"/>`).join("")}<ellipse cx="0" cy="-2.4" rx="1.6" ry="1.2" fill="#dcedc8"/></g>`;
    if (kind === "tomato") return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-16" stroke="#a1887f" stroke-width=".7"/><path d="M0 -3 q-5 -2 -6 -6 M0 -7 q5 -2 6 -6 M0 -10 q-4 -2 -5 -5 M0 -13 q4 -1 4 -4" stroke="#558b2f" stroke-width="1.3" fill="none" stroke-linecap="round"/>${[[-4, -7], [3.6, -10], [-2.6, -12.4], [2, -5]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.5" fill="#e53935"/><circle cx="${a - .4}" cy="${b - .5}" r=".4" fill="#fff" opacity=".6"/>`).join("")}</g>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L-2.6 -6 M0 0 L0 -7 M0 0 L2.6 -6" stroke="#7cb342" stroke-width="1" stroke-linecap="round"/><path d="M-.8 .2 L.8 .2 L0 2.4 Z" fill="#fb8c00"/></g>`;
  };
  const kinds = ["carrot", "lettuce", "tomato"];
  let rowsSvg = "";
  // Back rows first, so the front ones overlap them.
  [...rows].reverse().forEach((w, ri) => {
    const k = kinds[2 - ri];
    const [ax, ay] = P(4, w), [bx2, by2] = P(fx1 - fx0 - 4, w);
    const s = 1.2 + (1 - w) * .5;
    const line = `<path d="M${ax} ${ay + 1.5} L${bx2} ${by2 + 1.5}" stroke="#111" stroke-width="1.6"/><path d="M${ax} ${ay + 1} L${bx2} ${by2 + 1}" stroke="#555" stroke-width=".4"/>`;
    const emit = [.08, .3, .54, .78, .96].map((t, i) => {
      const x = ax + (bx2 - ax) * t, y = ay + (by2 - ay) * t + 1.5;
      return `<g><rect x="${(x - .8).toFixed(1)}" y="${(y - .8).toFixed(1)}" width="1.6" height="1.6" rx=".4" fill="#5d4037"/>
<g class="nt-run"><ellipse cx="${x.toFixed(1)}" cy="${(y + 1.2).toFixed(1)}" rx="${(4.6 * s).toFixed(1)}" ry="${(1.6 * s).toFixed(1)}" fill="url(#${wet})"/>
<path class="nta-fall ntd${(i + ri) % 6 + 1}" d="M${x.toFixed(1)} ${(y - 3.4).toFixed(1)} q-1.3 2 0 2.8 q1.3 -.8 0 -2.8 Z" fill="#29b6f6"/>
<ellipse class="nta-pop ntd${(i + ri + 2) % 6 + 1}" cx="${x.toFixed(1)}" cy="${(y + 1.2).toFixed(1)}" rx="${(2.3 * s).toFixed(1)}" ry="${(.8 * s).toFixed(1)}" fill="none" stroke="#81d4fa" stroke-width=".7"/></g></g>`;
    }).join("");
    const plants = [.2, .43, .66, .88].map((t) => plant(k, ax + (bx2 - ax) * t - 2, ay + (by2 - ay) * t - 1, s)).join("");
    rowsSvg += line + emit + plants;
  });
  const top = [P(0, 0), P(fx1 - fx0, 0), P(fx1 - fx0, 1), P(0, 1)].map((p) => p.join(" ")).join(" L");
  const side = `M${fx1} ${ty} L${fx1 + dx} ${ty + dy} L${fx1 + dx} ${by + dy} L${fx1} ${by} Z`;
  const boards = [ty + 8, ty + 16].map((y) => `<path d="M${fx0} ${y} H${fx1}" stroke="#6d4c2f" stroke-width=".6"/>`).join("");
  return `<defs>${ntV(wd, "#c49a6c", "#8d6239")}${ntV(wds, "#9b7146", "#6d4c2f")}<linearGradient id="${so}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6d4c33"/><stop offset="1" stop-color="#4e3524"/></linearGradient>
<radialGradient id="${wet}"><stop offset="0" stop-color="#21140c" stop-opacity=".95"/><stop offset="1" stop-color="#2d1d12" stop-opacity="0"/></radialGradient></defs>
${c.rain ? ntRainCloud(60) : ""}
${ntFoot(`${fx0 - 4} ${by + 6} ${fx1 + dx + 4} ${by + dy + 6} ${fx1 + dx + 4} ${by + 2} ${fx0 - 4} ${by + 2}`, .22)}
<path d="M${top} Z" fill="url(#${so})"/>
<path d="M${P(0, 1).join(" ")} L${P(fx1 - fx0, 1).join(" ")}" stroke="#8d6239" stroke-width="3"/>
<path d="M${P(0, 0).join(" ")} L${P(0, 1).join(" ")}" stroke="#a87e52" stroke-width="2.4"/>

${rowsSvg}
<path d="${side}" fill="url(#${wds})"/>
<rect x="${fx0}" y="${ty}" width="${fx1 - fx0}" height="${by - ty}" fill="url(#${wd})"/>${boards}
<path d="M${fx0} ${ty} H${fx1}" stroke="#d7b285" stroke-width="1.4"/>
${c.lcd ? `<rect x="40" y="106" width="32" height="10" rx="5" fill="#1e2328" opacity=".82"/><text x="56" y="113.2" font-size="${ntFit(c.lcd, 30, 6.4).toFixed(1)}" font-weight="700" text-anchor="middle" fill="#b3e5fc" ${NT_FONT}>${esc(c.lcd)}</text>` : ""}
${ntSoil(108, 40, c.moist)}`;
}

// A flower bed: a curved border of mulch with tulips, daisies and lavender,
// two small sprayers throwing low fans of water while it waters.
function ntIrrFlowers(c) {
  const ml = ntId(), ed = ntId(), mi = ntId();
  const cx = 58, cy = 96, rx = 54, ry = 18;
  const flowers = [];
  for (let i = 0; i < 22; i++) {
    const a = (i * 137.5) * Math.PI / 180, q = Math.sqrt(((i * 53) % 89) / 89) * .82;
    const x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q;
    const h = 16 + (i % 4) * 4, k = i % 4;
    const stem = `<path d="M${x.toFixed(1)} ${y.toFixed(1)} V${(y - h).toFixed(1)}" stroke="#558b2f" stroke-width=".8"/><path d="M${x.toFixed(1)} ${(y - 3).toFixed(1)} q-2.6 -1 -3 -4" stroke="#7cb342" stroke-width="1" fill="none"/>`;
    const fy = y - h;
    const sc = 1.6;
    const head0 = k === 0 ? `<path d="M${x - 2.2} ${fy} Q${x} ${fy - 6} ${x + 2.2} ${fy} Q${x} ${fy + 1.6} ${x - 2.2} ${fy} Z" fill="${["#e53935", "#ffb300", "#ec407a"][i % 3]}"/>`
      : k === 1 ? `${[0, 1, 2, 3, 4, 5].map((j) => `<ellipse cx="${(x + Math.cos(j) * 1.9).toFixed(1)}" cy="${(fy + Math.sin(j) * 1.2).toFixed(1)}" rx="1.3" ry=".8" fill="#fff"/>`).join("")}<circle cx="${x}" cy="${fy}" r="1" fill="#ffb300"/>`
      : k === 2 ? `${[0, 1, 2, 3, 4].map((j) => `<circle cx="${x}" cy="${(fy + j * 1.3).toFixed(1)}" r=".9" fill="#9575cd"/>`).join("")}`
      : `<circle cx="${x}" cy="${fy}" r="2.1" fill="#f06292"/><circle cx="${x}" cy="${fy}" r=".8" fill="#fff59d"/>`;
    const head = `<g transform="translate(${x} ${fy}) scale(${sc}) translate(${-x} ${-fy})">${head0}</g>`;
    // In winter nothing flowers: a few dry stems cut back, poking out of the snow.
    if (c.winter) {
      if (i % 3 === 0) flowers.push({ y, svg: `<path d="M${x.toFixed(1)} ${y.toFixed(1)} V${(y - 6 - (i % 4)).toFixed(1)}" stroke="#7a5c43" stroke-width=".9"/><path d="M${x.toFixed(1)} ${(y - 3).toFixed(1)} l-1.8 -2.2" stroke="#7a5c43" stroke-width=".7"/>` });
      continue;
    }
    flowers.push({ y, svg: stem + head });
  }
  flowers.sort((a, b) => a.y - b.y);
  const jets = [[14, 100, 1], [102, 98, -1]];
  return `<defs><radialGradient id="${ml}" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#8d6e52"/><stop offset="1" stop-color="#5d4330"/></radialGradient>${ntV(ed, "#b0aaa0", "#7d776d")}${ntBlur(mi, 2.4)}</defs>
${c.rain ? ntRainCloud(92) : ""}
${ntFoot(`${cx - rx + 4} ${cy + ry + 6} ${cx + rx - 4} ${cy + ry + 6} ${cx + rx} ${cy + 4} ${cx - rx} ${cy + 4}`, .22)}
<path d="M${cx - rx} ${cy} V${cy + 5} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + 5} V${cy} Z" fill="url(#${ed})"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${ml})"/>
${Array.from({ length: 40 }, (_, i) => `<circle cx="${(cx + Math.cos(i * 2.4) * rx * .9 * ((i % 7) / 7)).toFixed(1)}" cy="${(cy + Math.sin(i * 2.4) * ry * .9 * ((i % 5) / 5)).toFixed(1)}" r=".6" fill="#a1887f" opacity=".6"/>`).join("")}
<!--wf-->${flowers.map((f) => f.svg).join("")}<!--/wf-->
${c.winter ? "" : jets.map(([x, y, s], i) => `<rect x="${x - 1}" y="${y - 6}" width="2" height="6" fill="#455a64"/><circle cx="${x}" cy="${y - 6.4}" r="1.4" fill="#263238"/>
<g class="nt-run"><g class="nta-sweep${s > 0 ? "L" : "R"}${i ? " ntd3" : ""}" style="transform-origin:${x}px ${y - 7}px">${[0, 1].map((j) => ((d, k) => `<path class="nta-flow ntd${k + 1}" style="animation-duration:1.3s" d="${d}" fill="none" stroke="#29b6f6" stroke-width="1.8" stroke-dasharray="0 4" stroke-linecap="round"/><path class="nta-flow ntd${k + 1}" style="animation-duration:1.3s" d="${d}" fill="none" stroke="#0277bd" stroke-width="1" stroke-dasharray="0 6" stroke-linecap="round"/>`)(`M${x} ${y - 7} Q${x + s * (14 + j * 10)} ${y - 26 - j * 4} ${x + s * (30 + j * 12)} ${y - 4 + j * 3}`, i * 2 + j)).join("")}</g></g>`).join("")}
${c.lcd ? `<rect x="44" y="113" width="32" height="10" rx="5" fill="#1e2328" opacity=".82"/><text x="60" y="120.2" font-size="${ntFit(c.lcd, 30, 6.4).toFixed(1)}" font-weight="700" text-anchor="middle" fill="#b3e5fc" ${NT_FONT}>${esc(c.lcd)}</text>` : ""}
${ntSoil(108, 60, c.moist)}`;
}
// The status light of a litter box: ready, cleaning, a cat in, full.
const litLed = (c) => ({ ready: "#43a047", cleaning: "#29b6f6", cat: "#ff9800", full: "#e53935", fault: "#e53935", off: "#5d6773" }[c.st] || "#5d6773");
const litLedCls = (c) => c.st === "full" || c.st === "fault" ? "nta-blinkfast" : c.on ? "nta-glow" : "";
// A cat in the doorway: its head, its ears, its eyes and whiskers.
const litCat = (cx, cy, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})">
<path d="M-12 10 Q-14 -2 -10 -6 L-11 -15 L-4 -9 Q0 -10 4 -9 L11 -15 L10 -6 Q14 -2 12 10 Z" fill="#6d4c41"/>
<path d="M-9.4 -12 L-5.6 -8.6 L-9 -7.4 Z M9.4 -12 L5.6 -8.6 L9 -7.4 Z" fill="#f48fb1"/>
<path d="M-8 -2 Q-4 -5 0 -2 Q4 -5 8 -2" fill="none" stroke="#4e342e" stroke-width=".8"/>
<ellipse cx="-4.6" cy="0" rx="2.4" ry="2.8" fill="#d4e157"/><ellipse cx="4.6" cy="0" rx="2.4" ry="2.8" fill="#d4e157"/>
<ellipse cx="-4.6" cy="0" rx=".8" ry="2.4" fill="#212121"/><ellipse cx="4.6" cy="0" rx=".8" ry="2.4" fill="#212121"/>
<path d="M-1.4 4 H1.4 L0 5.6 Z" fill="#f48fb1"/><path d="M-3 6 Q0 8 3 6" fill="none" stroke="#3e2723" stroke-width=".7"/>
<path d="M-3 5 L-12 3.6 M-3 6 L-12 7 M3 5 L12 3.6 M3 6 L12 7" stroke="#efebe9" stroke-width=".5"/></g>`;
// The waste drawer's level, on a little window of its front.
const litDrawer = (x, y, w, f) => f === null || f === undefined ? "" : `<rect x="${x}" y="${y}" width="${w}" height="4.4" rx="2.2" fill="#10151a"/>
<rect x="${x + .7}" y="${y + .7}" width="${((w - 1.4) * Math.max(0.04, f)).toFixed(1)}" height="3" rx="1.5" fill="${f >= 0.9 ? "#e53935" : f >= 0.75 ? "#ffb300" : "#a1887f"}"/>`;
// The litter's grains, and the clumps the cleaning sifts out of it.
const litGrains = (x, y, w, hgt) => Array.from({ length: 24 }, (_, i) => { const u = ((i * 37) % 23) / 23, v = ((i * 53) % 19) / 19; return `<circle cx="${(x + u * w).toFixed(1)}" cy="${(y + v * hgt).toFixed(1)}" r=".7" fill="${i % 2 ? "#a88a56" : "#f1e2c0"}"/>`; }).join("");
const litClumps = (pts) => pts.map(([x, y], i) => `<g class="nta-clump ntd${i + 1}"><ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.4" fill="#8d6e4a"/><ellipse cx="${x - .6}" cy="${y - .4}" rx="1.2" ry=".6" fill="#b08d62"/></g>`).join("");
// A globe that turns on its base, Litter-Robot style. While it cleans the
// door turns away and back; the litter stays at the bottom of the globe, seen
// through the door wherever it is.
function ntLitterGlobe(c) {
  const g = ntId(), bs = ntId(), bt = ntId(), sd = ntId(), ins = ntId(), lit = ntId(), dr = ntId();
  const door = "M36 44 Q36 22 60 20 Q84 22 84 44 Q84 60 60 62 Q36 60 36 44 Z";
  return `<defs><radialGradient id="${g}" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e3e8ec"/><stop offset="1" stop-color="#9eabb6"/></radialGradient>
${ntV(bs, "#3c434b", "#16191d")}${ntV(bt, "#5a636c", "#2b3036")}${ntV(sd, "#25292e", "#0e1013")}
<radialGradient id="${ins}" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#3a4047"/><stop offset="1" stop-color="#0d1013"/></radialGradient>
${ntV(lit, "#e8d5ab", "#bfa06a")}<clipPath id="${dr}"><path class="nta-lrcycle" d="${door}"/></clipPath></defs>
${ntFoot("14 116 98 116 110 106 26 106", .3)}
${ntRoundBox(18, 70, 76, 45, 11, 4, `url(#${bs})`, `url(#${sd})`, `url(#${bt})`)}
<path d="M22 74 H90" stroke="#5a636c" stroke-width=".6"/>
<path d="M28 92 H84 Q86 92 86 94 V108 Q86 110 84 110 H28 Q26 110 26 108 V94 Q26 92 28 92 Z" fill="#20252a" stroke="#4a525b" stroke-width=".6"/>
${litDrawer(32, 97, 48, c.drawer)}
<path d="M48 105 H64" stroke="#5a636c" stroke-width="1.8" stroke-linecap="round"/>
<ellipse cx="60" cy="66" rx="30" ry="6" fill="#000" opacity=".35"/>
<circle cx="60" cy="38" r="34" fill="url(#${g})" stroke="#8e9ba6" stroke-width=".7"/>
<g clip-path="url(#${dr})"><circle cx="60" cy="38" r="34" fill="url(#${ins})"/>
<g class="nta-littilt" style="transform-origin:60px 56px"><path d="M14 56 H106 V96 H14 Z" fill="url(#${lit})"/><path d="M20 56 H100" stroke="#f3e5c4" stroke-width="1.2" opacity=".9"/>
${litGrains(30, 58, 60, 10)}${c.on ? litClumps([[48, 57], [66, 58], [58, 57.4]]) : ""}</g>
${c.cat && !c.on ? litCat(60, 42, 1.05) : ""}</g>
<path class="nta-lrcycle" d="${door}" fill="none" stroke="#c5ced6" stroke-width="2.4"/>
<path d="M30 30 Q34 12 52 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
<rect x="54" y="80" width="12" height="4" rx="2" fill="#10151a"/><rect class="${litLedCls(c)}" x="55" y="81" width="10" height="2" rx="1" fill="${litLed(c)}"/>`;
}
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
// A closed box in three-quarter view, Petkit Pura style: a wide round
// entrance low on its front so the cat steps straight in, the litter lying
// flat inside, the drum turning around it while it cleans, and the waste
// drawer's gauge under the entrance.
function ntLitterBox(c) {
  const fr = ntId(), sd = ntId(), tp = ntId(), dr = ntId(), lit = ntId(), mt = ntId(), cp = ntId(), sh = ntId(), wl = ntId();
  const x0 = 8, y0 = 26, w = 88, h = 86, d = 16, r = 22;
  const x1 = x0 + w, y1 = y0 + h, ox = 52, oy = 70, orad = 30;
  return `<defs>${ntV(fr, "#ffffff", "#e3e8ec")}${ntV(sd, "#d3d9df", "#aab4bd")}${ntV(tp, "#f9fafb", "#e7ebee")}
<radialGradient id="${dr}" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#e9edf0"/><stop offset=".55" stop-color="#bfc7ce"/><stop offset="1" stop-color="#7f8a94"/></radialGradient>${ntV(lit, "#ecdcb6", "#c4a670")}
<linearGradient id="${mt}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8c0c7"/><stop offset="1" stop-color="#8e98a1"/></linearGradient>
<linearGradient id="${sh}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="${wl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4e9ed"/><stop offset="1" stop-color="#b9c2ca"/></linearGradient><clipPath id="${cp}"><circle cx="${ox}" cy="${oy}" r="${orad - 2}"/></clipPath></defs>
${ntFoot(`${x0 - 4} ${y1 + 8} ${x1 + 2} ${y1 + 8} ${x1 + d + 4} ${y1 - d + 2} ${x0 + d} ${y1 - d + 2}`, .22)}
<path d="M6 122 Q4 118 10 116 H96 Q104 116 106 120 L98 124 Q96 125 92 125 H12 Q6 125 6 122 Z" fill="url(#${mt})"/>
${ntRoundBox(x0, y0, w, h, d, r, `url(#${fr})`, `url(#${sd})`, `url(#${tp})`, "#b3bdc5")}
<path d="M${x0 + 12} ${y0 + 5} Q${x0 + 36} ${y0 + 1.4} ${x0 + 62} ${y0 + 2.8}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
<rect x="38" y="31" width="28" height="4" rx="2" fill="#22272c"/><rect class="${litLedCls(c)}" x="40" y="32.1" width="24" height="1.8" rx=".9" fill="${litLed(c)}"/>
<circle cx="${ox}" cy="${oy + 1}" r="${orad + 2.4}" fill="#c9d1d8"/><circle cx="${ox}" cy="${oy}" r="${orad + 1.2}" fill="#eef1f4"/><circle cx="${ox}" cy="${oy}" r="${orad}" fill="url(#${dr})"/>
<g clip-path="url(#${cp})">
<rect x="${ox - orad}" y="${oy - orad}" width="${orad * 2}" height="10" fill="url(#${sh})"/>
<g class="nta-littilt" style="transform-origin:${ox}px ${oy + 14}px"><path d="M${ox - 40} ${oy + 12} H${ox + 40} V${oy + 40} H${ox - 40} Z" fill="url(#${lit})"/><path d="M${ox - 30} ${oy + 12} H${ox + 30}" stroke="#f7ecd0" stroke-width="1.2"/>
${litGrains(ox - 24, oy + 14, 48, 10)}${c.on ? litClumps([[ox - 9, oy + 13], [ox + 8, oy + 13.6], [ox, oy + 13]]) : ""}</g>
<g class="nta-lrcycle" style="transform-origin:${ox}px ${oy}px"><path d="M${ox - orad + 2} ${oy} a${orad - 2} ${orad - 2} 0 1 0 ${(orad - 2) * 2} 0 a${orad - 2} ${orad - 2} 0 1 0 ${-(orad - 2) * 2} 0 Z M${ox - 19} ${oy + 7} a19 19 0 1 1 38 0 a19 19 0 1 1 -38 0 Z" fill="url(#${wl})" fill-rule="evenodd" stroke="#8f9aa4" stroke-width=".6"/>
${[-50, 0, 50].map((a) => `<path d="M${ox} ${oy - orad + 4} v4" stroke="#9aa4ad" stroke-width="1.4" stroke-linecap="round" transform="rotate(${a} ${ox} ${oy})"/>`).join("")}</g>
${c.cat && !c.on ? litCat(ox, oy + 4, 1.2) : ""}</g>
<path d="M${ox - orad + 3} ${oy - 4} A${orad - 3} ${orad - 3} 0 0 1 ${ox + 4} ${oy - orad + 3}" fill="none" stroke="#fff" stroke-width="1" opacity=".35" stroke-linecap="round"/>
<path d="M${ox - orad - 1} ${oy + 6} A${orad + 1.6} ${orad + 1.6} 0 0 0 ${ox + orad + 1} ${oy + 6}" fill="none" stroke="#b7c0c8" stroke-width="1.2"/>
${litDrawer(30, 104.4, 44, c.drawer)}`;
}
// Sound waves on both sides of a detector or a speaker.
const ntWaves = (x, y, color, gap = 22) => `<g class="nt-run">${[0, 1, 2].map((i) => `<path class="nta-beacon ntd${i + 1}" d="M${x - gap - i * 6} ${y - 8 - i * 3} q-${4 + i * 2} ${8 + i * 3} 0 ${16 + i * 6}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>
<path class="nta-beacon ntd${i + 1}" d="M${x + gap + i * 6} ${y - 8 - i * 3} q${4 + i * 2} ${8 + i * 3} 0 ${16 + i * 6}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`).join("")}</g>`;
// The detector's light: a slow green blink, amber on a low battery, red and
// fast on alarm, with its halo.
const detLed = (c, x, y, r = 2.2) => { const h = ntId(); const col = c.on ? "#ff1744" : c.low ? "#ffb300" : "#43a047"; return `<defs>${ntBlur(h, 1.6)}</defs>
<circle class="${c.on ? "nta-blinkfast" : "nta-blink"}" cx="${x}" cy="${y}" r="${r * 2.4}" fill="${col}" opacity=".55" filter="url(#${h})"/>
<circle class="${c.on ? "nta-blinkfast" : "nta-blink"}" cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`; };
// A patch of floor, wall or ceiling that fades out at its edges, so the
// drawing does not sit in a box.
const ntPatch = (cx, cy, rx, ry, color) => { const g = ntId(); return `<defs><radialGradient id="${g}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${color}"/><stop offset=".65" stop-color="${color}" stop-opacity=".8"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${g})"/>`; };
const ntFade = (cx, cy, rx, ry) => { const m = ntId(), g = ntId(); return [m, `<defs><radialGradient id="${g}" cx=".5" cy=".5" r=".5"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
<mask id="${m}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${g})"/></mask></defs>`]; };
// A corner of the room: a ceiling or a wall, softly lit.
const ntRoom = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset="1" stop-color="#dde2e7"/></linearGradient></defs>`;
// A puff of smoke: three soft blobs, light grey.
const ntPuff = (x, y, r, cls, f) => `<g class="${cls}" filter="url(#${f})"><circle cx="${x}" cy="${y}" r="${r}" fill="#cfd8dc" opacity=".8"/><circle cx="${(x + r * .8).toFixed(1)}" cy="${(y - r * .5).toFixed(1)}" r="${(r * .75).toFixed(1)}" fill="#eceff1" opacity=".85"/><circle cx="${(x - r * .7).toFixed(1)}" cy="${(y - r * .3).toFixed(1)}" r="${(r * .6).toFixed(1)}" fill="#b0bec5" opacity=".75"/></g>`;
// A smoke detector on the ceiling, seen from below: its face towards us, its
// vented rim going up to the ceiling. On alarm the smoke rises from the room
// and spreads under the ceiling around it.
function ntDetSmoke(c) {
  const b = ntId(), sd = ntId(), bt = ntId(), pf = ntId(), rg = ntId(), cl = ntId();
  const cx = 60, cy = 50, rx = 46, ry = 14, h = 12;
  const puff = (x, y, r, cls) => `<g class="${cls}"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${pf})"/><circle cx="${(x + r * .7).toFixed(1)}" cy="${(y - r * .45).toFixed(1)}" r="${(r * .72).toFixed(1)}" fill="url(#${pf})"/><circle cx="${(x - r * .65).toFixed(1)}" cy="${(y - r * .3).toFixed(1)}" r="${(r * .6).toFixed(1)}" fill="url(#${pf})"/></g>`;
  const slots = [];
  for (let i = 0; i < 15; i++) { const a = Math.PI * (1.08 + i * .06); const x = cx + Math.cos(a) * rx * .97; const y = cy - h + Math.sin(a) * ry * .97 + h * .5; slots.push(`<rect x="${(x - .9).toFixed(1)}" y="${(y - 2.6).toFixed(1)}" width="1.8" height="5.2" rx=".9" fill="#9aa6b0" opacity="${(.35 + .65 * Math.sin((i + .5) / 15 * Math.PI)).toFixed(2)}"/>`); }
  return `<defs><radialGradient id="${b}" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#eef1f4"/><stop offset="1" stop-color="#cdd4da"/></radialGradient>
<linearGradient id="${sd}" x1="0" x2="1"><stop offset="0" stop-color="#b9c2ca"/><stop offset=".45" stop-color="#eef1f4"/><stop offset="1" stop-color="#aeb8c1"/></linearGradient>
<radialGradient id="${bt}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6dce2"/></radialGradient>
<radialGradient id="${pf}" cx=".45" cy=".4" r=".55"><stop offset="0" stop-color="#7f8c97" stop-opacity=".85"/><stop offset=".6" stop-color="#a3afb9" stop-opacity=".6"/><stop offset="1" stop-color="#cfd8dc" stop-opacity="0"/></radialGradient>
<radialGradient id="${rg}" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#ff1744" stop-opacity=".55"/><stop offset="1" stop-color="#ff1744" stop-opacity="0"/></radialGradient>
<linearGradient id="${cl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dee3"/><stop offset="1" stop-color="#d9dee3" stop-opacity="0"/></linearGradient></defs>
${ntPatch(60, 20, 80, 30, "#e3e7eb")}
${c.on ? `<ellipse class="nta-blinkfast" cx="${cx}" cy="${cy}" rx="${rx + 14}" ry="${ry + 9}" fill="url(#${rg})"/>` : ""}
${c.on && (!c.co || c.smoke) ? `<g class="nt-run">${[[40, 118, 9, 1], [60, 122, 10, 3], [80, 118, 9, 5], [50, 124, 8, 2], [70, 122, 9, 4], [30, 124, 7, 6], [90, 124, 7, 3]].map(([x, y, r, d]) => puff(x, y, r, `nta-smoke ntd${d}`)).join("")}
${[[46, 62, 8, "nta-spreadL ntd2"], [74, 62, 8, "nta-spreadR ntd4"], [52, 66, 7, "nta-spreadL ntd5"], [68, 66, 7, "nta-spreadR ntd1"], [60, 64, 7, "nta-spreadL ntd6"]].map(([x, y, r, cls]) => puff(x, y, r, cls)).join("")}</g>` : ""}
<ellipse cx="${cx}" cy="${cy - h}" rx="${rx + 4}" ry="${ry + 2}" fill="#000" opacity=".07"/>
<path d="M${cx - rx} ${cy} V${cy - h} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy - h} V${cy} Z" fill="url(#${sd})"/>
${slots.join("")}
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${b})" stroke="#b5bfc8" stroke-width=".6"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx * .82}" ry="${ry * .82}" fill="none" stroke="#d3d9df" stroke-width="1"/>
${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `<path d="M${(cx + Math.cos(a) * rx * .36).toFixed(1)} ${(cy + Math.sin(a) * ry * .36).toFixed(1)} L${(cx + Math.cos(a) * rx * .72).toFixed(1)} ${(cy + Math.sin(a) * ry * .72).toFixed(1)}" stroke="#c2cad2" stroke-width="1.8" stroke-linecap="round"/>`; }).join("")}
<ellipse cx="${cx}" cy="${cy + 1.2}" rx="${rx * .3}" ry="${ry * .3}" fill="#c9d0d7"/><ellipse cx="${cx}" cy="${cy}" rx="${rx * .28}" ry="${ry * .28}" fill="url(#${bt})" stroke="#b5bfc8" stroke-width=".5"/>
<path d="M${cx - rx * .7} ${cy - ry * .45} Q${cx - rx * .3} ${cy - ry * .85} ${cx + rx * .1} ${cy - ry * .86}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
${c.on ? `<ellipse class="nta-blinkfast" cx="${cx}" cy="${cy}" rx="${rx + 1}" ry="${ry + 1}" fill="none" stroke="#ff1744" stroke-width="1.8"/>` : ""}
${detLed(c, cx + rx * .5, cy + ry * .42, 1.5)}
${c.co ? `<text class="nta-blinkfast" x="${cx}" y="${cy + ry + 22}" font-size="13" font-weight="800" text-anchor="middle" fill="#e53935" ${NT_FONT}>CO</text>` : ""}
${c.on ? ntWaves(cx, cy + 30, "#e53935", 26) : ""}`;
}
// A CO alarm on the wall, its display reading the parts per million.
function ntDetCo(c) {
  const rm = ntId(), b = ntId(), sd = ntId(), al = ntId();
  return `${ntRoom(rm)}<defs>${ntV(b, "#ffffff", "#d7dde3")}${ntV(sd, "#c9d1d8", "#a2adb7")}<radialGradient id="${al}" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#ff1744" stop-opacity=".45"/><stop offset="1" stop-color="#ff1744" stop-opacity="0"/></radialGradient></defs>
${ntPatch(62, 58, 58, 60, "#e7ebef")}
${c.on ? `<ellipse class="nta-blinkfast" cx="60" cy="56" rx="50" ry="58" fill="url(#${al})"/>` : ""}
${ntWaves(62, 46, "#e53935", 36)}
${ntFoot("36 108 92 108 96 104 40 104", .2)}
${ntRoundBox(32, 12, 54, 92, 6, 12, `url(#${b})`, `url(#${sd})`, "#eef1f4", "#aab4bd")}
<path d="M38 18 Q58 14 80 18" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
${Array.from({ length: 21 }, (_, i) => `<circle cx="${43 + (i % 7) * 5.4}" cy="${26 + Math.floor(i / 7) * 5.6}" r="1.5" fill="#9fabb5"/>`).join("")}
<rect x="38" y="46" width="42" height="22" rx="3" fill="#1f262d"/>
${ntLcd(39.4, 47.4, 39.2, 19.2, c.lcd || "", true, c.on ? "#ff5252" : "#69f0ae", ntFit(c.lcd || "", 39, 9))}
<text x="59" y="80" font-size="10" font-weight="800" text-anchor="middle" fill="${c.on ? "#e53935" : "#37414b"}" ${NT_FONT}>CO</text>
<text x="59" y="86" font-size="3.6" text-anchor="middle" fill="#7a8590" ${NT_FONT}>ALARM</text>
<circle cx="50" cy="95" r="5" fill="#eef1f4" stroke="#aab4bd" stroke-width=".6"/><text x="50" y="96.4" font-size="3.4" text-anchor="middle" fill="#5d6773" ${NT_FONT}>TEST</text>
${detLed(c, 70, 95)}`;
}
// A leak sensor on the floor, and the water that sets it off. The tiles run
// past the fade on every side, so no edge of the floor shows (#152).
function ntDetLeak(c) {
  const fl = ntId(), wl = ntId(), b = ntId(), sd = ntId(), pd = ntId();
  return `<defs><linearGradient id="${fl}" x1="0" y1="1" x2=".3" y2="0"><stop offset="0" stop-color="#c7cfd5"/><stop offset="1" stop-color="#e3e8ec"/></linearGradient>${ntV(wl, "#f3f5f7", "#e2e6ea")}
<radialGradient id="${b}" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe5ea"/></radialGradient>${ntV(sd, "#d3dae0", "#a9b4bd")}
<radialGradient id="${pd}" cx=".45" cy=".45" r=".55"><stop offset="0" stop-color="#4fc3f7" stop-opacity=".75"/><stop offset=".8" stop-color="#29b6f6" stop-opacity=".45"/><stop offset="1" stop-color="#29b6f6" stop-opacity="0"/></radialGradient></defs>
${(() => { const [m, d] = ntFade(60, 84, 70, 42); return `${d}<g mask="url(#${m})"><polygon points="-8 125 128 125 128 38 -8 38" fill="url(#${fl})"/>
${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${-14 + i * 24} 125 L${15 + i * 24} 38" stroke="#aeb8c0" stroke-width=".8"/>`).join("")}
${[54, 66, 80, 98].map((y) => `<path d="M-8 ${y} H128" stroke="#aeb8c0" stroke-width=".8"/>`).join("")}</g>`; })()}
<g transform="translate(60 78) scale(1.45) translate(-60 -86)"><g class="nt-run"><ellipse class="nta-shimmer" cx="58" cy="94" rx="58" ry="20" fill="url(#${pd})"/>
${[0, 1, 2].map((i) => `<ellipse class="nta-pop ntd${i * 2 + 1}" cx="58" cy="94" rx="${30 + i * 10}" ry="${10 + i * 3.4}" fill="none" stroke="#e1f5fe" stroke-width=".8" opacity="0"/>`).join("")}</g>
${ntFoot("34 100 86 100 82 92 38 92", .25)}
<path d="M32 86 V92 Q32 101 60 101 Q88 101 88 92 V86 Z" fill="url(#${sd})"/>
${[0, 1, 2, 3].map((i) => `<rect x="${41 + i * 11}" y="${97.6 - Math.abs(1.5 - i) * .8}" width="3" height="2.6" rx=".6" fill="#b0bec5" stroke="#78909c" stroke-width=".4"/>`).join("")}
<ellipse cx="60" cy="86" rx="28" ry="9.4" fill="url(#${b})" stroke="#b5bfc8" stroke-width=".6"/>
<ellipse cx="60" cy="86" rx="18" ry="5.6" fill="none" stroke="#d8dee3" stroke-width="1"/>
<path d="M40 82 Q50 78 62 78" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
${detLed(c, 60, 86, 2)}
<g class="nt-run">${[[54, 1], [66, 3], [60, 5]].map(([x, d]) => `<ellipse class="nta-splash ntd${d}" cx="${x}" cy="84.6" rx="6" ry="1.8" fill="none" stroke="#4fc3f7" stroke-width=".9"/>
<path class="nta-drip ntd${d}" d="M${x} 78 q-2.6 3.8 0 5.4 q2.6 -1.6 0 -5.4 Z" fill="#4fc3f7" stroke="#0288d1" stroke-width=".3"/>`).join("")}</g>
${ntWaves(60, 66, "#e53935", 36)}</g>`;
}
// A door and window contact (Sonoff SNZB-04P): the sensor on the frame, its
// magnet on the door's edge. Open, the door swings in, the magnet leaves the
// sensor and its light blinks blue.
// How long a door takes to swing, slide or rise after its contact changed.
const DOOR_TRANS_S = 1.4;
function ntDetDoor(c) {
  const wd = ntId(), fr = ntId(), bd = ntId(), dk = ntId();
  // A pulled-off sensor is an alarm, not an open door.
  const open = !!c.smoke;
  const gw = ntId(), ex = ntId(), sk = ntId(), al = ntId(), cl = ntId(), pk = ntId(), gc = ntId(), gs = ntId();
  const style = c.window ? "" : c.style || "";
  const anth = c.frame === "anthracite";
  const sf = anth ? "#4a5259" : "#f3f5f7", ss = anth ? "#262c31" : "#b7c0c8", sg = anth ? "#1e2327" : "#b0bcc6";
  const F = open ? 1 : 0;
  const n2 = (v) => +v.toFixed(2);
  // Just after a change (c.trans, the seconds gone by) the leaf swings, slides
  // or rises once, from where it was to where it is, the magnet with it.
  const swing = c.trans ? `dur="${DOOR_TRANS_S}s" begin="0s" fill="freeze" data-swing="${c.trans.toFixed(2)}" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .25 1"` : "";
  const anim = (attr, from, to) => (c.trans ? `<animate attributeName="${attr}" values="${from};${to}" ${swing}/>` : "");
  const animT = (from, to) => (c.trans ? `<animateTransform attributeName="transform" type="translate" values="${from};${to}" ${swing}/>` : "");
  const move = (dxOpen, dyOpen, inner, clip = "") => {
    const at = (f) => `${n2(dxOpen * f)} ${n2(dyOpen * f)}`;
    return `<g${clip ? ` clip-path="url(#${clip})"` : ""}><g transform="translate(${at(F)})">${animT(at(1 - F), at(F))}${inner}</g></g>`;
  };
  // What only a shut leaf shows (its handle, the light on its glass) fades.
  const shut = (inner) => (inner ? `<g opacity="${1 - F}">${anim("opacity", F, 1 - F)}${inner}</g>` : "");
  // A leaf hinged at hx, w wide, from y to y + h, turned in by f (0 shut, 1
  // open): every point of its face is carried onto the leaf seen at an angle.
  // A gate's leaf turns further: k is how much of its width is left seen
  // open, sk how much its far edge shrinks.
  const leafOf = (hx, w, y, h, k = .58, sk = .066) => {
    const P = (px, py, f) => {
      const u = (px - hx) / w, top = y + h * sk * u, bot = y + h - h * sk * u;
      const ox = hx + w * k * u, oy = top + (py - y) / h * (bot - top);
      return `${n2(px + (ox - px) * f)} ${n2(py + (oy - py) * f)}`;
    };
    const pts = (list, f) => list.map(([px, py]) => P(px, py, f)).join(" ");
    const R = (x0, y0, x1, y1, attrs) => {
      const list = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      return `<polygon points="${pts(list, F)}" ${attrs}>${anim("points", pts(list, 1 - F), pts(list, F))}</polygon>`;
    };
    const L = (x0, y0, x1, y1, attrs) => `<path d="M${P(x0, y0, F)} L${P(x1, y1, F)}" ${attrs}>${anim("d", `M${P(x0, y0, 1 - F)} L${P(x1, y1, 1 - F)}`, `M${P(x0, y0, F)} L${P(x1, y1, F)}`)}</path>`;
    return { R, L };
  };
  const hdl = (x, y, h = 12) => `<rect x="${x}" y="${y}" width="3" height="${h}" rx="1.5" fill="#c9ccd0" stroke="#8e949a" stroke-width=".4"/>`;
  const shine = (x, y, w) => `<path d="M${x} ${y + 12} L${x + w * .5} ${y + 6} M${x} ${y + 24} L${x + w} ${y + 10}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
  // A sash seen flat: its frame round its glass.
  const sash = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sf}" stroke="${ss}" stroke-width=".7"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" fill="url(#${gw})" stroke="${sg}" stroke-width=".5"/>`;
  // A sash that turns on its hinge at x, the garden behind it.
  const turning = (x, y, w, h, extra = "") => {
    const { R } = leafOf(x, w, y, h);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${sk})"/>${R(x, y, x + w, y + h, `fill="${sf}" stroke="${ss}" stroke-width=".7"`)}${R(x + 5, y + 5, x + w - 5, y + h - 5, `fill="url(#${gw})" stroke="${sg}" stroke-width=".5"`)}${shut(extra)}`;
  };
  const ws = c.window ? c.wstyle || "casement" : "";
  let stripY = 2, stripH = 114;
  // Where the magnet goes when it opens: across, or up with a garage door.
  let mdx = -23, mdy = 0, mclip = "";
  // A window that tips in (#137) carries its magnet with its sash: squeezed
  // towards the hinge and widened like the sash, not slid.
  let mtilt = null;
  let leaf = "";
  if (ws === "double") {
    // Two sashes; the right one opens, the left one stays shut.
    leaf = sash(10, 6, 31, 106) + shine(16, 12, 14) + turning(41, 6, 31, 106, shine(47, 12, 14) + hdl(66, 76));
    mdx = -10;
  } else if (ws === "sliding") {
    // Two panes on their rails; the front one runs left over the other and the
    // garden shows through.
    mdx = -26;
    leaf = `<rect x="10" y="8" width="62" height="102" fill="url(#${sk})"/>${sash(10, 8, 34, 102)}${hdl(12.5, 52, 14)}
${move(-26, 0, sash(38, 8, 34, 102) + shine(44, 14, 18))}
<rect x="8" y="4" width="66" height="4" fill="${sf}" stroke="${ss}" stroke-width=".5"/><rect x="8" y="110" width="66" height="4" fill="${sf}" stroke="${ss}" stroke-width=".5"/>`;
  } else if (ws === "small") {
    // A small window set in the wall, the contact on its frame.
    stripY = 22; stripH = 76; mdx = -16;
    leaf = `<rect x="4" y="2" width="90" height="114" fill="#e9e3d8"/><rect x="4" y="2" width="90" height="114" fill="url(#${dk})" opacity=".06"/>
<rect x="24" y="22" width="48" height="76" fill="${sf}" stroke="${ss}" stroke-width=".5"/>${turning(26, 26, 46, 68, shine(32, 30, 20) + hdl(65, 76, 10))}`;
  } else if (ws === "tilt") {
    // A wide, low window hinged at the bottom (#137): open, its top tips in
    // towards the room, so it comes down and looks wider, the sky showing
    // over it, and two stays hold it on the sides.
    stripY = 24; stripH = 46; mdx = 0; mdy = 0;
    const x0 = 9, x1 = 69, y0 = 33, y1 = 65, cx = (x0 + x1) / 2, drop = 13, spread = 3.5;
    // The magnet sits round y 45, where the sash is widened by this much.
    mtilt = { cx, y1, sx: n2(1 + spread / ((x1 - x0) / 2) * ((y1 - 45) / (y1 - y0))), sy: n2(1 - drop / (y1 - y0)) };
    const P = (px, py, f) => {
      const v = (y1 - py) / (y1 - y0);
      return `${n2(px + (px - cx) / ((x1 - x0) / 2) * spread * v * f)} ${n2(py + drop * v * f)}`;
    };
    const R = (a, b, cc, d, attrs) => {
      const list = [[a, b], [cc, b], [cc, d], [a, d]];
      const pts = (f) => list.map(([px, py]) => P(px, py, f)).join(" ");
      return `<polygon points="${pts(F)}" ${attrs}>${anim("points", pts(1 - F), pts(F))}</polygon>`;
    };
    const stay = (x, sx) => `<path d="M${x} ${y0 + 4} L${n2(x + sx)} ${y0 + drop}" stroke="#9aa3ab" stroke-width="1.1" stroke-linecap="round"/>`;
    leaf = `<rect x="4" y="2" width="90" height="114" fill="#e9e3d8"/><rect x="4" y="2" width="90" height="114" fill="url(#${dk})" opacity=".06"/>
<rect x="5" y="29" width="68" height="40" fill="${sf}" stroke="${ss}" stroke-width=".5"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="url(#${sk})"/>
<g opacity="${F}">${anim("opacity", 1 - F, F)}${stay(x0 + 1, -2.5)}${stay(x1 - 1, 2.5)}</g>
${R(x0, y0, x1, y1, `fill="${sf}" stroke="${ss}" stroke-width=".7"`)}${R(x0 + 4, y0 + 4, x1 - 4, y1 - 4, `fill="url(#${gw})" stroke="${sg}" stroke-width=".5"`)}
${shut(`<path d="M${x0 + 10} ${y0 + 15} L${x0 + 22} ${y0 + 7} M${x0 + 12} ${y0 + 23} L${x0 + 34} ${y0 + 8}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/><rect x="${cx - 5}" y="${y0 + 1.2}" width="10" height="2.4" rx="1.2" fill="#c9ccd0" stroke="#8e949a" stroke-width=".4"/>`)}`;
  } else if (ws) {
    // One sash.
    leaf = turning(10, 6, 62, 106, shine(22, 12, 28) + hdl(62, 56));
  } else if (style === "gate" || style === "sliding_gate") {
    // A driveway gate between its posts, the garden through its bars: one
    // leaf hinged on a post that swings wide open into the drive, two that
    // open from the middle, or one that slides behind a post.
    const gcol = c.frame === "white" ? "#eef1f3" : "#3d444b";
    const right = c.gateSide === "right";
    const barsOf = (x0, x1, R, L) => {
      let o = R(x0, 32, x1, 108, `fill="none" stroke="${gcol}" stroke-width="2.4" stroke-linejoin="round"`) + L(x0, 58, x1, 58, `stroke="${gcol}" stroke-width="1.8"`);
      for (let x = x0 + 4; x < x1 - 1.5; x += 4) o += L(x, 32, x, 108, `stroke="${gcol}" stroke-width="1.2"`);
      return o;
    };
    const flat = { R: (x0, y0, x1, y1, a) => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" ${a}/>`, L: (x0, y0, x1, y1, a) => `<path d="M${x0} ${y0} L${x1} ${y1}" ${a}/>` };
    const post = (x) => `<rect x="${x}" y="26" width="7" height="86" fill="#d3cbbb" stroke="#a89f8e" stroke-width=".5"/><rect x="${x - 1}" y="23" width="9" height="4" fill="#bdb3a1"/>`;
    let gate;
    if (style === "sliding_gate") {
      gate = move(right ? 58 : -58, 0, barsOf(11, 71, flat.R, flat.L) + `<circle cx="20" cy="110" r="2" fill="#2b2f33"/><circle cx="62" cy="110" r="2" fill="#2b2f33"/>`, right ? gs : pk);
      mdx = right ? 58 : -58;
    } else if (c.gateLeaves === 2) {
      const a1 = leafOf(11, 30, 32, 76, .2, .13), a2 = leafOf(71, -30, 32, 76, .2, .13);
      gate = barsOf(11, 41, a1.R, a1.L) + barsOf(41, 71, a2.R, a2.L);
      mdx = 4;
    } else {
      const a1 = right ? leafOf(71, -60, 32, 76, .16, .13) : leafOf(11, 60, 32, 76, .16, .13);
      gate = barsOf(11, 71, a1.R, a1.L);
      mdx = right ? 4 : -48;
    }
    leaf = `<rect x="0" y="0" width="82" height="118" fill="url(#${sk})"/><path d="M28 118 L37 72 H45 L54 118 Z" fill="#d6d0c4" opacity=".85"/>${gate}${post(4)}${post(71)}`;
  } else if (style === "garage") {
    // A sectional garage door, four smooth panels; open, it has gone up into
    // the ceiling with the magnet, one panel still showing at the top.
    const pf = anth ? `url(#${ex})` : `url(#${bd})`, ps = anth ? "#1d2226" : "#b7c0c8";
    const grooves = [32.5, 59, 85.5].map((y) => `<path d="M11 ${y} H71" stroke="${ps}" stroke-width=".8" opacity=".8"/><path d="M11 ${y + 1} H71" stroke="#fff" stroke-width=".5" opacity="${anth ? .12 : .6}"/>`).join("");
    leaf = `<rect x="10" y="6" width="62" height="106" fill="url(#${dk})"/><rect x="10" y="98" width="62" height="14" fill="#2c3237"/>
${move(0, -90, `<rect x="10" y="6" width="62" height="106" fill="${pf}" stroke="${ps}" stroke-width=".7"/>${grooves}`, gc)}`;
    mdx = 0; mdy = -90; mclip = gc;
  } else if (style === "pocket") {
    // A pocket door: one big pane that slides into the wall on its left.
    mdx = -46;
    const pf = c.frame ? sf : `url(#${al})`, ps = c.frame ? ss : "#3e454c";
    leaf = `<rect x="10" y="8" width="62" height="104" fill="url(#${sk})"/>
${move(-46, 0, `<rect x="10" y="8" width="62" height="101" fill="${pf}" stroke="${ps}" stroke-width=".6"/>
<rect x="14" y="12" width="54" height="93" fill="url(#${gw})" stroke="${ps}" stroke-width=".4"/>${shine(20, 22, 24)}<rect x="65" y="48" width="3" height="22" rx="1.2" fill="#2b3035"/>`, pk)}
<rect x="2" y="2" width="8" height="114" fill="#e9e3d8" stroke="#cfc6b6" stroke-width=".5"/><rect x="2" y="4" width="72" height="4" fill="${c.frame ? sf : "#7b838b"}"/><rect x="2" y="109" width="72" height="4" fill="${c.frame ? sf : "#7b838b"}"/>`;
  } else if (style.startsWith("sliding")) {
    // A sliding door does not swing: its panel runs left on a rail and the
    // opening shows behind it, daylight for the patio door, the room for the barn door.
    const glass = style === "sliding_glass";
    mdx = glass ? -28 : -30;
    const pane = (x) => `<rect x="${x}" y="8" width="32" height="101" fill="url(#${al})" stroke="#3e454c" stroke-width=".6"/>
<rect x="${x + 3.5}" y="11.5" width="25" height="94" fill="url(#${gw})" stroke="#4a5158" stroke-width=".4"/>
<path d="M${x + 7} 30 L${x + 17} 22 M${x + 7} 42 L${x + 24} 28" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`;
    const roller = (x) => `<rect x="${x - .9}" y="5" width="1.8" height="7" fill="#2b2f33"/><circle cx="${x}" cy="5" r="3" fill="#3a3f44" stroke="#1d2024" stroke-width=".5"/>`;
    const moving = glass
      ? `${pane(40)}<rect x="66" y="48" width="2.2" height="22" rx="1.1" fill="#2b3035"/>`
      : `${roller(20)}${roller(62)}<rect x="10" y="10" width="62" height="104" fill="url(#${wd})" stroke="#8a6440" stroke-width=".7"/>
${[1, 2, 3, 4, 5].map((i) => `<path d="M${(10 + i * 62 / 6).toFixed(1)} 10 V114" stroke="#9a7350" stroke-width=".6" opacity=".7"/>`).join("")}
<rect x="10" y="10" width="62" height="9" fill="#c09468" stroke="#8a6440" stroke-width=".5"/><rect x="10" y="105" width="62" height="9" fill="#c09468" stroke="#8a6440" stroke-width=".5"/>
<path d="M16 104 L66 20" stroke="#c09468" stroke-width="7"/><path d="M14 101 L63 19 M19 106 L68 22" stroke="#8a6440" stroke-width=".5"/>
<rect x="63" y="48" width="2.6" height="30" rx="1.2" fill="#2b2f33"/>`;
    leaf = `<rect x="10" y="8" width="62" height="104" fill="url(#${glass ? sk : dk})"/>
${glass ? `${pane(10)}<rect x="8" y="4" width="66" height="4" fill="#7b838b"/><rect x="8" y="109" width="66" height="4" fill="#7b838b"/>` : `<rect x="0" y="2" width="76" height="3" rx="1" fill="#2b2f33"/>`}
${move(mdx, 0, moving, cl)}`;
  } else {
    // A swinging door drawn flat, then turned in: every point of its face is
    // carried onto the leaf seen at an angle. An entrance door lets the
    // daylight in, an inside door shows the room.
    const { R, L } = leafOf(10, 62, 6, 106);
    const ext = style.startsWith("external");
    const lite = `stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"`;
    leaf = `<rect x="10" y="6" width="62" height="106" fill="url(#${ext ? sk : dk})"/>`
      + R(10, 6, 72, 112, ext ? `fill="url(#${ex})" stroke="#1d2226" stroke-width=".7"` : `fill="url(#${wd})" stroke="#8a6440" stroke-width=".7"`);
    if (style === "glass_top") {
      // The wooden door with its top panel glazed, the bottom one still wood.
      leaf += R(17, 16, 65, 54, `fill="url(#${gw})" stroke="#9a7350" stroke-width=".9"`) + L(22, 30, 34, 22, lite) + L(22, 42, 44, 26, lite)
        + R(17, 62, 65, 102, `fill="none" stroke="#9a7350" stroke-width=".9" opacity=".75"`) + R(62, 60, 66, 64, `fill="#c9ccd0" stroke="#8e949a" stroke-width=".5"`);
    } else if (style === "glass") {
      // An interior door: a wooden frame round one tall pane of satin glass, a lever.
      leaf += R(18, 14, 64, 104, `fill="url(#${gw})" stroke="#9a7350" stroke-width=".6"`) + L(24, 32, 40, 22, lite) + L(24, 48, 54, 28, lite)
        + R(57, 60.6, 66, 63.4, `fill="#c9ccd0" stroke="#8e949a" stroke-width=".4"`);
    } else if (ext) {
      // An entrance door in anthracite, seen from inside where the contact is:
      // a lever and its lock, the back of the letter box, maybe a frosted strip.
      if (style === "external_glass") leaf += R(24, 16, 38, 100, `fill="url(#${gw})" stroke="#15191c" stroke-width=".8"`)
        + [44, 72].map((y) => L(24, y, 38, y, `stroke="#15191c" stroke-width=".8"`)).join("");
      const lx = style === "external" ? 27 : 42;
      leaf += R(lx, 74, lx + 18, 82, `fill="#3d444b" stroke="#15191c" stroke-width=".5"`)
        + L(lx + 1.5, 76, lx + 16.5, 76, `stroke="#5d656d" stroke-width=".8"`)
        + R(62.5, 56, 65.5, 74, `fill="#c9ccd0" stroke="#8e949a" stroke-width=".4"`)
        + R(55, 59.4, 64.5, 62.4, `fill="#d5d9dd" stroke="#8e949a" stroke-width=".4"`)
        + R(63.3, 68, 64.7, 71.5, `fill="#5d656d"`);
    } else {
      // The wooden door: two panels and its knob.
      leaf += R(17, 16, 65, 54, `fill="none" stroke="#9a7350" stroke-width=".9" opacity=".75"`) + R(17, 62, 65, 102, `fill="none" stroke="#9a7350" stroke-width=".9" opacity=".75"`)
        + R(62, 60, 66, 64, `fill="#c9ccd0" stroke="#8e949a" stroke-width=".5"`);
    }
  }
  // Each model: its magnet, drawn at the shut position, then its body.
  const parts = {
    // Sonoff SNZB-04P: a tall body, its light at the top, a pairing slot.
    sonoff: [`<rect x="62" y="33" width="8" height="24" rx="2" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".5"/>`, `<rect x="74" y="26" width="14" height="38" rx="3" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".6"/>
<path d="M76 29 Q81 27.6 86 29" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<circle class="${open ? "nta-blinkfast" : ""}" cx="81" cy="33" r="1.2" fill="${open ? "#29b6f6" : "#cfd6dc"}"/>
<rect x="78.4" y="58" width="5.2" height="2" rx="1" fill="#d5dbe0"/>`],
    // Aqara: a slim stick and a small magnet, the light hidden under the shell.
    aqara: [`<rect x="63" y="38" width="6" height="14" rx="1.6" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".5"/>`, `<rect x="76" y="30" width="10" height="30" rx="2.4" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".6"/>
<path d="M77.6 32.4 Q81 31.4 84.4 32.4" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/>
<circle class="${open ? "nta-blinkfast" : ""}" cx="81" cy="35" r=".9" fill="${open ? "#29b6f6" : "#e3e7eb"}"/>`],
    // Philips Hue Secure: a softer, rounder body with its name on it.
    hue: [`<rect x="62" y="34" width="9" height="22" rx="4" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".5"/>`, `<rect x="73.5" y="25" width="15" height="40" rx="6.5" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".6"/>
<path d="M76 29 Q81 27 86 29" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<text x="81" y="58" font-size="4" font-weight="700" text-anchor="middle" fill="#b9c1c8" ${NT_FONT}>hue</text>
<circle class="${open ? "nta-blinkfast" : ""}" cx="81" cy="33" r="1" fill="${open ? "#29b6f6" : "#dfe4e8"}"/>`],
    // Third Reality 3RDS17BZ: a wide, short block with one big rounded corner,
    // a narrow magnet as tall as it, a short mark on each where they meet.
    thirdreality: [`<rect x="63" y="33" width="6" height="24" rx="1.2" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".5"/>
<path d="M67.6 42 V48" stroke="#c3cbd2" stroke-width=".7" stroke-linecap="round"/>`, `<path d="M74.5 33 H82 A7 7 0 0 1 89 40 V55.5 A1.5 1.5 0 0 1 87.5 57 H74.5 A1.5 1.5 0 0 1 73 55.5 V34.5 A1.5 1.5 0 0 1 74.5 33 Z" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".6"/>
<path d="M75 35 H81.5" stroke="#fff" stroke-width="1" stroke-linecap="round"/>
<path d="M74.8 42 V48" stroke="#c3cbd2" stroke-width=".7" stroke-linecap="round"/>`],
    // IKEA PARASOLL: a long slim stick, rounded at both ends, its light a
    // short slot near the top; the magnet a slimmer stick with the same slot.
    ikea: [`<rect x="62" y="27" width="8" height="36" rx="4" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".5"/>
<path d="M64.6 35 H67.4" stroke="#d5dbe0" stroke-width="1" stroke-linecap="round"/>`, `<rect x="75" y="25" width="12" height="42" rx="5.5" fill="url(#${bd})" stroke="#aeb8c1" stroke-width=".6"/>
<path class="${open ? "nta-blinkfast" : ""}" d="M78.6 34 H83.4" stroke="${open ? "#29b6f6" : "#b9c1c8"}" stroke-width="1.2" stroke-linecap="round"/>`],
}[c.model] || ["", ""];
  return `<defs>${ntV(wd, "#d8b48a", "#b48759")}${anth ? ntV(fr, "#5a626a", "#3a4148") : c.frame || c.window ? ntV(fr, "#ffffff", "#e3e7ea") : ntV(fr, "#fbf8f2", "#e8e1d4")}${ntV(bd, "#ffffff", "#dfe4e8")}
${ntV(ex, "#4d555d", "#2b3136")}${ntV(al, "#7d858d", "#5b636b")}<clipPath id="${cl}"><rect x="0" y="0" width="120" height="120"/></clipPath><clipPath id="${pk}"><rect x="10" y="0" width="110" height="120"/></clipPath><clipPath id="${gs}"><rect x="-40" y="0" width="112" height="120"/></clipPath><clipPath id="${gc}"><rect x="10" y="6" width="62" height="106"/></clipPath>
<linearGradient id="${sk}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8eefa"/><stop offset=".58" stop-color="#b5dcf0"/><stop offset=".59" stop-color="#93c47f"/><stop offset="1" stop-color="#6a9f58"/></linearGradient>
<linearGradient id="${dk}" x1="0" x2="1"><stop offset="0" stop-color="#1f252b"/><stop offset="1" stop-color="#3a434b"/></linearGradient>
<linearGradient id="${gw}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4ecf8"/><stop offset="1" stop-color="#8fc7e6"/></linearGradient></defs>
<g class="${c.vib ? "nta-vib" : ""}">${leaf}${c.cracked ? `<g stroke="#fff" stroke-width=".9" stroke-linecap="round" fill="none" opacity=".95"><path d="M36 46 L26 34 M36 46 L48 36 M36 46 L52 52 M36 46 L44 62 M36 46 L28 60 M36 46 L22 48"/><path d="M30 39 L34 37 M44 39 L46 43 M47 54 L44 57 M31 55 L27 53" stroke-width=".6"/></g><circle cx="36" cy="46" r="1.6" fill="#fff"/>` : ""}</g>
${c.vib ? [0, 1, 2].map((i) => `<path class="nta-beacon ntd${i + 1}" d="M${6 - i * 3} ${44 - i * 3} q-${2 + i} ${8 + i * 3} 0 ${16 + i * 6}" fill="none" stroke="#ef6c00" stroke-width="1.6" stroke-linecap="round"/>`).join("") : ""}
<rect x="72" y="${stripY}" width="18" height="${stripH}" fill="url(#${fr})" stroke="${anth ? "#22282d" : c.frame || c.window ? "#c5ccd2" : "#cfc6b6"}" stroke-width=".6"/>
<g${c.tamper ? ` transform="rotate(-24 81 26)"` : ""}>${mtilt ? (() => {
    const sc = (f) => `${n2(1 + (mtilt.sx - 1) * f)} ${n2(1 + (mtilt.sy - 1) * f)}`;
    return `<g transform="translate(${mtilt.cx} ${mtilt.y1})"><g transform="scale(${sc(F)})">${c.trans ? `<animateTransform attributeName="transform" type="scale" values="${sc(1 - F)};${sc(F)}" ${swing}/>` : ""}<g transform="translate(${-mtilt.cx} ${-mtilt.y1})">${parts[0]}</g></g></g>`;
  })() : move(mdx, mdy, parts[0], mclip)}${parts[1]}</g>
${c.tamper ? `<path d="M86 36 l5 -4 M88 42 l6 -1 M85 48 l5 3" stroke="#e53935" stroke-width="1.4" stroke-linecap="round"/>` : ""}
${open ? ntWaves(81, 46, "#ef6c00", 20) : ""}`;
}
// A vibration sensor stuck on a window sill or a washing machine (Aqara):
// shaken, it trembles and lines run out on both sides.
function ntDetVibration(c) {
  const sf = ntId(), bd = ntId(), sd = ntId();
  const lines = [0, 1, 2].map((i) => `<path class="nta-beacon ntd${i + 1}" d="M${30 - i * 6} ${46 - i * 3} q-${3 + i * 2} ${9 + i * 3} 0 ${18 + i * 6}" fill="none" stroke="#ef6c00" stroke-width="1.8" stroke-linecap="round"/><path class="nta-beacon ntd${i + 1}" d="M${90 + i * 6} ${46 - i * 3} q${3 + i * 2} ${9 + i * 3} 0 ${18 + i * 6}" fill="none" stroke="#ef6c00" stroke-width="1.8" stroke-linecap="round"/>`).join("");
  return `<defs>${ntV(sf, "#d2b38c", "#a98258")}${ntV(bd, "#ffffff", "#dde3e8")}${ntV(sd, "#c9d1d8", "#a3aeb8")}</defs>
<polygon points="0 84 120 84 120 112 0 112" fill="url(#${sf})"/><path d="M0 84 H120" stroke="#f0dcc0" stroke-width="1.2"/>
${[14, 38, 66, 92].map((x) => `<path d="M${x} 90 q8 3 16 0" stroke="#9a7350" stroke-width=".6" fill="none" opacity=".6"/>`).join("")}
${c.on ? `<g class="nt-run">${lines}</g>` : ""}
<g class="${c.on ? "nta-vib" : ""}">
${c.model === "tuya" ? `${ntFoot("32 86 90 86 92 83 34 83", .28)}
<rect x="34" y="66" width="56" height="18" rx="6" fill="url(#${sd})"/>
<rect x="32" y="64" width="56" height="20" rx="6" fill="url(#${bd})" stroke="#aab4bd" stroke-width=".6"/>
<path d="M38 67.4 Q60 65 82 67.4" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${detLed({ on: false, low: c.low }, 40, 75, 1.3)}
${c.on ? `<circle class="nta-blinkfast" cx="40" cy="75" r="1.5" fill="#29b6f6"/>` : ""}
<rect x="70" y="73" width="10" height="3" rx="1.5" fill="#d5dbe0"/>`
    : `${ntFoot("40 86 84 86 86 83 42 83", .28)}
<rect x="43" y="46" width="40" height="38" rx="9" fill="url(#${sd})"/>
<rect x="40" y="45" width="40" height="39" rx="9" fill="url(#${bd})" stroke="#aab4bd" stroke-width=".6"/>
<path d="M46 50 Q58 46.4 72 50" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<circle cx="70" cy="74" r="1.1" fill="#b5bec6"/>
${detLed({ on: false, low: c.low }, 50, 74, 1.4)}
${c.on ? `<circle class="nta-blinkfast" cx="50" cy="74" r="1.6" fill="#29b6f6"/>` : ""}`}</g>`;
}
// A glass break detector on the window frame. On alarm the pane cracks from
// the point of impact and the room glows red.
function ntDetGlass(c) {
  const gl = ntId(), fr = ntId(), bd = ntId(), rg = ntId();
  const ix = 46, iy = 54;
  const cracks = [[-34, -30], [-6, -44], [26, -34], [34, -4], [24, 34], [-10, 44], [-36, 18], [-38, -6]]
    .map(([dx, dy], i) => `<path d="M${ix} ${iy} l${(dx * .45).toFixed(1)} ${(dy * .45 + (i % 2 ? 3 : -3)).toFixed(1)} L${ix + dx} ${iy + dy}" fill="none" stroke="#ffffff" stroke-width="${i % 2 ? .8 : 1.1}" stroke-linecap="round"/>`).join("")
    + [[14, 1], [24, .8]].map(([r, w]) => `<path d="M${ix - r} ${iy} q${r * .3} ${-r * .9} ${r} ${-r} q${r * .8} ${r * .2} ${r} ${r} q${-r * .3} ${r * .9} ${-r} ${r} q${-r * .8} ${-r * .2} ${-r} ${-r} Z" fill="none" stroke="#ffffff" stroke-width="${w}" opacity=".85"/>`).join("");
  return `<defs><linearGradient id="${gl}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe9f7"/><stop offset=".55" stop-color="#9fd1ec"/><stop offset="1" stop-color="#7bbfe2"/></linearGradient>${ntV(fr, "#fbfbfb", "#dfe4e8")}${ntV(bd, "#ffffff", "#d9dfe4")}
<radialGradient id="${rg}" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#ff1744" stop-opacity=".35"/><stop offset="1" stop-color="#ff1744" stop-opacity="0"/></radialGradient></defs>
${c.on ? `<ellipse class="nta-blinkfast" cx="60" cy="58" rx="62" ry="60" fill="url(#${rg})"/>` : ""}
<rect x="10" y="4" width="84" height="106" rx="2" fill="url(#${fr})" stroke="#c2cad1" stroke-width=".7"/>
<rect x="17" y="11" width="70" height="92" fill="url(#${gl})" stroke="#b0bcc6" stroke-width=".6"/>
<path d="M24 22 L40 16 M24 34 L56 20" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>
${c.on ? `<g>${cracks}</g><g class="nt-run">${[[30, 98, 1], [52, 100, 3], [66, 98, 5]].map(([x, y, d]) => `<path class="nta-fall ntd${d}" d="M${x} ${y - 30} l3 -2 l1 4 Z" fill="#e1f5fe" stroke="#90caf9" stroke-width=".4"/>`).join("")}</g>` : ""}
${c.model === "ajax" ? `<rect x="96" y="20" width="18" height="30" rx="4" fill="url(#${bd})" stroke="#aab4bd" stroke-width=".7"/>
${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${99.5 + (i % 3) * 4}" y="${25 + Math.floor(i / 3) * 3}" width="2.6" height="1.2" rx=".6" fill="#9aa6b0"/>`).join("")}
${detLed(c, 105, 44, 1.3)}`
    : `<circle cx="104" cy="34" r="11" fill="url(#${bd})" stroke="#aab4bd" stroke-width=".7"/>
<circle cx="104" cy="34" r="7" fill="none" stroke="#d3d9df" stroke-width=".8"/>
${[0, 1, 2, 3, 4].map((i) => `<circle cx="${101 + (i % 3) * 3}" cy="${32 + Math.floor(i / 3) * 3.4}" r=".7" fill="#9aa6b0"/>`).join("")}
${detLed(c, 104, 42.6, 1.3)}`}
${c.on ? ntWaves(104, 34, "#e53935", 18) : ""}`;
}
// The shadow under a speaker, following its foot: an ellipse under a round
// one, the footprint of a box seen in three-quarter view.
const spkFootShadow = (cx, cy, rx, ry, op = .26) => { const id = ntId(); return `<filter id="${id}" x="-30%" y="-150%" width="160%" height="400%"><feGaussianBlur stdDeviation="1.1"/></filter><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${op}" filter="url(#${id})"/>`; };
const spkColShadow = (cx, rx, yb, ry) => spkFootShadow(cx + 1, +(yb + .8).toFixed(2), rx + 2, +(ry + 1).toFixed(2));
const spkBoxShadow = (x0, y1, w, d, op = .3) => ntFoot(`${x0 - .5} ${y1 + .8} ${x0 + w + .5} ${y1 + .8} ${x0 + w + d + 1.5} ${y1 - d + .8} ${x0 + d - .5} ${y1 - d}`, op);
// Musical notes rising while a speaker plays.
const spkNotes = (x, y) => `<g class="nt-run">${[["\u266a", 0, 0, 10], ["\u266b", 15, 7, 11], ["\u266a", -14, 10, 9]].map(([n, dx, dy, fs], i) => `<text class="nta-rise ntd${i * 2 + 1}" x="${x + dx}" y="${y + dy}" font-size="${fs}" fill="var(--primary-color, #03a9f4)" ${NT_FONT}>${n}</text>`).join("")}</g>`;
const spkMute = (x, y) => `<g><circle cx="${x + 6}" cy="${y}" r="7" fill="#fff" stroke="#cfd6dc" stroke-width=".6"/><path d="M${x + 1.4} ${y - 2} h2.4 l3.4 -2.6 v9.2 l-3.4 -2.6 h-2.4 Z" fill="#5d6773"/><path d="M${x + 8.6} ${y - 1.8} l3.6 3.6 M${x + 12.2} ${y - 1.8} l-3.6 3.6" stroke="#e53935" stroke-width="1.3" stroke-linecap="round"/></g>`;
const spkPause = (x, y, col = "#fff") => `<rect x="${x - 4.4}" y="${y - 5}" width="3.2" height="10" rx="1" fill="${col}" opacity=".9"/><rect x="${x + 1.2}" y="${y - 5}" width="3.2" height="10" rx="1" fill="${col}" opacity=".9"/>`;
// The colours each speaker comes in, the first one its own when none is set:
// [highlight, body, shade, top, detail]. A colour a model is not sold in
// falls back to its first.
const SPK_COLORS = ["white", "black", "silver", "yellow", "orange", "blue"];
const SPK_PALETTES = {
  homepod: { black: ["#5b636c", "#3c434a", "#1f2328", "#2c3238", "#15181b"], white: ["#fbfaf7", "#e7e5e0", "#c3c1bb", "#dcdad5", "#f4f3f0"] },
  mini: { black: ["#6a737c", "#3c434a", "#1c2024", "#2c3238", "#15181b"], white: ["#fbfaf7", "#e4e2dd", "#bdbbb5", "#d8d6d1", "#f1f0ec"],
    yellow: ["#fff2a8", "#f2d14b", "#c9a52a", "#e3c13d", "#fae58a"], orange: ["#ffc79a", "#ef8f45", "#c4692a", "#e07f38", "#f9b077"],
    blue: ["#9fc0de", "#4f7ca6", "#2f557a", "#45719a", "#7ea3c6"] },
  sonos: { black: ["#4a5058", "#2a2e33", "#16191c", "#1f2226", "#0b0d0f"], white: ["#ffffff", "#ecebe8", "#c8c7c3", "#f6f5f2", "#b9b8b3"] },
  bose500: { silver: ["#f1f3f5", "#cfd3d7", "#9aa1a8", "#e3e6e9", "#8e959c"], black: ["#565b61", "#2e3236", "#17191c", "#3a3e43", "#0d0f11"] },
  boseultra: { black: ["#4a4e54", "#2a2d31", "#141619", "#1f2226", "#5d646b"], sand: ["#f1ebe1", "#d9cfc0", "#b3a794", "#e6ded2", "#8c8272"] },
  echo: { black: ["#6f7983", "#3a4249", "#1a1e22", "#2a2f34", "#5d6670"], white: ["#ffffff", "#e4e5e3", "#b9bbb8", "#dfe1df", "#9a9d9a"],
    blue: ["#86a6bf", "#41637f", "#213d53", "#2d4a62", "#5b7c96"] },
  wave: { black: ["#5e636a", "#3a3e44", "#1f2226", "#4a4f55", "#15171a"], silver: ["#eef0f2", "#c9cdd1", "#959ca3", "#dfe2e5", "#6f767d"] },
  focal: { white: ["#ffffff", "#eef0f1", "#cfd4d8", "#f7f8f9", "#aab1b7"], black: ["#4a4f55", "#2a2d31", "#141619", "#3a3e43", "#0c0d0f"] },
  wiim: { black: ["#5f6469", "#45494e", "#2c2f33", "#6e7379", "#1b1d20"], silver: ["#e3e5e7", "#c3c7cb", "#8f959b", "#eef0f1", "#6d7379"] },
  clock: { silver: ["#b8b8b6", "#a3a3a1", "#7f7f7d", "#c6c6c4", "#5d5d5b"], blue: ["#5f7590", "#465b75", "#2e3e52", "#6d83a0", "#1f2b3a"] },
  denon: { black: ["#3a3f45", "#202327", "#0f1113", "#2a2e33", "#4d545b"], silver: ["#e9ebed", "#c7ccd0", "#959ca3", "#dadde0", "#7b8288"] },
  flex: { black: ["#4b4f55", "#2b2e32", "#151719", "#36393e", "#0f1012"], white: ["#f6f4ee", "#dedbd2", "#b5b1a6", "#ebe8e0", "#8f8b80"],
    blue: ["#8fb1d1", "#4a72a0", "#2b4b71", "#5a82ae", "#1e3550"] },
};
function spkPal(model, color) {
  const set = SPK_PALETTES[model];
  return set[color] || set[Object.keys(set)[0]];
}
// The colour a speaker is drawn in: speaker_color, else its name, else the
// card's illustration_color.
// The second media player of a speaker (HACF #214), or null: its play state
// and, while it plays or is paused, its track, station and picture. The
// main entity keeps its source, sound mode and volume.
const SPK_TRACK_ATTRS = ["media_title", "media_artist", "media_album_name", "media_channel", "media_content_type", "media_content_id", "app_name", "entity_picture"];
function speakerMediaOf(hass, cfg) {
  const id = cfg && cfg.media_entity;
  if (!id || id === cfg.state_entity || domainOf(id) !== "media_player") return null;
  const m = stateObj(hass, id);
  if (!m) return null;
  const raw = String(m.state).toLowerCase();
  const playing = raw === "playing" || raw === "buffering", paused = raw === "paused";
  const track = {};
  if (playing || paused) {
    for (const k of SPK_TRACK_ATTRS) if (m.attributes && m.attributes[k] !== undefined && m.attributes[k] !== null && m.attributes[k] !== "") track[k] = m.attributes[k];
  }
  return { playing, paused, track };
}
function speakerColorOf(cfg, st) {
  if (SPK_COLORS.includes(cfg.speaker_color)) return cfg.speaker_color;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  const words = [["white", /white|blanc|weiss|blanco|bianco|wit|vit|hvit|arctic|stone/], ["black", /black|noir|midnight|minuit|schwarz|negro|nero|zwart|svart|graphite|space.?gr[ae]y/],
    ["silver", /silver|argent|platin|silber/], ["yellow", /yellow|jaune|gelb|amarillo|giallo/], ["orange", /orange/], ["blue", /blue|bleu|blau|azul|blu([^a-z]|$)/]];
  const hit = words.find(([, re]) => re.test(hay));
  if (hit) return hit[0];
  if (cfg.illustration_color === "white") return "white";
  if (cfg.illustration_color === "black") return "black";
  if (cfg.illustration_color === "grey") return "silver";
  return "";
}
// A body lit from the left, as the round speakers are.
const spkSide = (id, p) => `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${p[2]}"/><stop offset=".22" stop-color="${p[1]}"/><stop offset=".36" stop-color="${p[0]}"/><stop offset=".72" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient>`;
// The bottom of a body falling into shade.
const spkFoot = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>`;
// Apple's knit, in fine rows.
const spkKnit = (id, col) => `<pattern id="${id}" width="2.2" height="1.7" patternUnits="userSpaceOnUse"><path d="M0 .85 Q.55 .35 1.1 .85 T2.2 .85" fill="none" stroke="${col}" stroke-width=".5" opacity=".55"/></pattern>`;
// A perforated grille.
const spkHoles = (id, col, step = 1.9, r = .48) => `<pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="${step / 2}" cy="${step / 2}" r="${r}" fill="${col}"/></pattern>`;
// The Siri swirl on top of a HomePod while it plays, its glass dark at rest.
const spkSwirl = (c, cx, cy, rx, ry, r, gl, rest) => (c.on
  ? `<ellipse class="nta-glow" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${r})" filter="url(#${gl})"/><ellipse class="nta-shimmer" cx="${cx}" cy="${cy}" rx="${rx * .62}" ry="${ry * .62}" fill="url(#${r})"/>`
  : `<ellipse cx="${cx}" cy="${cy}" rx="${rx * .62}" ry="${ry * .62}" fill="${c.st === "paused" ? "#8f98a2" : rest}" opacity=".9"/>`);
const spkLed = (c, x, y, r = 1.1, col = "#ffffff") => `<circle class="${c.on ? "nta-glow" : ""}" cx="${x}" cy="${y}" r="${r}" fill="${c.on ? col : c.st === "paused" ? "#ffb300" : "#5d6773"}"/>`;
const spkLogo = (x, y, col, size = 4.2, word = "BOSE") => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" letter-spacing=".5" fill="${col}" ${NT_FONT}>${word}</text>`;

// A HomePod: a column of knit with rounded shoulders, the glass on top lit
// with the Siri swirl while it plays.
function ntSpkSmart(c) {
  const p = spkPal("homepod", c.color);
  const b = ntId(), k = ntId(), sh = ntId(), r = ntId(), gl = ntId(), tp = ntId();
  const light = c.color === "white";
  const body = "M35 47 C35 39.6 45 36 60 36 C75 36 85 39.6 85 47 V96 Q85 111 70 111 H50 Q35 111 35 96 Z";
  return `<defs>${spkSide(b, p)}${spkKnit(k, light ? "#bdbab4" : "#0c0e10")}${spkFoot(sh)}${spkGlowDefs(r, gl)}
<radialGradient id="${tp}" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${p[4]}"/><stop offset="1" stop-color="${p[3]}"/></radialGradient></defs>
${spkNotes(66, 4)}${ntWaves(60, 70, "var(--primary-color, #03a9f4)", 33)}
${spkFootShadow(60, 111.2, 21, 2.6)}
<path d="${body}" fill="url(#${b})"/><path d="${body}" fill="url(#${k})"/><path d="${body}" fill="url(#${sh})"/>
<path d="M39 46 Q40 40.6 47 39" fill="none" stroke="#fff" stroke-width="1.6" opacity="${light ? .9 : .25}" stroke-linecap="round"/>
<path d="M41 50 V96" stroke="#fff" stroke-width="2.6" opacity="${light ? .45 : .12}" stroke-linecap="round"/>
<ellipse cx="60" cy="40" rx="17" ry="3.2" fill="${p[2]}" opacity=".55"/>
<ellipse cx="60" cy="39.8" rx="15.4" ry="2.7" fill="url(#${tp})"/>
${spkSwirl(c, 60, 39.8, 10.4, 1.9, r, gl, light ? "#cfccc6" : "#0f1113")}
${c.st === "paused" ? spkPause(60, 72, light ? "#7d7a74" : "#fff") : ""}${c.muted ? spkMute(66, 100) : ""}`;
}
// A HomePod mini: a ball of knit cut flat on top, the touch glass lit while
// it plays, in its five colours.
function ntSpkMini(c) {
  const p = spkPal("mini", c.color);
  const b = ntId(), k = ntId(), r = ntId(), gl = ntId(), tp = ntId();
  const light = c.color && c.color !== "black";
  const ball = "M42.6 54 A30 30 0 0 0 42.8 103 H77.2 A30 30 0 0 0 77.4 54 Z";
  return `<defs><radialGradient id="${b}" cx=".34" cy=".3" r=".85"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></radialGradient>
${spkKnit(k, light ? "#000" : "#0c0e10")}${spkGlowDefs(r, gl)}
<radialGradient id="${tp}" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${p[4]}"/><stop offset="1" stop-color="${p[3]}"/></radialGradient></defs>
${spkNotes(64, 18)}${ntWaves(60, 78, "var(--primary-color, #03a9f4)", 36)}
${spkFootShadow(60, 104, 18, 2.6)}
<ellipse cx="60" cy="103.4" rx="15.6" ry="2.2" fill="${p[2]}"/><ellipse cx="60" cy="103.8" rx="11" ry="1.4" fill="#000" opacity=".35"/>
<path d="${ball}" fill="url(#${b})"/><path d="${ball}" fill="url(#${k})" opacity="${light ? .35 : 1}"/>
<path d="M36 72 Q37 60 46 56" fill="none" stroke="#fff" stroke-width="2.2" opacity="${light ? .55 : .2}" stroke-linecap="round"/>
<ellipse cx="60" cy="54.2" rx="17.6" ry="4.2" fill="${p[2]}"/>
<ellipse cx="60" cy="53.8" rx="15.6" ry="3.5" fill="url(#${tp})"/>
${spkSwirl(c, 60, 53.8, 10, 2.2, r, gl, light ? p[2] : "#0f1113")}
${c.st === "paused" ? spkPause(60, 80, light ? "#00000080" : "#fff") : ""}${c.muted ? spkMute(70, 102) : ""}`;
}
// The touch controls on top of a Sonos: play, the volume either side, its light.
const sonosTop = (c, cx, cy, s, col) => `<g transform="translate(${cx} ${cy}) scale(${s} ${s * .36})" opacity=".85">
${c.on ? `<rect x="-2.2" y="-2.6" width="1.5" height="5.2" fill="${col}"/><rect x=".7" y="-2.6" width="1.5" height="5.2" fill="${col}"/>` : `<path d="M-1.6 -2.8 L2.6 0 L-1.6 2.8 Z" fill="${col}"/>`}
<path d="M-13 0 h5 M8 0 h5 M10.5 -2.5 v5" stroke="${col}" stroke-width="1.4"/></g>`;
// A Sonos One: a squarish column, its grille wrapping round, the controls on top.
function ntSpkOne(c) {
  const p = spkPal("sonos", c.color);
  const f = ntId(), h = ntId(), sh = ntId();
  const light = c.color === "white";
  return `<defs>${spkSide(f, p)}${spkHoles(h, light ? "#a9a8a3" : "#08090a")}${spkFoot(sh)}</defs>
${spkNotes(62, 2)}${ntWaves(60, 68, "var(--primary-color, #03a9f4)", 32)}
${spkFootShadow(60, 110.6, 24, 2.6)}
<path d="M35 44 Q35 33 46 33 H74 Q85 33 85 44 V100 Q85 110 75 110 H45 Q35 110 35 100 Z" fill="url(#${f})"/>
<path d="M37 47 Q37 40 44 40 H76 Q83 40 83 47 V99 Q83 107 76 107 H44 Q37 107 37 99 Z" fill="url(#${h})"/>
<path d="M35 44 Q35 33 46 33 H74 Q85 33 85 44 V100 Q85 110 75 110 H45 Q35 110 35 100 Z" fill="url(#${sh})"/>
<path d="M37 42 Q38 35 46 35 H74 Q82 35 83 42 Q60 44.6 37 42 Z" fill="${p[3]}"/>
${sonosTop(c, 60, 38.4, .9, light ? "#8f8e89" : "#c7ccd1")}${spkLed(c, 77, 37.6, .8)}
<path d="M39 50 V98" stroke="#fff" stroke-width="2" opacity="${light ? .6 : .1}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(60, 74, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(66, 100) : ""}`;
}
// A Sonos Era 100: taller and softer than the One, its top sloping to a
// groove for the volume.
function ntSpkEra100(c) {
  const p = spkPal("sonos", c.color);
  const f = ntId(), h = ntId(), sh = ntId();
  const light = c.color === "white";
  const body = "M37 44 Q37 26 60 26 Q83 26 83 44 V96 Q83 111 68 111 H52 Q37 111 37 96 Z";
  return `<defs>${spkSide(f, p)}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.7, .44)}${spkFoot(sh)}</defs>
${spkNotes(64, -2)}${ntWaves(60, 68, "var(--primary-color, #03a9f4)", 31)}
${spkFootShadow(60, 111.4, 21, 2.6)}
<path d="${body}" fill="url(#${f})"/>
<path d="M39 46 Q39 34 60 34 Q81 34 81 46 V95 Q81 108 67 108 H53 Q39 108 39 95 Z" fill="url(#${h})"/>
<path d="${body}" fill="url(#${sh})"/>
<path d="M39.6 36 Q42 27.6 60 27.6 Q78 27.6 80.4 36 Q60 39 39.6 36 Z" fill="${p[3]}"/>
<path d="M50 32.6 Q60 34 70 32.6" fill="none" stroke="${light ? "#bdbcb7" : "#0b0d0f"}" stroke-width="1.6" stroke-linecap="round"/>
${sonosTop(c, 60, 30.4, .62, light ? "#8f8e89" : "#c7ccd1")}${spkLed(c, 75, 31.6, .8)}
<path d="M41 48 V96" stroke="#fff" stroke-width="2" opacity="${light ? .6 : .1}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(60, 74, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(66, 101) : ""}`;
}
// A Sonos Era 300: the hourglass, wide at the top and the foot and drawn in at
// the waist, its grille all over.
function ntSpkEra300(c) {
  const p = spkPal("sonos", c.color);
  const f = ntId(), h = ntId(), sh = ntId();
  const light = c.color === "white";
  const body = "M22 50 C22 41 29 38 37 38 H83 C91 38 98 41 98 50 C98 62 87 68 87 78 C87 88 97 94 97 102 C97 109 91 111 84 111 H36 C29 111 23 109 23 102 C23 94 33 88 33 78 C33 68 22 62 22 50 Z";
  const grille = "M25 51 C25 44 31 42.6 37 42.6 H83 C89 42.6 95 44 95 51 C95 62 84.4 68 84.4 78 C84.4 88 94 94 94 101 C94 106 89 108 84 108 H36 C31 108 26 106 26 101 C26 94 35.6 88 35.6 78 C35.6 68 25 62 25 51 Z";
  return `<defs>${spkSide(f, p)}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.7, .44)}${spkFoot(sh)}</defs>
${spkNotes(64, 10)}${ntWaves(60, 76, "var(--primary-color, #03a9f4)", 44)}
${spkFootShadow(60, 111.4, 34, 2.6)}
<path d="${body}" fill="url(#${f})"/><path d="${grille}" fill="url(#${h})"/><path d="${body}" fill="url(#${sh})"/>
<path d="M25 44 Q30 38.6 40 38.6 H80 Q90 38.6 95 44 Q60 47 25 44 Z" fill="${p[3]}"/>
${sonosTop(c, 60, 42.2, .8, light ? "#8f8e89" : "#c7ccd1")}${spkLed(c, 82, 41.6, .8)}
<path d="M29 52 Q30 62 37 70" fill="none" stroke="#fff" stroke-width="2" opacity="${light ? .6 : .12}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(60, 76, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(84, 100) : ""}`;
}
// A Sonos Move: a tall oval on its charging base, the handle cut into its back.
function ntSpkMove(c) {
  const p = spkPal("sonos", c.color);
  const f = ntId(), h = ntId(), bs = ntId(), sh = ntId();
  const light = c.color === "white";
  const body = "M37 36 Q37 17 60 17 Q83 17 83 36 V95 Q83 108 60 108 Q37 108 37 95 Z";
  return `<defs>${spkSide(f, p)}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.8, .46)}${ntV(bs, light ? "#e2e1dd" : "#3a4047", light ? "#b3b2ad" : "#16191d")}${spkFoot(sh)}</defs>
${spkNotes(62, -6)}${ntWaves(60, 64, "var(--primary-color, #03a9f4)", 32)}
${spkFootShadow(60, 113.8, 26, 2.4)}
<path d="M39 105 H81 L85 111 Q85 113.6 81 113.6 H39 Q35 113.6 35 111 Z" fill="url(#${bs})"/>
<path d="${body}" fill="url(#${f})"/>
<path d="M39 40 Q39 32 47 32 H73 Q81 32 81 40 V94 Q81 105 60 105 Q39 105 39 94 Z" fill="url(#${h})"/>
<path d="${body}" fill="url(#${sh})"/>
<path d="M47 21.6 Q60 16 73 21.6 Q71 26.6 60 26 Q49 26.6 47 21.6 Z" fill="${light ? "#c9c8c3" : "#0b0d0f"}"/>
${sonosTop(c, 60, 29, .7, light ? "#8f8e89" : "#c7ccd1")}${spkLed(c, 60, 101, 1)}
<path d="M41 42 V94" stroke="#fff" stroke-width="2" opacity="${light ? .6 : .1}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(60, 66, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(70, 22) : ""}`;
}
// The television and the low cabinet a soundbar sits on.
function spkTvCabinet(tv, sc, cb, ct) {
  return `${ntPatch(60, 30, 66, 46, "#e9edf0")}
<rect x="10" y="-2" width="100" height="58" rx="2.6" fill="url(#${tv})"/>
<rect x="13" y="1" width="94" height="52" rx="1.2" fill="url(#${sc})"/>
<path d="M13 1 L54 1 L30 53 L13 53 Z" fill="#fff" opacity=".05"/>
${spkNotes(60, 40)}
${ntWaves(60, 78, "var(--primary-color, #03a9f4)", 54)}
${spkBoxShadow(6, 118, 96, 11)}
${ntRoundBox(6, 94, 96, 24, 11, 2, `url(#${cb})`, "#5d4430", `url(#${ct})`)}
<path d="M54 96 V116" stroke="#5d4430" stroke-width=".8"/><circle cx="50" cy="106" r="1.1" fill="#e0d2bf"/><circle cx="58" cy="106" r="1.1" fill="#e0d2bf"/>`;
}
const spkTvDefs = (tv, sc, cb, ct) => `${ntV(tv, "#2b3036", "#121518")}${ntV(cb, "#a98a66", "#7a5f42")}${ntV(ct, "#c9ab84", "#a98a66")}
<linearGradient id="${sc}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a5878"/><stop offset=".6" stop-color="#1d3047"/><stop offset="1" stop-color="#0f1c2b"/></linearGradient>`;
// A soundbar (Sonos Arc, Beam) on a low cabinet under the television: a long
// rounded bar, perforated all along, its light on top.
function ntSpkBar(c) {
  const p = spkPal("sonos", c.color);
  const b = ntId(), tv = ntId(), cb = ntId(), ct = ntId(), sc = ntId(), h = ntId(), sd = ntId();
  const light = c.color === "white";
  return `<defs>${spkTvDefs(tv, sc, cb, ct)}${ntV(b, p[0], p[2])}${ntV(sd, p[2], p[4])}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.6, .42)}</defs>
${spkTvCabinet(tv, sc, cb, ct)}
<g transform="translate(3 7)">${spkBoxShadow(10, 84, 92, 5, .32)}
${ntRoundBox(10, 71, 92, 13, 5, 6, `url(#${b})`, `url(#${sd})`, p[3])}
<path d="M14 74.4 H98 Q100.6 74.4 100.6 78 Q100.6 82 96 82 H16 Q11.4 82 11.4 78 Q11.4 74.4 14 74.4 Z" fill="url(#${h})"/>
${spkLed(c, 58, 68.6, .8)}</g>
${c.st === "paused" ? spkPause(60, 28) : ""}${c.muted ? spkMute(92, 62) : ""}`;
}
// A Bose Smart Soundbar on the same cabinet and seen like it: a slim bar
// wrapped in its metal grille, the glass on top with its light bar.
function ntSpkBoseBar(c) {
  const p = spkPal("bose500", c.color === "white" ? "silver" : c.color);
  const b = ntId(), tv = ntId(), cb = ntId(), ct = ntId(), sc = ntId(), h = ntId(), g = ntId(), gl = ntId(), sd = ntId();
  const light = c.color === "white" || c.color === "silver";
  return `<defs>${spkTvDefs(tv, sc, cb, ct)}${ntV(b, p[0], p[2])}${ntV(sd, p[2], p[4])}${spkHoles(h, light ? "#7d848b" : "#050607", 1.3, .36)}${ntBlur(g, 1.2)}
<linearGradient id="${gl}" x1="0" x2="1"><stop offset="0" stop-color="#0b0d0f"/><stop offset=".3" stop-color="#3a3f45"/><stop offset=".42" stop-color="#0b0d0f"/><stop offset="1" stop-color="#16191c"/></linearGradient></defs>
${spkTvCabinet(tv, sc, cb, ct)}
<g transform="translate(2 8)">${spkBoxShadow(12, 83, 90, 4, .32)}
${ntRoundBox(12, 73, 90, 10, 4, 2.4, `url(#${b})`, `url(#${sd})`, `url(#${gl})`)}
<path d="M12 74.6 H102 V80.6 Q102 83 99.6 83 H14.4 Q12 83 12 80.6 Z" fill="url(#${h})"/>
${c.on ? `<path class="nta-glow" d="M52 71 H68" stroke="#fff" stroke-width="1.2" stroke-linecap="round" filter="url(#${g})"/><path d="M53 71 H67" stroke="#fff" stroke-width=".6" stroke-linecap="round"/>` : ""}
${spkLogo(57, 81, light ? "#5d646b" : "#9aa1a8", 2.8)}</g>
${c.st === "paused" ? spkPause(60, 28) : ""}${c.muted ? spkMute(92, 62) : ""}`;
}
// A Bose Wave SoundTouch in three-quarter view: the wide unit, its grilles
// either side of the black glass with the display and the CD slot, on its
// pedestal.
function ntSpkWave(c) {
  const p = spkPal("wave", c.color);
  const b = ntId(), tp = ntId(), h = ntId(), gl = ntId(), ped = ntId(), sd = ntId(), pt = ntId();
  const light = c.color === "silver" || c.color === "white";
  const lit = c.on || c.st === "paused" || c.st === "idle";
  return `<defs>${ntV(b, p[1], p[2])}${ntV(tp, p[0], p[1])}${ntV(ped, p[1], p[2])}${ntV(pt, p[0], p[3])}${ntV(sd, p[2], p[4])}${ntV(gl, "#1d2228", "#06080a")}
<pattern id="${h}" width="1.4" height="1.2" patternUnits="userSpaceOnUse"><rect width="1" height=".6" fill="${light ? "#5d646b" : "#0b0c0e"}"/></pattern></defs>
${spkNotes(60, 30)}${ntWaves(60, 82, "var(--primary-color, #03a9f4)", 46)}
${spkBoxShadow(12, 104, 90, 7)}
${ntRoundBox(12, 94, 90, 10, 7, 2, `url(#${ped})`, `url(#${sd})`, `url(#${pt})`)}
<rect x="36" y="97.4" width="40" height="3.2" rx="1.6" fill="#0b0c0e"/>
<path d="M54.6 99.4 Q56 98.2 57.4 99.4 M55.2 99.9 Q56 99.2 56.8 99.9" fill="none" stroke="#e3e6e9" stroke-width=".35" stroke-linecap="round"/><circle cx="56" cy="100.3" r=".3" fill="#e3e6e9"/>
${ntRoundBox(15, 66, 84, 27, 6, 3, `url(#${b})`, `url(#${sd})`, `url(#${tp})`)}
<rect x="18" y="68.6" width="23" height="22" rx="2" fill="url(#${h})"/><rect x="73" y="68.6" width="23" height="22" rx="2" fill="url(#${h})"/>
<rect x="41.6" y="66.6" width="30.8" height="26" rx="1.4" fill="url(#${gl})"/>
<path d="M42.2 67.2 L57 67.2 L50 92.4 L42.2 92.4 Z" fill="#fff" opacity=".05"/>
${lit ? `<text x="57" y="74.8" text-anchor="middle" font-size="5" fill="#7fd3ff" ${NT_FONT}${c.on ? ` class="nta-glow"` : ""}>${c.on ? "\u25b6 \u266a" : c.st === "paused" ? "II" : "12:00"}</text>
<text x="57" y="78.8" text-anchor="middle" font-size="2.4" letter-spacing=".5" fill="#7fd3ff" ${NT_FONT}>SOUNDTOUCH</text>` : ""}
<rect x="45" y="82.2" width="24" height="1.2" rx=".6" fill="#000" stroke="#3a3e44" stroke-width=".3"/>
${spkLogo(57, 89.2, "#e3e6e9", 3.2)}
${c.muted ? spkMute(96, 54) : ""}`;
}
// A Bose Home Speaker 500: an oval column of aluminium, smooth above and
// perforated below, its top perforated too, the screen in a black panel
// with the logo under it.
function ntSpkBose500(c) {
  const p = spkPal("bose500", c.color === "black" ? "black" : "silver");
  const f = ntId(), h = ntId(), sh = ntId(), art = ntId(), g = ntId(), gl = ntId();
  const light = c.color !== "black";
  const body = spkColumn(60, 27, 46, 104.6, 5.4);
  const low = "M33 83 A27 5.4 0 0 0 87 83 V104.6 A27 5.4 0 0 1 33 104.6 Z";
  return `<defs>${spkSide(f, p)}${spkHoles(h, light ? "#6f767d" : "#050607", 1.3, .36)}${spkFoot(sh)}${ntBlur(g, 1.2)}${ntV(gl, "#1e2226", "#050607")}
<linearGradient id="${art}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4dd0e1"/><stop offset=".55" stop-color="#26a6c9"/><stop offset="1" stop-color="#1565c0"/></linearGradient></defs>
${spkNotes(66, 6)}${ntWaves(60, 76, "var(--primary-color, #03a9f4)", 34)}
${spkColShadow(60, 27, 104.6, 5.4)}
<path d="${body}" fill="url(#${f})"/>
<path d="${low}" fill="${p[2]}" opacity=".3"/><path d="${low}" fill="url(#${h})"/>
<path d="${body}" fill="url(#${sh})"/>
<ellipse cx="60" cy="46" rx="27" ry="5.4" fill="${p[2]}"/><ellipse cx="60" cy="45.8" rx="25.8" ry="4.8" fill="${p[3]}"/><ellipse cx="60" cy="45.8" rx="25.8" ry="4.8" fill="url(#${h})" opacity=".7"/>
${[48, 54, 60, 66, 72].map((x) => `<circle cx="${x}" cy="${(45.8 + 4.8 * Math.sqrt(1 - ((x - 60) / 25.8) ** 2) - 1.2).toFixed(2)}" r=".5" fill="${light ? "#5d646b" : "#9aa1a8"}"/>`).join("")}
<rect x="48.4" y="54" width="23.2" height="34" rx="2.4" fill="url(#${gl})" stroke="${light ? "#8e959c" : "#000"}" stroke-width=".4"/>
<rect x="50.4" y="56" width="19.2" height="23" rx="1" fill="#020304"/>
${c.on ? `<rect x="52.4" y="57.6" width="15.2" height="12.4" rx=".6" fill="url(#${art})"/><circle cx="60" cy="63.8" r="3" fill="#0d47a1" opacity=".6"/><path d="M54 73 h12 M55.6 75.6 h8.8" stroke="#cfd8dc" stroke-width=".7"/>`
    : c.st === "paused" ? `<rect x="52.4" y="57.6" width="15.2" height="12.4" rx=".6" fill="url(#${art})" opacity=".45"/>${spkPause(60, 63.8)}<path d="M54 73 h12" stroke="#8f98a2" stroke-width=".7"/>`
    : c.st === "idle" ? `<text x="60" y="69.6" text-anchor="middle" font-size="5" fill="#cfd8dc" ${NT_FONT}>12:00</text>` : ""}
${spkLogo(60, 84.4, "#c9ced3", 3)}
${c.on ? `<path class="nta-glow" d="M50 50.4 Q60 51.4 70 50.4" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" filter="url(#${g})"/><path d="M51 50.4 Q60 51.2 69 50.4" fill="none" stroke="#fff" stroke-width=".6" stroke-linecap="round"/>` : ""}
<path d="M37 54 V101" stroke="#fff" stroke-width="2.2" opacity="${light ? .55 : .1}" stroke-linecap="round"/>
${c.muted ? spkMute(72, 100) : ""}`;
}
// A Bose SoundLink Flex: a soft pill perforated all over its front, the
// logo at the top, the buttons on its top edge and the loop at its side.
function ntSpkFlex(c) {
  const p = spkPal("flex", c.color);
  const b = ntId(), h = ntId(), sh = ntId();
  const light = c.color === "white";
  const body = "M31 62 H89 Q106 62 106 79 V87 Q106 104 89 104 H31 Q14 104 14 87 V79 Q14 62 31 62 Z";
  const face = "M31 65 H89 Q103 65 103 79 V87 Q103 101 89 101 H31 Q17 101 17 87 V79 Q17 65 31 65 Z";
  return `<defs>${ntV(b, p[0], p[2])}${spkHoles(h, light ? "#8f8b80" : "#050607", 1.35, .42)}${spkFoot(sh)}
</defs>
${spkNotes(64, 26)}${ntWaves(60, 84, "var(--primary-color, #03a9f4)", 52)}
${spkFootShadow(60, 104.4, 40, 2.6)}
<path d="M104 77 Q113 77 113 82.4 V88.6 Q113 94 104 94" fill="none" stroke="${p[4]}" stroke-width="3.4" stroke-linecap="round"/>
${[-10, -5, 0, 5, 10].map((dx, i) => `<rect x="${60 + dx - 1.8}" y="60.8" width="3.6" height="2.4" rx="1" fill="${p[3]}" stroke="${p[2]}" stroke-width=".3"/>${i === 2 && c.on ? `<circle class="nta-glow" cx="${60 + dx}" cy="61.6" r=".6" fill="#fff"/>` : ""}`).join("")}
<path d="${body}" fill="url(#${b})"/>
<path d="${face}" fill="url(#${h})"/>
<path d="${body}" fill="url(#${sh})"/>
<path d="M30 63.6 H90" stroke="#fff" stroke-width="1" opacity="${light ? .8 : .22}" stroke-linecap="round"/>
<text x="60" y="75" text-anchor="middle" font-size="5" font-weight="800" letter-spacing=".6" fill="${light ? "#6f6b62" : "#e3e6e9"}" stroke="${p[1]}" stroke-width="1.1" paint-order="stroke" ${NT_FONT}>BOSE</text>
${spkLed(c, 92, 66.8, .7)}
${c.st === "paused" ? spkPause(60, 88, light ? "#6f6b62" : "#fff") : ""}${c.muted ? spkMute(84, 50) : ""}`;
}
// A bookshelf speaker in three-quarter view: its tweeter, and a woofer whose
// cone beats with the music.
function ntSpkShelf(c) {
  const f = ntId(), sd = ntId(), tp = ntId(), w = ntId(), sr = ntId(), tw = ntId();
  return `<defs>${ntV(f, "#3a4047", "#1c2024")}${ntV(sd, "#8d6e4a", "#5d4430")}${ntV(tp, "#a07e57", "#7a5c3e")}
<radialGradient id="${w}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#6b7580"/><stop offset=".6" stop-color="#2b3036"/><stop offset="1" stop-color="#111417"/></radialGradient>
<radialGradient id="${sr}" cx=".5" cy=".5" r=".5"><stop offset=".78" stop-color="#1b1f23"/><stop offset=".9" stop-color="#4a525b"/><stop offset="1" stop-color="#1b1f23"/></radialGradient>
<radialGradient id="${tw}" cx=".4" cy=".35" r=".6"><stop offset="0" stop-color="#e3e7eb"/><stop offset="1" stop-color="#6b7580"/></radialGradient></defs>
${spkNotes(60, 2)}${ntWaves(54, 64, "var(--primary-color, #03a9f4)", 36)}
${spkBoxShadow(26, 114, 56, 13)}
${ntRoundBox(26, 20, 56, 94, 13, 3, `url(#${f})`, `url(#${sd})`, `url(#${tp})`, "#111417")}
<path d="M29 23 H79" stroke="#5d6670" stroke-width=".8" opacity=".6"/>
<circle cx="54" cy="40" r="10" fill="#111417" stroke="#4a525b" stroke-width="1"/><circle cx="54" cy="40" r="7" fill="#22272c"/>
<circle cx="54" cy="40" r="4.2" fill="url(#${tw})"/><circle cx="52.6" cy="38.6" r="1.2" fill="#fff" opacity=".7"/>
<circle cx="54" cy="78" r="24" fill="#111417" stroke="#4a525b" stroke-width="1.2"/>
${[0, 1, 2, 3].map((i) => { const a = Math.PI / 4 + i * Math.PI / 2; return `<circle cx="${(54 + Math.cos(a) * 21.4).toFixed(1)}" cy="${(78 + Math.sin(a) * 21.4).toFixed(1)}" r="1.1" fill="#8f98a2"/>`; }).join("")}
<g class="nta-pop"><circle cx="54" cy="78" r="19.4" fill="url(#${sr})"/><circle cx="54" cy="78" r="16.4" fill="url(#${w})"/>
<circle cx="54" cy="78" r="6.4" fill="#3a4047"/><circle cx="52.4" cy="76.4" r="2.4" fill="#8f98a2" opacity=".5"/></g>
<circle class="${c.on ? "nta-glow" : ""}" cx="54" cy="108" r="1.6" fill="${c.on ? "#69f0ae" : c.st === "paused" ? "#ffb300" : "#5d6773"}"/>
${c.st === "paused" ? spkPause(54, 78) : ""}${c.muted ? spkMute(66, 26) : ""}`;
}
// A Focal Bird (HACF #172): a glossy egg tilted on a slim tripod, its front
// an oval of perforated grille in a silver frame.
function ntSpkFocalBird(c) {
  const p = spkPal("focal", c.color);
  const b = ntId(), h = ntId(), g = ntId();
  const light = c.color !== "black";
  return `<defs><radialGradient id="${b}" cx=".72" cy=".3" r=".85"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></radialGradient>
${spkHoles(h, light ? "#79818a" : "#050607", 1.5, .45)}<linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${light ? "#dfe3e6" : "#3a3e43"}"/><stop offset="1" stop-color="${light ? "#c4cacf" : "#22252a"}"/></linearGradient></defs>
${spkNotes(98, 10)}${ntWaves(88, 30, "var(--primary-color, #03a9f4)", 4)}
${spkFootShadow(56, 113, 28, 3)}
<path d="M50 92 L56 104 M56 104 L34 112 M56 104 L78 112 M56 104 L60 114" stroke="${p[light ? 2 : 0]}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
<path d="M50 92 L56 104" stroke="${p[3]}" stroke-width="1.4" stroke-linecap="round"/>
${[[34, 112], [78, 112], [60, 114]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.3" fill="${p[2]}"/>`).join("")}
<ellipse cx="57" cy="56" rx="33" ry="39" transform="rotate(-28 57 56)" fill="url(#${b})" stroke="${p[4]}" stroke-width=".6"/>
<path d="M29 42 Q24 64 38 83" stroke="#fff" stroke-width="2.4" fill="none" opacity="${light ? .9 : .25}" stroke-linecap="round"/>
<g transform="rotate(-24 66 46)"><rect x="47" y="14" width="38" height="66" rx="18" fill="url(#${g})" stroke="${light ? "#a7aeb4" : "#55595f"}" stroke-width="2.2"/>
<rect x="49.4" y="16.4" width="33.2" height="61.2" rx="16" fill="url(#${h})"/>
<path d="M54 24 Q60 18 68 18" stroke="#fff" stroke-width="1.4" fill="none" opacity=".55" stroke-linecap="round"/></g>
${c.st === "paused" ? spkPause(66, 46, light ? "#5d6773" : "#fff") : ""}${c.muted ? spkMute(92, 20) : ""}`;
}
// A Focal 100 OD6 (HACF #172): an outdoor box on its U bracket, the grille
// over its whole front, the badge at its foot.
function ntSpkFocalOd6(c) {
  const p = spkPal("focal", c.color);
  const f = ntId(), sd = ntId(), tp = ntId(), h = ntId();
  const light = c.color !== "black";
  return `<defs>${ntV(f, p[0], p[1])}${ntV(sd, p[2], p[4])}${ntV(tp, p[3], p[1])}${spkHoles(h, light ? "#7d858c" : "#050607", 1.6, .5)}</defs>
${spkNotes(90, 26)}${ntWaves(30, 66, "var(--primary-color, #03a9f4)", 4)}
<path d="M44 26 V14 Q44 8 50 8 H70 Q76 8 76 14 V26" stroke="${p[2]}" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M44 26 V14 Q44 8 50 8 H70 Q76 8 76 14 V26" stroke="${p[3]}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<rect x="55" y="2" width="10" height="8" rx="1.6" fill="${p[2]}"/>
${spkBoxShadow(30, 112, 56, 8)}
${ntRoundBox(30, 22, 56, 90, 8, 8, `url(#${f})`, `url(#${sd})`, `url(#${tp})`, p[4])}
<rect x="34" y="27" width="48" height="76" rx="5" fill="${light ? "#e1e4e7" : "#1d2024"}"/><rect x="34" y="27" width="48" height="76" rx="5" fill="url(#${h})"/>
<rect x="34" y="27" width="48" height="76" rx="5" fill="none" stroke="${p[2]}" stroke-width=".8"/>
<circle cx="44" cy="25.6" r="1.1" fill="${p[2]}"/><circle cx="76" cy="25.6" r="1.1" fill="${p[2]}"/>
<rect x="53" y="105" width="10" height="3" rx=".6" fill="${light ? "#c4c9cd" : "#55595f"}"/>
${c.st === "paused" ? spkPause(58, 64, light ? "#5d6773" : "#fff") : ""}${c.muted ? spkMute(80, 20) : ""}`;
}
// A Denon AV receiver (HACF #172): the black front in three-quarter view,
// its two big knobs, the display with the source large and the sound mode
// under it, the volume knob turned to the volume.
function ntSpkDenon(c) {
  const p = spkPal("denon", c.color);
  const f = ntId(), sd = ntId(), tp = ntId(), k = ntId();
  const lit = c.st !== "off";
  const src = lit ? esc(String(c.src || "").slice(0, 10)) : "";
  const snd = lit ? esc(String(c.sound || "").slice(0, 18)) : "";
  const turn = (c.vol === null || c.vol === undefined ? .35 : Math.min(1, Math.max(0, c.vol))) * 270 - 135;
  const knob = (x, y, r, rot) => `<circle cx="${x}" cy="${y}" r="${r + 1.2}" fill="#0b0c0e"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${k})"/>
${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(x + Math.cos(a) * r * .55).toFixed(1)} ${(y + Math.sin(a) * r * .55).toFixed(1)} L${(x + Math.cos(a) * r * .92).toFixed(1)} ${(y + Math.sin(a) * r * .92).toFixed(1)}" stroke="#fff" stroke-width=".4" opacity=".25"/>`; }).join("")}
${rot === null ? "" : `<path d="M${x} ${y} L${x} ${y - r * .8}" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".7" transform="rotate(${rot.toFixed(0)} ${x} ${y})"/>`}`;
  return `<defs>${ntV(f, p[0], p[1])}${ntV(sd, p[2], p[3])}${ntV(tp, p[4], p[1])}<radialGradient id="${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d9dde0"/><stop offset=".5" stop-color="#7a8187"/><stop offset="1" stop-color="#2a2e32"/></radialGradient></defs>
${spkNotes(96, 24)}
${spkBoxShadow(4, 96, 100, 12)}
${ntRoundBox(4, 46, 100, 50, 12, 2, `url(#${f})`, `url(#${sd})`, `url(#${tp})`, "#060708")}
${Array.from({ length: 14 }, (_, i) => `<path d="M${18 + i * 6} 40 L${12 + i * 6} 45" stroke="#000" stroke-width="1.2" opacity=".35"/>`).join("")}
${c.generic ? "" : `<text x="9" y="53.6" font-size="3.6" font-weight="700" fill="${c.color === "silver" ? "#4a5056" : "#e9ecef"}" ${NT_FONT}>DENON</text>`}
<rect x="29" y="51" width="50" height="22" rx="1.6" fill="#060708" stroke="#2b2f34" stroke-width=".6"/>
<text x="54" y="63" font-size="${ntFit(src, 46, 8).toFixed(2)}" font-weight="700" text-anchor="middle" fill="#9fe3ff" class="${lit ? "nta-glow" : ""}" ${NT_FONT}>${src}</text>
<text x="54" y="69.8" font-size="3.6" text-anchor="middle" fill="#6fc6ea" ${NT_FONT}>${snd}</text>
${knob(17, 64, 7.4, null)}${knob(91, 64, 8.6, turn)}
<path d="M29 77 H79 V90 H29 Z" fill="#000" opacity=".22"/>
<circle cx="17" cy="82" r="2" fill="#1a1d20" stroke="#4a5056" stroke-width=".5"/><circle cx="17" cy="82" r=".9" fill="${c.st === "off" ? "#e53935" : "#7fd7ff"}"/>
<rect x="10" y="96" width="9" height="3.4" rx="1" fill="#0b0c0e"/><rect x="88" y="96" width="9" height="3.4" rx="1" fill="#0b0c0e"/>
${c.muted ? spkMute(86, 26) : ""}`;
}
// Any other AV receiver (#129), Yamaha, Onkyo, Pioneer...: the same front
// without a brand on it.
const ntSpkAvr = (c) => ntSpkDenon({ ...c, generic: true });
// A WiiM Amp (#129): a low square box, its top a wide flat lid with the
// logo, a thin line of lights along its front and the big knob that plays
// and pauses.
function ntSpkWiim(c) {
  const p = spkPal("wiim", c.color);
  const f = ntId(), tp = ntId(), k = ntId(), sh = ntId();
  const light = c.color === "silver";
  const lit = c.st !== "off";
  const ink = light ? "#5d646b" : "#d9dde1";
  return `<defs>${ntV(f, p[0], p[2])}<linearGradient id="${tp}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[3]}"/></linearGradient><radialGradient id="${k}" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="${light ? "#f6f7f8" : "#8a9096"}"/><stop offset=".6" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></radialGradient>${ntBlur(sh, 2.4)}</defs>
${spkNotes(94, 18)}
${ntFoot("10 95 110 95 113 99 7 99", .28)}
<path d="M26 40 H94 Q102 40 104 47 L111 66 H9 L16 47 Q18 40 26 40 Z" fill="url(#${tp})"/>
<path d="M17 45 Q19 41.6 26 41.6 H94 Q101 41.6 103 45" stroke="#fff" stroke-width=".8" fill="none" opacity="${light ? .8 : .25}"/>
<text x="0" y="0" transform="matrix(1 0 0 .42 60 56)" font-size="11" font-weight="300" letter-spacing="2" text-anchor="middle" fill="${light ? "#a5abb1" : "#8d9399"}" ${NT_FONT}>WiiM</text>
<path d="M9 66 H111 V88 Q111 96 103 96 H17 Q9 96 9 88 Z" fill="url(#${f})"/>
<path d="M9 66 H111" stroke="#fff" stroke-width=".7" opacity="${light ? .9 : .3}"/>
<path d="M15 85 H86" stroke="${light ? "#aab0b5" : "#6b7076"}" stroke-width=".5"/>
<rect x="15" y="80.6" width="5" height="1.4" rx=".7" fill="${lit ? "#ffffff" : ink}" opacity="${lit ? 1 : .5}"/>
<text x="23" y="82.2" font-size="2.8" fill="${ink}" ${NT_FONT}>WiiM Amp</text>
${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${71 + i * 2.4}" cy="81.4" r=".45" fill="${lit && c.vol !== null && c.vol !== undefined && i < Math.round(c.vol * 6) ? "#ffffff" : ink}" opacity="${lit ? .9 : .4}"/>`).join("")}
<circle cx="97" cy="80" r="10.6" fill="${p[2]}"/><circle cx="97" cy="80" r="9.4" fill="url(#${k})"/>
<circle cx="97" cy="80" r="9.4" fill="none" stroke="#fff" stroke-width=".5" opacity="${light ? .8 : .25}"/>
${c.st === "playing" ? `<path d="M94.8 76.6 V83.4 M99.2 76.6 V83.4" stroke="${ink}" stroke-width="1.3" stroke-linecap="round"/>` : `<path d="M95.2 76.4 L100.8 80 L95.2 83.6 Z" fill="none" stroke="${ink}" stroke-width="1" stroke-linejoin="round"/>`}
${c.muted ? spkMute(84, 30) : ""}`;
}
// A Lenovo Smart Clock (#128): a little wedge dressed in grey fabric, its
// screen leaning back, the time on it, or what is playing.
function ntSpkClock(c) {
  const p = spkPal("clock", c.color);
  const fa = ntId(), sd = ntId(), m = ntId(), sc = ntId();
  const lit = c.st !== "off";
  const title = esc(String(c.title || "").slice(0, 16));
  const artist = esc(String(c.artist || "").slice(0, 20));
  const big = c.st === "playing" || c.st === "paused" ? "" : esc(c.clock || "");
  // Traced from its product photo: seen from the right, the face leans back
  // and turns away, nearly all of it screen behind a black bezel; the side is
  // a big triangle, from the ridge on top down the sloping back to the foot.
  const round = (pts, fill, sw) => `<polygon points="${pts}" fill="${fill}" stroke="${fill}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const face = "20.4 32.2 100.7 26 90.1 98.1 6.3 90.7", side = "100.7 26 113.5 82.9 110.8 90 90.1 98.1";
  // The screen is a rectangle seen at an angle: a trapezoid, its right edge
  // taller. Each line of text takes the shape the screen has at its height.
  const at = (v) => {
    const lx = 26.1 - 12.2 * v, ly = 38.8 + 44.3 * v, rx = 93.5 - 8.6 * v, ry = 35.5 + 51.2 * v;
    const n3 = (x) => +x.toFixed(3);
    return `matrix(${n3((rx - lx) / 60)} ${n3((ry - ly) / 60)} -.217 .995 ${n3(lx)} ${n3(ly)})`;
  };
  const line = (v, txt, size, extra = "") => `<text x="30" y="0" transform="${at(v)}" font-size="${size}" ${extra}>${txt}</text>`;
  return `<defs><linearGradient id="${fa}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p[3]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><linearGradient id="${sd}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[3]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient>${spkMesh(m, .03)}<linearGradient id="${sc}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a77f96"/><stop offset=".5" stop-color="#8a6e98"/><stop offset="1" stop-color="#6a5a8e"/></linearGradient></defs>
${spkNotes(104, 8)}
${ntFoot("6 92 90 100 113 90 100 84", .3)}
${round(side, `url(#${sd})`, 9)}<polygon points="${side}" fill="url(#${m})"/>
${round(face, `url(#${fa})`, 9)}<polygon points="${face}" fill="url(#${m})"/>
${round("23.5 33.5 98.7 28.8 88.2 93.4 7.9 88.4", "#0b0c0e", 6)}
<polygon points="26.1 38.8 93.5 35.5 84.9 86.7 13.9 83.1" fill="${lit ? `url(#${sc})` : "#141518"}" stroke="${lit ? "#8a6e98" : "#141518"}" stroke-width="1.4" stroke-linejoin="round"/>
<g ${NT_FONT} text-anchor="middle" fill="#ffffff">
${big ? `${line(.24, esc(String(c.day || "").slice(0, 26)), 3.6, `opacity="${lit ? .85 : .2}"`)}
${line(.68, big, ntFit(big, 54, 24).toFixed(2), `font-weight="200" opacity="${lit ? 1 : .22}"`)}` : `${line(.45, title, ntFit(title, 50, 6.6).toFixed(2), 'font-weight="500"')}
${line(.6, artist, 3.8, 'opacity=".8"')}
<g transform="${at(.74)}"><rect x="12" y="-1" width="36" height="1.2" rx=".6" opacity=".3"/><rect x="12" y="-1" width="${c.st === "playing" ? 22 : 14}" height="1.2" rx=".6"/></g>`}
</g>
<circle cx="27" cy="36.4" r=".6" fill="#2a2c30"/><circle cx="93.6" cy="32.2" r=".6" fill="#2a2c30"/>
${c.st === "paused" ? spkPause(52, 50, "#ffffff") : ""}${c.muted ? spkMute(96, 14) : ""}`;
}
// A mesh of fabric, for the speakers dressed in it.
const spkMesh = (id, op = .35) => `<pattern id="${id}" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3 L3 0 M-1 1 L1 -1 M2 4 L4 2" stroke="#000" stroke-width=".5" opacity="${op}"/></pattern>`;
const spkGlowDefs = (r, gl) => `<linearGradient id="${r}" x1="0" x2="1"><stop offset="0" stop-color="#ff4081"/><stop offset=".33" stop-color="#7c4dff"/><stop offset=".66" stop-color="#18ffff"/><stop offset="1" stop-color="#ffab40"/></linearGradient>${ntBlur(gl, 2.2)}`;
// A column seen a little from above: its top and its foot are ellipses.
function spkColumn(cx, rx, yt, yb, ry) {
  return `M${cx - rx} ${yt} A${rx} ${ry} 0 0 1 ${cx + rx} ${yt} V${yb} A${rx} ${ry} 0 0 1 ${cx - rx} ${yb} Z`;
}
// A Sonos Five (#95): the big box in three-quarter view, its grille the
// whole front, the touch controls on its top.
function ntSpkFive(c) {
  const p = spkPal("sonos", c.color);
  const f = ntId(), h = ntId(), sh = ntId(), sd = ntId(), tp = ntId();
  const light = c.color === "white";
  return `<defs>${ntV(f, p[0], p[1])}${ntV(sd, p[2], p[4])}${ntV(tp, p[3], p[1])}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.7, .46)}${spkFoot(sh)}</defs>
${spkNotes(66, 14)}${ntWaves(60, 78, "var(--primary-color, #03a9f4)", 50)}
${spkBoxShadow(12, 106, 80, 10)}
${ntRoundBox(12, 54, 80, 52, 10, 8, `url(#${f})`, `url(#${sd})`, `url(#${tp})`)}
<path d="M22 56.4 H82 Q89.6 56.4 89.6 64 V96 Q89.6 103.6 82 103.6 H22 Q14.4 103.6 14.4 96 V64 Q14.4 56.4 22 56.4 Z" fill="url(#${h})"/>
<path d="M20 54 H84 Q92 54 92 62 V98 Q92 106 84 106 H20 Q12 106 12 98 V62 Q12 54 20 54 Z" fill="url(#${sh})"/>
${sonosTop(c, 57, 49, .6, light ? "#8f8e89" : "#c7ccd1")}${spkLed(c, 77, 49, .7)}
<text x="52" y="61.4" text-anchor="middle" font-size="2.4" font-weight="700" letter-spacing="1" fill="${light ? "#a9a8a3" : "#4a5058"}" ${NT_FONT}>SONOS</text>
<path d="M16.6 63 V96" stroke="#fff" stroke-width="1.8" opacity="${light ? .6 : .1}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(52, 82, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(82, 100) : ""}`;
}
// A Sonos Play: an oval column under one grille, its top flat with the
// controls, the logo running down near the top.
function ntSpkPlay(c) {
  const p = spkPal("sonos", c.color);
  const f = ntId(), h = ntId(), sh = ntId();
  const light = c.color === "white";
  const body = spkColumn(60, 21, 39, 104, 5);
  return `<defs>${spkSide(f, p)}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.5, .4)}${spkFoot(sh)}</defs>
${spkNotes(64, 4)}${ntWaves(60, 72, "var(--primary-color, #03a9f4)", 29)}
${spkColShadow(60, 21, 104, 5)}
<path d="${body}" fill="url(#${f})"/><path d="${body}" fill="url(#${h})"/><path d="${body}" fill="url(#${sh})"/>
<ellipse cx="60" cy="39" rx="21" ry="5" fill="${p[2]}"/><ellipse cx="60" cy="38.8" rx="19.8" ry="4.4" fill="${p[3]}"/>
${sonosTop(c, 58, 38.8, .48, light ? "#8f8e89" : "#c7ccd1")}${spkLed(c, 71, 38.6, .6)}
<text x="0" y="0" transform="translate(73.4 48) rotate(90)" font-size="3.2" font-weight="700" letter-spacing="1.2" fill="${light ? "#8f8e89" : "#5d646b"}" ${NT_FONT}>SONOS</text>
<path d="M42 47 V102" stroke="#fff" stroke-width="2" opacity="${light ? .6 : .1}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(58, 80, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(66, 102) : ""}`;
}
// A Sonos Roam: a slim three-sided column, its nearest edge towards us and
// two faces seen, the rounded triangle of its top with the buttons.
function ntSpkRoam(c) {
  const p = spkPal("sonos", c.color);
  const h = ntId(), sh = ntId(), a = ntId(), b = ntId();
  const light = c.color === "white";
  const left = "M45 36 L64 39.6 V108.6 L45 105 Z", right = "M64 39.6 L76 35.4 V104.4 L64 108.6 Z";
  return `<defs>${ntV(a, p[0], p[2])}${ntV(b, p[2], p[4])}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.5, .38)}${spkFoot(sh)}</defs>
${spkNotes(62, 2)}${ntWaves(60, 72, "var(--primary-color, #03a9f4)", 22)}
${ntFoot("44 105.8 64 109.8 77.2 105.2 58 102.4", .3)}
<path d="${right}" fill="url(#${b})" stroke="url(#${b})" stroke-width="2.4" stroke-linejoin="round"/>
<path d="${left}" fill="url(#${a})" stroke="url(#${a})" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M47 40 L62 42.8 V104.8 L47 102 Z" fill="url(#${h})" opacity=".85"/>
<path d="${left}" fill="url(#${sh})"/>
<path d="M45 36 L64 39.6 L76 35.4 Z" fill="${p[3]}" stroke="${p[3]}" stroke-width="2.4" stroke-linejoin="round"/>
${[[57, 36.6], [62, 37], [67, 36.4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.1" ry=".45" fill="${light ? "#a9a8a3" : "#5d646b"}"/>`).join("")}${spkLed(c, 52, 36.6, .5)}
<text x="0" y="0" transform="translate(57 45) rotate(90)" font-size="3.4" font-weight="700" letter-spacing="1.2" fill="${light ? "#8f8e89" : "#5d646b"}" ${NT_FONT}>SONOS</text>
${c.st === "paused" ? spkPause(55, 84, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(66, 102) : ""}`;
}
// A Sonos Ray: a short bar with rounded ends on the TV cabinet, seen like
// the cabinet, its grille across the top of the front.
function ntSpkRay(c) {
  const p = spkPal("sonos", c.color);
  const b = ntId(), tv = ntId(), cb = ntId(), ct = ntId(), sc = ntId(), h = ntId(), sd = ntId();
  const light = c.color === "white";
  return `<defs>${spkTvDefs(tv, sc, cb, ct)}${ntV(b, p[0], p[2])}${ntV(sd, p[2], p[4])}${spkHoles(h, light ? "#a9a8a3" : "#08090a", 1.4, .38)}</defs>
${spkTvCabinet(tv, sc, cb, ct)}
<g transform="translate(-2 7)">${spkBoxShadow(32, 84, 54, 4, .32)}
${ntRoundBox(32, 72, 54, 12, 4, 5, `url(#${b})`, `url(#${sd})`, p[3])}
<path d="M37 73.4 H81 Q84.6 73.4 84.6 77 V79.6 H33.4 V77 Q33.4 73.4 37 73.4 Z" fill="url(#${h})"/>
<path d="M33.6 80 H84.4 Q83 82.8 81 82.8 H37 Q35 82.8 33.6 80 Z" fill="${p[2]}" opacity=".6"/>
<text x="59" y="82.4" text-anchor="middle" font-size="1.8" font-weight="700" letter-spacing=".6" fill="${light ? "#a9a8a3" : "#5d646b"}" ${NT_FONT}>SONOS</text>
${spkLed(c, 74, 70, .65)}</g>
${c.st === "paused" ? spkPause(60, 28) : ""}${c.muted ? spkMute(80, 62) : ""}`;
}
// A flat square box seen from above at an angle: a Sonos Amp with the dish of
// its top, a Sonos Port with a plain one, a Bose Music Amplifier with glass.
function spkBox(c, pal, top, extra) {
  const a = ntId(), b = ntId();
  return `<defs>${ntV(a, pal[1], pal[2])}${ntV(b, pal[2], pal[4])}</defs>
${spkNotes(66, 30)}${ntWaves(60, 86, "var(--primary-color, #03a9f4)", 44)}
${ntFoot("15 88.8 60 107 105 88.8 60 71", .3)}
<path d="M16 80 L60 98 V106 L16 88 Z" fill="url(#${a})"/><path d="M60 98 L104 80 V88 L60 106 Z" fill="url(#${b})"/>
<path d="M60 62 L104 80 L60 98 L16 80 Z" fill="${top}"/>${extra}`;
}
// The light of a Sonos box: a short dash on its front face.
const spkDash = (c, x, y, s = -.41) => `<path${c.on ? ` class="nta-glow"` : ""} d="M${x - 1.8} ${(y - 1.8 * s).toFixed(2)} L${x + 1.8} ${(y + 1.8 * s).toFixed(2)}" stroke="${c.on ? "#fff" : c.st === "paused" ? "#ffb300" : "#7d848b"}" stroke-width="1" stroke-linecap="round"/>`;
function ntSpkAmp(c) {
  const p = spkPal("sonos", c.color);
  const light = c.color === "white";
  const d = ntId();
  return spkBox(c, p, p[1], `<defs><linearGradient id="${d}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[2]}"/><stop offset=".7" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[0]}"/></linearGradient></defs>
<ellipse cx="60" cy="80" rx="30.4" ry="12.4" fill="${p[0]}" opacity="${light ? .9 : .35}"/><ellipse cx="60" cy="79.6" rx="28.6" ry="11.6" fill="url(#${d})"/>
<path d="M33 82 Q60 95 87 82" fill="none" stroke="${p[0]}" stroke-width=".7" opacity=".6"/>
<text x="0" y="0" transform="translate(60 81) scale(1 .42) rotate(-22)" text-anchor="middle" font-size="5" font-weight="700" letter-spacing="1.2" fill="${light ? "#a9a8a3" : "#5d646b"}" ${NT_FONT}>SONOS</text>
${spkDash(c, 82, 93.2)}${c.muted ? spkMute(92, 70) : ""}`);
}
function ntSpkPort(c) {
  const p = spkPal("sonos", c.color);
  const light = c.color === "white";
  return spkBox(c, p, p[1], `<text x="0" y="0" transform="translate(60 81) scale(1 .42) rotate(-22)" text-anchor="middle" font-size="6" font-weight="700" letter-spacing="1.4" fill="${light ? "#a9a8a3" : "#5d646b"}" ${NT_FONT}>SONOS</text>
${spkDash(c, 82, 93.2)}${c.muted ? spkMute(92, 70) : ""}`);
}
// A Bose Music Amplifier: a black box in three-quarter view, its glass top
// catching the light, the power button and logo on its front.
function ntSpkBoseAmp(c) {
  const fr = ntId(), sd = ntId(), rf = ntId();
  return `<defs>${ntV(fr, "#2a2d32", "#0e1012")}${ntV(sd, "#17191c", "#060708")}
<linearGradient id="${rf}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#d9dde1"/><stop offset=".46" stop-color="#9aa1a8"/><stop offset=".47" stop-color="#1b1d21"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient></defs>
${spkNotes(66, 34)}${ntWaves(60, 84, "var(--primary-color, #03a9f4)", 46)}
${spkBoxShadow(16, 97, 78, 10)}
${ntRoundBox(16, 76, 78, 21, 10, 1.2, `url(#${fr})`, `url(#${sd})`, `url(#${rf})`)}
<path d="M17.4 76.6 H92.6" stroke="#5d646b" stroke-width=".5"/>
<circle cx="25" cy="86.4" r="2.6" fill="#0b0c0e" stroke="#5d646b" stroke-width=".5"/>
<path d="M23.9 85.4 A1.5 1.5 0 1 0 26.1 85.4 M25 84.4 V86.2" fill="none" stroke="#9aa1a8" stroke-width=".45" stroke-linecap="round"/>
${spkLogo(56, 88, "#c9ced3", 3.6)}${spkLed(c, 25, 92.4, .55)}
${c.muted ? spkMute(94, 60) : ""}`;
}
// A Bose Lifestyle Ultra: a short oval column dressed in fabric, its top
// smooth with the grille of the up-firing driver and the touch controls.
function ntSpkBoseUltra(c) {
  const p = spkPal("boseultra", c.color === "black" || !c.color ? "black" : "sand");
  const f = ntId(), h = ntId(), sh = ntId(), gr = ntId(), cl = ntId();
  const light = p === SPK_PALETTES.boseultra.sand;
  const body = spkColumn(60, 26, 51, 105, 5.4);
  return `<defs>${spkSide(f, p)}${spkKnit(h, light ? "#8c8272" : "#000")}${spkFoot(sh)}${spkHoles(gr, light ? "#8c8272" : "#000", 1, .3)}
<clipPath id="${cl}"><path d="${body}"/></clipPath></defs>
${spkNotes(64, 12)}${ntWaves(60, 78, "var(--primary-color, #03a9f4)", 31)}
${spkColShadow(60, 26, 105, 5.4)}
<path d="${body}" fill="url(#${f})"/>
<g clip-path="url(#${cl})"><path d="M30 40 H80.4 Q82.6 70 80.4 120 H30 Z" fill="${p[1]}" opacity=".55"/><path d="M30 40 H80.4 Q82.6 70 80.4 120 H30 Z" fill="url(#${h})"/></g>
<path d="M80.4 54 Q82.6 78 80.4 109" fill="none" stroke="${p[2]}" stroke-width=".6"/>
<path d="${body}" fill="url(#${sh})"/>
<ellipse cx="60" cy="51" rx="26" ry="5.4" fill="${p[2]}"/><ellipse cx="60" cy="50.8" rx="24.8" ry="4.8" fill="${p[3]}"/>
<ellipse cx="68.6" cy="50.8" rx="9.4" ry="2.8" fill="${p[2]}"/><ellipse cx="68.6" cy="50.8" rx="9.4" ry="2.8" fill="url(#${gr})"/>
<ellipse cx="50.4" cy="50.8" rx="4.6" ry="1.4" fill="none" stroke="${p[4]}" stroke-width=".5"/>
${spkLed(c, 50.4, 50.8, .55)}${[44, 56.6].map((x) => `<circle cx="${x}" cy="50.8" r=".5" fill="${p[4]}"/>`).join("")}
${spkLogo(72, 103, light ? "#6d6455" : "#e3e6e9", 2.8)}
<path d="M37 60 V100" stroke="#fff" stroke-width="2" opacity="${light ? .45 : .08}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(58, 80, light ? "#6d6455" : "#fff") : ""}${c.muted ? spkMute(70, 100) : ""}`;
}
// A Bose Portable Smart Speaker: a column smooth on top and perforated
// below, its light ring round the top and its handle above.
function ntSpkBosePortable(c) {
  const p = spkPal("bose500", c.color === "black" ? "black" : "silver");
  const f = ntId(), h = ntId(), sh = ntId(), g = ntId(), hd = ntId();
  const light = c.color !== "black";
  const body = spkColumn(60, 20, 45, 105.6, 4.4);
  const low = "M40 78 A20 4.4 0 0 0 80 78 V105.6 A20 4.4 0 0 1 40 105.6 Z";
  return `<defs>${spkSide(f, p)}${spkHoles(h, light ? "#7d848b" : "#050607", 1.4, .4)}${spkFoot(sh)}${ntBlur(g, 1)}
<linearGradient id="${hd}" x1="0" x2="1"><stop offset="0" stop-color="${p[2]}"/><stop offset=".4" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient></defs>
${spkNotes(66, 0)}${ntWaves(60, 78, "var(--primary-color, #03a9f4)", 27)}
${spkColShadow(60, 20, 105.6, 4.4)}
<path d="M43.4 44.6 C43.4 15 76.6 15 76.6 44.6" fill="none" stroke="url(#${hd})" stroke-width="4.2" stroke-linecap="round"/>
<path d="M43.4 44.6 C43.4 15 76.6 15 76.6 44.6" fill="none" stroke="${p[4]}" stroke-width=".6" opacity=".5"/>
<path d="${body}" fill="url(#${f})"/>
<path d="${low}" fill="${p[2]}" opacity=".35"/><path d="${low}" fill="url(#${h})"/>
<path d="M40 78 A20 4.4 0 0 0 80 78" fill="none" stroke="${p[2]}" stroke-width=".6"/>
<path d="${body}" fill="url(#${sh})"/>
<ellipse cx="60" cy="45" rx="20" ry="4.4" fill="${p[2]}"/><ellipse cx="60" cy="44.8" rx="18.8" ry="3.8" fill="${p[3]}"/><ellipse cx="60" cy="45" rx="15" ry="2.8" fill="${p[1]}"/>
${c.on ? `<path class="nta-glow" d="M45.4 46.2 A15 2.8 0 0 0 74.6 46.2" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" filter="url(#${g})"/><path d="M46 46.4 A14.4 2.6 0 0 0 74 46.4" fill="none" stroke="#fff" stroke-width=".6" stroke-linecap="round"/>` : ""}
${spkLogo(60, 60, light ? "#7d848b" : "#9aa1a8", 3)}
<path d="M43 52 V102" stroke="#fff" stroke-width="2" opacity="${light ? .55 : .1}" stroke-linecap="round"/>
${c.st === "paused" ? spkPause(60, 69, light ? "#6f6e69" : "#fff") : ""}${c.muted ? spkMute(70, 102) : ""}`;
}
// The knit of an Echo: fine woven rows, no holes.
const spkWeave = (id, col, op) => `<pattern id="${id}" width="1.8" height="1.8" patternUnits="userSpaceOnUse"><path d="M0 .45 H1.8 M0 1.35 H1.8" stroke="${col}" stroke-width=".45" opacity="${op}"/><path d="M.45 0 V1.8 M1.35 0 V1.8" stroke="${col}" stroke-width=".3" opacity="${(op * .6).toFixed(2)}"/></pattern>`;
// The light ring of an Echo: blue while it plays, red when muted.
const echoRing = (c, d, rg, gl, rest) => (c.on || c.muted
  ? `<path class="${c.on ? "nta-glow" : ""}" d="${d}" fill="none" stroke="${c.muted ? "#ff1744" : `url(#${rg})`}" stroke-width="2.6" stroke-linecap="round" filter="url(#${gl})"/><path d="${d}" fill="none" stroke="${c.muted ? "#ff1744" : `url(#${rg})`}" stroke-width="1.1" stroke-linecap="round"/>`
  : `<path d="${d}" fill="none" stroke="${rest}" stroke-width="1.1" stroke-linecap="round"/>`);
const echoDefs = (b, m, rg, gl, p, light) => `<radialGradient id="${b}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${p[0]}"/><stop offset=".6" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></radialGradient>${spkWeave(m, light ? "#8f928f" : "#000", light ? .3 : .5)}
<linearGradient id="${rg}" x1="0" x2="1"><stop offset="0" stop-color="#00e5ff"/><stop offset=".5" stop-color="#2979ff"/><stop offset="1" stop-color="#00e5ff"/></linearGradient>${ntBlur(gl, 1.6)}`;
// An Echo Dot: a ball of knit on its flat foot, the light ring round the foot.
function ntSpkDot(c) {
  const p = spkPal("echo", c.color);
  const b = ntId(), m = ntId(), rg = ntId(), gl = ntId();
  const light = c.color === "white";
  const ball = "M43.8 101 A35 35 0 1 1 76.2 101 Z";
  return `<defs>${echoDefs(b, m, rg, gl, p, light)}</defs>
${spkNotes(62, 12)}${ntWaves(60, 68, "#00b8d4", 39)}
${spkFootShadow(60, 103.4, 19, 2.6)}
<ellipse cx="60" cy="101.4" rx="16.6" ry="2.6" fill="${p[2]}"/>
<path d="${ball}" fill="url(#${b})"/><path d="${ball}" fill="url(#${m})"/>
<path d="M33 58 Q39 42 55 38" fill="none" stroke="#fff" stroke-width="2.4" opacity="${light ? .55 : .14}" stroke-linecap="round"/>
${echoRing(c, "M44.2 101.8 A15.8 2.2 0 0 0 75.8 101.8", rg, gl, light ? "#9a9d9a" : "#0b0d0f")}
${c.st === "paused" ? spkPause(60, 72, light ? "#7d807d" : "#fff") : ""}${c.muted ? spkMute(72, 46) : ""}`;
}
// An Echo Dot Max: a ball of knit with a round grey face set in its front,
// the buttons on it and the light ring round it.
function ntSpkDotMax(c) {
  const p = spkPal("echo", c.color === "black" ? "black" : "white");
  const b = ntId(), m = ntId(), rg = ntId(), gl = ntId(), tp = ntId();
  const light = c.color !== "black";
  const ball = "M43.8 105 A35 35 0 1 1 76.2 105 Z";
  const ic = light ? "#7d807d" : "#c9cdd1";
  return `<defs>${echoDefs(b, m, rg, gl, p, light)}<radialGradient id="${tp}" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[3]}"/></radialGradient></defs>
${spkNotes(64, 10)}${ntWaves(60, 72, "#00b8d4", 39)}
${spkFootShadow(60, 105.8, 18.4, 2.6)}
<ellipse cx="60" cy="105" rx="16.2" ry="2.4" fill="${p[2]}"/>
<path d="${ball}" fill="url(#${b})"/><path d="${ball}" fill="url(#${m})"/>
<path d="M29 62 Q34 46 50 41" fill="none" stroke="#fff" stroke-width="2.4" opacity="${light ? .55 : .14}" stroke-linecap="round"/>
<circle cx="60" cy="63" r="19.6" fill="${p[2]}" opacity=".7"/>
${echoRing(c, "M41.4 63 A18.6 18.6 0 1 1 78.6 63 A18.6 18.6 0 1 1 41.4 63", rg, gl, light ? "#c3c5c2" : "#0b0d0f")}
<circle cx="60" cy="63" r="17.2" fill="url(#${tp})"/>
<g transform="translate(60 63)" fill="none" stroke="${ic}" stroke-width="1.2" stroke-linecap="round">
<path d="M-14 0 H-10 M10 0 H14 M12 -2 V2"/><circle r="4.4" stroke-width=".7"/><circle r="2.3"/><path d="M-1.8 2 L1.8 -2"/></g>
${c.st === "paused" ? spkPause(60, 92, light ? "#7d807d" : "#fff") : ""}${c.muted ? spkMute(76, 98) : ""}`;
}
// A Nest Mini: a pebble of fabric on the table, four lights under the fabric.
// The Nest Mini in the colours it is sold in (#127): chalk, charcoal, sky.
const NEST_PAL = {
  white: ["#fbfbfa", "#e2e0db", "#c8c5be", "#d9d6d0", "#99958d", "#cbc8c1", .7],
  black: ["#666a70", "#45494e", "#2e3135", "#3c3f44", "#1b1d20", "#72767b", .25],
  blue: ["#dbe7ef", "#b8cdda", "#95afbf", "#adc3d1", "#6f8999", "#c4d4de", .6],
};
function ntSpkNest(c) {
  const t = ntId(), sd = ntId(), m = ntId(), gl = ntId();
  const q = NEST_PAL[c.color] || NEST_PAL.white;
  return `<defs><radialGradient id="${t}" cx=".42" cy=".3" r=".75"><stop offset="0" stop-color="${q[0]}"/><stop offset=".7" stop-color="${q[1]}"/><stop offset="1" stop-color="${q[2]}"/></radialGradient>${ntV(sd, q[3], q[4])}${spkMesh(m, .16)}${ntBlur(gl, 1.4)}</defs>
${spkNotes(60, 26)}${c.on ? ntWaves(60, 76, "var(--primary-color, #03a9f4)", 52) : ""}
${spkFootShadow(60, 101.2, 42, 3)}
<path d="M12 80 Q12 100 60 102 Q108 100 108 80 Z" fill="url(#${sd})"/>
<path d="M12 80 Q12 100 60 102 Q108 100 108 80 Z" fill="url(#${m})"/>
<path d="M12 80 Q12 60 60 58 Q108 60 108 80 Q108 92 60 93 Q12 92 12 80 Z" fill="url(#${t})"/>
<path d="M12 80 Q12 60 60 58 Q108 60 108 80 Q108 92 60 93 Q12 92 12 80 Z" fill="url(#${m})"/>
<path d="M22 72 Q36 62 58 61" fill="none" stroke="#fff" stroke-width="2.4" opacity="${q[6]}" stroke-linecap="round"/>
${[-1.5, -.5, .5, 1.5].map((k, i) => `<circle class="${c.on ? `nta-glow ntd${i + 1}` : ""}" cx="${60 + k * 8}" cy="76" r="2" fill="${c.on ? "#ffffff" : c.st === "paused" ? "#ffb74d" : q[5]}"${c.on ? ` filter="url(#${gl})"` : ""}/>
${c.on ? `<circle cx="${60 + k * 8}" cy="76" r="1.2" fill="#fff"/>` : ""}`).join("")}
${c.st === "paused" ? spkPause(60, 44, "#8d8a83") : ""}${c.muted ? spkMute(96, 52) : ""}`;
}
// The apps' logos, from Simple Icons (CC0, simpleicons.org), drawn in the
// tile on a 24 x 24 grid; an app without one keeps its letters.
const STR_LOGOS = {
  netflix: "m5.398 0 8.348 23.602c2.346.059 4.856.398 4.856.398L10.113 0H5.398zm8.489 0v9.172l4.715 13.33V0h-4.715zM5.398 1.5V24c1.873-.225 2.81-.312 4.715-.398V14.83L5.398 1.5z",
  youtubemusic: "M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  applemusic: "M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z",
  applepodcasts: "M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0zm6.525 2.568c2.336 0 4.448.902 6.056 2.587 1.224 1.272 1.912 2.619 2.264 4.392.12.59.12 2.2.007 2.864a8.506 8.506 0 01-3.24 5.296c-.608.46-2.096 1.261-2.336 1.261-.088 0-.096-.091-.056-.46.072-.592.144-.715.48-.856.536-.224 1.448-.874 2.008-1.435a7.644 7.644 0 002.008-3.536c.208-.824.184-2.656-.048-3.504-.728-2.696-2.928-4.792-5.624-5.352-.784-.16-2.208-.16-3 0-2.728.56-4.984 2.76-5.672 5.528-.184.752-.184 2.584 0 3.336.456 1.832 1.64 3.512 3.192 4.512.304.2.672.408.824.472.336.144.408.264.472.856.04.36.03.464-.056.464-.056 0-.464-.176-.896-.384l-.04-.03c-2.472-1.216-4.056-3.274-4.632-6.012-.144-.706-.168-2.392-.03-3.04.36-1.74 1.048-3.1 2.192-4.304 1.648-1.737 3.768-2.656 6.128-2.656zm.134 2.81c.409.004.803.04 1.106.106 2.784.62 4.76 3.408 4.376 6.174-.152 1.114-.536 2.03-1.216 2.88-.336.43-1.152 1.15-1.296 1.15-.023 0-.048-.272-.048-.603v-.605l.416-.496c1.568-1.878 1.456-4.502-.256-6.224-.664-.67-1.432-1.064-2.424-1.246-.64-.118-.776-.118-1.448-.008-1.02.167-1.81.562-2.512 1.256-1.72 1.704-1.832 4.342-.264 6.222l.413.496v.608c0 .336-.027.608-.06.608-.03 0-.264-.16-.512-.36l-.034-.011c-.832-.664-1.568-1.842-1.872-2.997-.184-.698-.184-2.024.008-2.72.504-1.878 1.888-3.335 3.808-4.019.41-.145 1.133-.22 1.814-.211zm-.13 2.99c.31 0 .62.06.844.178.488.253.888.745 1.04 1.259.464 1.578-1.208 2.96-2.72 2.254h-.015c-.712-.331-1.096-.956-1.104-1.77 0-.733.408-1.371 1.112-1.745.224-.117.534-.176.844-.176zm-.011 4.728c.988-.004 1.706.349 1.97.97.198.464.124 1.932-.218 4.302-.232 1.656-.36 2.074-.68 2.356-.44.39-1.064.498-1.656.288h-.003c-.716-.257-.87-.605-1.164-2.644-.341-2.37-.416-3.838-.218-4.302.262-.616.974-.966 1.97-.97z",
  appstore: "M8.8086 14.9194l6.1107-11.0368c.0837-.1513.1682-.302.2437-.4584.0685-.142.1267-.2854.1646-.4403.0803-.3259.0588-.6656-.066-.9767-.1238-.3095-.3417-.5678-.6201-.7355a1.4175 1.4175 0 0 0-.921-.1924c-.3207.043-.6135.1935-.8443.4288-.1094.1118-.1996.2361-.2832.369-.092.1463-.175.2979-.259.4492l-.3864.6979-.3865-.6979c-.0837-.1515-.1667-.303-.2587-.4492-.0837-.1329-.1739-.2572-.2835-.369-.2305-.2353-.5233-.3857-.844-.429a1.4181 1.4181 0 0 0-.921.1926c-.2784.1677-.4964.426-.6203.7355-.1246.311-.1461.6508-.066.9767.038.155.0962.2984.1648.4403.0753.1564.1598.307.2437.4584l1.248 2.2543-4.8625 8.7825H2.0295c-.1676 0-.3351-.0007-.5026.0092-.1522.009-.3004.0284-.448.0714-.3108.0906-.5822.2798-.7783.548-.195.2665-.3006.5929-.3006.9279 0 .3352.1057.6612.3006.9277.196.2683.4675.4575.7782.548.1477.043.296.0623.4481.0715.1675.01.335.009.5026.009h13.0974c.0171-.0357.059-.1294.1-.2697.415-1.4151-.6156-2.843-2.0347-2.843zM3.113 18.5418l-.7922 1.5008c-.0818.1553-.1644.31-.2384.4705-.067.1458-.124.293-.1611.452-.0785.3346-.0576.6834.0645 1.0029.1212.3175.3346.583.607.7549.2727.172.5891.2416.9013.1975.3139-.044.6005-.1986.8263-.4402.1072-.1148.1954-.2424.2772-.3787.0902-.1503.1714-.3059.2535-.4612L6 19.4636c-.0896-.149-.9473-1.4704-2.887-.9218m20.5861-3.0056a1.4707 1.4707 0 0 0-.779-.5407c-.1476-.0425-.2961-.0616-.4483-.0705-.1678-.0099-.3352-.0091-.503-.0091H18.648l-4.3891-7.817c-.6655.7005-.9632 1.485-1.0773 2.1976-.1655 1.0333.0367 2.0934.546 3.0004l5.2741 9.3933c.084.1494.167.299.2591.4435.0837.131.1739.2537.2836.364.231.2323.5238.3809.8449.4232.3192.0424.643-.0244.9217-.1899.2784-.1653.4968-.4204.621-.7257.1246-.3072.146-.6425.0658-.9641-.0381-.1529-.0962-.2945-.165-.4346-.0753-.1543-.1598-.303-.2438-.4524l-1.216-2.1662h1.596c.1677 0 .3351.0009.5029-.009.1522-.009.3007-.028.4483-.0705a1.4707 1.4707 0 0 0 .779-.5407A1.5386 1.5386 0 0 0 24 16.452a1.539 1.539 0 0 0-.3009-.9158Z",
  applearcade: "M.198 18.24a.966.966 0 0 1-.194-.571v-.955s0-.571.563-.313c0 0 6.919 3.135 8.033 3.626a7.832 7.832 0 0 0 3.408.729 8.216 8.216 0 0 0 3.396-.729l8.037-3.626c.559-.258.559.313.559.313v.955a1.038 1.038 0 0 1-.198.575c-.19.258-.515.539-1.411.959-.713.337-6.23 2.818-6.995 3.17a8.008 8.008 0 0 1-3.4.729 8.336 8.336 0 0 1-3.82-.927c-1.435-.65-5.849-2.631-6.567-2.972-.9-.428-1.153-.654-1.411-.963zm1.411-5.973l6.987-3.17a7.975 7.975 0 0 1 2.164-.634v5.707c0 .396.571.697 1.236.697s1.141-.313 1.141-.697V8.479c.778.105 1.54.313 2.263.618l6.987 3.17c.579.273 1.609.761 1.609 1.538s-1.011 1.236-1.609 1.53l-6.987 3.17a8.2 8.2 0 0 1-3.396.729 7.832 7.832 0 0 1-3.408-.729l-6.987-3.17C1.011 15.042 0 14.574 0 13.801s1.03-1.264 1.609-1.534zm1.807 2.247c.77.396 1.683.396 2.453 0 .682-.396.686-1.026 0-1.419a2.705 2.705 0 0 0-2.453 0c-.68.392-.666 1.02 0 1.419zM12 7.595a3.35 3.35 0 1 1 3.349-3.351v.003c0 1.849-1.5 3.348-3.349 3.348z",
  appletv: "M20.57 17.735h-1.815l-3.34-9.203h1.633l2.02 5.987c.075.231.273.9.586 2.012l.297-.997.33-1.006 2.094-6.004H24zm-5.344-.066a5.76 5.76 0 0 1-1.55.207c-1.23 0-1.84-.693-1.84-2.087V9.646h-1.063V8.532h1.121V7.081l1.476-.602v2.062h1.707v1.113H13.38v5.805c0 .446.074.75.214.932.14.182.396.264.75.264.207 0 .495-.041.883-.115zm-7.29-5.343c.017 1.764 1.55 2.358 1.567 2.366-.017.042-.248.842-.808 1.658-.487.71-.99 1.418-1.79 1.435-.783.016-1.03-.462-1.93-.462-.89 0-1.17.445-1.913.478-.758.025-1.344-.775-1.838-1.484-.998-1.451-1.765-4.098-.734-5.88.51-.89 1.426-1.451 2.416-1.46.75-.016 1.468.512 1.93.512.461 0 1.327-.627 2.234-.536.38.016 1.452.157 2.136 1.154-.058.033-1.278.743-1.27 2.219M6.468 7.988c.404-.495.685-1.18.61-1.864-.585.025-1.294.388-1.723.883-.38.437-.71 1.138-.619 1.806.652.05 1.328-.338 1.732-.825Z",
  plex: "M3.987 8.409c-.96 0-1.587.28-2.12.933v-.72H0v8.88s.038.018.127.037c.138.03.821.187 1.331-.249.441-.377.542-.814.542-1.318v-1.283c.533.573 1.147.813 2 .813 1.84 0 3.253-1.493 3.253-3.48 0-2.12-1.36-3.613-3.266-3.613Zm16.748 5.595.406.591c.391.614.894.906 1.492.908.621-.012 1.064-.562 1.226-.755 0 0-.307-.27-.686-.72-.517-.614-1.214-1.755-1.24-1.803l-1.198 1.779Zm-3.205-1.955c0-2.08-1.52-3.64-3.52-3.64s-3.467 1.587-3.467 3.573a3.48 3.48 0 0 0 3.507 3.52c1.413 0 2.626-.84 3.253-2.293h-2.04l-.093.093c-.427.4-.72.533-1.227.533-.787 0-1.373-.506-1.453-1.266h4.986c.04-.214.054-.307.054-.52Zm-7.671-.219c0 .769.11 1.701.868 2.722l.056.069c-.306.526-.742.88-1.248.88-.399 0-.814-.211-1.138-.579a2.177 2.177 0 0 1-.538-1.441V6.409H9.86l-.001 5.421Zm9.283 3.46h-2.39l2.247-3.332-2.247-3.335h2.39l2.248 3.335-2.248 3.332Zm1.593-1.286Zm-17.162-.342c-.933 0-1.68-.773-1.68-1.72s.76-1.666 1.68-1.666c.92 0 1.68.733 1.68 1.68 0 .946-.733 1.706-1.68 1.706Zm18.361-1.974L24 8.622h-2.391l-.87 1.293 1.195 1.773Zm-9.404-.466c.16-.706.72-1.133 1.493-1.133.773 0 1.373.467 1.507 1.133h-3Z",
  spotify: "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z",
  deezer: "M.693 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807C.312 4.41 0 5.666 0 7.217s.312 2.808.693 2.808ZM21.038 1.56c-.364 0-.684.805-.91 2.096C19.765 1.446 19.184 0 18.526 0c-.78 0-1.464 2.036-1.784 5-.312-2.158-.788-3.536-1.325-3.536-.745 0-1.386 2.704-1.62 6.472-.442-1.932-1.083-3.145-1.793-3.145s-1.35 1.213-1.793 3.145c-.242-3.76-.874-6.463-1.628-6.463-.537 0-1.013 1.378-1.325 3.535C6.938 2.036 6.262 0 5.474 0c-.658 0-1.247 1.447-1.602 3.665-.217-1.291-.546-2.105-.91-2.105-.675 0-1.221 2.807-1.221 6.272 0 3.466.546 6.273 1.221 6.273.277 0 .537-.476.736-1.273.32 2.928.996 4.938 1.776 4.938.606 0 1.143-1.204 1.507-3.11.251 3.622.875 6.195 1.602 6.195.46 0 .875-1.023 1.187-2.677C10.142 21.6 11 24 12.004 24c1.005 0 1.863-2.4 2.235-5.822.312 1.654.727 2.677 1.186 2.677.728 0 1.352-2.573 1.603-6.195.364 1.906.9 3.11 1.507 3.11.78 0 1.455-2.01 1.775-4.938.208.797.46 1.273.737 1.273.675 0 1.22-2.807 1.22-6.273-.008-3.457-.553-6.272-1.23-6.272ZM23.307 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807-.381 0-.693 1.256-.693 2.807s.312 2.808.693 2.808Z",
  twitch: "M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z",
  crunchyroll: "M2.909 13.436C2.914 7.61 7.642 2.893 13.468 2.898c5.576.005 10.137 4.339 10.51 9.819q.021-.351.022-.706C24.007 5.385 18.64.006 12.012 0S.007 5.36 0 11.988 5.36 23.994 11.988 24q.412 0 .815-.027c-5.526-.338-9.9-4.928-9.894-10.538Zm16.284.155a4.1 4.1 0 0 1-4.095-4.103 4.1 4.1 0 0 1 2.712-3.855 8.95 8.95 0 0 0-4.187-1.037 9.007 9.007 0 1 0 8.997 9.016q-.001-.847-.15-1.651a4.1 4.1 0 0 1-3.278 1.63Z",
  kodi: "M12.03.047c-.226 0-.452.107-.669.324-.922.922-1.842 1.845-2.763 2.768-.233.233-.455.48-.703.695-.31.267-.405.583-.399.988.02 1.399.008 2.799.008 4.198 0 1.453-.002 2.907 0 4.36 0 .11.002.223.03.327.087.337.303.393.546.15 1.31-1.31 2.618-2.622 3.928-3.933l4.449-4.453c.43-.431.43-.905 0-1.336L12.697.37c-.216-.217-.442-.324-.668-.324zm7.224 7.23c-.223 0-.445.104-.65.309L14.82 11.37c-.428.429-.427.895 0 1.322l3.76 3.766c.44.44.908.44 1.346.002 1.215-1.216 2.427-2.433 3.644-3.647.182-.18.353-.364.43-.615v-.33c-.077-.251-.246-.436-.428-.617-1.224-1.22-2.443-2.445-3.666-3.668-.205-.205-.429-.307-.652-.307zM4.18 7.611c-.086.014-.145.094-.207.157L.209 11.572c-.28.284-.278.677.004.96l2.043 2.046c.59.59 1.177 1.182 1.767 1.772.169.168.33.139.416-.084.044-.114.062-.242.063-.364.004-1.283.004-2.567.004-3.851h-.002V8.184c0-.085-.01-.169-.022-.252-.019-.135-.072-.258-.207-.309a.186.186 0 0 0-.095-.012zm7.908 6.838c-.224 0-.447.106-.656.315L7.66 18.537c-.433.434-.433.899.002 1.334 1.215 1.216 2.43 2.43 3.643 3.649.18.18.361.354.611.433h.33c.244-.069.423-.226.598-.402 1.222-1.23 2.45-2.453 3.676-3.68.43-.43.427-.905-.004-1.338l-3.772-3.773c-.208-.208-.432-.311-.656-.31z",
  max: "M1.769 0A1.77 1.77 0 0 0 0 1.769V22.23A1.77 1.77 0 0 0 1.769 24H22.23A1.77 1.77 0 0 0 24 22.231V1.77A1.77 1.77 0 0 0 22.231 0zm12.485 3.28a4.301 4.301 0 0 1 4.3 4.302 4.301 4.301 0 0 1-1.993 3.63 6.085 6.085 0 0 1 1.054 3.422 6.085 6.085 0 0 1-6.085 6.085 6.085 6.085 0 0 1-6.085-6.085 6.085 6.085 0 0 1 4.66-5.916 4.301 4.301 0 0 1-.152-1.136 4.301 4.301 0 0 1 4.301-4.301zm0 1.849a2.453 2.453 0 0 0-2.453 2.453 2.453 2.453 0 0 0 2.453 2.453 2.453 2.453 0 0 0 2.453-2.453 2.453 2.453 0 0 0-2.453-2.453zm-2.724 5.268a4.237 4.237 0 0 0-4.237 4.237 4.237 4.237 0 0 0 4.237 4.237 4.237 4.237 0 0 0 4.237-4.237 4.237 4.237 0 0 0-4.237-4.237zm.032 2.54a1.781 1.781 0 1 1 0 3.562 1.781 1.781 0 0 1 0-3.562Z",
  rakuten: "M23.277 21.3L3.939 24 .722 21.3h22.555zM7.6 19.276H3.939V0h6.052a6.653 6.653 0 0 1 6.65 6.646c0 2.234-1.108 4.204-2.799 5.418l5.418 7.211h-4.585l-4.486-5.979H7.6v5.98zm0-9.64h2.392a2.992 2.992 0 0 0 2.989-2.989 2.994 2.994 0 0 0-2.989-2.986H7.6v5.975z",
  vlcmediaplayer: "M12.0319 0c-.8823 0-1.0545.136-1.0545.136-.1738.056-.3556.255-.4105.43L9.683 3.3808c.4729.1729 1.3222.4266 2.2337.4266 1.0987 0 2.017-.3494 2.3763-.5075L13.4352.566c-.055-.1755-.237-.3707-.4067-.4374 0 0-.1142-.1286-.9966-.1286zm3.5645 7.455c-.3601.34-1.3276.9373-3.6797.9373-2.2929 0-3.189-.5678-3.5213-.9113l-1.3887 4.4227c.2272.3614 1.2539 1.5594 4.8847 1.5594 3.7569 0 4.8539-1.3467 5.0649-1.6737zm-8.5897 4.4487l-1.0025 3.1922H4.3428c-.2486 0-.5097.1932-.5826.4315l-2.334 7.6317a.3962.3962 0 0 0-.0169.1537c-.0008.0053-.002.0099-.002.016 0 .0839.0233.226.0233.226.0322.2456.2612.4452.5098.4452h20.1192c.2487 0 .4768-.1994.5098-.4453 0 0 .0234-.142.0234-.226a.0245.0245 0 0 0-.0025-.01.3201.3201 0 0 0 .0024-.0313.4096.4096 0 0 0-.019-.1282l-2.3339-7.6318c-.0729-.2383-.334-.4314-.5826-.4314h-1.6636l.2005.6391c-.2407.4854-1.4886 2.38-6.3027 2.38-4.6003 0-5.8288-1.73-6.1107-2.3072z",
  nordvpn: "M2.2838 21.5414A11.9866 11.9866 0 010 14.4832C0 7.8418 5.3727 2.4586 12 2.4586c6.6279 0 12 5.3832 12 12.0246a11.9853 11.9853 0 01-2.2838 7.0582l-5.7636-9.3783-.5565.9419.5645 2.6186L12 8.9338l-2.45 4.1447.5707 2.6451-2.0764-3.5555-5.7605 9.3733z",
  retroarch: "M6.84 5.76L8.4 7.68H5.28l-.72 2.88H2.64l.72-2.88H1.44L0 13.44h3.84l-.48 1.92h3.36L4.2 18.24h2.82l2.34-2.88h5.28l2.34 2.88h2.82l-2.52-2.88h3.36l-.48-1.92H24l-1.44-5.76h-1.92l.72 2.88h-1.92l-.72-2.88H15.6l1.56-1.92h-2.04l-1.68 1.92h-2.88L8.88 5.76zm.24 3.84H9v1.92H7.08zm7.925 0h1.92v1.92h-1.92Z",
};
// The app's tile above a box while it plays, dimmed with its bars in pause.
function strTile(c, x, y) { const out = strTileRaw(c, x, y); return out ? ntKeep(out) : ""; }
function strTileRaw(c, x, y) {
  if (c.st !== "playing" && c.st !== "paused") return "";
  const ap = c.app || { bg: "#1e88e5", fg: "#ffffff", mark: "\u25b6" };
  const fs = ap.mark.length > 3 ? 4.6 : ap.mark.length > 2 ? 5.8 : ap.mark.length > 1 ? 7.4 : 10;
  const gl = ntId();
  return `<defs>${ntBlur(gl, 2.4)}</defs><g opacity="${c.st === "paused" ? .5 : 1}">
${c.on ? `<rect class="nta-glow" x="${x - 12}" y="${y - 12}" width="24" height="24" rx="6" fill="${ap.bg}" filter="url(#${gl})" opacity=".55"/>` : ""}
<rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="5.4" fill="${ap.bg}" stroke="#ffffff" stroke-opacity=".3" stroke-width=".6"/>
${STR_LOGOS[ap.logo] ? `<path d="${STR_LOGOS[ap.logo]}" transform="translate(${x - 7.2} ${y - 7.2}) scale(.6)" fill="${ap.fg}"/>` : `<text x="${x}" y="${(y + fs * .36).toFixed(2)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${ap.fg}" ${NT_FONT}>${esc(ap.mark)}</text>`}</g>
${c.st === "paused" ? `<circle cx="${x + 10}" cy="${y + 10}" r="5" fill="#ffffff" stroke="#cfd6dc" stroke-width=".6"/><rect x="${x + 8}" y="${y + 7.6}" width="1.4" height="4.8" rx=".5" fill="#5d6773"/><rect x="${x + 10.6}" y="${y + 7.6}" width="1.4" height="4.8" rx=".5" fill="#5d6773"/>` : ""}`;
}
// A small box drawn larger, centred on the field, its foot kept in place.
const strZoom = (svg, cx, k) => `<g transform="translate(60 88) scale(${k}) translate(${-cx} -88)">${svg}</g>`;
// A box's light: its colour while on, amber on standby, dark when off.
const strLed = (c, x, y, col = "#ffffff", r = .9) => `<circle class="${c.on ? "nta-glow" : ""}" cx="${x}" cy="${y}" r="${r}" fill="${["playing", "paused", "home"].includes(c.st) ? col : c.st === "standby" ? "#ffb300" : "#3a3e44"}"/>`;
const strMute = (c, x, y) => (c.muted ? spkMute(x, y) : "");
// The apple of an Apple TV.
const STR_APPLE = "M0 -2.2 C-1.6 -3.4 -4 -2.6 -4 .2 C-4 2.6 -2.2 4.4 -1.2 4.4 C-.6 4.4 -.4 4 0 4 C.4 4 .6 4.4 1.2 4.4 C2.2 4.4 4 2.6 4 .2 C4 -2.6 1.6 -3.4 0 -2.2 Z M.2 -2.8 C.2 -4 1 -4.8 2 -5 C2 -3.8 1.2 -3 .2 -2.8 Z";

// Apple TV 4K: the squircle seen from above at an angle, its matte top with
// the apple alone, its glossy band, and the silver Siri Remote lying by it.
function strAppleTv(c) {
  const sd = ntId(), tp = ntId(), bl = ntId();
  // A rounded square in that view: a diamond whose corners are rounded off.
  const P = [[24, 82], [54, 69], [84, 82], [54, 95]], f = .3;
  const lerp = (a, b, k) => [+(a[0] + (b[0] - a[0]) * k).toFixed(2), +(a[1] + (b[1] - a[1]) * k).toFixed(2)];
  const top = (dy = 0) => P.map((c, i) => { const a = lerp(c, P[(i + 3) % 4], f), b = lerp(c, P[(i + 1) % 4], f);
    return `${i ? "L" : "M"}${a[0]} ${a[1] + dy} Q${c[0]} ${c[1] + dy} ${b[0]} ${b[1] + dy}`; }).join(" ") + " Z";
  const ex = (i) => +(.25 * lerp(P[i], P[(i + 3) % 4], f)[0] + .5 * P[i][0] + .25 * lerp(P[i], P[(i + 1) % 4], f)[0]).toFixed(2);
  return `<defs><linearGradient id="${sd}" x1="0" x2="1"><stop offset="0" stop-color="#0b0c0e"/><stop offset=".35" stop-color="#3a3e44"/><stop offset=".55" stop-color="#121417"/><stop offset="1" stop-color="#050607"/></linearGradient>
<radialGradient id="${tp}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#2e3135"/><stop offset="1" stop-color="#17191c"/></radialGradient>
<filter id="${bl}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
${strTile(c, 52, 44)}
<path d="${top(12.4)}" fill="#000" opacity=".28" filter="url(#${bl})" transform="translate(2 0)"/>
<path d="${top(10)}" fill="url(#${sd})"/><rect x="${ex(0)}" y="82" width="${+(ex(2) - ex(0)).toFixed(2)}" height="10" fill="url(#${sd})"/>
<path d="${top()}" fill="url(#${tp})"/>
<path d="M33 79.4 L44 74.4" fill="none" stroke="#ffffff" stroke-width=".6" opacity=".1" stroke-linecap="round"/>
<g transform="translate(54 82) scale(1.2 .55)"><path d="${STR_APPLE}" fill="#08090a"/></g>
${strLed(c, 44, 92.6, "#ffffff", .6)}
${strMute(c, 94, 60)}`;
}
// The three-quarter view of the streaming boxes, the Apple TV's: a box's top
// is a diamond, its edges running down to the right along A and down to the
// left along B, its corners rounded, its two front faces below it.
const ISO_A = [.9177, .3971];
const ISO_B = [-.9177, .3971];
function strIsoGeom(cx, cy, a, b, r, lift = [0, 0, 0, 0]) {
  const ha = [ISO_A[0] * a / 2, ISO_A[1] * a / 2], hb = [ISO_B[0] * b / 2, ISO_B[1] * b / 2];
  // Left, top (back), right, front.
  const P = [[cx - ha[0] + hb[0], cy - ha[1] + hb[1]], [cx - ha[0] - hb[0], cy - ha[1] - hb[1]], [cx + ha[0] - hb[0], cy + ha[1] - hb[1]], [cx + ha[0] + hb[0], cy + ha[1] + hb[1]]]
    .map((p, i) => [p[0], p[1] - lift[i]]);
  const n = (v) => +v.toFixed(2);
  const toward = (c, o) => { const len = Math.hypot(o[0] - c[0], o[1] - c[1]); const k = Math.min(.45, r / (len || 1)); return [c[0] + (o[0] - c[0]) * k, c[1] + (o[1] - c[1]) * k]; };
  const corner = (i) => [toward(P[i], P[(i + 3) % 4]), P[i], toward(P[i], P[(i + 1) % 4])];
  const top = (dy = 0) => [0, 1, 2, 3].map((i) => { const [a1, c, b1] = corner(i);
    return `${i ? "L" : "M"}${n(a1[0])} ${n(a1[1] + dy)} Q${n(c[0])} ${n(c[1] + dy)} ${n(b1[0])} ${n(b1[1] + dy)}`; }).join(" ") + " Z";
  const ext = (i) => { const [a1, c, b1] = corner(i); return [n(.25 * a1[0] + .5 * c[0] + .25 * b1[0]), n(.25 * a1[1] + .5 * c[1] + .25 * b1[1])]; };
  return { P, top, L: ext(0), R: ext(2), F: P[3] };
}
// A box in that view: its band of sides lit from the left, darker on the
// right face, its top, its shadow on the table.
function strIsoBox(g, h, topFill, faces, shadow = .28) {
  const sd = ntId(), bl = ntId();
  const [L, R, F] = [g.L, g.R, g.F];
  const k = Math.max(0, Math.min(1, (F[0] - L[0]) / ((R[0] - L[0]) || 1)));
  return `<defs><linearGradient id="${sd}" gradientUnits="userSpaceOnUse" x1="${L[0]}" y1="0" x2="${R[0]}" y2="0"><stop offset="0" stop-color="${faces[0]}"/><stop offset="${(k * .7).toFixed(3)}" stop-color="${faces[1]}"/>
<stop offset="${k.toFixed(3)}" stop-color="${faces[2]}"/><stop offset="${Math.min(1, k + .04).toFixed(3)}" stop-color="${faces[3]}"/><stop offset="1" stop-color="${faces[4]}"/></linearGradient>
<filter id="${bl}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
<path d="${g.top(h + 2.4)}" fill="#000" opacity="${shadow}" filter="url(#${bl})" transform="translate(2 0)"/>
<path d="${g.top(h)}" fill="url(#${sd})"/><path d="M${L[0]} ${L[1]} L${R[0]} ${R[1]} L${R[0]} ${R[1] + h} L${L[0]} ${L[1] + h} Z" fill="url(#${sd})"/>
<path d="${g.top()}" fill="${topFill}"/>`;
}
const STR_DARK_FACES = ["#0b0c0e", "#2c2f34", "#3a3e44", "#121417", "#050607"];
// A mark laid on a box's top, along its A edge; on its left face.
const strIsoTop = (x, y, inner) => `<g transform="matrix(.9177 .3971 -.9177 .3971 ${x} ${y})">${inner}</g>`;
const strIsoLeft = (x, y, inner) => `<g transform="matrix(.9177 .3971 0 1 ${x} ${y})">${inner}</g>`;
// A point on the left face: t along its top edge, d below it.
const strOnLeft = (g, t, d) => [+(g.P[0][0] + (g.P[3][0] - g.P[0][0]) * t).toFixed(2), +(g.P[0][1] + (g.P[3][1] - g.P[0][1]) * t + d).toFixed(2)];
const strOnRight = (g, t, d) => [+(g.P[3][0] + (g.P[2][0] - g.P[3][0]) * t).toFixed(2), +(g.P[3][1] + (g.P[2][1] - g.P[3][1]) * t + d).toFixed(2)];
const strTopGrad = (id, a = "#30343a", b = "#16181b") => `<radialGradient id="${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
// A disc lying on the table, seen the same way: an ellipse and its band.
function strIsoDisc(cx, cy, rad, h, topFill, faces) {
  const rx = +(rad * 1.298).toFixed(2), ry = +(rad * .5616).toFixed(2), sd = ntId(), bl = ntId();
  return `<defs><linearGradient id="${sd}" x1="0" x2="1"><stop offset="0" stop-color="${faces[0]}"/><stop offset=".3" stop-color="${faces[1]}"/><stop offset=".55" stop-color="${faces[3]}"/><stop offset="1" stop-color="${faces[4]}"/></linearGradient>
<filter id="${bl}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
<ellipse cx="${cx + 2}" cy="${cy + h + 2.4}" rx="${rx}" ry="${ry}" fill="#000" opacity=".28" filter="url(#${bl})"/>
<path d="M${cx - rx} ${cy} V${cy + h} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h} V${cy} Z" fill="url(#${sd})"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${topFill}"/>`;
}

// Fire TV Cube: the cube in fabric, its glossy top and the blue light bar
// along its front edge.
function strFireCube(c) {
  const g = strIsoGeom(60, 50, 38, 38, 4), t = ntId(), h = ntId(), lb = ntId(), gl = ntId();
  const [p0, p3, p2] = [g.P[0], g.P[3], g.P[2]], H = 40;
  return `<defs>${strTopGrad(t, "#3a3e44", "#0e1012")}${spkHoles(h, "#000000", 1.15, .36)}${ntBlur(gl, 1.4)}
<linearGradient id="${lb}" x1="0" x2="1"><stop offset="0" stop-color="#00e5ff" stop-opacity=".25"/><stop offset=".5" stop-color="#2979ff"/><stop offset="1" stop-color="#00e5ff" stop-opacity=".25"/></linearGradient></defs>
${strTile(c, 60, 18)}
${strIsoBox(g, H, `url(#${t})`, ["#16181b", "#2c2f34", "#33363b", "#141619", "#08090a"])}
<path d="M${p0[0] + 1} ${p0[1] + 3} L${p3[0]} ${p3[1] + 3} V${p3[1] + H - 1} L${p0[0] + 1} ${p0[1] + H - 1} Z" fill="url(#${h})"/>
<path d="M${p3[0] + 1} ${p3[1] + 3} L${p2[0] - 3} ${p2[1] + 4} V${p2[1] + H - 2} L${p3[0] + 1} ${p3[1] + H - 1} Z" fill="url(#${h})" opacity=".7"/>
${c.on ? `<path class="nta-glow" d="M${p0[0] + 4} ${p0[1] + 1.4} L${p3[0] - 3} ${p3[1] - .4}" stroke="url(#${lb})" stroke-width="2" stroke-linecap="round" filter="url(#${gl})"/><path d="M${p0[0] + 5} ${p0[1] + 1.4} L${p3[0] - 4} ${p3[1] - .4}" stroke="url(#${lb})" stroke-width=".9" stroke-linecap="round"/>` : ""}
${strIsoLeft(...strOnLeft(g, .32, 33), `<text x="0" y="0" font-size="4" font-weight="700" fill="#7d848b" ${NT_FONT}>amazon</text><path d="M1 1.2 Q7 3.2 13 1" fill="none" stroke="#ff9900" stroke-width=".6" stroke-linecap="round"/>`)}
${strMute(c, 98, 46)}`;
}
// Fire TV Stick, or any stick: the stick lying with its HDMI plug and its
// power cable; a Roku stick with its purple end.
function strStick(c, fire) {
  const g = strIsoGeom(56, 78, 66, 14, 4), t = ntId(), m = ntId();
  const end = strOnRight(g, .5, 4), plug = strIsoGeom(end[0] + 7, end[1] - 1, 10, 7, 1);
  const accent = c.brand || "";
  return `<defs>${strTopGrad(t)}${ntV(m, "#f1f3f5", "#aeb5bb")}</defs>
${strTile(c, 50, 44)}
<path d="M${g.L[0] + 2} ${g.L[1] + 4} Q${g.L[0] - 8} ${g.L[1] + 5} ${g.L[0] - 10} ${g.L[1] + 14} T${g.L[0] - 16} ${g.L[1] + 24}" fill="none" stroke="#1a1c1f" stroke-width="1.6" stroke-linecap="round"/>
${strIsoBox(g, 9, `url(#${t})`, STR_DARK_FACES)}
${strIsoBox(plug, 4, "#f7f8f9", ["#c9ced3", "#e9ecef", "#f1f3f5", "#aeb5bb", "#8f969d"], .1)}
${accent ? `<path d="${strIsoGeom(56 - 26 * .9177, 78 - 26 * .3971, 14, 14, 4).top()}" fill="${accent}"/>` : ""}
${fire ? strIsoTop(46, 74, `<text x="0" y="1.6" font-size="5.6" font-weight="700" fill="#7d848b" ${NT_FONT}>fire tv</text>`) : ""}
${strLed(c, ...strOnLeft(g, .12, 4.5), "#ffffff", .6)}${strMute(c, 96, 60)}`;
}
// Google TV Streamer: the porcelain wedge, low at the front and rising to
// the back.
function strGoogleStreamer(c) {
  const g = strIsoGeom(60, 76, 56, 40, 9, [3, 7, 3, 0]), t = ntId();
  return `<defs><linearGradient id="${t}" x1="0" y1="1" x2=".4" y2="0"><stop offset="0" stop-color="#e4e0d8"/><stop offset="1" stop-color="#faf8f4"/></linearGradient></defs>
${strTile(c, 60, 34)}
${strIsoBox(g, 7, `url(#${t})`, ["#bdb6aa", "#d6d0c5", "#ddd8ce", "#bfb8ac", "#a59e91"], .22)}
${strLed(c, ...strOnLeft(g, .8, 3.6), "#ffffff", .6)}${strMute(c, 98, 56)}`;
}
// Chromecast with Google TV: the snow-white puck lying flat, its cable
// running to the HDMI plug.
function strChromecast(c) {
  const t = ntId();
  const plug = strIsoGeom(102, 99, 9, 6, 1);
  return `<defs><radialGradient id="${t}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e1dc"/></radialGradient></defs>
${strTile(c, 52, 46)}
<path d="M80 88 Q94 89 96 96 T102 99" fill="none" stroke="#c9c6bf" stroke-width="3" stroke-linecap="round"/><path d="M80 88 Q94 89 96 96 T102 99" fill="none" stroke="#f1efea" stroke-width="2" stroke-linecap="round"/>
${strIsoBox(plug, 4, "#f7f6f2", ["#d9d6cf", "#ece9e3", "#f1efea", "#c9c6bf", "#b3b0a9"], .1)}
${strIsoDisc(54, 86, 22, 6, `url(#${t})`, ["#c9c6bf", "#e3e1dc", "#ece9e3", "#d1cec7", "#a9a6a0"])}
<text x="0" y="0" transform="translate(54 87.6) scale(1.3 .56)" text-anchor="middle" font-size="9" font-weight="700" fill="#c3c0b9" ${NT_FONT}>G</text>
${strLed(c, 44, 96, "#ffffff", .55)}${strMute(c, 90, 62)}`;
}
// NVIDIA Shield TV (2019): the matte black tube lying on the table along the
// boxes' A edge, about four times as long as it is wide, the seam ring near
// its back end, the NVIDIA eye and name on its flank by the near end, and
// that end open: a thin rim around the recessed face with the ports.
function strShield(c) {
  const b = ntId(), bl = ntId(), rc = ntId();
  const n = (v) => +v.toFixed(2), r = 9.2, len = 74, C = [56, 79];
  const p0 = [C[0] - ISO_A[0] * len / 2, C[1] - ISO_A[1] * len / 2], p1 = [C[0] + ISO_A[0] * len / 2, C[1] + ISO_A[1] * len / 2];
  // The tube's section, a circle across the axis: along B and up.
  const u = [ISO_B[0] * r, ISO_B[1] * r], v = [0, -r];
  const at = (p, t, k = 1) => [n(p[0] + (u[0] * Math.cos(t) + v[0] * Math.sin(t)) * k), n(p[1] + (u[1] * Math.cos(t) + v[1] * Math.sin(t)) * k)];
  const along = (k) => [p0[0] + (p1[0] - p0[0]) * k, p0[1] + (p1[1] - p0[1]) * k];
  // Where the outline runs along the axis: the section's tangent there is A.
  const cr = (p, q) => p[0] * q[1] - p[1] * q[0];
  const hi = Math.atan2(cr(v, ISO_A), cr(u, ISO_A)), lo = hi - Math.PI;
  const arc = (p, t0, t1, k = 1, m = 24) => Array.from({ length: m + 1 }, (_, i) => at(p, t0 + (t1 - t0) * i / m, k)).map((q) => `${q[0]} ${q[1]}`).join(" L");
  const end = (p) => `matrix(${n(u[0])} ${n(u[1])} ${v[0]} ${v[1]} ${n(p[0])} ${n(p[1])})`;
  const ring = (k) => `M${arc(along(k), hi, lo, 1, 18)}`;
  const name = at(along(.8), .55);
  const tg = [-u[0] * Math.sin(.55) + v[0] * Math.cos(.55), -u[1] * Math.sin(.55) + v[1] * Math.cos(.55)], tl = Math.hypot(tg[0], tg[1]);
  return `<defs><linearGradient id="${b}" gradientUnits="userSpaceOnUse" x1="${at(C, hi)[0]}" y1="${at(C, hi)[1]}" x2="${at(C, lo)[0]}" y2="${at(C, lo)[1]}">
<stop offset="0" stop-color="#1a1c1f"/><stop offset=".2" stop-color="#34383d"/><stop offset=".4" stop-color="#222529"/><stop offset=".8" stop-color="#0e1012"/><stop offset="1" stop-color="#050607"/></linearGradient>
<radialGradient id="${rc}" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#050607"/><stop offset=".75" stop-color="#101214"/><stop offset="1" stop-color="#1c1f22"/></radialGradient>
<filter id="${bl}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="1.8"/></filter></defs>
${strTile(c, 50, 40)}
<path d="M${at(p0, lo).join(" ")} L${at(p1, lo).join(" ")}" stroke="#000" stroke-width="8" stroke-linecap="round" opacity=".35" filter="url(#${bl})" transform="translate(1.5 2.8)"/>
<path d="M${arc(p1, hi, hi + Math.PI)} L${arc(p0, hi - Math.PI, hi)} Z" fill="url(#${b})"/>
<path d="${ring(.2)}" fill="none" stroke="#050607" stroke-width=".8"/><path d="${ring(.212)}" fill="none" stroke="#3a3e44" stroke-width=".3"/>
<g transform="${end(p1)}"><circle r="1" fill="#26292d"/><circle r=".86" fill="url(#${rc})"/>
<rect x="-.38" y="-.12" width=".34" height=".3" rx=".03" fill="#000" stroke="#3a3e44" stroke-width=".25" vector-effect="non-scaling-stroke"/>
<circle cx=".26" cy=".22" r=".11" fill="#000" stroke="#3a3e44" stroke-width=".25" vector-effect="non-scaling-stroke"/><circle cx=".26" cy="-.06" r=".11" fill="#000" stroke="#3a3e44" stroke-width=".25" vector-effect="non-scaling-stroke"/>
${Array.from({ length: 14 }, (_, i) => { const t = i / 14 * 2 * Math.PI; return `<circle cx="${n(Math.cos(t) * .72)}" cy="${n(Math.sin(t) * .72)}" r=".05" fill="#2c3035"/>`; }).join("")}</g>
<g transform="matrix(${n(ISO_A[0])} ${n(ISO_A[1])} ${n(-tg[0] / tl)} ${n(-tg[1] / tl)} ${name[0]} ${name[1]})" fill="#4a5056"><path d="M-12.6 -.9 Q-11 -2.1 -9.4 -.9 Q-11 .3 -12.6 -.9 Z"/><text x="-8.8" y=".2" font-size="2.9" font-weight="800" letter-spacing=".2" ${NT_FONT}>NVIDIA</text></g>
${strLed(c, ...at(p1, Math.PI / 2, .9), "#76ff03", 1)}
${strMute(c, 96, 58)}`;
}
// NVIDIA Shield TV Pro: the thin black slab lying flat, its long edge on the
// left face, its top folded into facets as on the device: the big glossy
// one at the back, a matte triangle on the left, the matte front one, a
// matte one on the right and the small one at the front right with the eye,
// and the green light along the crease between the glossy and the front
// facets, turning sharply back up the right crease.
function strShieldPro(c) {
  const g = strIsoGeom(60, 70, 62, 42, 2), gs = ntId(), ref = ntId(), gl = ntId();
  // The device's corners seen from above, its long edge at the front.
  const [TL, TR, BR, BL] = [g.P[1], g.P[2], g.P[3], g.P[0]];
  const Q = (x, y) => [+(TL[0] + (TR[0] - TL[0]) * x + (BL[0] - TL[0]) * y).toFixed(2), +(TL[1] + (TR[1] - TL[1]) * x + (BL[1] - TL[1]) * y).toFixed(2)];
  const P = (...pts) => "M" + pts.map((p) => `${p[0]} ${p[1]}`).join(" L") + " Z";
  const lerp = (p, q, k) => [+(p[0] + (q[0] - p[0]) * k).toFixed(2), +(p[1] + (q[1] - p[1]) * k).toFixed(2)];
  const A = Q(.27, .2), B = Q(.79, .58), E = Q(.74, 1);
  const lit = ["playing", "paused", "home"].includes(c.st);
  const col = lit ? "#76ff03" : c.st === "standby" ? "#ffb300" : "#30343a";
  const s0 = lerp(A, B, .2), s2 = lerp(B, TR, .25);
  const strip = `M${s0[0]} ${s0[1]} L${B[0]} ${B[1]} L${s2[0]} ${s2[1]}`;
  const logo = Q(.86, .84);
  return `<defs><linearGradient id="${gs}" gradientUnits="userSpaceOnUse" x1="${TL[0]}" y1="${TL[1]}" x2="${B[0]}" y2="${B[1]}"><stop offset="0" stop-color="#16181b"/><stop offset=".5" stop-color="#2a2d32"/><stop offset="1" stop-color="#0c0d0f"/></linearGradient>
<linearGradient id="${ref}" gradientUnits="userSpaceOnUse" x1="${Q(.42, 0)[0]}" y1="${Q(.42, 0)[1]}" x2="${Q(.6, .45)[0]}" y2="${Q(.6, .45)[1]}"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".24"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
${ntBlur(gl, 1.4)}</defs>
${strTile(c, 62, 30)}
${strIsoBox(g, 4.5, "#141619", STR_DARK_FACES)}
<path d="${P(TL, A, BL)}" fill="#272a2e"/>
<path d="${P(A, B, E, BL)}" fill="#181a1d"/>
<path d="${P(B, BR, E)}" fill="#1e2124"/>
<path d="${P(TR, BR, B)}" fill="#222529"/>
<path d="${P(TL, TR, B, A)}" fill="url(#${gs})"/>
<path d="${P(TL, TR, B, A)}" fill="url(#${ref})"/>
<path d="M${TL[0]} ${TL[1]} L${A[0]} ${A[1]} L${BL[0]} ${BL[1]} M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${TR[0]} ${TR[1]} M${B[0]} ${B[1]} L${BR[0]} ${BR[1]} M${B[0]} ${B[1]} L${E[0]} ${E[1]}" fill="none" stroke="#3a3e44" stroke-width=".35" stroke-linejoin="round"/>
${c.on ? `<path class="nta-glow" d="${strip}" fill="none" stroke="#76ff03" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" filter="url(#${gl})" opacity=".9"/>` : ""}
<path d="${strip}" fill="none" stroke="${col}" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
${lit ? `<path d="${strip}" fill="none" stroke="#eaffc8" stroke-width=".3" stroke-linejoin="round" stroke-linecap="round"/>` : ""}
${strIsoTop(...logo, `<path d="M-1.8 0 Q0 -1.3 1.8 0 Q0 1.3 -1.8 0 Z M-.7 0 Q0 -.6 .7 0 Q0 .6 -.7 0 Z" fill="#4c5258" fill-rule="evenodd"/>`)}
${strMute(c, 100, 50)}`;
}
// Roku Ultra: the black rounded box, the name on its glossy top and its
// purple tag.
function strRoku(c) {
  const g = strIsoGeom(60, 70, 44, 44, 8), t = ntId();
  const tag = strOnRight(g, .55, 3);
  return `<defs>${strTopGrad(t)}</defs>
${strTile(c, 60, 32)}
${strIsoBox(g, 16, `url(#${t})`, STR_DARK_FACES)}
${strIsoTop(50, 66, `<text x="0" y="2.4" font-size="8.6" font-weight="800" font-style="italic" fill="#8f98a2" ${NT_FONT}>Roku</text>`)}
<path d="M${tag[0]} ${tag[1]} l4 -1.7 v7 l-4 1.7 Z" fill="#6f2da8"/>
${strLed(c, ...strOnLeft(g, .75, 8), "#ffffff", .6)}${strMute(c, 98, 52)}`;
}
// Xiaomi TV Box S: the matte black square with very round corners.
function strMiBox(c) {
  const g = strIsoGeom(60, 72, 46, 46, 11), t = ntId();
  return `<defs>${strTopGrad(t, "#2c2f33", "#1d1f22")}</defs>
${strTile(c, 60, 34)}
${strIsoBox(g, 13, `url(#${t})`, ["#0e0f11", "#25272b", "#2b2d31", "#151719", "#0a0b0c"])}
${strIsoTop(56, 70, `<text x="0" y="2" font-size="6" font-weight="700" fill="#4a4f55" ${NT_FONT}>mi</text>`)}
${strLed(c, ...strOnLeft(g, .78, 6.5), "#ffffff", .6)}${strMute(c, 98, 54)}`;
}
// Freebox Pop player: the black puck, its name on top and its light.
function strFreebox(c) {
  const t = ntId();
  return `<defs>${strTopGrad(t, "#3c4046", "#121417")}</defs>
${strTile(c, 60, 40)}
${strIsoDisc(60, 80, 26, 11, `url(#${t})`, ["#08090a", "#25282c", "#2e3136", "#121417", "#050607"])}
<text x="0" y="0" transform="translate(60 83) scale(1.3 .56)" text-anchor="middle" font-size="9" font-weight="800" font-style="italic" fill="#7d848b" ${NT_FONT}>free</text>
${strLed(c, 60, 100, "#ffffff", .6)}${strMute(c, 98, 56)}`;
}
// An operator's set-top box (Orange, Bouygues, SFR): the wide glossy box,
// its display with the channel and the operator's coloured light.
function strDecoder(c) {
  const g = strIsoGeom(58, 71, 70, 36, 2), t = ntId();
  const lit = ["playing", "paused", "home"].includes(c.st);
  const disp = c.st === "off" ? "" : c.st === "standby" ? "- -" : c.channel || (c.st === "home" ? "TV" : "\u25b6");
  const [L, T, R, F] = g.P;
  const mid = (p, q, k) => [+(p[0] + (q[0] - p[0]) * k).toFixed(2), +(p[1] + (q[1] - p[1]) * k).toFixed(2)];
  const d1 = mid(T, R, .3), d2 = mid(L, F, .3), d3 = mid(T, R, .75), d4 = mid(L, F, .75);
  return `<defs>${strTopGrad(t, "#34383e", "#0e1012")}</defs>
${strTile(c, 58, 30)}
${strIsoBox(g, 11, `url(#${t})`, STR_DARK_FACES)}
<path d="M${d1[0]} ${d1[1]} L${d2[0]} ${d2[1]} M${d3[0]} ${d3[1]} L${d4[0]} ${d4[1]}" stroke="#4a4f55" stroke-width=".6" opacity=".7"/>
${strIsoLeft(...strOnLeft(g, .58, 2.6), `<rect x="0" y="0" width="20" height="6.4" rx="1" fill="#05070a"/>${disp ? `<text x="10" y="5" text-anchor="middle" font-size="4.8" font-weight="700" fill="${lit ? "#7fffd4" : "#ffb300"}" ${NT_FONT}>${esc(String(disp).slice(0, 5))}</text>` : ""}`)}
${strIsoLeft(...strOnLeft(g, .08, 4.4), `<rect x="0" y="0" width="5" height="1.8" rx=".9" fill="${c.st === "off" ? "#3a3e44" : c.st === "standby" ? "#ffb300" : c.brand || "#ffffff"}"${c.on ? ` class="nta-glow"` : ""}/>`)}
${strMute(c, 100, 50)}`;
}
// An Android TV box, or any other: the small black box and its blue light.
function strBox(c) {
  const g = strIsoGeom(60, 75, 40, 40, 6), t = ntId();
  return `<defs>${strTopGrad(t)}</defs>
${strTile(c, 60, 40)}
${strIsoBox(g, 12, `url(#${t})`, STR_DARK_FACES)}
${strLed(c, ...strOnLeft(g, .7, 6), "#2979ff", .8)}${strMute(c, 96, 56)}`;
}
// Game consoles. Sparks rise while a game runs; a console's light is lit
// when it is on, amber in rest mode, dark when it is off.
// What rises while a game runs: the PlayStation symbols, the Xbox buttons,
// or a pixel heart and coin on the Nintendo and the retro ones.
const CON_PLAY = {
  ps: [`<path d="M0 -2.8 L2.6 1.6 H-2.6 Z" fill="none" stroke="#2ec27e" stroke-width="1.1" stroke-linejoin="round"/>`, `<circle r="2.5" fill="none" stroke="#ff4d4d" stroke-width="1.1"/>`,
    `<path d="M-2.1 -2.1 L2.1 2.1 M2.1 -2.1 L-2.1 2.1" stroke="#4d8dff" stroke-width="1.1" stroke-linecap="round"/>`, `<rect x="-2.2" y="-2.2" width="4.4" height="4.4" fill="none" stroke="#ff7ac8" stroke-width="1.1"/>`],
  xbox: [["A", "#3fb950"], ["B", "#e5484d"], ["X", "#3b82f6"], ["Y", "#f5b301"]].map(([l, col]) => `<circle r="3" fill="${col}"/><text y="1.3" font-size="3.6" font-weight="700" fill="#fff" text-anchor="middle" ${NT_FONT}>${l}</text>`),
  nin: [`<path d="M-2 -2 h1.3 v.7 h1.4 v-.7 h1.3 v.7 h.7 v2 h-.7 v.7 h-.7 v.7 h-.7 v.7 h-.6 v-.7 h-.7 v-.7 h-.7 v-.7 h-.7 v-2 h.7 Z" fill="#e53935"/>`, `<ellipse rx="2" ry="2.8" fill="#fbc02d" stroke="#c88a00" stroke-width=".6"/><rect x="-.4" y="-1.6" width=".8" height="3.2" fill="#c88a00"/>`,
    `<path d="M-2 -2 h1.3 v.7 h1.4 v-.7 h1.3 v.7 h.7 v2 h-.7 v.7 h-.7 v.7 h-.7 v.7 h-.6 v-.7 h-.7 v-.7 h-.7 v-.7 h-.7 v-2 h.7 Z" fill="#e53935"/>`],
};
const conSparks = (c, x, y, kind = "nin") => (c.st === "playing" ? `<g class="nt-run">${CON_PLAY[kind].map((g, i) => { const [dx, dy] = [[-12, 10], [0, 0], [11, 8], [20, -2]][i]; return `<g class="nta-rise ntd${i * 2 + 1}"><g transform="translate(${x + dx} ${y + dy})">${g}</g></g>`; }).join("")}</g>` : "");
const conLit = (c, on, rest = "#ffa000", off = "#3a3f45") => (c.on ? on : c.st === "rest" ? rest : off);
const conLed = (c, x, y, r, on, rest = "#ffa000") => `<circle class="${c.on ? "nta-glow" : ""}" cx="${x}" cy="${y}" r="${r}" fill="${conLit(c, on, rest)}"/>`;
const conNum = (v) => +v.toFixed(1);
// A console seen from the front and a little above: its front face, rounded
// at the bottom, and its top narrowing away to the back. at(u, v) gives a
// point on that top, u across from the left, v from the front edge back.
function conBox(x, y, w, h, d, k, r, front, top, edge = "") {
  const st = edge ? ` stroke="${edge}" stroke-width=".5" stroke-linejoin="round"` : "";
  return `<path d="M${x} ${y} L${x + k} ${y - d} H${x + w - k} L${x + w} ${y} Z" fill="${top}"${st}/>
<path d="M${x} ${y} H${x + w} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} Z" fill="${front}"${st}/>
<path d="M${x + 1} ${y + .5} H${x + w - 1}" stroke="#fff" stroke-width=".6" opacity=".22"/>`;
}
const conAt = (x, y, w, d, k) => (u, v) => [conNum(x + k * v + u * (w - 2 * k * v)), conNum(y - d * v)];
const conPt = (p) => p.join(" ");
// A strip across a box's top, from u0 to u1 and v0 to v1.
const conQuad = (at, u0, u1, v0, v1, fill, extra = "") => `<path d="M${conPt(at(u0, v0))} L${conPt(at(u1, v0))} L${conPt(at(u1, v1))} L${conPt(at(u0, v1))} Z" fill="${fill}"${extra}/>`;
// The shadow a console casts where it stands: dark right under its edge,
// fading wider around it.
function conFloor(x0, x1, y) {
  const b = ntId();
  return `<filter id="${b}" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="1.3"/></filter>
<ellipse cx="${conNum((x0 + x1) / 2)}" cy="${conNum(y + 1.4)}" rx="${conNum((x1 - x0) / 2 + 5)}" ry="2.8" fill="#000" opacity=".16" filter="url(#${b})"/>
<rect x="${conNum(x0 + 1.5)}" y="${conNum(y - 1.4)}" width="${conNum(x1 - x0 - 3)}" height="2.8" rx="1.4" fill="#000" opacity=".34" filter="url(#${b})"/>`;
}
// A handheld lifted a little above the table: a soft shadow under it.
function conFloat(x0, x1, y) {
  const b = ntId();
  return `<filter id="${b}" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="1.8"/></filter><ellipse cx="${conNum((x0 + x1) / 2)}" cy="${conNum(y + 6)}" rx="${conNum((x1 - x0) * .42)}" ry="2.2" fill="#000" opacity=".22" filter="url(#${b})"/>`;
}
// A controller port: a rounded socket and its pins.
const conPort = (x, y, w, h, body, hole = "#141518") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * .3}" fill="${body}"/><rect x="${conNum(x + w * .18)}" y="${conNum(y + h * .3)}" width="${conNum(w * .64)}" height="${conNum(h * .4)}" rx=".5" fill="${hole}"/>`;
// What a handheld's screen shows: a game while one runs, the home menu when
// it is only on, nothing when it is off or asleep.
function conScreen(c, x, y, w, h, id) {
  if (c.st === "playing") {
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec6ff"/><stop offset=".62" stop-color="#bfe8ff"/><stop offset=".62" stop-color="#5cb85c"/><stop offset="1" stop-color="#3d8b3d"/></linearGradient></defs>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="url(#${id})"/>
<path d="M${x} ${conNum(y + h * .66)} Q${conNum(x + w * .3)} ${conNum(y + h * .44)} ${conNum(x + w * .55)} ${conNum(y + h * .62)} T${x + w} ${conNum(y + h * .58)} V${y + h} H${x} Z" fill="#4caf50"/>
<circle cx="${conNum(x + w * .78)}" cy="${conNum(y + h * .26)}" r="${conNum(h * .12)}" fill="#ffd54f"/>
<g class="nta-pop"><rect x="${conNum(x + w * .3)}" y="${conNum(y + h * .5)}" width="${conNum(w * .09)}" height="${conNum(h * .16)}" rx=".6" fill="#e53935"/><circle cx="${conNum(x + w * .345)}" cy="${conNum(y + h * .46)}" r="${conNum(h * .06)}" fill="#ffcc80"/></g>`;
  }
  if (c.on) {
    const tw = (w - 8) / 4;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="#eceff1"/>${[0, 1, 2, 3].map((i) => `<rect x="${conNum(x + 2 + i * (tw + 1.33))}" y="${conNum(y + h * .32)}" width="${conNum(tw)}" height="${conNum(h * .36)}" rx=".6" fill="${["#ef5350", "#42a5f5", "#ffca28", "#66bb6a"][i]}"/>`).join("")}`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="#0d0f12"/><path d="M${x + 2} ${y + 2} L${conNum(x + w * .4)} ${y + 2} L${x + 2} ${conNum(y + h * .7)} Z" fill="#fff" opacity=".06"/>`;
}
// The PlayStation mark, small: the P standing, the S lying flat in front.
const conPsLogo = (x, y, s, mono = "") => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round" stroke-width="1.1"><path d="M-.4 1.4 V-4 Q3 -4 3 -2 Q3 0 -.4 -.2" stroke="${mono || "#e53935"}"/>
<path d="M3.8 .6 H-1.6 Q-3.6 .6 -3.6 1.5 Q-3.6 2.4 -1.6 2.4" stroke="${mono || "#fbc02d"}"/><path d="M-1.6 2.4 H1.8 Q3.8 2.4 3.8 3.3 Q3.8 4.2 1.8 4.2 H-3.6" stroke="${mono || "#1e88e5"}"/></g>`;

// PlayStation: the grey box, its round lid, Open on the back corner, Reset
// and Power at the front, two controller ports under their card slots.
function conPs1(c) {
  const f = ntId(), t = ntId(), l = ntId();
  const at = conAt(10, 80, 100, 26, 8);
  const [lx, ly] = at(.53, .52), [ox, oy] = at(.9, .74), [rx, ry] = at(.09, .3), [px, py] = at(.19, .3);
  return `<defs>${ntV(f, "#c7c6c1", "#a6a5a0")}${ntV(t, "#c9c8c3", "#e3e2dd")}<radialGradient id="${l}" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#e8e7e2"/><stop offset="1" stop-color="#c3c2bd"/></radialGradient></defs>
${conSparks(c, 60, 36, "ps")}${conFloor(10, 110, 102)}
${conBox(10, 80, 100, 22, 26, 8, 3, `url(#${f})`, `url(#${t})`, "#97968f")}
<ellipse cx="${lx}" cy="${ly + .8}" rx="23" ry="8.8" fill="#a9a8a3"/><ellipse cx="${lx}" cy="${ly}" rx="22.4" ry="8.4" fill="url(#${l})" stroke="#9c9b96" stroke-width=".5"/>
<ellipse cx="${lx}" cy="${ly}" rx="17" ry="6.2" fill="none" stroke="#c9c8c3" stroke-width=".6"/><ellipse cx="${lx}" cy="${ly}" rx="3.4" ry="1.3" fill="#b4b3ae"/>
${conPsLogo(lx - 10, ly + 2.2, .7)}
<ellipse cx="${ox}" cy="${oy + .5}" rx="4" ry="1.9" fill="#8f8e89"/><ellipse cx="${ox}" cy="${oy}" rx="3.6" ry="1.6" fill="#d2d1cc" stroke="#9c9b96" stroke-width=".4"/>
<ellipse cx="${rx}" cy="${ry + .5}" rx="2.8" ry="1.3" fill="#8f8e89"/><ellipse cx="${rx}" cy="${ry}" rx="2.5" ry="1.1" fill="#d2d1cc"/>
<ellipse cx="${px}" cy="${py + .5}" rx="3.2" ry="1.5" fill="#8f8e89"/><ellipse cx="${px}" cy="${py}" rx="2.9" ry="1.3" fill="#d2d1cc"/>
${conLed(c, px + 4.6, py + .6, .8, "#7cff6b")}
<rect x="24" y="84" width="14" height="2.2" rx=".6" fill="#3b3a38"/><rect x="66" y="84" width="14" height="2.2" rx=".6" fill="#3b3a38"/>
${conPort(23, 89, 16, 6.4, "#8d8c87", "#2d2c2a")}${conPort(65, 89, 16, 6.4, "#8d8c87", "#2d2c2a")}
<path d="M12 99 H108" stroke="#97968f" stroke-width=".5"/>`;
}
// PlayStation 2: the black slab, its ridges down the left of the top and the
// front, the tray, the reset and eject buttons with their lights.
function conPs2(c) {
  const f = ntId(), t = ntId();
  const X = 8, Y = 80, W = 104, D = 22, K = 7, at = conAt(X, Y, W, D, K);
  const ridges = Array.from({ length: 9 }, (_, i) => .02 + i * .034);
  const [lgx, lgy] = at(.74, .45);
  return `<defs>${ntV(f, "#26282c", "#121315")}${ntV(t, "#18191c", "#2f3236")}</defs>
${conSparks(c, 60, 40, "ps")}${conFloor(8, 112, 100)}
${conBox(X, Y, W, 20, D, K, 2, `url(#${f})`, `url(#${t})`)}
${ridges.map((u) => `<path d="M${conPt(at(u, 0))} L${conPt(at(u, 1))}" stroke="#08090a" stroke-width="1.5"/><path d="M${conPt(at(u + .012, 0))} L${conPt(at(u + .012, 1))}" stroke="#44474c" stroke-width=".4"/>`).join("")}
${ridges.map((u) => `<path d="M${conNum(X + u * W)} 80 V89" stroke="#08090a" stroke-width="1.5"/>`).join("")}
<text x="${lgx}" y="${lgy}" font-size="3.4" font-style="italic" font-weight="700" fill="#4a68c9" text-anchor="middle" ${NT_FONT}>PS2</text>
<path d="M8 89 H112" stroke="#060607" stroke-width="1.2"/><path d="M8 90 H112" stroke="#3a3d42" stroke-width=".4"/>
<path d="M46 84.6 H100" stroke="#060607" stroke-width="1.4"/><path d="M46 85.6 H100" stroke="#4a4d52" stroke-width=".4"/>
${[12, 26].map((x) => `<rect x="${x}" y="91.6" width="11" height="1.8" rx=".5" fill="#060607"/>${conPort(x, 95, 11, 3.6, "#33363b", "#060607")}`).join("")}
<circle cx="106" cy="84.6" r="1.6" fill="#2b2d31" stroke="#060607" stroke-width=".4"/>${conLed(c, 102.6, 84.6, .7, "#7cff6b", "#ff3d00")}
<circle cx="106" cy="94.6" r="1.6" fill="#2b2d31" stroke="#060607" stroke-width=".4"/><circle cx="102.6" cy="94.6" r=".7" fill="${conLit(c, "#2979ff", "#1a2a44", "#1a2a44")}"${c.on ? ` class="nta-glow"` : ""}/>`;
}
// PlayStation 3: the wide glossy black body, its top rounded from front to
// back, the glossy flap on the left, the chrome band with the slot on the
// right, the PlayStation mark, the USB ports and vents along the bottom.
function conPs3(c) {
  const t = ntId(), fl = ntId(), cr = ntId(), lo = ntId();
  return `<defs><linearGradient id="${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050506"/><stop offset=".55" stop-color="#2e3237"/><stop offset=".8" stop-color="#6b7178"/><stop offset="1" stop-color="#111214"/></linearGradient>
<linearGradient id="${fl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3e44"/><stop offset=".35" stop-color="#131417"/><stop offset="1" stop-color="#050506"/></linearGradient>
<linearGradient id="${cr}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#b9c0c6"/><stop offset=".55" stop-color="#8d949b"/><stop offset="1" stop-color="#e3e6e9"/></linearGradient>${ntV(lo, "#141517", "#050506")}</defs>
${conSparks(c, 60, 44, "ps")}${conFloor(8, 112, 104)}
<path d="M8 104 V80 Q8 68 22 68 H98 Q112 68 112 80 V104 Z" fill="url(#${lo})"/>
<path d="M8.4 81 Q8.4 68.6 22 68.6 H98 Q111.6 68.6 111.6 81 Z" fill="url(#${t})"/>
<path d="M9 81 H50 V92 Q50 94 48 94 H11 Q9 94 9 92 Z" fill="url(#${fl})"/>
<path d="M12 82.6 H46" stroke="#fff" stroke-width=".6" opacity=".25"/>
<path d="M50 81 H111 V89.4 H50 Z" fill="url(#${cr})"/><path d="M60 85.2 H107" stroke="#050506" stroke-width="1.3"/>
${conPsLogo(76, 91.2, .5)}
<path d="M95.6 91.6 a1.4 1.4 0 1 0 2 0 M96.6 90.9 V92.7" fill="none" stroke="#8a9097" stroke-width=".4"/>
<path d="M101 93 h2.6 M101.2 92.4 l1.1 -1.4 l1.1 1.4 Z" fill="#8a9097" stroke="#8a9097" stroke-width=".35"/>
${conLed(c, 92.6, 92, .5, "#7cff6b", "#ff3d00")}
<path d="M8 95.6 H112" stroke="#2c2f34" stroke-width=".5"/>
${[13, 20, 27, 34].map((x) => `<rect x="${x}" y="98.2" width="4.6" height="1.8" rx=".3" fill="#2e3136"/><rect x="${x + .6}" y="98.7" width="3.4" height=".8" fill="#050506"/>`).join("")}
${Array.from({ length: 26 }, (_, i) => `<path d="M${44 + i * 2.2} 97 V102.4" stroke="#000" stroke-width="1"/>`).join("")}`;
}
// PlayStation 4: a thin slab leaning forward, its top split between the
// glossy left and the matte right by the light bar; the Pro is three layers.
function conPs4(c, pro) {
  const gl = ntId(), mt = ntId(), fr = ntId(), lb = ntId(), rf = ntId();
  const bar = conLit(c, "#f4f8ff", "#ffa000", "#1b1d20");
  const X = 8, W = 104, D = 22, K = 8, Y = pro ? 76 : 82, at = conAt(X, Y, W, D, K);
  const split = pro ? 0 : .38;
  const glow = c.on ? ` filter="url(#${lb})" class="nta-glow"` : "";
  const top = pro ? `${conQuad(at, 0, 1, 0, 1, `url(#${mt})`)}${conPsLogo(...at(.5, .5), 1.1, "#5a5f66")}`
    : `${conQuad(at, 0, split, 0, 1, `url(#${gl})`)}${conQuad(at, 0, split, 0, 1, `url(#${rf})`)}${conQuad(at, split, 1, 0, 1, `url(#${mt})`)}${conPsLogo(...at(.1, .7), .8, "#6b7077")}
<path d="M${conPt(at(split, 0))} L${conPt(at(split, 1))}" stroke="#050506" stroke-width="2.4"/><path d="M${conPt(at(split, 0))} L${conPt(at(split, 1))}" stroke="${bar}" stroke-width="1.1"${glow}/>
${c.on || c.st === "rest" ? `<path d="M${conPt(at(split, 0))} L${conPt(at(split, 1))}" stroke="${bar}" stroke-width=".5"/>` : ""}`;
  const layers = pro
    ? `<path d="M8 76 H112 L111 80 H9 Z" fill="url(#${fr})"/><rect x="9" y="80" width="102" height="3.4" fill="#050506"/>
<path d="M10 83.4 H110 L109 89 H11 Z" fill="url(#${fr})"/><rect x="11" y="89" width="98" height="3" fill="#050506"/>
<path d="M30 90.5 H90" stroke="${bar}" stroke-width="1"${glow}/><path d="M12 92 H108 L107 99 Q107 100 105 100 H15 Q13 100 13 99 Z" fill="#1a1b1e"/>
<path d="M26 81.8 H70" stroke="#2a2c30" stroke-width=".7"/>`
    : `<path d="M8 82 H112 L111 86 H9 Z" fill="url(#${fr})"/><rect x="10" y="86" width="100" height="5.6" fill="#050506"/>
<path d="M18 88.6 H62" stroke="#2a2c30" stroke-width=".9"/><path d="M${conPt(at(split, 0))} V86" stroke="${bar}" stroke-width="1"${glow}/>
<path d="M68 88.8 h4 M76 88.8 h4" stroke="#3a3d42" stroke-width=".8"/>
<path d="M12 91.6 H108 L107 99 Q107 100 105 100 H15 Q13 100 13 99 Z" fill="#1a1b1e"/>`;
  return `<defs>${ntV(gl, "#2e3136", "#0b0c0e")}${ntV(mt, "#1d1f22", "#2e3034")}${ntV(fr, "#2b2d31", "#141517")}${ntBlur(lb, 1.4)}
<linearGradient id="${rf}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
${conSparks(c, 60, Y - 42, "ps")}${conFloor(12, 108, 100)}
${top}${layers}`;
}
// PlayStation 5, standing, seen from its front left: the tall white side
// panel widening towards the bottom, its front corner pointing up, the
// PlayStation mark high on it, the black core lit white at the top, amber at rest, the
// thin far panel flaring out, the black stand.
function conPs5(c) {
  const wl = ntId(), sh = ntId(), k = ntId(), lb = ntId(), fb = ntId(), sd = ntId();
  const light = conLit(c, "#f4f8ff", "#ffa000", "#2a2f36");
  const panel = "M27.6 96 Q27 98.6 30 99 L81.6 104.6 Q77 50 72 7.4 Q55 8.2 40.6 12.8 Q38 13.6 37.8 16.4 Z";
  return `<defs><linearGradient id="${wl}" x1="0" x2="1"><stop offset="0" stop-color="#e3e7eb"/><stop offset=".5" stop-color="#fcfcfd"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
<linearGradient id="${sh}" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#8a96a3" stop-opacity="0"/><stop offset="1" stop-color="#8a96a3" stop-opacity=".22"/></linearGradient>
<linearGradient id="${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.on ? "#5d6470" : c.st === "rest" ? "#7a4a08" : "#20232a"}"/><stop offset=".35" stop-color="#101219"/><stop offset="1" stop-color="#050608"/></linearGradient>${ntBlur(lb, 2.2)}${ntBlur(fb, 2)}<linearGradient id="${sd}" x1="0" x2="1"><stop offset="0" stop-color="#0b0c0e"/><stop offset=".55" stop-color="#2c2f34"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient></defs>
${conSparks(c, 56, -6, "ps")}<ellipse cx="60" cy="107.6" rx="33" ry="3.6" transform="rotate(5 60 107.6)" fill="#000" opacity=".22" filter="url(#${fb})"/><g transform="rotate(6 58 104)"><ellipse cx="58" cy="107.6" rx="31" ry="3.4" fill="#000" opacity=".32" filter="url(#${fb})"/>
<path d="M27 104 V105.8 A31 4.6 0 0 0 89 105.8 V104 Z" fill="url(#${sd})"/><ellipse cx="58" cy="104" rx="31" ry="4.6" fill="#1b1d20"/><ellipse cx="58" cy="103.8" rx="29.4" ry="3.8" fill="none" stroke="#3a3d42" stroke-width=".4"/></g>
<path d="M72 7.4 L86.4 7 Q86 50 85.6 105.2 L81.6 104.6 Q77 50 72 7.4 Z" fill="url(#${k})"/>
${c.on || c.st === "rest" ? `<path d="M80 9 Q84 24 84.4 44" fill="none" stroke="${light}" stroke-width="3.6" opacity=".8" filter="url(#${lb})"${c.on ? ` class="nta-glow"` : ""}/>` : ""}
<rect x="83" y="50" width="1" height="2.6" rx=".4" fill="#3a3f48"/><rect x="83" y="56" width="1" height="2.6" rx=".4" fill="#3a3f48"/>
<path d="M86.4 7 L89.6 5.8 Q88.4 50 87.6 105.4 L85.6 105.2 Q86 50 86.4 7 Z" fill="#f5f6f7" stroke="#c3c8cd" stroke-width=".4"/>
<path d="${panel}" fill="url(#${wl})" stroke="#c9ced3" stroke-width=".5"/><path d="${panel}" fill="url(#${sh})"/>
<path d="M73.6 10 Q78 50 81.6 102" fill="none" stroke="#fff" stroke-width="1"/>
${conPsLogo(42.6, 32, .8, "#9aa0a6")}`;
}
// Xbox: the big black box, the X raised on its top meeting at the green
// jewel, the tray, the power ring and four ports in front.
function conXbox(c) {
  const f = ntId(), t = ntId(), j = ntId(), gl = ntId(), pn = ntId();
  const at = conAt(10, 76, 100, 24, 8), [jx, jy] = at(.5, .52);
  const corners = [[.06, .1], [.94, .1], [.94, .94], [.06, .94]];
  return `<defs>${ntV(f, "#25272a", "#101112")}${ntV(t, "#18191b", "#35383c")}${ntV(pn, "#34373b", "#17181a")}
<radialGradient id="${j}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${c.on ? "#c6ff8a" : "#86b764"}"/><stop offset=".55" stop-color="${c.on ? "#54c21f" : "#3d6b2c"}"/><stop offset="1" stop-color="#173210"/></radialGradient>${ntBlur(gl, 2)}</defs>
${conSparks(c, 60, 34, "xbox")}${conFloor(10, 110, 102)}
${conBox(10, 76, 100, 26, 24, 8, 4, `url(#${f})`, `url(#${t})`)}
${corners.map(([u, v]) => `<path d="M${jx} ${jy} L${conPt(at(u, v))}" stroke="#45484d" stroke-width="3.4" stroke-linecap="round"/><path d="M${jx} ${jy + .6} L${conPt(at(u, v))}" stroke="#0a0a0b" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>`).join("")}
${c.on ? `<ellipse class="nta-glow" cx="${jx}" cy="${jy}" rx="13" ry="5.6" fill="#76ff03" opacity=".45" filter="url(#${gl})"/>` : ""}
<ellipse cx="${jx}" cy="${jy}" rx="11" ry="4.8" fill="#0a0a0b"/><ellipse cx="${jx}" cy="${jy - .3}" rx="9" ry="3.8" fill="url(#${j})"/>
<path d="M${jx - 4.4} ${jy - 2.2} Q${jx} ${jy - .4} ${jx + 4.4} ${jy + 1.8} M${jx + 4.4} ${jy - 2.2} Q${jx} ${jy - .4} ${jx - 4.4} ${jy + 1.8}" stroke="#173210" stroke-width="1.1" fill="none" opacity=".7"/>
<path d="M30 76 Q60 79 90 76 V102 H30 Z" fill="url(#${pn})"/>
<path d="M36 83.6 H80" stroke="#000" stroke-width="1.4"/><path d="M36 84.6 H80" stroke="#55585e" stroke-width=".4"/>
<circle cx="96" cy="84" r="2.6" fill="#2b2d31" stroke="${conLit(c, "#76ff03", "#ffa000", "#000")}" stroke-width=".7"/><circle cx="103.4" cy="84" r="2" fill="#2b2d31" stroke="#000" stroke-width=".5"/>
${[13.5, 21.5, 91.5, 99.5].map((x) => conPort(x, 92.4, 7, 4.4, "#0a0a0b", "#2a2c30")).join("")}`;
}
// Xbox 360: white and lying flat, its front drawn in, the hard drive on top,
// the tray and the ring of light around the power button.
function conX360(c) {
  const f = ntId(), t = ntId(), hd = ntId(), gl = ntId();
  const ring = c.on ? "#76ff03" : c.st === "rest" ? "#ffa000" : "#c3c7cb";
  const at = conAt(8, 80, 104, 22, 8);
  return `<defs>${ntV(f, "#f6f7f8", "#d5d9dd")}${ntV(t, "#e1e4e7", "#fbfcfc")}${ntV(hd, "#a9b0b6", "#8a9198")}${ntBlur(gl, 1.6)}</defs>
${conSparks(c, 60, 36, "xbox")}${conFloor(8, 112, 101.4)}
<path d="M8 80 L16 58 H104 L112 80 Q60 76 8 80 Z" fill="url(#${t})" stroke="#c5cacf" stroke-width=".5"/>
${conQuad(at, .05, .46, .14, .92, `url(#${hd})`, ` stroke="#7a8188" stroke-width=".4"`)}
${Array.from({ length: 9 }, (_, i) => `<path d="M${conPt(at(.08 + i * .04, .26))} L${conPt(at(.08 + i * .04, .8))}" stroke="#6b7279" stroke-width=".8"/>`).join("")}
<path d="M8 80 Q60 76 112 80 V102 Q60 98 8 102 Z" fill="url(#${f})" stroke="#c5cacf" stroke-width=".5"/>
<path d="M14 85 H26 V95 H14 Z" fill="none" stroke="#c0c5ca" stroke-width=".6"/>
<path d="M32 88 Q58 86 82 88" fill="none" stroke="#8d949b" stroke-width="1.2"/><circle cx="87" cy="88.4" r="1.2" fill="#e6e9ec" stroke="#a9b0b6" stroke-width=".4"/>
${c.on ? `<circle class="nta-glow" cx="100" cy="90" r="6" fill="none" stroke="${ring}" stroke-width="2.4" filter="url(#${gl})"/>` : ""}
<circle cx="100" cy="90" r="5.8" fill="#e6e9ec" stroke="#b9bec3" stroke-width=".5"/>
${[0, 1, 2, 3].map((i) => { const a0 = i * Math.PI / 2 + .22, a1 = (i + 1) * Math.PI / 2 - .22; return `<path d="M${conNum(100 + 4.8 * Math.cos(a0))} ${conNum(90 + 4.8 * Math.sin(a0))} A4.8 4.8 0 0 1 ${conNum(100 + 4.8 * Math.cos(a1))} ${conNum(90 + 4.8 * Math.sin(a1))}" fill="none" stroke="${ring}" stroke-width="1.3"/>`; }).join("")}
<circle cx="100" cy="90" r="3" fill="#f4f5f6" stroke="#b9bec3" stroke-width=".4"/>`;
}
// Xbox One: the long black slab, the vents over the left of its top, the
// glossy right, the slot and the glowing logo in front.
function conXone(c) {
  const f = ntId(), t = ntId(), gs = ntId(), gl = ntId();
  const at = conAt(6, 84, 108, 24, 8);
  return `<defs>${ntV(f, "#2a2c2f", "#0e0f10")}${ntV(t, "#141517", "#25272a")}${ntV(gs, "#3a3d42", "#0e0f10")}${ntBlur(gl, 1.6)}</defs>
${conSparks(c, 60, 40, "xbox")}${conFloor(6, 114, 100)}
${conBox(6, 84, 108, 16, 24, 8, 2, `url(#${f})`, `url(#${t})`)}
${Array.from({ length: 28 }, (_, i) => `<path d="M${conPt(at(.02 + i * .02, .04))} L${conPt(at(.02 + i * .02, .96))}" stroke="#050506" stroke-width="1.1"/>`).join("")}
${conQuad(at, .6, 1, 0, 1, `url(#${gs})`)}
<path d="M${conPt(at(.6, 0))} L${conPt(at(.6, 1))}" stroke="#000" stroke-width=".8"/>
<path d="M14 90 H60" stroke="#000" stroke-width="1.3"/><path d="M14 91 H60" stroke="#3a3d42" stroke-width=".4"/>
${c.on ? `<circle class="nta-glow" cx="101" cy="91" r="3.6" fill="#fff" filter="url(#${gl})"/>` : ""}
<circle cx="101" cy="91" r="2.6" fill="${conLit(c, "#ffffff", "#c6cbd0", "#4a4d52")}"/>
<path d="M99.4 89.2 Q101 91 102.6 89.2 M99.4 92.8 Q101 91 102.6 92.8" fill="none" stroke="#111214" stroke-width=".7"/>`;
}
// Xbox Series X: the black tower, the dish on top showing green through its
// holes, the logo button, the vertical disc slot.
function conXsx(c) {
  const f = ntId(), t = ntId(), g = ntId(), gl = ntId();
  const at = conAt(40, 30, 40, 12, 4), [cx, cy] = at(.5, .5);
  const holes = [];
  for (let j = -3; j <= 3; j++) for (let i = -8; i <= 8; i++) {
    const x = i * 1.9 + (j % 2 ? .95 : 0), y = j * 1.25;
    if ((x / 15.2) ** 2 + (y / 4.3) ** 2 < 1) holes.push(`<circle cx="${conNum(cx + x)}" cy="${conNum(cy + y)}" r=".55" fill="#050506"/>`);
  }
  return `<defs><linearGradient id="${f}" x1="0" x2="1"><stop offset="0" stop-color="#1c1e20"/><stop offset=".5" stop-color="#26282b"/><stop offset="1" stop-color="#121314"/></linearGradient>${ntV(t, "#141517", "#2a2c2f")}
<radialGradient id="${g}" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#4fe24a"/><stop offset=".7" stop-color="#1c8a24"/><stop offset="1" stop-color="#071a09"/></radialGradient>${ntBlur(gl, 1.4)}</defs>
${conSparks(c, 64, -4, "xbox")}${conFloor(40, 80, 108)}
${conBox(40, 30, 40, 78, 12, 4, 3, `url(#${f})`, `url(#${t})`)}
<ellipse cx="${cx}" cy="${cy + .4}" rx="17.6" ry="5.4" fill="#050506"/><ellipse cx="${cx}" cy="${cy}" rx="16.6" ry="4.9" fill="url(#${g})"/>
${holes.join("")}
${c.on ? `<circle class="nta-glow" cx="46.4" cy="36" r="3.2" fill="#fff" filter="url(#${gl})"/>` : ""}<circle cx="46.4" cy="36" r="2.1" fill="${conLit(c, "#ffffff", "#c6cbd0", "#3a3d42")}"/>
<path d="M45.2 34.8 L47.6 37.2 M47.6 34.8 L45.2 37.2" stroke="#111214" stroke-width=".5"/>
<path d="M73 46 V92" stroke="#000" stroke-width="1.6"/><path d="M74 46 V92" stroke="#3a3d42" stroke-width=".4"/><circle cx="73.4" cy="96" r="1" fill="#2e3034"/>
<rect x="44.4" y="100" width="4" height="1.6" rx=".4" fill="#000"/><circle cx="46.4" cy="96" r=".8" fill="#2e3034"/>`;
}
// Xbox Series S: the small white box lying flat, the big black round vent
// on its top, the logo button in front.
function conXss(c) {
  const f = ntId(), t = ntId(), gl = ntId();
  const at = conAt(14, 84, 92, 28, 8), [cx, cy] = at(.58, .5);
  const holes = [];
  for (let j = -4; j <= 4; j++) for (let i = -10; i <= 10; i++) {
    const x = i * 1.9 + (j % 2 ? .95 : 0), y = j * 1.9;
    if ((x / 17.4) ** 2 + (y / 9) ** 2 < 1) holes.push(`<circle cx="${conNum(cx + x)}" cy="${conNum(cy + y)}" r=".5" fill="#2a2c2f"/>`);
  }
  return `<defs>${ntV(f, "#f4f5f5", "#d3d6d9")}${ntV(t, "#e2e4e6", "#fbfbfb")}${ntBlur(gl, 1.4)}</defs>
${conSparks(c, 60, 38, "xbox")}${conFloor(14, 106, 102)}
${conBox(14, 84, 92, 18, 28, 8, 3, `url(#${f})`, `url(#${t})`, "#c2c6c9")}
<ellipse cx="${cx}" cy="${cy + .6}" rx="20" ry="10.6" fill="#a6abaf"/><ellipse cx="${cx}" cy="${cy}" rx="19.4" ry="10.2" fill="#121314"/>
${holes.join("")}
${c.on ? `<circle class="nta-glow" cx="23" cy="92" r="3" fill="#fff" filter="url(#${gl})"/>` : ""}<circle cx="23" cy="92" r="2" fill="${conLit(c, "#ffffff", "#9aa1a8", "#c6cacd")}" stroke="#a6abaf" stroke-width=".4"/>
<path d="M21.9 90.9 L24.1 93.1 M24.1 90.9 L21.9 93.1" stroke="#7a8086" stroke-width=".45"/>
<rect x="29" y="91.2" width="4.4" height="1.6" rx=".4" fill="#3a3d42"/><circle cx="37" cy="92" r=".9" fill="#c6cacd" stroke="#a6abaf" stroke-width=".3"/>`;
}
// A handheld's buttons: four in a diamond, a stick, a cross.
const conDiamond = (x, y, g, r, fills) => [[0, -g], [g, 0], [0, g], [-g, 0]].map(([dx, dy], i) => `<circle cx="${conNum(x + dx)}" cy="${conNum(y + dy)}" r="${r}" fill="${fills[i] || fills[0]}"/>`).join("");
const conStick = (x, y, r, ring = "") => `<circle cx="${x}" cy="${y}" r="${r + .6}" fill="#0b0c0e"/>${ring ? `<circle cx="${x}" cy="${y}" r="${r + 1.2}" fill="none" stroke="${ring}" stroke-width=".9"/>` : ""}<circle cx="${x}" cy="${y}" r="${r}" fill="#26282c"/><circle cx="${x}" cy="${y}" r="${conNum(r * .62)}" fill="#33363b"/><circle cx="${conNum(x - r * .25)}" cy="${conNum(y - r * .25)}" r="${conNum(r * .25)}" fill="#fff" opacity=".12"/>`;
const conCross = (x, y, a, fill) => `<path d="M${x - a / 3} ${y - a} h${conNum(a * 2 / 3)} v${conNum(a * 2 / 3)} h${conNum(a * 2 / 3)} v${conNum(a * 2 / 3)} h${conNum(-a * 2 / 3)} v${conNum(a * 2 / 3)} h${conNum(-a * 2 / 3)} v${conNum(-a * 2 / 3)} h${conNum(-a * 2 / 3)} v${conNum(-a * 2 / 3)} h${conNum(a * 2 / 3)} Z" fill="${fill}"/>`;
// Nintendo Switch: the console held in hand, the neon blue and red Joy-Con
// either side of the screen; the Switch 2 is wider, its Joy-Con black with a
// colour ring under each stick.
function conSwitch(c, two) {
  const l = ntId(), r = ntId(), sc = ntId(), bz = ntId();
  const W = two ? 68 : 60, H = two ? 38 : 34, J = two ? 13 : 12, sx = 60 - W / 2, sy = 72 - H / 2;
  const lc = two ? ["#34363b", "#17181b"] : ["#25d0ea", "#009fbd"], rc = two ? ["#34363b", "#17181b"] : ["#ff6b62", "#e83a3a"];
  const btn = two ? "#0b0c0e" : "#1d1e21";
  const lx = sx - J / 2, rx = sx + W + J / 2;
  const joy = (x0, dir, fill) => `<path d="M${x0} ${sy} H${x0 + dir * (J - 6)} Q${x0 + dir * J} ${sy} ${x0 + dir * J} ${sy + 6} V${sy + H - 6} Q${x0 + dir * J} ${sy + H} ${x0 + dir * (J - 6)} ${sy + H} H${x0} Z" fill="url(#${fill})"/>`;
  return `<defs>${ntV(l, ...lc)}${ntV(r, ...rc)}${ntV(bz, "#2a2c30", "#121315")}</defs>
${conSparks(c, 64, sy - 18)}${conFloat(sx - J, sx + W + J, sy + H)}
<rect x="${sx - J + 1}" y="${sy + 2}" width="${W + 2 * J - 2}" height="${H}" rx="6" fill="#000" opacity=".25"/>
${joy(sx, -1, l)}${joy(sx + W, 1, r)}
<rect x="${sx}" y="${sy}" width="${W}" height="${H}" fill="url(#${bz})"/>
${conScreen(c, sx + 4, sy + 3, W - 8, H - 6, sc)}
<path d="M${sx + .5} ${sy} V${sy + H} M${sx + W - .5} ${sy} V${sy + H}" stroke="#000" stroke-width=".6" opacity=".5"/>
${conStick(lx, conNum(sy + H * .27), 3.2, two ? "#1fa3ff" : "")}${conDiamond(lx, conNum(sy + H * .62), 2.9, 1.25, [btn])}
<path d="M${sx - 3.6} ${sy + 3.4} h2.2" stroke="${btn}" stroke-width=".8"/><rect x="${lx - 1.4}" y="${conNum(sy + H * .84)}" width="1.9" height="1.9" rx=".3" fill="${btn}"/>
${conDiamond(rx, conNum(sy + H * .27), 2.9, 1.25, [btn])}${conStick(rx, conNum(sy + H * .62), 3.2, two ? "#ff3b3b" : "")}
<path d="M${sx + W + 1.4} ${sy + 3.4} h2.2 M${sx + W + 2.5} ${sy + 2.3} v2.2" stroke="${btn}" stroke-width=".8"/><circle cx="${rx + .6}" cy="${conNum(sy + H * .87)}" r="1.1" fill="${btn}" stroke="#777" stroke-width=".3"/>
${two ? `<path d="M${sx + 1} ${sy + 1.2} V${sy + H - 1.2}" stroke="#1fa3ff" stroke-width=".7"/><path d="M${sx + W - 1} ${sy + 1.2} V${sy + H - 1.2}" stroke="#ff3b3b" stroke-width=".7"/>` : ""}`;
}
// Nintendo Switch Lite: the turquoise handheld in one piece, a real cross on
// its left.
function conSwitchLite(c) {
  const b = ntId(), sc = ntId();
  return `<defs>${ntV(b, "#6fdbe6", "#2ba7b6")}</defs>
${conSparks(c, 62, 38)}${conFloat(10, 110, 97)}
<rect x="11" y="57" width="98" height="42" rx="13" fill="#000" opacity=".22"/>
<rect x="10" y="55" width="100" height="42" rx="13" fill="url(#${b})"/>
<path d="M22 56.6 H98" stroke="#fff" stroke-width=".9" opacity=".55" stroke-linecap="round"/>
<rect x="33" y="57.6" width="54" height="36.8" rx="2" fill="#141518"/>
${conScreen(c, 36, 60.4, 48, 31.2, sc)}
${conStick(21.6, 66, 3.3)}${conCross(21.6, 82, 3.9, "#1b1c1f")}
<path d="M27 60 h2.2" stroke="#1b1c1f" stroke-width=".8"/><rect x="27" y="88.6" width="1.9" height="1.9" rx=".3" fill="#1b1c1f"/>
${conDiamond(98.4, 66, 3.1, 1.35, ["#1b1c1f"])}${conStick(98.4, 82, 3.3)}
<path d="M90.8 60 h2.2 M91.9 58.9 v2.2" stroke="#1b1c1f" stroke-width=".8"/><circle cx="92" cy="89.6" r="1.1" fill="#1b1c1f"/>`;
}
// PlayStation Vita: the black oval, its screen between the cross and stick
// on the left and the four symbols and stick on the right.
function conVita(c) {
  const b = ntId(), sc = ntId(), rim = ntId();
  const sym = [`<path d="M100 66.6 l1.2 2 h-2.4 Z" fill="none" stroke="#3fd19a" stroke-width=".5"/>`, `<circle cx="103.6" cy="70.2" r="1" fill="none" stroke="#ff5b5b" stroke-width=".5"/>`,
    `<path d="M99.2 73 l1.6 1.6 M100.8 73 l-1.6 1.6" stroke="#7fb2ff" stroke-width=".5"/>`, `<rect x="95.6" y="69.4" width="1.6" height="1.6" fill="none" stroke="#ff8fd1" stroke-width=".5"/>`];
  return `<defs>${ntV(b, "#34373c", "#0b0c0e")}${ntV(rim, "#c9ced3", "#6b7177")}</defs>
${conSparks(c, 62, 38, "ps")}${conFloat(8, 112, 99)}
<rect x="9" y="57" width="102" height="44" rx="22" fill="#000" opacity=".22"/>
<rect x="8" y="55" width="104" height="44" rx="22" fill="url(#${b})" stroke="url(#${rim})" stroke-width="1"/>
<path d="M26 57 Q60 54.6 94 57" fill="none" stroke="#fff" stroke-width=".7" opacity=".25"/>
<rect x="31" y="60" width="58" height="34" rx="2" fill="#050506"/>
${conScreen(c, 33, 62, 54, 30, sc)}
${conCross(20, 70.2, 3.6, "#43464c")}<path d="M20 67.6 v-.8 M20 72.8 v.8" stroke="#55585e" stroke-width=".4"/>
${conStick(23.6, 84.4, 2.4)}<circle cx="15.6" cy="90.6" r="1.4" fill="${conLit(c, "#3d8bff", "#ffa000", "#1d1f22")}" stroke="#55585e" stroke-width=".3"${c.on ? ` class="nta-glow"` : ""}/>
${conDiamond(100, 70.2, 3.6, 1.7, ["#2c2f34"])}${sym.join("")}
${conStick(96.4, 84.4, 2.4)}<rect x="98.4" y="90" width="2.8" height="1.1" rx=".55" fill="#3a3d42"/><rect x="103" y="90" width="2.8" height="1.1" rx=".55" fill="#3a3d42"/>
<text x="60" y="97.6" font-size="2.2" fill="#6b7177" text-anchor="middle" letter-spacing=".5" ${NT_FONT}>SONY</text>`;
}
// NES: the grey box, the grooves on the back of its top, the cartridge door
// in front, the black band with power, reset and two ports.
function conNes(c) {
  const f = ntId(), t = ntId(), dr = ntId();
  const at = conAt(12, 70, 96, 22, 7);
  return `<defs>${ntV(f, "#d4d2cb", "#bebcb5")}${ntV(t, "#c6c4bd", "#dddbd4")}${ntV(dr, "#c9c7c0", "#b3b1aa")}</defs>
${conSparks(c, 60, 28)}${conFloor(12, 108, 102)}
${conBox(12, 70, 96, 32, 22, 7, 2, `url(#${f})`, `url(#${t})`, "#9e9c94")}
${[.5, .6, .7, .8, .9].map((v) => `<path d="M${conPt(at(.03, v))} L${conPt(at(.97, v))}" stroke="#a8a69f" stroke-width=".9"/><path d="M${conPt(at(.03, v - .03))} L${conPt(at(.97, v - .03))}" stroke="#ecebe5" stroke-width=".4"/>`).join("")}
<rect x="32" y="72" width="64" height="14" rx="1" fill="url(#${dr})" stroke="#9e9c94" stroke-width=".5"/>
${[0, 1, 2, 3].map((i) => `<path d="M35 ${75 + i * 2.6} H93" stroke="#a5a39c" stroke-width=".5"/>`).join("")}
<text x="15" y="76" font-size="3" font-weight="700" fill="#c62828" ${NT_FONT}>Nintendo</text><path d="M15 78.4 H29 M15 80.2 H26" stroke="#3b3b3d" stroke-width=".6"/>
<path d="M12 88 H108 V100 Q108 102 106 102 H14 Q12 102 12 100 Z" fill="#2d2d2f"/>
<circle cx="17.6" cy="95" r="1.1" fill="${conLit(c, "#ff1744", "#ff1744", "#4a1a1a")}"${c.on ? ` class="nta-glow"` : ""}/>
<rect x="21" y="92.6" width="8" height="4.6" rx=".6" fill="#c9c7c0"/><rect x="32" y="92.6" width="8" height="4.6" rx=".6" fill="#c9c7c0"/>
${conPort(70, 91.6, 14, 7, "#c9c7c0", "#2d2d2f")}${conPort(88, 91.6, 14, 7, "#c9c7c0", "#2d2d2f")}`;
}
// Super Nintendo: the rounded grey shell, the raised slot in the middle of
// its top, the eject button before it, the power and reset sliders, the
// four colours of its logo.
function conSnes(c) {
  const f = ntId(), t = ntId(), sl = ntId();
  const at = conAt(12, 84, 96, 28, 8), [ex, ey] = at(.5, .2), [px, py] = at(.18, .46), [rx, ry] = at(.82, .46), [ox, oy] = at(.2, .12);
  return `<defs>${ntV(f, "#cbcbc8", "#adadaa")}${ntV(t, "#d2d2d0", "#e9e9e7")}${ntV(sl, "#8d8d8b", "#a9a9a7")}</defs>
${conSparks(c, 60, 40)}${conFloor(12, 108, 100)}
${conBox(12, 84, 96, 16, 28, 8, 6, `url(#${f})`, `url(#${t})`, "#9b9b98")}
${conQuad(at, .3, .7, .36, .86, `url(#${sl})`, ` stroke="#7f7f7d" stroke-width=".5"`)}
<path d="M${conPt(at(.36, .62))} L${conPt(at(.64, .62))}" stroke="#2e2e30" stroke-width="2"/>
<ellipse cx="${ex}" cy="${ey}" rx="4.4" ry="1.8" fill="#8d8d8b" stroke="#6f6f6d" stroke-width=".4"/>
<rect x="${px - 4}" y="${py - 1.4}" width="8" height="2.8" rx="1" fill="#8d8d8b" stroke="#6f6f6d" stroke-width=".4"/><rect x="${rx - 4}" y="${ry - 1.4}" width="8" height="2.8" rx="1" fill="#8d8d8b" stroke="#6f6f6d" stroke-width=".4"/>
${["#e53935", "#fbc02d", "#43a047", "#1e88e5"].map((col, i) => `<circle cx="${conNum(ox + i * 2.4)}" cy="${oy}" r=".9" fill="${col}"/>`).join("")}
${conLed(c, 18, 89, .8, "#ff1744", "#ff1744")}
${conPort(40, 88.4, 13, 6.4, "#8d8d8b", "#3a3a3c")}${conPort(66, 88.4, 13, 6.4, "#8d8d8b", "#3a3a3c")}`;
}
// Nintendo 64: the charcoal shell, the slot on the hump at the back, the
// power and reset sliders, the four-colour cube, four ports in front.
function conN64(c) {
  const f = ntId(), t = ntId(), h = ntId();
  const at = conAt(10, 86, 100, 24, 6), [hx, hy] = at(.5, .7), [px, py] = at(.2, .32), [rx, ry] = at(.8, .32), [lx, ly] = at(.5, .2);
  return `<defs>${ntV(f, "#34363b", "#17181b")}${ntV(t, "#202226", "#3b3d42")}<radialGradient id="${h}" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#55585e"/><stop offset="1" stop-color="#202226"/></radialGradient></defs>
${conSparks(c, 60, 40)}${conFloor(10, 110, 102)}
${conBox(10, 86, 100, 16, 24, 6, 4, `url(#${f})`, `url(#${t})`)}
<path d="M${hx - 22} ${hy + 6} Q${hx - 20} ${hy - 7} ${hx} ${hy - 7} Q${hx + 20} ${hy - 7} ${hx + 22} ${hy + 6} Z" fill="url(#${h})"/>
<rect x="${hx - 11}" y="${hy - 4}" width="22" height="3.6" rx="1" fill="#0b0c0e"/><path d="M${hx - 9} ${hy - 2.2} H${hx + 9}" stroke="#3a3d42" stroke-width=".5"/>
<rect x="${px - 4.4}" y="${py - 1.4}" width="8.8" height="2.8" rx="1.2" fill="#55585e"/><rect x="${rx - 4.4}" y="${ry - 1.4}" width="8.8" height="2.8" rx="1.2" fill="#55585e"/>
<g transform="translate(${lx} ${ly})"><path d="M0 -2.6 L2.6 0 L0 0 Z" fill="#e53935"/><path d="M2.6 0 L0 2.6 L0 0 Z" fill="#1e88e5"/><path d="M0 2.6 L-2.6 0 L0 0 Z" fill="#fbc02d"/><path d="M-2.6 0 L0 -2.6 L0 0 Z" fill="#43a047"/></g>
${conLed(c, 20, 90.6, .8, "#ff1744", "#ff1744")}
${[24, 42, 60, 78].map((x) => `<path d="M${x} 98 V93.6 Q${x} 91.6 ${x + 2} 91.6 H${x + 8} Q${x + 10} 91.6 ${x + 10} 93.6 V98 Z" fill="#0b0c0e"/><rect x="${x + 2.6}" y="93.6" width="4.8" height="2" rx=".5" fill="#55585e"/>`).join("")}`;
}
// GameCube: the indigo cube, the handle at its back, the round lid, the
// buttons at its front corners, the card slots and four ports in front.
function conGamecube(c) {
  const f = ntId(), t = ntId(), l = ntId();
  const at = conAt(30, 56, 56, 22, 6), [lx, ly] = at(.5, .55), [px, py] = at(.15, .16), [ox, oy] = at(.85, .16);
  return `<defs>${ntV(f, "#5c4ea6", "#3d3380")}${ntV(t, "#4a3e8c", "#6b5cb4")}<radialGradient id="${l}" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#8273c9"/><stop offset="1" stop-color="#5a4ba3"/></radialGradient></defs>
${conSparks(c, 60, 10)}${conFloor(30, 86, 106)}
<path d="M40 36 Q42 20 58 20 Q74 20 76 36" fill="none" stroke="#2c2358" stroke-width="5" stroke-linecap="round"/><path d="M40.6 35 Q42.4 21.8 58 21.8 Q73.6 21.8 75.4 35" fill="none" stroke="#5446a0" stroke-width="1.4"/>
${conBox(30, 56, 56, 50, 22, 6, 6, `url(#${f})`, `url(#${t})`)}
<ellipse cx="${lx}" cy="${ly + .7}" rx="19.6" ry="7.6" fill="#2c2358"/><ellipse cx="${lx}" cy="${ly}" rx="19" ry="7.2" fill="url(#${l})"/>
<g transform="translate(${lx} ${ly}) scale(1 .45)" fill="none" stroke="#2c2358" stroke-width="1"><path d="M0 -5 L4.4 -2.5 V2.5 L0 5 L-4.4 2.5 V-2.5 Z M0 0 L4.4 -2.5 M0 0 V5 M0 0 L-4.4 -2.5"/></g>
<ellipse cx="${px}" cy="${py}" rx="2.6" ry="1.2" fill="#3d3380" stroke="#2c2358" stroke-width=".4"/><ellipse cx="${ox}" cy="${oy}" rx="2.6" ry="1.2" fill="#3d3380" stroke="#2c2358" stroke-width=".4"/>
${conLed(c, px + 4.4, py + .4, .7, "#7cff6b", "#ffa000")}
<rect x="36" y="68" width="18" height="3" rx=".6" fill="#2c2358"/><rect x="62" y="68" width="18" height="3" rx=".6" fill="#2c2358"/>
<rect x="53" y="78" width="10" height="7" rx="1.4" fill="none" stroke="#2c2358" stroke-width=".7"/>
${[35, 47, 59, 71].map((x) => conPort(x, 93, 10, 6, "#2c2358", "#18132f")).join("")}`;
}
// Wii: the thin white console standing on its foot, the blue glow along its
// slot, power and reset under it, its name on the side.
function conWii(c) {
  const f = ntId(), s = ntId(), t = ntId(), gl = ntId();
  return `<defs>${ntV(f, "#ffffff", "#e3e6e9")}${ntV(s, "#eceff1", "#cdd2d6")}${ntV(t, "#ffffff", "#f1f3f4")}${ntBlur(gl, 1.6)}</defs>
${conSparks(c, 106, 34)}<filter id="${gl}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
<path d="M42 112.6 H70 L102 80.6 H74 Z" fill="#000" opacity=".2" filter="url(#${gl}f)"/>
<path d="M44.6 109.6 Q43 111.4 45.4 111.4 H67.6 L99.4 79.6 Q101 77.8 98.6 77.8 H76.4 Z" fill="#b9bec3"/>
<path d="M44.6 108 Q43 109.8 45.4 109.8 H67.6 L99.4 78 Q101 76.2 98.6 76.2 H76.4 Z" fill="#eef0f2" stroke="#c3c8cd" stroke-width=".4"/>
${ntRoundBox(48, 22, 15, 86, 30, 2, `url(#${f})`, `url(#${s})`, `url(#${t})`, "#c8cdd2")}
<text transform="translate(80 70) rotate(-90) skewX(-25)" font-size="9" font-weight="700" fill="#c3c8cd" text-anchor="middle" ${NT_FONT}>Wii</text>
${c.on ? `<path class="nta-glow" d="M55.5 30 V92" stroke="#40c4ff" stroke-width="3.4" filter="url(#${gl})"/>` : ""}
<path d="M55.5 30 V92" stroke="#7a8188" stroke-width="1.4"/><path d="M55.5 30 V92" stroke="${c.on ? "#82e1ff" : "#9aa1a8"}" stroke-width=".7"/>
<rect x="50.4" y="95" width="10.2" height="7" rx="1" fill="none" stroke="#c8cdd2" stroke-width=".5"/>
<circle cx="53" cy="104.4" r="1.1" fill="#e9ecee" stroke="#b9bec3" stroke-width=".4"/><circle cx="58" cy="104.4" r="1.1" fill="#e9ecee" stroke="#b9bec3" stroke-width=".4"/>
<circle cx="53" cy="104.4" r=".45" fill="${conLit(c, "#7cff6b", "#ff1744", "#9aa1a8")}"/>`;
}
// Mega Drive: the black box, the vents on the left of its top, the round
// ring with 16-BIT around the slot, the reset button, its name in white.
function conMegadrive(c) {
  const f = ntId(), t = ntId(), r = ntId();
  const at = conAt(10, 84, 100, 26, 8), [cx, cy] = at(.58, .5), [bx, by] = at(.92, .42), [nx, ny] = at(.08, .16);
  return `<defs>${ntV(f, "#25272b", "#101113")}${ntV(t, "#18191c", "#2f3135")}<radialGradient id="${r}" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#3c3f44"/><stop offset="1" stop-color="#1b1c1f"/></radialGradient></defs>
${conSparks(c, 60, 38)}${conFloor(10, 110, 100)}
${conBox(10, 84, 100, 16, 26, 8, 4, `url(#${f})`, `url(#${t})`)}
${Array.from({ length: 8 }, (_, i) => `<path d="M${conPt(at(.06 + i * .03, .55))} L${conPt(at(.06 + i * .03, .92))}" stroke="#050506" stroke-width="1"/>`).join("")}
<ellipse cx="${cx}" cy="${cy + 1.6}" rx="25" ry="9.6" fill="#08090a"/><ellipse cx="${cx}" cy="${cy}" rx="24" ry="9" fill="url(#${r})"/>
<ellipse cx="${cx}" cy="${cy}" rx="24" ry="9" fill="none" stroke="#9e1b1b" stroke-width=".5"/><ellipse cx="${cx}" cy="${cy}" rx="16" ry="5.6" fill="#16171a"/>
<text x="${cx}" y="${conNum(cy - 5.6)}" font-size="2.6" font-weight="700" fill="#e7c66a" text-anchor="middle" letter-spacing=".8" ${NT_FONT}>16-BIT</text>
<rect x="${cx - 12}" y="${cy - 1.4}" width="24" height="2.8" rx=".8" fill="#050506"/>
<ellipse cx="${bx}" cy="${by + .5}" rx="3" ry="1.5" fill="#050506"/><ellipse cx="${bx}" cy="${by}" rx="2.7" ry="1.2" fill="#3a3d42"/>
<text x="${nx}" y="${ny}" font-size="3.2" font-weight="700" font-style="italic" fill="#f2f2f2" ${NT_FONT}>MEGA DRIVE</text>
<rect x="15" y="89" width="9" height="2.6" rx=".6" fill="#3a3d42"/><rect x="18.6" y="89.4" width="2.6" height="1.8" rx=".3" fill="#7a8086"/>${conLed(c, 27, 90.3, .7, "#ff1744", "#ff1744")}
<rect x="31" y="89" width="7" height="1.6" rx=".6" fill="#3a3d42"/><circle cx="42" cy="90" r="1" fill="#050506" stroke="#3a3d42" stroke-width=".4"/>
${[78, 94].map((x) => `<path d="M${x} 89 H${x + 11} L${x + 10} 95 H${x + 1} Z" fill="#050506"/><path d="M${x + 2} 91 H${x + 9}" stroke="#3a3d42" stroke-width=".6"/>`).join("")}`;
}
// The heating drawings of #81 to #84, on the same 120 x 135 field.
// A water temperature as a colour, the usual cold/hot scale: deep blue when
// cold, pale when tepid, then orange and red, dark red at the hottest.
const htStops = [[20, [21, 101, 192]], [30, [66, 165, 245]], [38, [207, 216, 220]], [46, [255, 183, 77]], [56, [244, 81, 30]], [68, [198, 40, 40]]];
function htColor(t) {
  if (t === null || t === undefined || isNaN(t)) return "#90a4ae";
  if (t <= htStops[0][0]) return `rgb(${htStops[0][1]})`;
  for (let i = 1; i < htStops.length; i++) {
    const [t1, c1] = htStops[i], [t0, c0] = htStops[i - 1];
    if (t <= t1) { const k = (t - t0) / (t1 - t0); return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(",")})`; }
  }
  return `rgb(${htStops[htStops.length - 1][1]})`;
}
// A pipe run through points, with bent elbows instead of sharp corners.
function htPath(pts, r = 4) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) { d += ` L${x} ${y}`; break; }
    const [px, py] = pts[i - 1], [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y), k = Math.min(r, l1 / 2, l2 / 2);
    const a = [x - (x - px) / l1 * k, y - (y - py) / l1 * k], b = [x + (nx - x) / l2 * k, y + (ny - y) / l2 * k];
    d += ` L${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${x} ${y} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }
  return d;
}
// A round pipe: dark edge, its colour, a shade along the lower side and a
// light streak along the top, so it reads as a tube and not a flat line.
const htPipe = (pts, col, w = 3.4) => {
  const d = typeof pts === "string" ? pts : htPath(pts);
  return `<path d="${d}" stroke="#2f363d" stroke-width="${w + 1}" fill="none" stroke-linecap="butt" stroke-linejoin="round"/>
<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>
<path d="${d}" transform="translate(.35 .35)" stroke="#000" stroke-opacity=".22" stroke-width="${(w * .35).toFixed(2)}" fill="none" stroke-linejoin="round"/>
<path d="${d}" transform="translate(-.45 -.45)" stroke="#fff" stroke-opacity=".45" stroke-width="${(w * .28).toFixed(2)}" fill="none" stroke-linejoin="round"/>`;
};
// A brass union where a pipe meets a device, across the pipe.
const htUnion = (x, y, vert, w = 3.4) => vert
  ? `<rect x="${(x - w / 2 - 1).toFixed(1)}" y="${y - 1.4}" width="${(w + 2).toFixed(1)}" height="2.8" rx=".6" fill="#c9a227" stroke="#7a5f0e" stroke-width=".35"/>`
  : `<rect x="${x - 1.4}" y="${(y - w / 2 - 1).toFixed(1)}" width="2.8" height="${(w + 2).toFixed(1)}" rx=".6" fill="#c9a227" stroke="#7a5f0e" stroke-width=".35"/>`;
// A quarter-turn valve on a pipe, its lever along the pipe when open.
const htValve = (x, y, vert, lever = "#d32f2f") => `<rect x="${x - 2.6}" y="${y - 2.6}" width="5.2" height="5.2" rx="1.2" fill="#d4ac2b" stroke="#7a5f0e" stroke-width=".4"/>
<path d="M${x} ${y} ${vert ? `V${y - 1} H${x + 5}` : `H${x + 1} V${y - 5}`}" stroke="${lever}" stroke-width="1.5" stroke-linecap="round" fill="none"/>`;
const htFlow = (pts, col = "#fff", cls = "nta-flow") => `<path class="${cls}" d="${typeof pts === "string" ? pts : htPath(pts)}" stroke="${col}" stroke-opacity=".85" stroke-width="1" stroke-dasharray="2 4" fill="none" stroke-linecap="round"/>`;
// Heating colours: red for the flow (hot), blue for the return (cold), for
// the heating circuit and the domestic water alike.
const HT_HOT = "#e53935";
const HT_COLD = "#1e88e5";

// Buffer tank: an upright insulated tank whose front shows its layers, hot on
// top and cold at the bottom, one marker per sensor at its height. The pipes
// on the left bring the sources' heat, those on the right feed the house.
function ntTank(c) {
  const g = ntId(), sh = ntId(), cap = ntId(), gl = ntId(), cp = ntId();
  const temps = (c.temps || []).filter((t) => t !== null && t !== undefined);
  const n = temps.length;
  const x0 = 36, x1 = 80, top = 22, bot = 98, cx = (x0 + x1) / 2, rx = (x1 - x0) / 2;
  const at = (k) => top + 6 + (bot - top - 12) * k;
  const fr = (i) => (n <= 1 ? .5 : .08 + .84 * i / (n - 1));
  const stops = n ? temps.map((t, i) => `<stop offset="${fr(i).toFixed(3)}" stop-color="${htColor(t)}"/>`).join("") : `<stop offset="0" stop-color="#b0bec5"/><stop offset="1" stop-color="#90a4ae"/>`;
  const marks = temps.map((t, i) => {
    const y = at(fr(i));
    return `<circle cx="${x0 + 2.5}" cy="${y.toFixed(1)}" r="1.5" fill="#fff" stroke="#37474f" stroke-width=".6"/><path d="M${x0 + 4} ${y.toFixed(1)} H${cx - 11}" stroke="#fff" stroke-opacity=".6" stroke-width=".6" stroke-dasharray="1 1.4"/>
<rect x="${cx - 11}" y="${(y - 5.2).toFixed(1)}" width="22" height="10.4" rx="5.2" fill="#000" opacity=".45"/>
<text x="${cx}" y="${(y + 2.9).toFixed(1)}" font-size="8" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>${(c.labels && c.labels[i]) || `${Math.round(t)}\u00b0`}</text>`;
  }).join("");
  const src = c.loading;
  // Sources on the left (flow in at the top, return out at the bottom), the
  // house on the right (flow out at the top, return in at the bottom).
  const runs = { lh: [[12, 120], [12, 34], [x0 + 1, 34]], lc: [[x0 + 1, 86], [24, 86], [24, 120]], rh: [[x1 - 1, 34], [108, 34], [108, 120]], rc: [[96, 120], [96, 86], [x1 - 1, 86]] };
  const pipesL = htPipe(runs.lh, HT_HOT) + htPipe(runs.lc, HT_COLD) + htUnion(x0 - 2, 34, false) + htUnion(x0 - 2, 86, false) + htValve(12, 108, true) + htValve(24, 108, true, "#1565c0");
  const pipesR = htPipe(runs.rh, HT_HOT) + htPipe(runs.rc, HT_COLD) + htUnion(x1 + 2, 34, false) + htUnion(x1 + 2, 86, false) + htValve(108, 108, true) + htValve(96, 108, true, "#1565c0");
  const rise = [0, 1, 2].map((i) => `<path class="nta-heat ntd${i + 2}" d="M${44 + i * 10} 88 q-1.6 -2.6 0 -5.2 q1.6 -2.6 0 -5.2" stroke="#fff" stroke-width="1" fill="none" opacity="0" stroke-linecap="round"/>`).join("");
  const pct = c.charge === null || c.charge === undefined ? "" : `${Math.round(c.charge)}%`;
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>
<linearGradient id="${sh}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".18" stop-color="#fff" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
<linearGradient id="${cap}" x1="0" x2="1"><stop offset="0" stop-color="#9aa3ad"/><stop offset=".3" stop-color="#eef1f4"/><stop offset="1" stop-color="#7d8792"/></linearGradient>${ntBlur(gl, 2)}
<clipPath id="${cp}"><path d="M${x0} ${top} V${bot} A${rx} 5 0 0 0 ${x1} ${bot} V${top} Z"/></clipPath></defs>
${ntShadow(cx, 107, 30)}
<path d="M${x0 + 6} ${bot + 2} l-2 7 M${x1 - 6} ${bot + 2} l2 7 M${cx} ${bot + 4} v6" stroke="#5d6670" stroke-width="2.4" stroke-linecap="round"/>
${pipesL}${pipesR}
<g class="nt-run">${htFlow(runs.lh)}${htFlow(runs.lc)}</g>${c.drawing ? htFlow(runs.rh) + htFlow(runs.rc) : ""}
<path d="M${x0} ${top} V${bot} A${rx} 5 0 0 0 ${x1} ${bot} V${top} Z" fill="url(#${g})"/>
<g clip-path="url(#${cp})"><g class="nt-run">${rise}</g>
${src ? `<rect class="nta-warm" x="${x0}" y="${top}" width="${x1 - x0}" height="30" fill="#ffab91" opacity=".15" filter="url(#${gl})"/>` : ""}</g>
<path d="M${x0} ${top} V${bot} A${rx} 5 0 0 0 ${x1} ${bot} V${top} Z" fill="url(#${sh})"/>
${[.33, .66].map((k) => `<path d="M${x0} ${(top + (bot - top) * k).toFixed(1)} A${rx} 4 0 0 0 ${x1} ${(top + (bot - top) * k).toFixed(1)}" stroke="#fff" stroke-opacity=".25" stroke-width=".6" fill="none"/>`).join("")}
<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="6" fill="url(#${cap})" stroke="#6f7984" stroke-width=".6"/>
<path d="M${cx - 5} ${top - 4} h10 v3 a5 2 0 0 1 -10 0 Z" fill="#b0b8c1" stroke="#6f7984" stroke-width=".5"/>
<path d="M${x0} ${bot} A${rx} 5 0 0 0 ${x1} ${bot}" stroke="#6f7984" stroke-width="1.6" fill="none"/>
${pct ? ntLcd(cx - 13, 0, 26, 12, pct, true, c.loading ? "#ffb74d" : "#fff", 8.6) : ""}
${marks}`;
}

// Fresh water station: the controller on top, the black insulating shell with
// the plate heat exchanger and the primary pump, the tank's two pipes and the
// two water pipes under it, and the tap that runs while water is drawn.
function ntFresh(c) {
  const bx = ntId(), sh = ntId(), px = ntId(), pm = ntId(), wa = ntId();
  const draw = c.drawing, circ = c.circulating;
  const plates = Array.from({ length: 9 }, (_, i) => `<rect x="${31 + i * 2.6}" y="44" width="2" height="30" rx=".6" fill="${i % 2 ? "#cfd6dc" : "#e9edf0"}"/>`).join("");
  const herring = Array.from({ length: 7 }, (_, j) => `<path d="M31 ${47 + j * 4} l11.5 2 l11.5 -2" stroke="#9aa5ae" stroke-width=".45" fill="none"/>`).join("");
  const txt = c.lcd || "";
  const tapOn = draw;
  return `<defs>${ntV(bx, "#f6f7f8", "#d9dde1")}${ntV(sh, "#2d3136", "#15181b")}${ntV(px, "#eef1f3", "#a9b2ba")}${ntV(pm, "#43a047", "#1b5e20")}${ntV(wa, "#e1f5fe", "#81d4fa")}</defs>

${ntShadow(46, 107, 34)}
${htPipe([[30, 120], [30, 93]], HT_HOT)}${htPipe([[40, 93], [40, 120]], HT_COLD)}${htPipe([[54, 93], [54, 120]], HT_COLD)}
${htPipe([[64, 93], [64, 100], [96, 100], [96, 58], [101, 58]], HT_HOT)}
${[30, 40, 54, 64].map((x) => htUnion(x, 96, true)).join("")}${htValve(30, 112, true)}${htValve(40, 112, true, "#1565c0")}${htValve(54, 112, true, "#1565c0")}
<g class="nt-run">${htFlow([[30, 120], [30, 93]])}${htFlow([[40, 93], [40, 120]])}</g>
${draw ? `<g>${htFlow([[54, 120], [54, 93]], "#fff", "nta-flow-fast")}${htFlow([[64, 93], [64, 100], [96, 100], [96, 58], [101, 58]], "#fff", "nta-flow-fast")}</g>` : ""}
${circ ? `${htPipe([[96, 82], [80, 82], [80, 88], [75, 88]], "#ff8a65", 2.4)}${htFlow([[96, 82], [80, 82], [80, 88], [75, 88]])}` : ""}
<rect x="18" y="4" width="56" height="90" rx="3" fill="url(#${bx})" stroke="#b6bdc4" stroke-width=".7"/>
<rect x="22" y="8" width="48" height="20" rx="2" fill="#eceff1" stroke="#c3c9cf" stroke-width=".5"/>
${ntLcd(25, 11, 42, 14, txt, true, draw ? "#4fc3f7" : "#90a4ae", ntFit(txt, 42, 9))}
<rect x="22" y="32" width="48" height="58" rx="5" fill="url(#${sh})"/>
<rect x="29" y="42" width="27" height="34" rx="1.5" fill="url(#${px})" stroke="#7d8892" stroke-width=".6"/>${plates}${herring}
<rect x="29" y="40" width="27" height="3" rx="1" fill="#8d979f"/><rect x="29" y="75" width="27" height="3" rx="1" fill="#8d979f"/>
${[33, 52].map((x) => `<circle cx="${x}" cy="41.5" r="1.3" fill="#5d6670"/><circle cx="${x}" cy="76.5" r="1.3" fill="#5d6670"/>`).join("")}
<circle cx="63" cy="60" r="6.4" fill="url(#${pm})" stroke="#0d3b12" stroke-width=".6"/>
<g class="${draw ? "nta-spin" : ""}"><path d="M63 55.4 V64.6 M58.4 60 H67.6 M59.8 56.8 L66.2 63.2 M66.2 56.8 L59.8 63.2" stroke="#c8e6c9" stroke-width=".8" stroke-linecap="round"/></g>
<circle cx="63" cy="60" r="1.6" fill="#1b5e20"/>
<rect x="60" y="68" width="6" height="14" rx="1" fill="#4a525c"/>
<circle cx="63" cy="46" r="3" fill="#fff" stroke="#8d979f" stroke-width=".5"/><path d="M63 46 L64.6 44.4" stroke="#c62828" stroke-width=".6"/>
<path d="M104 52 H112 Q116 52 116 56 V62" stroke="#9aa3ab" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="100" y="54" width="7" height="8" rx="1.5" fill="#c3c9cf" stroke="#8a939b" stroke-width=".5"/>
<path d="M103.5 54 V48 M100 48 H107" stroke="#8a939b" stroke-width="2" stroke-linecap="round"/>
${tapOn ? `<path class="nta-shimmer" d="M115 63 Q116 80 115 100" stroke="url(#${wa})" stroke-width="3" fill="none" stroke-linecap="round"/>
<path class="nta-flow-fast" d="M116 64 V100" stroke="#fff" stroke-width=".8" stroke-dasharray="3 5"/>
<ellipse cx="115.5" cy="101" rx="4.5" ry="1.4" fill="#b3e5fc" opacity=".8"/>
${[0, 1].map((i) => `<path class="nta-steam ntd${i + 2}" d="M${112 + i * 6} 74 q-1.6 -2.6 0 -5.2 q1.6 -2.6 0 -5.2" stroke="#fff" stroke-width="1.4" fill="none" opacity="0" stroke-linecap="round"/>`).join("")}` : ""}
`;
}

// The collector's own copper outlet, where the field pipe screws on.
const htStub = (pts) => { const d = htPath(pts); return `<path d="${d}" stroke="#5a3a1c" stroke-width="3.2" fill="none"/><path d="${d}" stroke="#c07a3c" stroke-width="2.2" fill="none"/><path d="${d}" transform="translate(-.35 -.35)" stroke="#f1c18e" stroke-width=".6" fill="none"/>`; };
// Solar thermal: the collectors on their frame, the hot pipe from the top
// header down to the solar station, its pump and thermometers, and the cold
// return. Flat plates show their copper absorber; tubes their glass rows.
function ntSolarThermal(c) {
  const fr = ntId(), ab = ntId(), gs = ntId(), sb = ntId(), sun = ntId(), ice = ntId(), tb = ntId();
  const tubes = c.style === "tubes";
  const tl = [16, 30], tr = [74, 30], br = [84, 66], bl = [6, 66];
  const L = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const f = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const quad = `M${f(tl)} L${f(tr)} L${f(br)} L${f(bl)} Z`;
  let face;
  if (tubes) {
    const n = 12;
    face = `<path d="${quad}" fill="#e7ebee"/>` + Array.from({ length: n }, (_, i) => {
      const a = L(tl, tr, (i + .5) / n), b = L(bl, br, (i + .5) / n);
      const w0 = 3.1, w1 = 4.6;
      return `<path d="M${(a[0] - w0 / 2).toFixed(1)} ${a[1]} L${(b[0] - w1 / 2).toFixed(1)} ${b[1]} A${w1 / 2} 1 0 0 0 ${(b[0] + w1 / 2).toFixed(1)} ${b[1]} L${(a[0] + w0 / 2).toFixed(1)} ${a[1]} Z" fill="url(#${tb})" stroke="#9fb0bd" stroke-width=".3"/>
<path d="M${a[0].toFixed(1)} ${a[1] + 1} L${b[0].toFixed(1)} ${b[1] - 1}" stroke="#1d2b3a" stroke-width="1.3"/>
<path d="M${(a[0] - .9).toFixed(1)} ${a[1] + 1} L${(b[0] - 1.4).toFixed(1)} ${b[1] - 1}" stroke="#fff" stroke-width=".4" opacity=".8"/>`;
    }).join("") + `<path d="M${f([tl[0] - 2, tl[1] - 3])} H${tr[0] + 2} V${tl[1] + 1} H${tl[0] - 2} Z" fill="#c9d0d6" stroke="#8b959e" stroke-width=".6"/>
<path d="M${f([bl[0] - 1, bl[1]])} H${br[0] + 1}" stroke="#8b959e" stroke-width="2" stroke-linecap="round"/>`;
  } else {
    const fins = Array.from({ length: 14 }, (_, i) => { const a = L(tl, tr, (i + .5) / 14), b = L(bl, br, (i + .5) / 14); return `M${f(L(a, b, .05))} L${f(L(a, b, .95))}`; }).join(" ");
    face = `<path d="${quad}" fill="url(#${ab})" stroke="#d5dbe0" stroke-width="1.6" stroke-linejoin="round"/>
<path d="${fins}" stroke="#b87333" stroke-opacity=".6" stroke-width=".7"/>
<path d="M${f(L(tl, bl, .06))} L${f(L(tr, br, .06))} M${f(L(tl, bl, .94))} L${f(L(tr, br, .94))}" stroke="#d08c4c" stroke-width="1.1"/>
<path d="${quad}" fill="url(#${gs})"/>`;
  }
  const frost = c.frost ? `<path d="${quad}" fill="url(#${ice})" opacity=".75"/>${[[24, 40], [44, 46], [62, 38], [30, 58], [56, 58], [72, 54]].map(([x, y]) => ntFlake(x, y, 2.4, "#ffffff", .7)).join("")}` : "";
  const stag = c.stagnation ? [0, 1, 2, 3].map((i) => `<path class="nta-heat ntd${i + 1}" d="M${24 + i * 16} 30 q-2 -3 0 -6 q2 -3 0 -6" stroke="#ff7043" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="0"/>`).join("") : "";
  const txt = c.lcd || "";
  const pumpCls = c.on ? (c.fast ? "nta-spin" : "nta-spin-slow") : "";
  return `<defs><linearGradient id="${ab}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26313d"/><stop offset="1" stop-color="#121a22"/></linearGradient>
<linearGradient id="${gs}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></linearGradient>
<linearGradient id="${tb}" x1="0" x2="1"><stop offset="0" stop-color="#cfe0ea"/><stop offset=".5" stop-color="#7f97a8"/><stop offset="1" stop-color="#b9cbd6"/></linearGradient>
<linearGradient id="${ice}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f2fd"/><stop offset="1" stop-color="#bbdefb"/></linearGradient>
${ntV(sb, "#2d3136", "#15181b")}<radialGradient id="${sun}"><stop offset="0" stop-color="#ffee58"/><stop offset="1" stop-color="#ffb300"/></radialGradient><linearGradient id="${fr}"><stop offset="0" stop-color="#aeb6bd"/></linearGradient></defs>
${c.on ? `<g class="nta-spin-slow"><circle cx="104" cy="8" r="13" fill="none" stroke="#ffd54f" stroke-width="1.2" stroke-dasharray="2 4" opacity=".7"/></g><circle cx="104" cy="8" r="7" fill="url(#${sun})"/>` : ""}
${ntShadow(46, 101, 42)}
<path d="M26 66 V97 M66 66 V97" stroke="#7d868e" stroke-width="2"/><path d="M26 82 L14 66 M66 82 L78 66" stroke="#7d868e" stroke-width="1.3"/>
<path d="M14 66 V98 M78 66 V98" stroke="#aeb6bd" stroke-width="2.4" stroke-linecap="round"/>
${face}${frost}<g class="nt-run">${stag}</g>
${htPipe([[81, 30], [93, 30], [93, 54]], HT_HOT, 2.8)}${htPipe([[88, 92], [84, 92], [84, 73]], HT_COLD, 2.8)}${htUnion(93, 52, true, 2.8)}${htUnion(90, 92, false, 2.8)}
${htStub([[tubes ? 76 : 73.5, 30], [80, 30]])}${htStub([[84, 66.5], [84, 72]])}${htUnion(80.4, 30, false, 2.8)}${htUnion(84, 72.4, true, 2.8)}
<g class="nt-run">${htFlow([[81, 30], [93, 30], [93, 54]])}${htFlow([[88, 92], [84, 92], [84, 73]])}</g>
<rect x="88" y="54" width="28" height="48" rx="3.5" fill="url(#${sb})"/>
${ntLcd(90.5, 57, 23, 11, txt, true, c.on ? "#ffb74d" : "#90a4ae", ntFit(txt, 23, 7.6))}
${[[96, HT_HOT], [108, HT_COLD]].map(([x, col]) => `<circle cx="${x}" cy="76" r="4.2" fill="#fff" stroke="${col}" stroke-width="1.2"/><path d="M${x} 76 L${x + 1.8} 73.6" stroke="#263238" stroke-width=".6"/>`).join("")}
<circle cx="102" cy="91" r="5.4" fill="#c62828" stroke="#7f1717" stroke-width=".6"/>
<g class="${pumpCls}"><path d="M102 87.2 V94.8 M98.2 91 H105.8" stroke="#ffcdd2" stroke-width=".8" stroke-linecap="round"/></g><circle cx="102" cy="91" r="1.3" fill="#7f1717"/>
${htPipe([[100, 102], [100, 120]], HT_HOT, 2.6)}${htPipe([[108, 102], [108, 120]], HT_COLD, 2.6)}${htUnion(100, 104, true, 2.6)}${htUnion(108, 104, true, 2.6)}`;
}


// The stove's thermometer: a dial from 0 to its top over 220 degrees of arc,
// grey while too cold, green in the good range, red in its last quarter.
const htPolar = (cx, cy, r, a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
function htArc(cx, cy, r, a0, a1) {
  const p = htPolar(cx, cy, r, a0), q = htPolar(cx, cy, r, a1);
  return `M${p[0].toFixed(2)} ${p[1].toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${q[0].toFixed(2)} ${q[1].toFixed(2)}`;
}
function htDial(cx, cy, r, t, max = 400, low = 100) {
  const ang = (v) => -110 + Math.max(0, Math.min(max, v)) / max * 220;
  const zones = [[0, low, "#90a4ae"], [low, max * .75, "#43a047"], [max * .75, max, "#e53935"]].map(([a, b, col]) => `<path d="${htArc(cx, cy, r - 1.6, ang(a), ang(b))}" stroke="${col}" stroke-width="1.6" fill="none"/>`).join("");
  const ticks = [0, .25, .5, .75, 1].map((k) => k * max).map((v) => { const p = htPolar(cx, cy, r - .7, ang(v)), q = htPolar(cx, cy, r - 2.5, ang(v)); return `<path d="M${p[0].toFixed(2)} ${p[1].toFixed(2)} L${q[0].toFixed(2)} ${q[1].toFixed(2)}" stroke="#37474f" stroke-width=".35"/>`; }).join("");
  const deg = t === null || t === undefined || isNaN(t) ? -110 : ang(t);
  return `<circle cx="${cx}" cy="${cy}" r="${r + .9}" fill="#9aa3ab"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f7f4ec" stroke="#6f7984" stroke-width=".4"/>${zones}${ticks}
<path d="M${cx} ${cy + 1.2} V${(cy - r + 1.4).toFixed(2)}" stroke="#212121" stroke-width=".7" stroke-linecap="round" transform="rotate(${deg.toFixed(1)} ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="1" fill="#212121"/>`;
}

// Log stove: the cast iron body on its legs, the glass door with the logs and
// the fire, the ash drawer, the flue with its thermometer and, with a water
// jacket, the flow and return pipes at the back with their pump.
function ntWoodStove(c) {
  const bd = ntId(), gl = ntId(), fl = ntId(), fl2 = ntId(), win = ntId(), cp = ntId(), pl = ntId();
  const st = c.st || "cold"; // burning | embers | cold
  const burning = st === "burning", embers = st === "embers";
  const logs = [[40, 78, 18, -6], [54, 79, 18, 7], [47, 72, 17, 2]].map(([x, y, w, a]) => `<g transform="rotate(${a} ${x + w / 2} ${y})">
<rect x="${x}" y="${y - 3}" width="${w}" height="6" rx="3" fill="${burning ? "#4e342e" : embers ? "#5d2a1a" : "#6d5d55"}"/>
<path d="M${x + 3} ${y - 1.4} H${x + w - 4} M${x + 5} ${y + 1.2} H${x + w - 3}" stroke="${embers ? "#ff7043" : burning ? "#3e2723" : "#857670"}" stroke-width=".6" ${embers ? 'class="nta-glow"' : ""}/>
<ellipse cx="${x + w}" cy="${y}" rx="2.2" ry="3" fill="${embers ? "#ff8a50" : burning ? "#8d6e63" : "#a1928b"}" stroke="${embers ? "#bf360c" : "#4e342e"}" stroke-width=".5"/></g>`).join("");
  const flames = burning ? `<g class="wst-fl"><path class="nta-flick" d="M41 74 Q38 62 44 54 Q44 62 48 60 Q46 50 53 42 Q54 54 58 54 Q60 46 64 46 Q62 56 68 60 Q70 66 68 74 Z" fill="url(#${fl})"/>
<path class="nta-flick ntd3" d="M46 74 Q45 66 49 62 Q50 67 53 66 Q53 58 57 54 Q58 62 61 64 Q64 68 62 74 Z" fill="url(#${fl2})"/></g>` : "";
  const glow = burning || embers;
  const txt = c.lcd || "";
  const jacket = c.water ? `${htPipe([[80, 50], [100, 50], [100, 30], [118, 30]], HT_HOT, 3)}${htPipe([[118, 88], [80, 88]], HT_COLD, 3)}${htUnion(87, 50, false, 3)}${htUnion(87, 88, false, 3)}
<g class="${c.pump ? "nt-pumpon" : ""}">${c.pump ? `${htFlow([[80, 50], [100, 50], [100, 30], [118, 30]])}${htFlow([[118, 88], [80, 88]])}` : ""}</g>
<circle cx="106" cy="88" r="5.2" fill="#1e88e5" stroke="#0d47a1" stroke-width=".6"/>
<g class="${c.pump ? "nta-spin" : ""}"><path d="M106 84.4 V91.6 M102.4 88 H109.6" stroke="#bbdefb" stroke-width=".8" stroke-linecap="round"/></g><circle cx="106" cy="88" r="1.2" fill="#0d47a1"/>
${htValve(110, 30, false)}` : "";
  return `<defs>${ntV(bd, "#3b3f44", "#1c1e21")}${ntBlur(gl, 3)}${ntV(pl, "#4a4f55", "#2a2d31")}
<linearGradient id="${fl}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6f00"/><stop offset=".6" stop-color="#ff9800"/><stop offset="1" stop-color="#ffd54f" stop-opacity=".2"/></linearGradient>
<linearGradient id="${fl2}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd54f"/><stop offset="1" stop-color="#fff59d" stop-opacity=".4"/></linearGradient>
<radialGradient id="${win}" cx=".5" cy=".8" r=".9"><stop offset="0" stop-color="${burning ? "#ff8f00" : embers ? "#8a2d10" : "#2B2F33"}"/><stop offset="1" stop-color="#121416"/></radialGradient>
<clipPath id="${cp}"><rect x="36" y="44" width="40" height="38" rx="3"/></clipPath></defs>
${ntShadow(56, 108, 34)}
${glow ? `<ellipse class="nta-glow" cx="56" cy="106" rx="30" ry="4" fill="${burning ? "#ffb74d" : "#ff7043"}" opacity=".4" filter="url(#${gl})"/>` : ""}
${jacket}
<rect x="50" y="-6" width="12" height="38" fill="url(#${pl})"/><rect x="48.5" y="10" width="15" height="3" rx="1" fill="#2a2d31"/>
${htDial(56, 19, 8.6, c.flue, c.max || 400, c.low || 100)}
<rect x="26" y="32" width="60" height="6" rx="2" fill="#2a2d31"/>
<rect x="28" y="36" width="56" height="62" rx="2.5" fill="url(#${bd})"/>
<rect x="33" y="41" width="46" height="44" rx="4" fill="#15171A" stroke="#555B62" stroke-width=".8"/>
<rect x="36" y="44" width="40" height="38" rx="3" fill="url(#${win})"/>
<g clip-path="url(#${cp})">${glow ? `<ellipse class="nta-glow" cx="56" cy="80" rx="18" ry="7" fill="${burning ? "#ffab40" : "#ff5722"}" filter="url(#${gl})"/>` : ""}${flames}${logs}
<path d="M36 82 Q56 76 76 82" fill="${embers ? "#ff7043" : "#3a3d40"}" opacity=".6"/></g>
<path d="M39 46 L49 46 L39 70 Z" fill="#fff" opacity=".1"/>
<rect x="76" y="56" width="3" height="14" rx="1.4" fill="#8a9097"/>
<rect x="33" y="88" width="46" height="7" rx="1.5" fill="#26292d" stroke="#4a5057" stroke-width=".5"/><rect x="51" y="90.5" width="10" height="2" rx="1" fill="#8a9097"/>
<path d="M31 98 v8 M81 98 v8" stroke="#1c1e21" stroke-width="3" stroke-linecap="round"/>
${txt ? ntLcd(4, 40, 20, 11, txt, true, burning ? "#ffb74d" : embers ? "#ff8a65" : "#90a4ae", ntFit(txt, 20, 7.4)) : ""}`;
}

// A gas fireplace (#130), IntelliFire or the like: the firebox behind its
// glass in a dark surround under a mantel, ceramic logs on a bed of embers.
// Burning, a row of flames, blue at the root, as tall as the flame setting
// (1 to 5); the pilot a small blue flame of its own; the lights warm the
// firebox from the top; the fan blows warm air out of the louvre above.
function ntGasFireplace(c) {
  const n1 = (v) => +v.toFixed(1);
  const sur = ntId(), bk = ntId(), fl = ntId(), fl2 = ntId(), gl = ntId(), cp = ntId(), ac = ntId(), mt = ntId();
  const flame = !!c.flame, lit = !!c.light;
  const lvl = Math.min(5, Math.max(1, Math.round(c.level || 3)));
  const top = 84 - (12 + lvl * 6);
  const flames = flame ? [[27, 14, 1], [38, 15, 2], [50, 16, 3], [62, 17, 1], [74, 15, 2], [86, 13, 3], [44, 10, 2], [68, 11, 3]].map(([x, w, d], i) => {
    const h = (84 - top) * (i % 2 ? .82 : 1), y = 84 - h;
    return `<path class="nta-flick ntd${d}" d="M${x - w / 2} 84 Q${x - w / 2 - 1} ${n1(84 - h * .45)} ${n1(x - w * .1)} ${n1(y + h * .25)} Q${x} ${n1(y + h * .1)} ${x + .5} ${n1(y)} Q${n1(x + w * .3)} ${n1(y + h * .3)} ${n1(x + w * .5)} ${n1(84 - h * .4)} Q${x + w / 2 + 1} 80 ${x + w / 2} 84 Z" fill="url(#${fl})"/>
<path class="nta-flick ntd${(d % 3) + 1}" d="M${x - w / 4} 84 Q${x - w / 4} ${n1(84 - h * .35)} ${x} ${n1(y + h * .45)} Q${x + w / 4} ${n1(84 - h * .35)} ${x + w / 4} 84 Z" fill="url(#${fl2})"/>`;
  }).join("") : "";
  const logs = [[24, 82, 34, -5], [52, 83, 36, 4], [38, 77, 30, 1], [66, 78, 26, -3]].map(([x, y, w, a]) => `<g transform="rotate(${a} ${x + w / 2} ${y})">
<rect x="${x}" y="${y - 3.4}" width="${w}" height="6.8" rx="3.4" fill="${flame ? "#4e3a32" : lit ? "#6b5348" : "#5a4c46"}"/>
<path d="M${x + 4} ${y - 1.4} H${x + w - 6} M${x + 7} ${y + 1.4} H${x + w - 4}" stroke="${flame ? "#ff8a50" : "#3b302b"}" stroke-width=".7" ${flame ? 'class="nta-glow"' : ""}/>
<ellipse cx="${x + w}" cy="${y}" rx="2.4" ry="3.4" fill="${flame ? "#ff9e6a" : "#8a7a72"}" stroke="#3b2a24" stroke-width=".5"/></g>`).join("");
  const pilot = c.pilot ? `<path class="nta-flick ntd2" d="M58.6 86 Q58.2 82.4 60 79.6 Q61.8 82.4 61.4 86 Z" fill="#64b5f6"/><path d="M59.4 86 Q59.4 84 60 82.6 Q60.6 84 60.6 86 Z" fill="#e3f2fd"/>` : "";
  const fanDur = c.fan ? n1(2.4 - 1.6 * Math.min(1, Math.max(0, c.fanPct === null || c.fanPct === undefined ? .5 : c.fanPct))) : 0;
  const air = c.fan ? [0, 1, 2, 3].map((i) => `<path class="nta-rise ntd${i + 1}" style="animation-duration:${fanDur}s" d="M${32 + i * 18} 36 q-3 -5 0 -10 q3 -5 0 -10" stroke="${flame ? "#ffb74d" : "#b0bec5"}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".85"/>`).join("") : "";
  return `<defs>${ntV(sur, "#3a3d42", "#1f2124")}${ntV(mt, "#e4ddd1", "#bfb5a6")}
<linearGradient id="${bk}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${flame ? "#5a3020" : lit ? "#4a3428" : "#2b1d18"}"/><stop offset="1" stop-color="${flame ? "#2e1810" : "#1a1210"}"/></linearGradient>
<linearGradient id="${fl}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#42a5f5"/><stop offset=".14" stop-color="#ff6f00"/><stop offset=".6" stop-color="#ff9800"/><stop offset="1" stop-color="#ffd54f" stop-opacity=".15"/></linearGradient>
<linearGradient id="${fl2}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#90caf9"/><stop offset=".25" stop-color="#ffe082"/><stop offset="1" stop-color="#fff8e1" stop-opacity=".35"/></linearGradient>
<radialGradient id="${ac}" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#ffe0b2" stop-opacity=".75"/><stop offset="1" stop-color="#ffe0b2" stop-opacity="0"/></radialGradient>
${ntBlur(gl, 3)}<clipPath id="${cp}"><rect x="20" y="46" width="80" height="48" rx="1.5"/></clipPath></defs>
${ntFoot("8 108 112 108 115 111 5 111", .3)}
${flame ? `<polygon class="nta-glow" points="12 108 108 108 116 113 4 113" fill="#ffb74d" opacity=".45" filter="url(#${gl})"/>` : ""}
<g class="nt-run">${air}</g>
<rect x="2" y="24" width="116" height="8" rx="1.5" fill="url(#${mt})"/><path d="M3 24.6 H117" stroke="#fff" stroke-width=".8" opacity=".7"/>
<rect x="8" y="32" width="104" height="76" rx="1.5" fill="url(#${sur})"/>
${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<rect x="${23 + i * 6.4}" y="37.4" width="4.2" height="1.6" rx=".6" fill="#0d0e10"/>`).join("")}
<rect x="16" y="42" width="88" height="56" rx="2" fill="#0b0c0e"/>
<rect x="20" y="46" width="80" height="48" rx="1.5" fill="url(#${bk})"/>
<g clip-path="url(#${cp})">
${[54, 62, 70].map((y) => `<path d="M20 ${y} H100" stroke="#000" stroke-width=".5" opacity=".35"/>`).join("")}${[30, 44, 58, 72, 86].map((x, i) => `<path d="M${x + (i % 2 ? 7 : 0)} 46 V54 M${x} 54 V62 M${x + 7} 62 V70" stroke="#000" stroke-width=".5" opacity=".3"/>`).join("")}
${lit ? `<rect x="20" y="46" width="80" height="34" fill="url(#${ac})"/>` : ""}
${flame ? `<ellipse class="nta-glow" cx="60" cy="86" rx="38" ry="9" fill="#ff8f00" opacity=".55" filter="url(#${gl})"/>` : ""}
${flames}${logs}${pilot}
<path d="M20 86 Q60 82 100 86 V94 H20 Z" fill="${flame ? "#5d2a18" : "#2a2420"}"/>
${flame ? [28, 40, 52, 66, 78, 90].map((x, i) => `<circle class="nta-glow ntd${(i % 3) + 1}" cx="${x}" cy="${89 + (i % 2)}" r="1.1" fill="#ff7043"/>`).join("") : ""}
</g>
<path d="M22 48 L40 48 L22 80 Z" fill="#fff" opacity=".07"/>
<rect x="16" y="100" width="88" height="5" rx="1" fill="#141517"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<rect x="${21 + i * 8}" y="101.6" width="5" height="1.8" rx=".5" fill="#050506"/>`).join("")}
${c.error ? `<circle cx="104" cy="16" r="6" fill="#e53935"/><path d="M104 12.4 V16.6 M104 18.8 V19.2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` : ""}`;
}
// A wet-rotor circulator (#88), seen from the front: its round motor head in
// the maker's colour with the display and the LED ring, its cast body
// between two brass unions on the flow pipe, the return running behind.
const CIRC_COLORS = { grundfos: ["#e2363d", "#9d1a20"], wilo: ["#2fb36a", "#147a40"], dab: ["#3b6fd1", "#1d438f"], generic: ["#d6dbe0", "#8e98a3"] };
function ntCirculator(c) {
  const hd = ntId(), bd = ntId(), fc = ntId(), win = ntId();
  const [ca, cb] = CIRC_COLORS[c.model] || CIRC_COLORS.generic;
  const on = c.on && !c.fault && !c.nodata;
  const sp = Math.max(0.15, Math.min(1, c.speed === undefined || c.speed === null ? .6 : c.speed));
  const dur = (2.6 - 2.1 * sp).toFixed(2);
  const ringCol = c.fault ? "#ff3b30" : on ? "#4cff7a" : "#59626e";
  const seg = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 - 90) * Math.PI / 180, a2 = a + 0.36;
    const r = 19.5, x1 = 60 + r * Math.cos(a), y1 = 55 + r * Math.sin(a), x2 = 60 + r * Math.cos(a2), y2 = 55 + r * Math.sin(a2);
    const op = on ? (0.25 + 0.75 * (i / 11)).toFixed(2) : c.fault ? "1" : ".55";
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${ringCol}" stroke-opacity="${op}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  }).join("");
  const blades = [0, 60, 120, 180, 240, 300].map((d) => `<path d="M60 92 q3 -2.2 6.4 -1 q-3 1.2 -6.4 1z" transform="rotate(${d} 60 92)" fill="#c7ccd2"/>`).join("");
  const txt = c.nodata ? "- - -" : c.fault ? "E" : c.lcd || "";
  return `<defs>${ntV(hd, ca, cb)}${ntV(bd, "#4a525c", "#1f2429")}<radialGradient id="${fc}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#2a3038"/><stop offset="1" stop-color="#0b0e12"/></radialGradient><radialGradient id="${win}" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#5e6a76"/><stop offset="1" stop-color="#1b2026"/></radialGradient></defs><g transform="translate(0 -8)">
${htPipe([[-4, 118], [124, 118]], HT_COLD, 5.5)}${on ? htFlow("M124 118 H-4") : ""}
${htPipe([[-4, 92], [30, 92]], HT_HOT, 8)}${htPipe([[90, 92], [124, 92]], HT_HOT, 8)}${on ? htFlow("M-4 92 H30") + htFlow("M90 92 H124") : ""}
<path d="M23 83 h9 l1.5 2 v14 l-1.5 2 h-9 l-1.5 -2 v-14z M88 83 h9 l1.5 2 v14 l-1.5 2 h-9 l-1.5 -2 v-14z" fill="#c9a227" stroke="#7a5f0e" stroke-width=".5"/>
<path d="M25.5 83v18M29.5 83v18M90.5 83v18M94.5 83v18" stroke="#9a7020" stroke-width=".5"/>
<path d="M33 84 Q33 80 37 80 H83 Q87 80 87 84 V100 Q87 105 82 105 H38 Q33 105 33 100 Z" fill="url(#${bd})"/>
<rect x="36" y="81.5" width="48" height="2.2" rx="1.1" fill="#fff" opacity=".18"/>
<circle cx="60" cy="92" r="8.6" fill="#11151a"/><circle cx="60" cy="92" r="7.4" fill="url(#${win})"/>
<g class="${on ? "nta-spin" : ""}" style="animation-duration:${dur}s">${blades}<circle cx="60" cy="92" r="1.6" fill="#8b949e"/></g>
<circle cx="60" cy="92" r="7.4" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/>
<rect x="31" y="22" width="58" height="60" rx="16" fill="#000" opacity=".18" transform="translate(1.5 2)"/>
<rect x="31" y="22" width="58" height="60" rx="16" fill="url(#${hd})"/>
<rect x="35" y="25" width="50" height="5" rx="2.5" fill="#fff" opacity=".22"/>
<circle cx="60" cy="55" r="23" fill="#000" opacity=".15"/>
<circle cx="60" cy="55" r="22" fill="url(#${fc})" stroke="#000" stroke-opacity=".35"/>
<g class="${on ? "nta-spin" : c.fault ? "nta-blinkfast" : ""}" style="${on ? `animation-duration:${(dur * 2.2).toFixed(2)}s` : ""}">${seg}</g>
${ntLcd(45, 49, 30, 12, txt, on || c.fault, c.fault ? "#ff8a80" : "#7fe3ff", ntFit(txt, 30, 9))}
${c.mode ? `<text x="60" y="70" font-size="5.5" text-anchor="middle" fill="#9fb3c8" ${NT_FONT}>${esc(c.mode)}</text>` : ""}
<circle cx="60" cy="76.5" r="2.4" fill="#000" opacity=".35"/><circle cx="60" cy="76" r="2" fill="${cb}"/>
${c.nodata ? `<g transform="translate(78 26)"><circle r="6" fill="#607d8b"/><path d="M-2.6 -3 l5.2 6 M2.6 -3 l-5.2 6" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></g>` : ""}
${c.fault ? `<g transform="translate(80 26)" class="nta-blinkfast"><path d="M0 -6.5 L6.5 5 H-6.5 Z" fill="#ff3b30" stroke="#fff" stroke-width=".8"/><text y="3.6" font-size="7" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>!</text></g>` : ""}</g>`;
}
// A tank humidifier (#89), its body a soft squircle seen from just above: a
// white base with its display and buttons, a smoked tank tapering upwards with
// its water, its tube and its night light, the mist rising from the nozzle.
// What a filament dryer holds: its spools and their colours.
function fdLook(cfg) {
  const n = parseInt(cfg.spool_count, 10);
  const list = Array.isArray(cfg.spool_colors) ? cfg.spool_colors.filter((c) => /^#[0-9a-f]{3,8}$/i.test(String(c))) : [];
  return { count: FD_COUNTS.includes(n) ? n : 2, colors: list.length ? list : FD_COLORS };
}
// A spool seen from the front, standing on its rollers: the wound filament
// between its two flanges, edge on. Its stripes hardly move as it turns, so a
// sheen rolls down it.
function fdSpool(x, y, w, h, color, i) {
  let lines = "";
  for (let k = 1; k < Math.floor((w - 7) / 1.6); k++) lines += `<rect x="${x + 3.5 + k * 1.6}" y="${y + 4}" width=".45" height="${h - 8}" fill="#000" opacity=".13"/>`;
  return `<clipPath id="fd-c${i}"><rect x="${x + 3.5}" y="${y + 4}" width="${w - 7}" height="${h - 8}"/></clipPath>`
    + `<rect x="${x + 3.5}" y="${y + 4}" width="${w - 7}" height="${h - 8}" fill="${esc(color)}"/>${lines}`
    + `<rect x="${x + 3.5}" y="${y + 4}" width="${w - 7}" height="${h - 8}" fill="url(#fd-cyl)"/>`
    + `<g clip-path="url(#fd-c${i})"><rect class="nt-run ntfd-roll" x="${x + 3.5}" y="${y - 14}" width="${w - 7}" height="10" fill="#fff" opacity=".28"/></g>`
    + `<rect x="${x}" y="${y}" width="4" height="${h}" rx="2" fill="url(#fd-flg)"/><rect x="${x + w - 4}" y="${y}" width="4" height="${h}" rx="2" fill="url(#fd-flg)"/>`
    + `<rect x="${x + w / 2 - 5}" y="${y + h + .5}" width="10" height="3" rx="1.5" fill="#6a7178"/>`;
}
// A filament dryer from the front (#93): as wide as its spools, a window on
// them, its screen below.
function ntFilamentDryer(c) {
  const n = c.count;
  const colors = c.colors;
  const SW = 26, G = 4, M = 9, W = n * SW + (n - 1) * G + 2 * M, H = 132, cx = W / 2;
  let spools = "";
  for (let i = 0; i < n; i++) spools += fdSpool(M + i * (SW + G), 10, SW, 59, colors[i % colors.length], i);
  const heat = [.2, .42, .62, .82].slice(0, n === 1 ? 2 : 4).map((k, i) => `<path class="ntfd-h ntd${i + 1}" d="M${k * W} -3 q-3 -4 0 -8"/>`).join("");
  const lw = n === 1 ? 38 : 44;
  return `<defs><linearGradient id="fd-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset="1" stop-color="#d5dade"/></linearGradient>
    <linearGradient id="fd-cyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".48"/></linearGradient>
    <linearGradient id="fd-flg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23272c"/><stop offset=".35" stop-color="#6a7178"/><stop offset="1" stop-color="#1b1e22"/></linearGradient></defs>
    <g transform="translate(${((120 - W * .9) / 2).toFixed(1)} 3) scale(.9)"><g class="nt-run">${heat}</g>
    <rect x="1" y="1" width="${W - 2}" height="${H - 12}" rx="9" fill="url(#fd-body)" stroke="#a7adb3"/><rect x="5" y="5" width="${W - 10}" height="71" rx="6" fill="#20242a"/>${spools}
    <path d="M9 9 L${Math.min(36, W * .34)} 9 L18 72 L9 72 Z" fill="#fff" opacity=".06"/>
    <rect x="${cx - lw / 2}" y="83" width="${lw}" height="26" rx="3" fill="#102027"/>
    <text x="${cx}" y="94" text-anchor="middle" font-size="9" font-family="monospace" fill="${c.on ? "#ff9800" : "#78909c"}">${esc(c.lcd || "--")}</text>
    <text x="${cx}" y="105" text-anchor="middle" font-size="8" font-family="monospace" fill="#4fc3f7">${esc(c.hum || "")}</text>
    ${W > 80 ? `<circle cx="${cx - 32}" cy="96" r="4" fill="#cfd4d8" stroke="#9aa1a8" stroke-width=".6"/>` : ""}
    <circle cx="${n === 1 ? cx : W - 7}" cy="${n === 1 ? 79.5 : 96}" r="${n === 1 ? 1.6 : 2.2}" class="ntfd-led" fill="${c.on ? "#ff6d00" : "#9aa1a8"}"/>
    <rect x="${W * .12}" y="${H - 11}" width="14" height="4" rx="1.4" fill="#454b52"/><rect x="${W * .88 - 14}" y="${H - 11}" width="14" height="4" rx="1.4" fill="#454b52"/></g>`;
}
function ntHumidifier(c) {
  const id = (n) => `hu-${n}`;
  const on = c.on && !c.lifted && !c.empty;
  const lvl = Math.max(0, Math.min(1, c.mist === null || c.mist === undefined ? .5 : c.mist));
  const lift = c.lifted ? -13 : 0;
  const L = c.empty ? .06 : Math.max(.06, Math.min(1, c.water === null || c.water === undefined ? .6 : c.water));
  const f = (v) => v.toFixed(1);
  // A squircle seen from above, a flattened rounded square.
  const sq = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)} C${f(cx - rx)} ${f(cy - ry * .95)} ${f(cx - rx * .62)} ${f(cy - ry)} ${f(cx)} ${f(cy - ry)} C${f(cx + rx * .62)} ${f(cy - ry)} ${f(cx + rx)} ${f(cy - ry * .95)} ${f(cx + rx)} ${f(cy)} C${f(cx + rx)} ${f(cy + ry * .95)} ${f(cx + rx * .62)} ${f(cy + ry)} ${f(cx)} ${f(cy + ry)} C${f(cx - rx * .62)} ${f(cy + ry)} ${f(cx - rx)} ${f(cy + ry * .95)} ${f(cx - rx)} ${f(cy)} Z`;
  const cx = 60, tY = 30, tR = 35, tr = 5.2, bY = 78, bR = 40, br = 6.6;
  const rAt = (y) => tR + (bR - tR) * (y - tY) / (bY - tY);
  const ryAt = (y) => tr + (br - tr) * (y - tY) / (bY - tY);
  const wy = bY - (bY - tY - 5) * L, wr = rAt(wy), wry = ryAt(wy);
  const body = (yTop, rTop) => `M${f(cx - rTop)} ${f(yTop)} L${f(cx - bR)} ${bY} C${f(cx - bR)} ${f(bY + br * .95)} ${f(cx - bR * .62)} ${f(bY + br)} ${cx} ${f(bY + br)} C${f(cx + bR * .62)} ${f(bY + br)} ${f(cx + bR)} ${f(bY + br * .95)} ${f(cx + bR)} ${bY} L${f(cx + rTop)} ${f(yTop)} Z`;
  const glow = c.night === "bright" ? .95 : c.night === "dim" ? .5 : 0;
  const n = Math.round(3 + lvl * 5);
  const dur = (3.8 - lvl * 1.8).toFixed(2);
  const puffs = on ? Array.from({ length: n }, (_, i) => {
    const off = [0, -5, 5, -2, 3, -6, 6, 1][i];
    return `<ellipse class="hu-puff" fill="url(#${id("pf")})" cx="${f(cx + off * .3)}" cy="18" rx="${f(5 + lvl * 4)}" ry="${f(3.6 + lvl * 2.6)}" style="--dx:${off * 1.6}px;--h:${(-22 - lvl * 14).toFixed(0)}px;animation-duration:${dur}s;--d0:${(i * dur / n).toFixed(2)}s"/>`;
  }).join("") : "";
  const btn = (x, y, a) => `<circle cx="${x}" cy="${y}" r="3.1" fill="url(#${id("bt")})" stroke="#cfd4d8" stroke-width=".4"/><circle cx="${x}" cy="${y}" r="1.2" fill="none" stroke="${a ? "#26a69a" : "#a9b0b7"}" stroke-width=".65"/>`;
  const dispOn = c.powered && c.display !== false && !c.lifted;
  const big = c.hum === null || c.hum === undefined ? "--" : String(Math.round(c.hum));
  const screen = dispOn ? `<text x="${cx}" y="107.4" font-size="12.5" font-weight="700" text-anchor="middle" fill="#e8f6ff" ${NT_FONT}>${big}</text><text x="${big.length > 2 ? 75 : 70.4}" y="102" font-size="4" fill="#9fb3c8" ${NT_FONT}>%</text>${c.level ? `<text x="46.4" y="107" font-size="4.6" text-anchor="middle" font-weight="700" fill="#7fe3ff" ${NT_FONT}>L${c.level}</text>` : ""}${c.empty ? `<path class="hu-blink" d="M74 103.6 q-2 2.4 -2 3.6 a2 2 0 0 0 4 0 q0 -1.2 -2 -3.6z" fill="#ff5252"/>` : ""}` : "";
  const baseBody = `M15 84 L15.6 110 C15.6 116.5 33 120.5 ${cx} 120.5 C87 120.5 104.4 116.5 104.4 110 L105 84 Z`;
  return `<defs>
<linearGradient id="${id("base")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe3e6"/><stop offset=".18" stop-color="#fbfcfc"/><stop offset=".55" stop-color="#ffffff"/><stop offset=".85" stop-color="#e9ecee"/><stop offset="1" stop-color="#c4cacf"/></linearGradient>
<linearGradient id="${id("tank")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#596067" stop-opacity=".62"/><stop offset=".16" stop-color="#a9afb5" stop-opacity=".3"/><stop offset=".55" stop-color="#b9bec3" stop-opacity=".24"/><stop offset=".86" stop-color="#8d9399" stop-opacity=".34"/><stop offset="1" stop-color="#4c5258" stop-opacity=".68"/></linearGradient>
<linearGradient id="${id("water")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f86bd" stop-opacity=".82"/><stop offset=".22" stop-color="#6cc0ee" stop-opacity=".62"/><stop offset=".62" stop-color="#58b2e6" stop-opacity=".62"/><stop offset="1" stop-color="#23709f" stop-opacity=".85"/></linearGradient>
<linearGradient id="${id("tube")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d656c" stop-opacity=".85"/><stop offset=".35" stop-color="#c9d0d6" stop-opacity=".7"/><stop offset=".7" stop-color="#9aa2a9" stop-opacity=".7"/><stop offset="1" stop-color="#50585f" stop-opacity=".85"/></linearGradient>
<linearGradient id="${id("lid")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9afb5"/><stop offset=".3" stop-color="#eef0f2"/><stop offset=".7" stop-color="#dfe2e5"/><stop offset="1" stop-color="#9aa1a7"/></linearGradient>
<linearGradient id="${id("noz")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d5d9dd"/></linearGradient>
<radialGradient id="${id("bt")}" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e9eb"/></radialGradient>
<radialGradient id="${id("nl")}" gradientUnits="userSpaceOnUse" cx="60" cy="83" r="44"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffc56b" stop-opacity=".55"/><stop offset=".75" stop-color="#ffb74d" stop-opacity=".12"/><stop offset="1" stop-color="#ffb74d" stop-opacity="0"/></radialGradient>
<filter id="${id("led")}" x="-80%" y="-200%" width="260%" height="500%"><feGaussianBlur stdDeviation="1.1"/></filter>
<radialGradient id="${id("pf")}"><stop offset="0" stop-color="#4fb0ee" stop-opacity=".95"/><stop offset=".6" stop-color="#84caf3" stop-opacity=".62"/><stop offset="1" stop-color="#b7e3fa" stop-opacity="0"/></radialGradient>
<filter id="${id("sh")}" x="-20%" y="-120%" width="140%" height="340%"><feGaussianBlur stdDeviation="1.5"/></filter>
</defs>
<ellipse cx="${cx}" cy="119" rx="45" ry="4.4" fill="#000" opacity=".4" filter="url(#${id("sh")})"/>
<path d="${baseBody}" fill="url(#${id("base")})" stroke="#c5cacf" stroke-width=".4"/>
<path d="${sq(cx, 84, 45, 7)}" fill="#f6f7f8" stroke="#d3d7db" stroke-width=".4"/>
${c.lifted ? `<path d="${sq(cx, 84, 37, 5.4)}" fill="#c9ced2"/><path d="${sq(cx, 84.4, 33, 4.4)}" fill="#aab0b6"/><ellipse cx="${cx}" cy="84" rx="6" ry="2" fill="#6d747b"/>` : ""}
${btn(27, 98, c.on)}${btn(27.6, 107.5, false)}${btn(93, 98, on)}${btn(92.4, 107.5, c.night && c.night !== "off")}
<rect x="38" y="94.5" width="44" height="17" rx="4" fill="#0c1014" stroke="#2b3138" stroke-width=".4"/><rect x="39" y="95.3" width="42" height="5.6" rx="2.8" fill="#fff" opacity=".06"/>${screen}
<g transform="translate(0 ${lift})">
<path d="${sq(cx, bY, bR, br)}" fill="#59626b" opacity=".55"/>
<path d="${body(tY, tR)}" fill="url(#${id("tank")})" stroke="#2b3035" stroke-opacity=".55" stroke-width=".4"/>
<rect x="55.5" y="${tY}" width="9" height="${bY - tY - 3}" fill="url(#${id("tube")})"/>
<path d="${sq(cx, bY - 2.4, 9.5, 2.4)}" fill="#8f979e" stroke="#646c73" stroke-width=".3"/>
<rect x="56" y="${bY - 8}" width="8" height="6" rx="1" fill="#8f979e"/>
<path d="${body(wy, wr)}" fill="url(#${id("water")})"/>
<path d="${sq(cx, wy, wr, wry)}" fill="#d3eefc" fill-opacity=".62" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/>
${on && !c.empty ? [[-5, 0], [4.5, .9], [-1.5, 1.8]].map(([x, d]) => `<circle class="hu-bub" cx="${cx + x}" cy="${bY - 3}" r="1" fill="#fff" fill-opacity=".8" style="--h:${f(wy - bY + 6)}px;--d0:${d}s"/>`).join("") : ""}
${glow ? `<path d="${body(tY, tR)}" fill="url(#${id("nl")})" opacity="${glow}"/><ellipse cx="${cx}" cy="${bY - 1}" rx="13" ry="2.6" fill="#fff3cf" opacity="${(glow * .95).toFixed(2)}" filter="url(#${id("led")})"/>` : ""}
<path d="M${cx - tR + 4.6} ${tY + 6} Q${cx - bR + 5} 58 ${cx - bR + 5.4} ${bY - 3}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
<path d="M${cx + tR - 3} ${tY + 8} L${cx + bR - 3.4} ${bY - 9}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.3" stroke-linecap="round"/>
<path d="M${cx - tR} ${tY} v2.4 C${cx - tR} ${tY + 7.6} ${cx - tR * .62} ${tY + 7.6} ${cx} ${tY + 7.6} C${cx + tR * .62} ${tY + 7.6} ${cx + tR} ${tY + 7.6} ${cx + tR} ${tY + 2.4} V${tY} Z" fill="url(#${id("lid")})"/>
<path d="${sq(cx, tY, tR, tr)}" fill="url(#${id("lid")})" stroke="#8f969c" stroke-width=".35"/>
<ellipse cx="${cx}" cy="${tY - .6}" rx="12" ry="2.8" fill="#000" opacity=".16"/>
<path d="M48.6 ${tY - 1.6} Q49.4 21.6 ${cx} 21.4 Q70.6 21.6 71.4 ${tY - 1.6} Q${cx} ${tY + 2} 48.6 ${tY - 1.6} Z" fill="url(#${id("noz")})" stroke="#c5cacf" stroke-width=".35"/>
<ellipse cx="${cx}" cy="23.2" rx="3.4" ry="1.05" fill="#5a636c"/>
<g>${puffs}</g>
</g>
${c.lifted ? `<g class="hu-blink" transform="translate(104 66)"><path d="M0 -8 L8 6 H-8 Z" fill="#ff3b30" stroke="#fff" stroke-width=".9"/><text y="4.4" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>!</text></g>` : ""}
${c.empty ? `<g class="hu-blink" transform="translate(106 44)"><circle r="8" fill="#ff3b30" stroke="#fff" stroke-width=".9"/><path d="M0 -5 q-3.6 4.2 -3.6 6.2 a3.6 3.6 0 0 0 7.2 0 q0 -2 -3.6 -6.2z" fill="#fff"/></g>` : ""}`;
}
// The temperature and humidity sensors. The ones lying flat use the streaming
// boxes' three-quarter view; the ones with a screen stand almost facing us, so
// that their digits can be read.
const THS_WHITE = ["#b9bdc3", "#e9ebee", "#f4f5f7", "#b4b8be", "#858a91"];
const thsGrad = (id) => `<radialGradient id="${id}" cx=".4" cy=".35" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4e6ea"/></radialGradient>`;
// A thermometer filled up to its temperature.
function thsThermo(s, c) {
  const col = thsColor(c), lvl = c === null || c === undefined ? .25 : Math.max(.12, Math.min(1, (c + 5) / 40));
  const H = s * 1.5, W = s * .36, R = s * .42, top = -H * .62, foot = H * .38, inner = W * .42, y0 = foot - (foot - top) * lvl;
  return `<path d="M${-W / 2} ${top} a${W / 2} ${W / 2} 0 0 1 ${W} 0 V${foot - R * .55} A${R} ${R} 0 1 1 ${-W / 2} ${foot - R * .55} Z" fill="none" stroke="#a9aeb5" stroke-width="${s * .09}"/><circle cy="${foot + R * .28}" r="${R * .62}" fill="${col}"/><rect x="${-inner / 2}" y="${y0}" width="${inner}" height="${foot - y0 + R * .2}" rx="${inner / 2}" fill="${col}"/>`;
}
// Seven-segment digits.
const THS_SEG = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g", " ": "" };
function thsDigit(ch, x, y, w, h, col, ghost) {
  const t = Math.max(.9, w * .2), m = y + h / 2, g = t * .14;
  const S = { a: [[x + g, y], [x + w - g, y], [x + w - t - g, y + t], [x + t + g, y + t]], d: [[x + t + g, y + h - t], [x + w - t - g, y + h - t], [x + w - g, y + h], [x + g, y + h]],
    g: [[x + t * .6, m], [x + t, m - t / 2], [x + w - t, m - t / 2], [x + w - t * .6, m], [x + w - t, m + t / 2], [x + t, m + t / 2]], f: [[x, y + g], [x + t, y + t + g], [x + t, m - t / 2 - g], [x, m - g]],
    e: [[x, m + g], [x + t, m + t / 2 + g], [x + t, y + h - t - g], [x, y + h - g]], b: [[x + w, y + g], [x + w, m - g], [x + w - t, m - t / 2 - g], [x + w - t, y + t + g]], c: [[x + w, m + g], [x + w, y + h - g], [x + w - t, y + h - t - g], [x + w - t, m + t / 2 + g]] };
  const on = THS_SEG[ch] || "";
  return Object.keys(S).map((k) => on.includes(k) || ghost ? `<polygon points="${S[k].map((p) => p.map((v) => +v.toFixed(2)).join(",")).join(" ")}" fill="${on.includes(k) ? col : ghost}"/>` : "").join("");
}
// A reading centred on cx: two digits at least, a minus sign or a hundreds
// digit taking a third place, then its tenths and its unit.
function thsNumber(v, cx, y, big, col, ghost, unit) {
  const w = big * .56, gp = big * .12, sw = big * .32, sh = big * .56, uw = Math.max(sw, big * (unit === "%" ? .34 : .44));
  let cells = "--", dec = null;
  if (v !== null && v !== undefined) { const [a, b] = Math.abs(v).toFixed(1).split("."); cells = (v < 0 && (+a || +b) ? "-" : "") + a; dec = b; }
  cells = cells.padStart(2, " ");
  const n = cells.length, x = cx - (n * w + (n - 1) * gp + big * .14 + uw) / 2, sx = x + n * w + (n - 1) * gp + big * .14;
  const out = [...cells].map((ch, i) => thsDigit(ch, x + i * (w + gp), y, w, big, col, ghost)).join("");
  if (dec === null) return out;
  return `${out}<circle cx="${+(sx - big * .08).toFixed(2)}" cy="${+(y + big * .96).toFixed(2)}" r="${+(big * .05).toFixed(2)}" fill="${col}"/>${thsDigit(dec, sx, y + big - sh, sw, sh, col, ghost)}<text x="${+(sx + sw * .02).toFixed(2)}" y="${+(y + big * .34).toFixed(2)}" font-size="${+(big * .32).toFixed(2)}" font-weight="500" fill="${col}" ${NT_FONT}>${unit}</text>`;
}
const thsSignal = (x, y, c) => [0, 1, 2, 3].map((i) => `<rect x="${x + i * 2}" y="${+(y + 3.6 - i * 1.2).toFixed(2)}" width="1.2" height="${+(1.4 + i * 1.2).toFixed(2)}" fill="${c}"/>`).join("");
const thsBattery = (x, y, c, lvl) => `<rect x="${x}" y="${y}" width="9" height="4.6" fill="none" stroke="${c}" stroke-width=".6"/><rect x="${x + 9.2}" y="${y + 1.3}" width=".9" height="2" fill="${c}"/>${[...Array(Math.round(lvl * 4))].map((_, i) => `<rect x="${+(x + 1 + i * 1.95).toFixed(2)}" y="${y + 1}" width="1.5" height="2.6" fill="${c}"/>`).join("")}`;
const thsDrop = (x, y, s, c) => `<path d="M${x} ${y - s} C${x + s * .3} ${y - s * .4} ${x + s * .75} ${y - s * .1} ${x + s * .75} ${y + s * .35} A${s * .75} ${s * .75} 0 0 1 ${x - s * .75} ${y + s * .35} C${x - s * .75} ${y - s * .1} ${x - s * .3} ${y - s * .4} ${x} ${y - s} Z" fill="none" stroke="${c}" stroke-width=".7"/>`;
// A standing plate, turned a little to the left: its face, and its depth going
// back to the right and up, on the screen and not in the plane of its face.
const thsFace = (x, y, inner, k = 1.12) => `<g transform="matrix(${+(.92 * k).toFixed(3)} ${+(.1 * k).toFixed(3)} 0 ${k} ${x} ${y})">${inner}</g>`;
function thsDepth(x, y, shape, d, fill) { let o = ""; for (let i = d; i > 0; i -= .5) o += thsFace(+(x + .4 * i).toFixed(2), +(y - .22 * i).toFixed(2), shape(fill)); return o; }
const thsSide = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dce0"/><stop offset=".55" stop-color="#b3b7bd"/><stop offset="1" stop-color="#8d9299"/></linearGradient>`;
const thsFront = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e1e4e8"/></linearGradient>`;
const thsLcd = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const thsBlur = (id) => `<filter id="${id}" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="2"/></filter>`;
const THS_INK = "#1d2124";
const THS_GHOST = "rgba(0,0,0,.055)";
function ntThsDisc(c) {
  const t = ntId();
  return `<defs>${thsGrad(t)}</defs>${strIsoDisc(60, 58, 33, 11, `url(#${t})`, THS_WHITE)}${strIsoTop(60, 58, `<g transform="rotate(-45)"><g transform="translate(0 -2) scale(1.55)">${thsThermo(7, c.tc)}</g><circle cy="15" r="1.1" fill="#555"/></g>`)}`;
}
function ntThsSquare(c) {
  const t = ntId(), g = strIsoGeom(60, 52, 60, 60, 3.5);
  return `<defs>${thsGrad(t)}</defs>${strIsoBox(g, 11, `url(#${t})`, THS_WHITE, .3)}${strIsoTop(60, 52, `<g transform="rotate(-45) scale(1.1)">${thsThermo(7, c.tc)}</g>`)}`;
}
function ntThsCushion(c) {
  const t = ntId(), g = strIsoGeom(60, 53, 62, 62, 15);
  return `<defs>${thsGrad(t)}</defs>${strIsoBox(g, 10, `url(#${t})`, THS_WHITE, .3)}${strIsoTop(60, 53, `<g transform="scale(1.75)">${thsThermo(7, c.tc)}</g><text x="6" y="26" font-size="5.2" fill="#9ea3a9" ${NT_FONT}>Aqara</text><circle cx="-23" cy="0" r=".9" fill="#43a047"/>`)}`;
}
function ntThsStick(c) {
  const t = ntId(), g = strIsoGeom(62, 24, 26, 13, 4), p = g.P[0];
  return `<defs>${thsGrad(t)}</defs>${strIsoBox(g, 78, `url(#${t})`, THS_WHITE, .3)}${strIsoLeft(p[0] + 1, p[1] + 5, `<g transform="translate(11.5 26) scale(1.25)">${thsThermo(7, c.tc)}</g>${thsDrop(19, 10, 2.2, "#8a8f96")}<path d="M9 60 q2.6 -2.2 5.2 0 M10.3 62 q1.3 -1.1 2.6 0" fill="none" stroke="#9ea3a9" stroke-width=".7"/><circle cx="11.6" cy="64" r=".7" fill="#9ea3a9"/>`)}`;
}
function ntThsLcdStand(c) {
  const X = 21, Y = 13, shape = (f) => `<rect width="70" height="70" rx="12" fill="${f}"/>`, s = ntId(), t = ntId(), e = ntId(), bl = ntId();
  return `<defs>${c.unav ? thsLcd(s, "#5c6063", "#46494c") : thsLcd(s, "#c9cfc9", "#a7aea8")}${thsFront(t)}${thsSide(e)}${thsBlur(bl)}</defs>
${thsFace(X + 3, Y, `<rect x="0" y="67" width="76" height="7" rx="3.5" fill="#000" opacity=".32" filter="url(#${bl})"/>`)}
<path d="M90 70 L109 96 L105 98.6 L90 84 Z" fill="#c4c8cd"/><path d="M109 96 L105 98.6" stroke="#8d9299" stroke-width="1" stroke-linecap="round"/>
${thsDepth(X, Y, shape, 13, `url(#${e})`)}${thsFace(X, Y, `${shape(`url(#${t})`)}<rect x="5" y="5" width="60" height="60" rx="8.5" fill="#8f958f"/><rect x="5.6" y="5.6" width="58.8" height="58.8" rx="8" fill="url(#${s})"/>${c.unav ? "" : `${thsSignal(10, 10, THS_INK)}${thsBattery(50, 10, THS_INK, c.b)}${thsNumber(c.t, 35, 18, 20, THS_INK, THS_GHOST, c.unit)}<path d="M9 42 H61" stroke="${THS_INK}" stroke-width=".5"/>${thsDrop(11, 51, 2.6, THS_INK)}${thsNumber(c.h, 40, 44.5, 17, THS_INK, THS_GHOST, "%")}`}`)}`;
}
function ntThsLcdProbe(c) {
  const X = 22, Y = 15, shape = (f) => `<rect width="66" height="66" rx="12" fill="${f}"/>`, hook = (f) => `<path d="M26 2 C26 -7 40 -7 40 2 Z" fill="${f}"/>`, s = ntId(), t = ntId(), e = ntId(), G = "#0f1f12";
  return `<defs>${c.unav ? thsLcd(s, "#5c6063", "#46494c") : thsLcd(s, "#c9dcb4", "#a6c08e")}${thsFront(t)}${thsSide(e)}</defs>
<path d="M62 86 C60 100 74 104 72 120" fill="none" stroke="#dfe2e6" stroke-width="2.6"/><path d="M62 86 C60 100 74 104 72 120" fill="none" stroke="#9aa0a6" stroke-width=".5" transform="translate(1 .4)"/>
${thsDepth(X, Y, hook, 9, `url(#${e})`)}${thsFace(X, Y, `${hook("#eef0f2")}<circle cx="33" cy="-1.6" r="1.8" fill="#6d7278"/>`)}
${thsDepth(X, Y, shape, 12, `url(#${e})`)}${thsFace(X, Y, `${shape(`url(#${t})`)}<rect x="6" y="5" width="54" height="46" rx="7" fill="#7f9272"/><rect x="6.6" y="5.6" width="52.8" height="44.8" rx="6.5" fill="url(#${s})"/>${c.unav ? "" : `${thsSignal(11, 9, G)}${thsBattery(44, 9, G, c.b)}${thsNumber(c.t, 33, 17, 20, G, "rgba(0,0,0,.05)", c.unit)}<text x="33" y="48" text-anchor="middle" font-size="7" font-weight="600" fill="${G}" ${NT_FONT}>${c.h === null || c.h === undefined ? "--" : c.h.toFixed(1)}%</text>`}<text x="33" y="60.5" font-size="6" text-anchor="middle" font-weight="700" fill="#858a91" ${NT_FONT}>SONOFF</text>`)}`;
}
function ntThsLcdRound(c) {
  const X = 21, Y = 15, shape = (f) => `<circle cx="35" cy="35" r="35" fill="${f}"/>`, s = ntId(), t = ntId(), e = ntId(), bl = ntId();
  return `<defs>${c.unav ? thsLcd(s, "#5c6063", "#46494c") : thsLcd(s, "#c9cfc9", "#a7aea8")}${thsFront(t)}${thsSide(e)}${thsBlur(bl)}</defs>
${thsFace(X + 2, Y, `<ellipse cx="38" cy="70" rx="24" ry="3.4" fill="#000" opacity=".32" filter="url(#${bl})"/>`)}
${thsDepth(X, Y, shape, 12, `url(#${e})`)}${thsFace(X, Y, `${shape(`url(#${t})`)}<circle cx="35" cy="35" r="28.5" fill="#8f958f"/><circle cx="35" cy="35" r="28" fill="url(#${s})"/>${c.unav ? "" : `${thsSignal(25, 11.5, THS_INK)}${thsBattery(35.5, 11.5, THS_INK, c.b)}${thsNumber(c.t, 35, 18, 15.5, THS_INK, THS_GHOST, c.unit)}<path d="M10 38 H60" stroke="${THS_INK}" stroke-width=".5"/>${thsNumber(c.h, 35, 41, 13, THS_INK, THS_GHOST, "%")}`}`)}`;
}
// CO2 monitors (#108).
// A CO2 reading has three levels, green, orange and red, from two thresholds
// the owner can move: 1000 and 1500 ppm by default, the usual "ventilate"
// and "ventilate now" marks.
const CO2_COLORS = ["#43a047", "#fb8c00", "#e53935"];
const CO2_WARN = 1000;
const CO2_ALERT = 1500;
function co2LevelOf(v, warn, alert) {
  if (v === null || v === undefined) return 0;
  const w = numberOrNull(warn), a = numberOrNull(alert);
  const lo = w !== null && w > 0 ? w : CO2_WARN, hi = a !== null && a > lo ? a : Math.max(lo, CO2_ALERT);
  return v <= lo ? 0 : v <= hi ? 1 : 2;
}
// Helpers of their own: a horizontal gradient, a blur, a colour made lighter
// (amt > 0) or darker (amt < 0).
const cvH = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const cvBlur = (id, s = 1.5) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
const cvF = (n) => +n.toFixed(2);
function cvTone(hex, amt) {
  const h = String(hex || "#888888").replace("#", "");
  const v = [0, 2, 4].map((i) => parseInt(h.length === 3 ? h[i / 2] + h[i / 2] : h.slice(i, i + 2), 16) || 0);
  return "#" + v.map((x) => Math.max(0, Math.min(255, Math.round(amt > 0 ? x + (255 - x) * amt : x * (1 + amt)))).toString(16).padStart(2, "0")).join("");
}
// A plate turned a little to the left, its depth going back to the right.
const co2Face = (x, y, inner) => `<g transform="matrix(.92 .1 0 1 ${x} ${y})">${inner}</g>`;
function co2Depth(x, y, shape, d, fill) { let o = ""; for (let i = d; i > 0; i -= .5) o += co2Face(cvF(x + .4 * i), cvF(y - .22 * i), shape(fill)); return o; }
const co2Num = (v) => v === null || v === undefined ? "---" : String(Math.round(v));
// Aranet4: a square translucent white case, an e-ink screen with the
// temperature, the humidity and the CO2, the level boxes, and the green,
// yellow and red strip printed under the screen.
function ntCo2Eink(c) {
  const X = 23, Y = 16, s = ntId(), fr = ntId(), sd = ntId(), bl = ntId(), lv = co2LevelOf(c.co2, c.warn, c.alert);
  const shape = (fl) => `<rect width="68" height="68" rx="11" fill="${fl}"/>`;
  const box = (x, i) => `<rect x="${x}" y="40.2" width="9.6" height="2.8" rx=".4" fill="${!c.unav && c.co2 !== null && i === lv ? "#1c1c1c" : "#e4e6e1"}" stroke="#1c1c1c" stroke-width=".45"/>`;
  const ink = c.unav ? "#9aa09a" : "#1c1c1c";
  return `<defs>${ntV(s, "#e7e9e4", "#d9dcd6")}${cvH(fr, [[0, "#ffffff"], [1, "#e8ebee"]])}${cvH(sd, [[0, "#d9dce0"], [1, "#9ea4ab"]])}${cvBlur(bl, 2)}</defs>
${co2Face(X + 3, Y, `<rect x="0" y="66" width="72" height="6" rx="3" fill="#000" opacity=".28" filter="url(#${bl})"/>`)}
${co2Depth(X, Y, shape, 9, `url(#${sd})`)}
${co2Face(X, Y, `${shape(`url(#${fr})`)}
<path d="M8 9 h10 v6 h6 M54 12 h6 M50 58 h10 v-6 M10 52 h7 l3 3" fill="none" stroke="#9aa3ab" stroke-width=".6" opacity=".35"/>
<circle cx="9" cy="30" r="2.6" fill="none" stroke="#c4c9ce" stroke-width=".7"/><circle cx="59" cy="30" r="2.6" fill="none" stroke="#c4c9ce" stroke-width=".7"/>
<rect x="15.5" y="9" width="37" height="38" rx="1.6" fill="#b9bdb7"/><rect x="16.2" y="9.7" width="35.6" height="36.6" rx="1.2" fill="url(#${s})"/>
<text x="18" y="16.6" font-size="5" font-weight="700" fill="${ink}" ${NT_FONT}>${c.t === null || c.t === undefined ? "--" : c.t.toFixed(1)}\u00b0${c.unit === "\u00b0F" ? "F" : "C"}</text>
<text x="49.6" y="16.6" font-size="5" font-weight="700" text-anchor="end" fill="${ink}" ${NT_FONT}>${c.h === null || c.h === undefined ? "--" : Math.round(c.h)}</text>
<path d="M51.4 12.4 q-1.3 1.6 -1.3 2.4 a1.3 1.3 0 0 0 2.6 0 q0 -.8 -1.3 -2.4z" fill="${ink}"/>
<text x="34" y="33" font-size="${c.co2 >= 1000 ? 14 : 15.5}" font-weight="600" text-anchor="middle" fill="${ink}" ${NT_FONT}>${c.unav ? "---" : co2Num(c.co2)}</text>
<rect x="18" y="35.4" width="5" height="2.4" fill="none" stroke="${ink}" stroke-width=".4"/><rect x="18.5" y="35.9" width="${cvF(3.4 * (c.b === undefined ? 1 : c.b))}" height="1.4" fill="${ink}"/>
<text x="49.6" y="38" font-size="3" text-anchor="end" fill="${ink}" ${NT_FONT}>CO\u2082 ppm</text>
${box(18, 0)}${box(29.2, 1)}${box(40.4, 2)}
<rect x="18" y="47.6" width="9.6" height="1.6" fill="#3cb54a"/><rect x="29.2" y="47.6" width="9.6" height="1.6" fill="#f4c20d"/><rect x="40.4" y="47.6" width="9.6" height="1.6" fill="#e53935"/>
<text x="34" y="60" font-size="7.4" text-anchor="middle" fill="#3d4247" ${NT_FONT}>aranet<tspan font-weight="700">4</tspan></text>`)}`;
}
// AirGradient ONE: a white box on a wire stand, its row of LEDs telling the
// CO2 by their number and their colour, a small OLED screen.
function ntCo2Box(c) {
  const X = 19, Y = 20, fr = ntId(), sd = ntId(), bl = ntId(), gl = ntId(), lv = co2LevelOf(c.co2, c.warn, c.alert), col = CO2_COLORS[lv];
  const lit = c.unav || c.co2 === null || c.co2 === undefined ? 0 : Math.max(1, Math.min(11, Math.round(c.co2 / 2000 * 11)));
  const pulse = lv === 2 ? ` class="co2-pulse"` : "";
  const shape = (fl) => `<rect width="74" height="64" rx="7" fill="${fl}"/>`;
  const leds = [...Array(11)].map((_, i) => { const on = i < lit, x = 12 + i * 5; return `${on ? `<circle cx="${x}" cy="10" r="2.6" fill="${col}" opacity=".55" filter="url(#${gl})"${pulse}/>` : ""}<circle cx="${x}" cy="10" r="1.25" fill="${on ? col : "#dfe2e5"}"${on ? pulse : ""}/>`; }).join("");
  return `<defs>${cvH(fr, [[0, "#ffffff"], [1, "#e9ecef"]])}${cvH(sd, [[0, "#dcdfe3"], [1, "#a3a9b0"]])}${cvBlur(bl, 2)}${cvBlur(gl, 1.4)}</defs>
<path d="M76 74 L92 100 L88 102 L76 88 Z" fill="#b7bcc2"/><path d="M92 100 L88 102" stroke="#7d848b" stroke-width="1" stroke-linecap="round"/>
${co2Face(X + 3, Y, `<rect x="0" y="62" width="78" height="6" rx="3" fill="#000" opacity=".28" filter="url(#${bl})"/>`)}
${co2Depth(X, Y, shape, 12, `url(#${sd})`)}
${co2Face(X, Y, `${shape(`url(#${fr})`)}${leds}
<rect x="34" y="38" width="28" height="15" rx="1.4" fill="#0b0d0f"/>
${c.unav ? "" : `<text x="36" y="44.4" font-size="4.6" font-weight="700" fill="#fff" ${NT_FONT}>${co2Num(c.co2)}<tspan font-size="2.6" font-weight="400" dx=".6">ppm</tspan></text>
<text x="36" y="50.6" font-size="3.4" fill="#cfd8dc" ${NT_FONT}>${c.t === null || c.t === undefined ? "--" : c.t.toFixed(1)}\u00b0 ${c.h === null || c.h === undefined ? "--" : Math.round(c.h)}%</text>`}
<circle cx="15" cy="46" r="6" fill="none" stroke="#1f6fb2" stroke-width="1.1"/><path d="M11.6 47 q1.6 -3 3.4 0 t3.4 0" fill="none" stroke="#1f6fb2" stroke-width=".9"/>
<text x="10" y="57" font-size="3" fill="#1f6fb2" ${NT_FONT}>airgradient</text>`)}`;
}
// SwitchBot's meters (#121). Their screens: whole numbers right-aligned on x.
function sbInt(v, xr, y, big, col, ghost) {
  const w = big * .56, gp = big * .12, cells = v === null || v === undefined ? "--" : String(Math.round(v)).padStart(2, " ");
  const x0 = xr - (cells.length * w + (cells.length - 1) * gp);
  return [...cells].map((ch, i) => thsDigit(ch, x0 + i * (w + gp), y, w, big, col, ghost)).join("");
}
// Dry under 30 %, wet over 70 %, as SwitchBot shows it.
const sbComfort = (h) => h === null || h === undefined ? 1 : h < 30 ? 0 : h > 70 ? 2 : 1;
const sbClock = (c) => { const d = c.clock || {}; const p = (n) => String(n === undefined ? 0 : n).padStart(2, "0"); return { hm: `${p(d.h)}:${p(d.m)}`, dm: d.dm || `${d.mo || 1}/${d.d || 1}` }; };
// The fold-out stand, hinged at mid-height on the back and reaching back
// down to the table: its edge seen from the side, and its foot's shadow.
const sbStand = (xh, yh, xf, yf) => `<path d="M${xh - 1} ${yh - 5} L${xh + 7} ${yh - 6} L${xf + 4} ${yf - .5} L${xf - 5} ${yf + 1.5} Z" fill="#c4c8cd"/><path d="M${xh - 1} ${yh - 5} L${xh + 7} ${yh - 6} L${xh + 7.4} ${yh - 4.4} L${xh - .6} ${yh - 3.4} Z" fill="#e3e6e9"/><path d="M${xh + 7} ${yh - 6} L${xf + 4} ${yf - .5}" stroke="#eef0f2" stroke-width=".9"/><path d="M${xf + 4} ${yf - .5} L${xf - 5} ${yf + 1.5}" stroke="#8d9299" stroke-width="1.1" stroke-linecap="round"/>`;
const sbTri = (x, y, up, col) => `<path d="M${cvF(x)} ${y} l${up ? "-1.7 2.6 h3.4" : "-1.7 -2.6 h3.4"} z" fill="${col}"/>`;
// The Meter Pro and the Meter Pro CO2: a wide white case with a thick bezel,
// a large monochrome screen, a fold-out stand at the back. The CO2 one has
// the clock, a green, yellow and red strip with its pointer, the CO2 in big
// digits, a dry, comfortable or wet row and the temperature and humidity;
// the other one has the clock, the temperature and humidity in big digits
// and the orange, green and blue comfort strip.
function ntSbPro(c, co2) {
  const X = 17, Y = 15, W = 78, H = 70, s = ntId(), fr = ntId(), sd = ntId(), bl = ntId();
  const shape = (fl) => `<rect width="${W}" height="${H}" rx="14" fill="${fl}"/>`, ink = THS_INK, gh = "rgba(0,0,0,.05)", ck = sbClock(c), cf = sbComfort(c.h);
  let lcd = "";
  if (!c.unav) {
    const top = `<text x="27" y="15" font-size="7.4" font-weight="600" text-anchor="middle" fill="${ink}" ${NT_FONT}>${ck.hm}</text><text x="68" y="15" font-size="6.4" font-weight="600" text-anchor="end" fill="${ink}" ${NT_FONT}>${esc(ck.dm)}</text>`;
    if (co2) {
      const v = c.co2, w = numberOrNull(c.warn) || CO2_WARN, a = numberOrNull(c.alert) || CO2_ALERT, lv = co2LevelOf(v, c.warn, c.alert);
      const fr2 = v === null || v === undefined ? 0 : lv === 0 ? Math.max(0, (v - 400) / Math.max(1, w - 400)) : lv === 1 ? (v - w) / Math.max(1, a - w) : Math.min(1, (v - a) / Math.max(1, a));
      const px = 10 + (lv + Math.max(0, Math.min(1, fr2))) * 19.33;
      lcd = `${top}<rect x="10" y="18" width="19.33" height="2" fill="#3cb54a"/><rect x="29.33" y="18" width="19.33" height="2" fill="#f4c20d"/><rect x="48.66" y="18" width="19.34" height="2" fill="#e53935"/>
${v === null || v === undefined ? "" : sbTri(px, 20.6, true, ink)}<rect x="10" y="26" width="8" height="5" rx=".6" fill="none" stroke="${ink}" stroke-width=".55"/><text x="14" y="29.9" font-size="3.3" font-weight="700" text-anchor="middle" fill="${ink}" ${NT_FONT}>CO\u2082</text>
${v !== null && v !== undefined && Math.round(v) >= 1000 ? sbInt(v, 59, 25.5, 12.5, ink, gh) : sbInt(v, 59, 24, 15, ink, gh)}<text x="60.4" y="28" font-size="3.4" fill="${ink}" ${NT_FONT}>ppm</text>
<rect x="9.5" y="41" width="59" height="4" fill="none" stroke="${ink}" stroke-width=".45"/><path d="M29.2 41 V45 M48.8 41 V45" stroke="${ink}" stroke-width=".45"/>
${["DRY", "COMFORT", "WET"].map((l, i) => `<text x="${19.3 + i * 19.6}" y="44.2" font-size="2.6" font-weight="700" text-anchor="middle" fill="${ink}" ${NT_FONT}>${l}</text>`).join("")}${sbTri(19.3 + cf * 19.6, 45.7, true, ink)}
${thsNumber(c.t, 25, 49.5, 11, ink, gh, c.unit)}${sbInt(c.h, 58, 49.5, 11, ink, gh)}<text x="59" y="60.6" font-size="4.2" font-weight="600" fill="${ink}" ${NT_FONT}>%</text>`;
    } else {
      lcd = `${top}${thsNumber(c.t, 23, 21, 14.5, ink, gh, c.unit)}${sbInt(c.h, 63, 21, 14.5, ink, gh)}<text x="63.6" y="35" font-size="5" font-weight="600" fill="${ink}" ${NT_FONT}>%</text>
${[["#f57c00", "DRY"], ["#43a047", "COMFORT"], ["#1e88e5", "WET"]].map(([col, l], i) => `<rect x="${9.5 + i * 19.67}" y="47" width="19.67" height="5" fill="${col}"/><text x="${19.3 + i * 19.67}" y="50.6" font-size="3" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>${l}</text>`).join("")}${sbTri(19.3 + cf * 19.67, 46.3, false, ink)}`;
    }
  }
  return `<defs>${c.unav ? thsLcd(s, "#5c6063", "#46494c") : thsLcd(s, "#d5d8d2", "#bcc0ba")}${cvH(fr, [[0, "#ffffff"], [1, "#e9ecef"]])}${cvH(sd, [[0, "#dcdfe3"], [1, "#a3a9b0"]])}${cvBlur(bl, 2)}</defs>
${sbStand(80, 50, 101, 91)}
${co2Face(X + 3, Y, `<rect x="0" y="${H - 3}" width="${W + 16}" height="7" rx="3.5" fill="#000" opacity=".3" filter="url(#${bl})"/>`)}
${co2Depth(X, Y, shape, 12, `url(#${sd})`)}
${co2Face(X, Y, `${shape(`url(#${fr})`)}<rect x="5.4" y="5.4" width="${W - 10.8}" height="${H - 10.8}" rx="6" fill="#9a9f99"/><rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="5.5" fill="url(#${s})"/>${lcd}
<path d="M3 13 Q3 3 13 3 H40" stroke="#fff" stroke-width="1.4" opacity=".9" fill="none" stroke-linecap="round"/>`)}`;
}
// The Meter: a thick white square with a screen, battery, temperature and
// humidity. The Meter Plus: taller, on a stand, with its comfort face.
function ntSbMeter(c, plus) {
  const X = plus ? 28 : 26, Y = plus ? 14 : 22, W = plus ? 58 : 62, H = plus ? 70 : 62, s = ntId(), fr = ntId(), sd = ntId(), bl = ntId();
  const shape = (fl) => `<rect width="${W}" height="${H}" rx="${plus ? 12 : 11}" fill="${fl}"/>`, ink = THS_INK, gh = "rgba(0,0,0,.05)", cf = sbComfort(c.h);
  const L = plus ? [6, 6, 46, 58] : [7, 7, 48, 48];
  let lcd = "";
  if (!c.unav) {
    const face = plus ? `<circle cx="13" cy="12.6" r="3.3" fill="none" stroke="${ink}" stroke-width=".6"/><circle cx="11.8" cy="11.8" r=".45" fill="${ink}"/><circle cx="14.2" cy="11.8" r=".45" fill="${ink}"/>${cf === 1 ? `<path d="M11.4 13.6 Q13 15.1 14.6 13.6" fill="none" stroke="${ink}" stroke-width=".55"/>` : `<path d="M11.5 14.4 H14.5" stroke="${ink}" stroke-width=".55"/>`}<text x="13" y="19.4" font-size="2.5" font-weight="700" text-anchor="middle" fill="${ink}" ${NT_FONT}>${["DRY", "COMFORT", "WET"][cf]}</text>` : "";
    const bx = plus ? 40 : 43, by = plus ? 10 : 10.5, ty = plus ? 22 : 16, ly = plus ? 43 : 35.5, hy = plus ? 46 : 38.5, hx = plus ? 44 : 46;
    lcd = `${face}${thsBattery(bx, by, ink, c.b)}${thsNumber(c.t, plus ? 29 : 31, ty, 17, ink, gh, c.unit)}<path d="M${L[0] + 3} ${ly} H${L[0] + L[2] - 3}" stroke="${ink}" stroke-width=".5"/>${sbInt(c.h, hx, hy, 15, ink, gh)}<text x="${hx + .8}" y="${hy + 14.6}" font-size="4.6" font-weight="600" fill="${ink}" ${NT_FONT}>%</text>`;
  }
  return `<defs>${c.unav ? thsLcd(s, "#5c6063", "#46494c") : thsLcd(s, "#d5d8d2", "#bcc0ba")}${cvH(fr, [[0, "#ffffff"], [1, "#e9ecef"]])}${cvH(sd, [[0, "#dcdfe3"], [1, "#a3a9b0"]])}${cvBlur(bl, 2)}</defs>
${plus ? sbStand(72, 46, 93, 89) : ""}
${co2Face(X + 3, Y, `<rect x="0" y="${H - 3}" width="${W + (plus ? 16 : 4)}" height="7" rx="3.5" fill="#000" opacity=".3" filter="url(#${bl})"/>`)}
${co2Depth(X, Y, shape, plus ? 10 : 16, `url(#${sd})`)}
${co2Face(X, Y, `${shape(`url(#${fr})`)}<rect x="${L[0] - .6}" y="${L[1] - .6}" width="${L[2] + 1.2}" height="${L[3] + 1.2}" rx="5" fill="#9a9f99"/><rect x="${L[0]}" y="${L[1]}" width="${L[2]}" height="${L[3]}" rx="4.5" fill="url(#${s})"/>${lcd}
<path d="M3 12 Q3 3 12 3 H30" stroke="#fff" stroke-width="1.4" opacity=".9" fill="none" stroke-linecap="round"/>`)}`;
}
// The Indoor/Outdoor Meter: a small white case with no screen, its logo
// pressed into the front and a vent hole at the bottom, hanging from a wall
// hook by its grey strap.
function ntSbOutdoor(c) {
  const X = 42, Y = 40, W = 34, H = 62, fr = ntId(), sd = ntId(), bl = ntId(), hk = ntId();
  const shape = (fl) => `<rect width="${W}" height="${H}" rx="12" fill="${fl}"/>`;
  return `<defs>${cvH(fr, [[0, "#ffffff"], [1, "#e6e9ec"]])}${cvH(sd, [[0, "#dcdfe3"], [1, "#a3a9b0"]])}${cvBlur(bl, 2.4)}<radialGradient id="${hk}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".6" stop-color="#b9bfc5"/><stop offset="1" stop-color="#7d848b"/></radialGradient></defs>
<circle cx="74" cy="14" r="8" fill="url(#${hk})" stroke="rgba(0,0,0,.25)" stroke-width=".5"/><circle cx="74" cy="14" r="2" fill="#8d949b"/>
<path d="M71 18 C64 24 66 34 70.5 41.5" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linecap="round"/><path d="M77 18 C80 26 77 35 72.5 41.5" fill="none" stroke="#8a9096" stroke-width="2.2" stroke-linecap="round"/>
${co2Face(X + 7, Y + 3, `<rect x="0" y="2" width="${W}" height="${H}" rx="12" fill="#000" opacity=".22" filter="url(#${bl})"/>`)}
${co2Depth(X, Y, shape, 13, `url(#${sd})`)}
${co2Face(X, Y, `${shape(`url(#${fr})`)}
<path d="M17 18.5 a3.6 3.6 0 0 1 3.6 3.6 c0 1.6 -1 2.6 -2 3.2 v4.4 h-3.2 v-4.4 c-1 -.6 -2 -1.6 -2 -3.2 a3.6 3.6 0 0 1 3.6 -3.6 z" fill="#e3e6ea" stroke="#c4c9ce" stroke-width=".5"/><path d="M14.2 21 a3 3 0 0 1 2.4 -1.8" fill="none" stroke="#fff" stroke-width=".8" stroke-linecap="round"/>
<circle cx="17" cy="54" r="1.4" fill="#3b4148"/><path d="M4 12 Q4 4 12 4" stroke="#fff" stroke-width="1.4" opacity=".9" fill="none" stroke-linecap="round"/>`)}`;
}
// Netatmo's indoor station and its additional module, drawn as in
// ha-netatmo-card: an aluminium cylinder (or sand, mint, graphite), its
// groove lit with the colour of the air, a translucent white base ring and a
// white top.
const NETATMO_COLORS = {
  aluminium: ["#9aa0a4", "#c2c7cb", "#e2e5e7", "#eef0f1", "#e0e3e5", "#cbcfd2", "#b1b6ba", "#ced2d5", "#93999d"],
  sand: ["#897d6e", "#b6a898", "#d3c5b3", "#e0d4c4", "#cfc2b0", "#bdb09e", "#a39684", "#bcb09e", "#83776a"],
  mint: ["#8ca097", "#b6c8bf", "#d6e3dc", "#e3ede7", "#d2dfd8", "#bfd0c8", "#a5b8af", "#bdcec6", "#879b92"],
  graphite: ["#232629", "#3d4145", "#5c6165", "#6f7479", "#5e6367", "#4b4f53", "#36393d", "#4c5054", "#202326"],
};
function ntCo2Netatmo(c, extra) {
  const ratio = extra ? 2.04 : 3.44, slot = extra ? [.22, .78] : [.175, .84];
  const CX = 62, RX = 26, RY = 6.5, BASE_BOT = 288, FOOT = BASE_BOT - 10, TOP = BASE_BOT - ratio * RX * 2 + RY, H = FOOT - TOP;
  const sy1 = TOP + H * slot[0], sw = 4.2, sx = CX + RX * .25, sh = H * (slot[1] - slot[0]);
  const bd = ntId(), ft = ntId(), sl = ntId(), bs = ntId(), cp = ntId(), b1 = ntId(), b2 = ntId(), ck = ntId();
  const pal = NETATMO_COLORS[c.body] || NETATMO_COLORS.aluminium;
  const stops = pal.map((col, i, a) => `<stop offset="${(i / (a.length - 1)).toFixed(3)}" stop-color="${col}"/>`).join("");
  const lv = co2LevelOf(c.co2, c.warn, c.alert), col = c.unav || c.co2 === null || c.co2 === undefined ? null : CO2_COLORS[lv], pulse = lv === 2 ? ` class="co2-pulse"` : "";
  const body = `M ${CX - RX} ${TOP} L ${CX - RX} ${FOOT} A ${RX} ${RY} 0 0 0 ${CX + RX} ${FOOT} L ${CX + RX} ${TOP} Z`;
  const base = `M ${CX - RX} ${FOOT} L ${CX - RX} ${BASE_BOT} A ${RX} ${RY} 0 0 0 ${CX + RX} ${BASE_BOT} L ${CX + RX} ${FOOT} A ${RX} ${RY} 0 0 1 ${CX - RX} ${FOOT} Z`;
  const k = extra ? .78 : .6, tx = 60 - CX * k, ty = 116 - (BASE_BOT + 6) * k;
  return `<defs><linearGradient id="${bd}" x1="0" y1="0" x2="1" y2="0">${stops}</linearGradient>${ntV(ft, "rgba(0,0,0,0)", "rgba(0,0,0,.16)")}
<linearGradient id="${sl}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${pal[0]}"/><stop offset=".4" stop-color="${pal[2]}"/><stop offset=".8" stop-color="${pal[3]}"/><stop offset="1" stop-color="${pal[3]}"/></linearGradient>
${cvH(bs, [[0, "#d3d7da"], [.3, "#fbfcfc"], [.62, "#eef0f1"], [1, "#cfd3d6"]])}<radialGradient id="${cp}" cx=".4" cy=".28" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f4f6f7"/><stop offset="1" stop-color="#dde1e3"/></radialGradient>
${cvBlur(b1, 5)}${cvBlur(b2, 2.4)}<clipPath id="${ck}"><path d="${body}"/></clipPath></defs>
<g transform="translate(${cvF(tx)} ${cvF(ty)}) scale(${k})">
<ellipse cx="${CX}" cy="${BASE_BOT + 6}" rx="${RX + 7}" ry="4.5" fill="#000" opacity=".16" filter="url(#${b2})"/>
<path d="${base}" fill="url(#${bs})"/><path d="${base}" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".7"/>
<path d="${body}" fill="url(#${bd})"/><g clip-path="url(#${ck})"><rect x="${CX - RX}" y="${FOOT - 26}" width="${RX * 2}" height="${26 + RY}" fill="url(#${ft})"/></g>
<rect x="${cvF(sx - sw / 2 - .7)}" y="${cvF(sy1 - .7)}" width="${sw + 1.4}" height="${cvF(sh + 1.4)}" rx="${cvF(sw / 2 + .7)}" fill="#000" opacity=".1"/>
<rect x="${cvF(sx - sw / 2)}" y="${cvF(sy1)}" width="${sw}" height="${cvF(sh)}" rx="${cvF(sw / 2)}" fill="url(#${sl})"/>
<rect x="${cvF(sx - sw / 2)}" y="${cvF(sy1)}" width="1.5" height="${cvF(sh)}" rx=".75" fill="#000" opacity=".34"/>
${col ? `<rect${pulse} x="${cvF(sx - sw / 2 - 3.5)}" y="${cvF(sy1 - 3.5)}" width="${sw + 7}" height="${cvF(sh + 7)}" rx="${cvF(sw / 2 + 3.5)}" fill="${col}" opacity=".55" filter="url(#${b1})"/>
<rect${pulse} x="${cvF(sx - sw / 2 + .45)}" y="${cvF(sy1 + .45)}" width="${sw - .9}" height="${cvF(sh - .9)}" rx="${cvF(sw / 2 - .45)}" fill="${col}" opacity=".9"/>` : ""}
<path d="${body}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".7"/>
<ellipse cx="${CX}" cy="${TOP}" rx="${RX}" ry="${RY}" fill="url(#${cp})"/>
<ellipse cx="${CX}" cy="${TOP}" rx="${RX - 3.4}" ry="${RY - 1}" fill="none" stroke="#000" stroke-opacity=".09" stroke-width=".6"/>
<path d="M ${CX - RX} ${TOP} A ${RX} ${RY} 0 0 0 ${CX + RX} ${TOP}" fill="none" stroke="#000" stroke-opacity=".13" stroke-width=".7"/>
<path d="M ${CX - RX + 5} ${TOP - 3} A ${RX - 5} ${RY - 2.6} 0 0 1 ${CX + 2} ${TOP - 4.6}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.3" stroke-linecap="round"/></g>`;
}

// Window coverings, a pergola and an awning (#109).
// The cover's own colour (its apron, its slats, its frame) and its fabric's,
// by name or as #rrggbb.
const COVER_LAYOUTS = ["shutter", "blind", "venetian", "raffstore", "pergola", "awning", "curtain", "projector_screen", "tv_lift"];
// Which way a curtain opens (#135): its fabric gathers to the left, to the
// right, or to both sides from the middle.
const CURTAIN_OPENINGS = ["center", "left", "right"];
const curtainOpeningOf = (cfg) => CURTAIN_OPENINGS.includes(cfg && cfg.curtain_opening) ? cfg.curtain_opening : "center";
const COVER_COLORS = { white: "#eceff1", grey: "#a7adb3", anthracite: "#4a5056", black: "#2b2b2b", beige: "#d9c7a6", wood: "#b98a57", brown: "#7a5236" };
const FABRIC_COLORS = { white: "#f7f7f4", ecru: "#e9e3d6", linen: "#d8cab2", grey: "#9ea3a8", anthracite: "#55595e", blue: "#5f7d95", petrol: "#3f6f8f", terracotta: "#b5533c", green: "#4f7d4a" };
const cvColor = (v, table) => {
  const s = String(v || "").trim().toLowerCase();
  if (table[s]) return table[s];
  return /^#[0-9a-f]{6}$|^#[0-9a-f]{3}$/.test(s) ? s : "";
};
// The cover's drawing: the one chosen, else its name, its device class and
// whether it tilts.
function coverLayoutOf(cfg, st) {
  if (COVER_LAYOUTS.includes(cfg.cover_layout)) return cfg.cover_layout;
  const a = (st && st.attributes) || {};
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  // A projector screen and a TV lift (HACF #264).
  if (/projection|projector|beamer|leinwand|(^|[^a-z])ecran([^a-z]|$)|proyeccion|proiezione|projectiescherm|projektionsduk|lerret|laerred|ekran.?projekc/.test(hay)) return "projector_screen";
  if (/tv.?(lift|cabinet|meuble|mount|halter|heber|kast)|lift.?tv|meuble.?(tv|tele)|fernsehlift|(ascenseur|elevateur|elevador|sollevatore).?(de.?)?(tv|tele)|(^|[^a-z])lift([^a-z]|$)/.test(hay)) return "tv_lift";
  const tilts = a.current_tilt_position !== undefined || (Number(a.supported_features) & 128) > 0;
  if (/pergola|bioclim|lamellendach|louvered.?roof|tetto.?bioclim/.test(hay)) return "pergola";
  if (a.device_class === "awning" || /awning|store.?banne|banne|markise|toldo|tenda.?da.?sole|zonnescherm|markis/.test(hay)) return "awning";
  if (/raffstore|brise.?soleil|(^|[^a-z])bso([^a-z]|$)|exterior.?venetian|external.?blind|aussenjalousie|lamellenstore/.test(hay)) return "raffstore";
  if (/venetian|venitien|jalousie|persiana.?veneciana|veneziana|lamellen/.test(hay)) return a.device_class === "shutter" ? "raffstore" : "venetian";
  if (a.device_class === "shutter" || /shutter|volet|rollladen|rolladen|persiana|tapparella|rolluik|rullgardin|rolleta/.test(hay)) return tilts ? "raffstore" : "shutter";
  if (a.device_class === "curtain" || /(^|[^a-z])(curtain|drape|rideau|voilage|vorhang|gardine|gordijn|gardin|zaslon|zaves|fuggony)/.test(hay)) return "curtain";
  if (["blind", "shade"].includes(a.device_class) || /blind|shade|store|rollo|estor|tenda|gordijn/.test(hay)) return tilts ? "venetian" : "blind";
  return tilts ? "venetian" : "shutter";
}
// Where a finger on the drawing puts the cover (#155), in the drawing's own
// units: a shutter, a blind and venetian slats follow its height over the
// window, an awning how far down it reaches, a curtain how far across. Over
// a photo, the areas drawn on it. A pergola's louvers turn and are not
// dragged. Null when the finger is not over the window.
const COVER_DRAG_SPANS = { cov_shutter: [25, 104], cov_blind: [18, 108], cov_venetian: [22, 104], cov_raffstore: [22, 104], cov_projector_screen: [14, 108], cov_tv_lift: [22, 80] };
function coverDragValue(d, x, y) {
  if (!d || !/^cov_/.test(d.kind || "") || d.kind === "cov_pergola") return null;
  const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));
  let box = null;
  if (d.photo) {
    const bs = (d.photo.areas || []).map(ntPhotoArea);
    if (!bs.length) return null;
    box = { x0: Math.min(...bs.map((b) => b.x0)), y0: Math.min(...bs.map((b) => b.y0)), x1: Math.max(...bs.map((b) => b.x1)), y1: Math.max(...bs.map((b) => b.y1)) };
  }
  if (d.kind === "cov_curtain") {
    const [x0, x1] = box ? [box.x0, box.x1] : [10, 110], span = x1 - x0, o = d.opening || "center";
    if (o === "center") return clamp(200 * Math.abs(x - (x0 + x1) / 2) / span);
    return clamp(100 * (o === "right" ? x - x0 : x1 - x) / span);
  }
  if (d.kind === "cov_awning") {
    const [y0, y1] = box ? [box.y0, box.y1] : [26, 76];
    return clamp(100 * (y - y0) / (y1 - y0));
  }
  const [top, bot] = box ? [box.y0, box.y1] : COVER_DRAG_SPANS[d.kind] || [25, 104];
  return clamp(100 * (bot - y) / (bot - top));
}
// The window in a wall and the garden in its glass.
function cvGlass(x0, y0, x1, y1, gid) {
  return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="url(#${gid})"/>
<path d="M${x0} ${y1 - 14} q${cvF((x1 - x0) * .25)} -8 ${cvF((x1 - x0) * .5)} -3 t${cvF((x1 - x0) * .5)} -2 V${y1} H${x0} Z" fill="#7cae7a" opacity=".85"/>
<path d="M${x0 + 6} ${y1 - 2} L${x0 + 22} ${y0 + 4} M${x0 + 14} ${y1 - 2} L${x0 + 26} ${y0 + 20}" stroke="#fff" stroke-opacity=".35" stroke-width="2.2"/>`;
}
const cvFacade = (fid) => `<rect x="-6" y="-10" width="132" height="135" fill="url(#${fid})"/>${[8, 30, 52, 74, 96, 118].map((y) => `<path d="M-6 ${y} H126" stroke="#000" stroke-opacity=".025" stroke-width="1"/>`).join("")}`;
const cvDir = (c) => c.moving === "opening" ? "up" : c.moving === "closing" ? "down" : "";
const cvArrow = (dir, x = 108, y = 6) => !dir ? "" : `<g class="cv-arrow" transform="translate(${x} ${y})"><circle r="7" fill="#1e88e5"/><path d="${dir === "up" ? "M-3.4 1.6 L0 -2 L3.4 1.6" : "M-3.4 -1.6 L0 2 L3.4 -1.6"}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// An outdoor roller shutter: its box over the window, its rails, its apron of
// slats lowered to the position, the slats running while it moves.
function ntCovShutter(c) {
  const fa = ntId(), gl = ntId(), bx = ntId(), rl = ntId(), ap = ntId(), cl = ntId(), sh = ntId(), x0 = 26, x1 = 94, top = 25, bot = 104;
  const yb = top + (bot - top) * (1 - c.p / 100), dir = cvDir(c), mc = c.color || "#e9ecee";
  const slats = []; for (let y = top - 8.4; y < bot + 8; y += 4.2) slats.push(`<path d="M${x0} ${cvF(y)} H${x1}" stroke="${cvTone(mc, .55)}" stroke-width=".9"/><path d="M${x0} ${cvF(y + 3.2)} H${x1}" stroke="${cvTone(mc, -.38)}" stroke-width=".7"/>`);
  return `<defs>${ntV(fa, "#ece4d6", "#d6cab5")}${ntV(gl, "#d7ebf8", "#9ec7e4")}${ntV(bx, cvTone(mc, .2), cvTone(mc, -.25))}${cvH(rl, [[0, cvTone(mc, -.2)], [.5, cvTone(mc, .2)], [1, cvTone(mc, -.28)]])}${ntV(ap, cvTone(mc, .1), cvTone(mc, -.08))}<clipPath id="${cl}"><rect x="${x0}" y="${top}" width="${x1 - x0}" height="${cvF(Math.max(0, yb - top))}"/></clipPath>${cvBlur(sh, 1.6)}</defs>
${c.wall === false ? "" : cvFacade(fa)}
<rect x="${x0 - 7}" y="${top - 4}" width="${x1 - x0 + 14}" height="${bot - top + 10}" fill="#000" opacity=".1" filter="url(#${sh})"/>
<rect x="${x0 - 4}" y="${top}" width="${x1 - x0 + 8}" height="${bot - top}" fill="#5f5a52"/>
<rect x="${x0 + 1}" y="${top + 1}" width="${x1 - x0 - 2}" height="${bot - top - 2}" fill="#f7f7f7"/>
${cvGlass(x0 + 4, top + 4, 59, bot - 4, gl)}${cvGlass(61, top + 4, x1 - 4, bot - 4, gl)}
<rect x="59" y="${top + 2}" width="2" height="${bot - top - 4}" fill="#f2f2f2"/>
<g clip-path="url(#${cl})"><rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" fill="url(#${ap})"/><g${dir ? ` class="cv-${dir}"` : ""}>${slats.join("")}</g></g>
${yb > top + .5 ? `<rect x="${x0}" y="${cvF(yb - 2.6)}" width="${x1 - x0}" height="2.6" fill="${cvTone(mc, -.35)}"/><path d="M${x0} ${cvF(yb - .2)} H${x1}" stroke="${cvTone(mc, -.6)}" stroke-width=".6"/>` : ""}
<rect x="${x0 - 4}" y="${top}" width="4.2" height="${bot - top}" fill="url(#${rl})"/><rect x="${x1 - .2}" y="${top}" width="4.2" height="${bot - top}" fill="url(#${rl})"/>
<rect x="${x0 - 7}" y="${bot}" width="${x1 - x0 + 14}" height="3.6" rx=".6" fill="#efe9de" stroke="#bfb4a2" stroke-width=".4"/>
<rect x="${x0 - 6}" y="${top - 15}" width="${x1 - x0 + 12}" height="15" rx="1.4" fill="url(#${bx})"/>
<path d="M${x0 - 6} ${top - 1.2} H${x1 + 6}" stroke="${cvTone(mc, -.45)}" stroke-width=".7"/><path d="M${x0 - 4} ${top - 13} H${x1 + 4}" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>
${cvArrow(dir)}`;
}
// An indoor roller blind: its tube under the top of the window, its fabric
// down to the position with the light coming through, its bottom bar.
function ntCovBlind(c) {
  const wl = ntId(), gl = ntId(), tb = ntId(), fb = ntId(), cl = ntId(), sun = ntId(), x0 = 22, x1 = 98, top = 18, bot = 108;
  const yb = top + (bot - top) * (1 - c.p / 100), dir = cvDir(c), color = c.fabric || "#d8cab2", fr = c.color || "#f4f5f6", bar = c.color || "#b6bcc1";
  const weave = []; for (let x = x0 + 2; x < x1; x += 3) weave.push(`<path d="M${x} ${top} V${bot}" stroke="#000" stroke-opacity=".05" stroke-width=".6"/>`);
  return `<defs>${cvH(wl, [[0, "#f3f4f6"], [1, "#dfe3e7"]])}${ntV(gl, "#e1f0fa", "#a9cfe9")}${ntV(tb, cvTone(fr, .5), cvTone(fr, -.16))}<linearGradient id="${fb}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${color}" stop-opacity=".96"/><stop offset=".5" stop-color="${color}" stop-opacity=".82"/><stop offset="1" stop-color="${color}" stop-opacity=".96"/></linearGradient>
<clipPath id="${cl}"><rect x="${x0}" y="${top}" width="${x1 - x0}" height="${cvF(Math.max(0, yb - top))}"/></clipPath><radialGradient id="${sun}"><stop offset="0" stop-color="#fff8e1" stop-opacity=".28"/><stop offset="1" stop-color="#fff8e1" stop-opacity="0"/></radialGradient></defs>
${c.wall === false ? "" : `<rect x="-6" y="-10" width="132" height="135" fill="url(#${wl})"/>`}
<rect x="${x0 - 4}" y="${top - 4}" width="${x1 - x0 + 8}" height="${bot - top + 8}" fill="#fafafa" stroke="#d2d6da" stroke-width=".5"/>
${cvGlass(x0 + 3, top + 3, 59, bot - 3, gl)}${cvGlass(61, top + 3, x1 - 3, bot - 3, gl)}
<rect x="59" y="${top}" width="2" height="${bot - top}" fill="#f4f4f4"/>
<g clip-path="url(#${cl})"><g${dir ? ` class="cv-sway"` : ""}><rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" fill="url(#${fb})"/>${weave.join("")}
<ellipse cx="60" cy="${cvF((top + yb) / 2)}" rx="30" ry="${cvF(Math.max(4, (yb - top) / 2))}" fill="url(#${sun})"/></g></g>
${yb > top + 1 ? `<rect x="${x0 - .5}" y="${cvF(yb - 2.2)}" width="${x1 - x0 + 1}" height="2.6" rx="1" fill="${bar}"/><path d="M${x0} ${cvF(yb + .2)} H${x1}" stroke="${cvTone(bar, -.35)}" stroke-width=".5"/>` : ""}
<rect x="${x0 - 6}" y="${bot + 4}" width="${x1 - x0 + 12}" height="4" rx=".8" fill="#fbfbfb" stroke="#cfd4d8" stroke-width=".5"/>
<rect x="${x0 - 3}" y="${top - 8}" width="${x1 - x0 + 6}" height="8" rx="4" fill="url(#${tb})" stroke="${cvTone(fr, -.25)}" stroke-width=".4"/>
${dir ? `<g class="cv-${dir}">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${x0 + 4 + i * 8} ${top - 7} q1.6 3 0 6" fill="none" stroke="${cvTone(fr, -.3)}" stroke-width=".6"/>`).join("")}</g>` : ""}
${cvArrow(dir)}`;
}
// A curtain on its rail, seen from the room (#135): one panel gathering to a
// side, or two from the middle. Its folds keep their number, so a panel
// pulled aside packs them tight, as a real one does. Shared with the photo.
function cvCurtain(x0, x1, top, bot, p, opening, fabric, dir, fid) {
  const span = x1 - x0, open = Math.max(0, Math.min(100, p)) / 100;
  const panels = opening === "center"
    ? [[x0, x0 + Math.max(span * .09, span / 2 * (1 - open))], [x1 - Math.max(span * .09, span / 2 * (1 - open)), x1]]
    : opening === "right" ? [[x1 - Math.max(span * .13, span * (1 - open)), x1]]
    : [[x0, x0 + Math.max(span * .13, span * (1 - open))]];
  const n = opening === "center" ? 6 : 10;
  return `<g${dir ? ` class="cv-sway"` : ""}>${panels.map(([a, b]) => {
    const fw = (b - a) / n, tight = Math.max(0, Math.min(1, 1 - fw / (span / (opening === "center" ? 12 : 20)) * .6));
    let folds = "", hem = `M${cvF(a)} ${bot}`, glide = "";
    for (let i = 0; i < n; i++) {
      const fx = a + fw * i;
      folds += `<rect x="${cvF(fx)}" y="${top}" width="${cvF(fw + .05)}" height="${cvF(bot - top)}" fill="url(#${fid})" opacity="${cvF(.75 + tight * .25)}"/>`;
      hem += ` Q${cvF(fx + fw / 2)} ${cvF(bot + 1.2 + tight * 1.4)} ${cvF(fx + fw)} ${bot}`;
      glide += `<circle cx="${cvF(fx + fw / 2)}" cy="${top - .3}" r=".75" fill="#8d949a"/>`;
    }
    return `<rect x="${cvF(a)}" y="${top}" width="${cvF(b - a)}" height="${cvF(bot - top)}" fill="${fabric}"/>${folds}<path d="${hem} V${cvF(bot - 1)} H${cvF(a)} Z" fill="${cvTone(fabric, -.12)}"/>
<path d="M${cvF(a)} ${top} V${bot}" stroke="${cvTone(fabric, -.3)}" stroke-width=".4"/><path d="M${cvF(b)} ${top} V${bot}" stroke="${cvTone(fabric, -.3)}" stroke-width=".4"/>${glide}`;
  }).join("")}</g>`;
}
// The fold's light and shadow, over the fabric's own colour.
const cvFold = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".04"/></linearGradient>`;
// A curtain's arrow: the way its fabric moves.
function cvArrowH(dir, x = 108, y = 6) {
  if (!dir) return "";
  const ch = (d) => d === "left" ? "M1.6 -3.4 L-2 0 L1.6 3.4" : "M-1.6 -3.4 L2 0 L-1.6 3.4";
  const one = (d, cx) => `<g class="cv-arrow" transform="translate(${cx} ${y})"><circle r="7" fill="#1e88e5"/><path d="${ch(d)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return dir === "out" ? one("left", x - 17) + one("right", x) : dir === "in" ? one("right", x - 17) + one("left", x) : one(dir, x);
}
// Opening moves the fabric to where it gathers; closing brings it back.
const cvCurtainDir = (c) => {
  const o = c.opening || "center", dir = cvDir(c);
  if (!dir) return "";
  if (o === "center") return dir === "up" ? "out" : "in";
  const toward = o === "right" ? "right" : "left";
  return dir === "up" ? toward : toward === "left" ? "right" : "left";
};
// The room, its window, and the curtain hung in front of it from a rail
// fixed above, its motor at one end of the rail.
function ntCovCurtain(c) {
  const wl = ntId(), gl = ntId(), fd = ntId(), fl = ntId(), x0 = 28, x1 = 92, top = 24, bot = 92;
  const fabric = c.fabric || "#d8cab2", rail = c.color || "#c9ced2", o = c.opening || "center";
  const motorX = o === "right" ? 6 : 108;
  return `<defs>${cvH(wl, [[0, "#f3f4f6"], [1, "#dfe3e7"]])}${ntV(gl, "#e1f0fa", "#a9cfe9")}${cvFold(fd)}${ntV(fl, "#d9cbb4", "#c4b296")}</defs>
${c.wall === false ? "" : `<rect x="-6" y="-10" width="132" height="135" fill="url(#${wl})"/>
<rect x="-6" y="112" width="132" height="13" fill="url(#${fl})"/><rect x="-6" y="110" width="132" height="2.4" fill="#f7f7f7" stroke="#d2d6da" stroke-width=".4"/>`}
<rect x="${x0 - 4}" y="${top - 4}" width="${x1 - x0 + 8}" height="${bot - top + 8}" fill="#fafafa" stroke="#d2d6da" stroke-width=".5"/>
${cvGlass(x0 + 3, top + 3, 59, bot - 3, gl)}${cvGlass(61, top + 3, x1 - 3, bot - 3, gl)}
<rect x="59" y="${top}" width="2" height="${bot - top}" fill="#f4f4f4"/>
<rect x="${x0 - 7}" y="${bot + 4}" width="${x1 - x0 + 14}" height="3.6" rx=".6" fill="#fbfbfb" stroke="#cfd4d8" stroke-width=".5"/>
${cvCurtain(10, 110, 12, 109, c.p, o, fabric, cvDir(c), fd)}
<rect x="8" y="9" width="104" height="3.2" rx="1" fill="${rail}" stroke="${cvTone(rail, -.3)}" stroke-width=".4"/>
<rect x="${motorX}" y="7.4" width="6" height="12" rx="2.2" fill="${cvTone(rail, -.08)}" stroke="${cvTone(rail, -.32)}" stroke-width=".4"/><circle cx="${motorX + 3}" cy="16.6" r=".7" fill="${c.moving ? "#4caf50" : "#90a4ae"}"/>
${cvArrowH(cvCurtainDir(c), o === "center" ? 68.5 : 60, -1)}`;
}
// Venetian slats seen from the front: their tilt makes them a thin edge
// (open) or a band hiding the window (closed); lifted, they pack under the
// head rail, or into the box of an outdoor one.
function cvSlats(x0, x1, top, bot, p, tilt, slat, edge, cord, hidden, gap = 5) {
  const mid = cvF((x0 + x1) / 2), n = Math.round((bot - top) / gap), down = Math.round(n * (1 - p / 100)), up = n - down;
  const k = Math.max(0, Math.min(1, tilt / 100)), band = cvF(1.3 + 4.4 * (1 - k)), sp = hidden ? .5 : .42;
  const stackTop = hidden ? top - 1 - up * sp : top + 1, y0 = stackTop + up * sp;
  let o = "";
  for (let i = 0; i < up; i++) o += `<rect x="${x0}" y="${cvF(stackTop + i * sp)}" width="${x1 - x0}" height="${cvF(sp + .3)}" fill="${slat}" stroke="${edge}" stroke-width=".25"/>`;
  for (let i = 0; i < down; i++) {
    const y = cvF(y0 + i * gap + 1);
    o += `<path d="M${x0} ${y} Q${mid} ${cvF(y - band * .35)} ${x1} ${y} V${cvF(y + band)} Q${mid} ${cvF(y + band * .65)} ${x0} ${cvF(y + band)} Z" fill="${slat}" stroke="${edge}" stroke-width=".3"/><path d="M${x0 + 2} ${cvF(y + .3)} Q${mid} ${cvF(y - band * .3)} ${x1 - 2} ${cvF(y + .3)}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/>`;
  }
  const yEnd = cvF(y0 + down * gap + 1);
  return `${[x0 + 14, x1 - 14].map((x) => `<path d="M${x} ${top} V${cvF(yEnd + 2)}" stroke="${cord}" stroke-width=".55"/>`).join("")}${o}<rect x="${x0 - .5}" y="${yEnd}" width="${x1 - x0 + 1}" height="2.4" rx=".8" fill="${slat}" stroke="${edge}" stroke-width=".4"/>`;
}
function ntCovVenetian(c, outdoor) {
  const bg = ntId(), gl = ntId(), hd = ntId(), x0 = 24, x1 = 96, top = 22, bot = 104, dir = cvDir(c);
  const slat = c.color || (outdoor ? "#6b7279" : "#f3f4f5"), edge = cvTone(slat, -.3), cord = outdoor ? "#2e3338" : "#d6dadd";
  return `<defs>${outdoor ? ntV(bg, "#ece4d6", "#d6cab5") : cvH(bg, [[0, "#f3f4f6"], [1, "#dfe3e7"]])}${ntV(gl, "#d7ebf8", "#9ec7e4")}${ntV(hd, outdoor ? cvTone(slat, .25) : "#ffffff", outdoor ? cvTone(slat, -.2) : "#cfd4d8")}</defs>
${c.wall === false ? "" : outdoor ? cvFacade(bg) : `<rect x="-6" y="-10" width="132" height="135" fill="url(#${bg})"/>`}
<rect x="${x0 - 4}" y="${top - 4}" width="${x1 - x0 + 8}" height="${bot - top + 8}" fill="${outdoor ? "#5f5a52" : "#fafafa"}" stroke="#d2d6da" stroke-width=".4"/>
<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" fill="#f7f7f7"/>
${cvGlass(x0 + 3, top + 3, 59, bot - 3, gl)}${cvGlass(61, top + 3, x1 - 3, bot - 3, gl)}
<rect x="59" y="${top}" width="2" height="${bot - top}" fill="#f2f2f2"/>
${outdoor ? `<rect x="${x0 - 4}" y="${top}" width="3" height="${bot - top}" fill="${cvTone(slat, .1)}"/><rect x="${x1 + 1}" y="${top}" width="3" height="${bot - top}" fill="${cvTone(slat, .1)}"/>` : ""}
${cvSlats(x0, x1, top, bot, c.p, c.tilt, slat, edge, cord, outdoor)}
<rect x="${x0 - 6}" y="${bot + 4}" width="${x1 - x0 + 12}" height="3.6" rx=".6" fill="${outdoor ? "#efe9de" : "#fbfbfb"}" stroke="#c9c0b0" stroke-width=".4"/>
<rect x="${x0 - 5}" y="${top - 11}" width="${x1 - x0 + 10}" height="${outdoor ? 12 : 7}" rx="1.2" fill="url(#${hd})" transform="translate(0 ${outdoor ? 0 : 4})"/>
${cvArrow(dir)}`;
}
// A bioclimatic pergola against the house, in oblique view and built in 3D:
// four posts, a deep beam in front and at the back (where the gutter and the
// motor live), two lower side beams between them, the louvers turning inside
// with the tilt (closed, a roof; open, upright blades showing what lies
// behind), their shadow on the terrace, and the glow of the LED strip under
// the beams while its light is on.
function ntCovPergola(c) {
  const wl = ntId(), gr = ntId(), sk = ntId(), fa = ntId(), sd = ntId(), tp = ntId(), bl = ntId(), hb = ntId(), lp = ntId(), lh = ntId();
  const k = Math.max(0, Math.min(1, c.tilt / 100)), lc = c.lightColor || "#ffcf7a", mc = c.color || "#5d646b";
  const W = 84, D = 40, bw = 4.5, bh = 6.5, BH = 11, HP = 58, ox = 13, oy = 40, zx = .35, zy = -.55, GY = oy + HP + D * zy;
  const pr = (x, y, z) => `${cvF(ox + x + z * zx)} ${cvF(oy - y + z * zy)}`;
  const poly = (pts, fill, extra = "") => `<polygon points="${pts.map((q) => pr(...q)).join(" ")}" fill="${fill}" ${extra}/>`;
  const edge = `stroke="${cvTone(mc, -.35)}" stroke-width=".3" stroke-linejoin="round"`;
  // A box seen from the front, from above and from the right.
  const box = (x0, x1, y0, y1, z0, z1, faces = "ftr") =>
    (faces.includes("r") ? poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], `url(#${sd})`, edge) : "") +
    (faces.includes("t") ? poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], `url(#${tp})`, edge) : "") +
    (faces.includes("f") ? poly([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], `url(#${fa})`, edge) : "");
  const post = (x, z) => box(x, x + bw, -HP, -BH, z, z + bw, "fr");
  const n = 8, pitch = (D - 2 * bw) / n, bwid = pitch * 1.04, th = k * 1.35, dz = bwid * Math.cos(th) / 2, dy = bwid * Math.sin(th) * .05, yc = -bh / 2;
  let louv = "", shade = "";
  for (let i = 0; i < n; i++) {
    const zc = bw + pitch * (i + .5);
    const q = [[bw, yc - dy, zc - dz], [W - bw, yc - dy, zc - dz], [W - bw, yc + dy, zc + dz], [bw, yc + dy, zc + dz]];
    louv += poly(q, `url(#${tp})`, `stroke="${cvTone(mc, -.2)}" stroke-width=".3"`) + (k > .25 ? `<path d="M${pr(bw, yc - dy, zc - dz)} L${pr(W - bw, yc - dy, zc - dz)}" stroke="${cvTone(mc, .1)}" stroke-width=".7"/>` : "");
    shade += poly(q.map(([x, , z]) => [x - 7, -HP, z]), "#000", `opacity=".2"`);
  }
  const halo = (x0, x1, z0, z1, y) => `<polygon points="${[[x0, y, z0], [x1, y, z1], [x1, y - 16, z1], [x0, y - 16, z0]].map((q) => pr(...q)).join(" ")}" fill="url(#${lh})"/>`;
  const glow = (x0, z0, x1, z1, y) => `<path d="M${pr(x0, y - .4, z0)} L${pr(x1, y - .4, z1)}" stroke="${lc}" stroke-width="4" stroke-linecap="round" opacity=".75" filter="url(#${hb})"/>`;
  const on = !!c.light;
  return `<defs>${ntV(wl, "#ece4d6", "#ddd2bf")}${ntV(gr, "#c9c2b6", "#a99f90")}${ntV(sk, "#d7ebf8", "#a9cfe9")}${ntV(fa, cvTone(mc, .18), mc)}${ntV(sd, cvTone(mc, .08), cvTone(mc, -.15))}${ntV(tp, cvTone(mc, .5), cvTone(mc, .36))}${cvBlur(bl, 1.2)}${cvBlur(hb, 2.4)}
<radialGradient id="${lp}"><stop offset="0" stop-color="${lc}" stop-opacity=".75"/><stop offset="1" stop-color="${lc}" stop-opacity="0"/></radialGradient>
<linearGradient id="${lh}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lc}" stop-opacity=".55"/><stop offset="1" stop-color="${lc}" stop-opacity="0"/></linearGradient></defs>
${c.wall === false ? "" : `<rect x="-6" y="-10" width="132" height="135" fill="url(#${sk})"/>
<rect x="18" y="-10" width="108" height="${cvF(GY + 10)}" fill="url(#${wl})"/>
<rect x="48" y="${cvF(GY - 38)}" width="30" height="38" fill="#5f5a52"/><rect x="50" y="${cvF(GY - 36)}" width="26" height="36" fill="url(#${sk})"/><rect x="62.4" y="${cvF(GY - 36)}" width="1.2" height="36" fill="#f2f2f2"/>
<polygon points="-6 ${cvF(GY)} 126 ${cvF(GY)} 126 125 -6 125" fill="url(#${gr})"/>
<path d="M18 ${cvF(GY)} H126" stroke="#000" stroke-opacity=".18" stroke-width=".6"/>
${[GY + 9, GY + 21, GY + 36].map((y) => `<path d="M-6 ${cvF(y)} H126" stroke="#000" stroke-opacity=".05"/>`).join("")}`}
<g filter="url(#${bl})">${shade}</g>
${on ? `<ellipse cx="${cvF(ox + W / 2 + D / 2 * zx)}" cy="${cvF(oy + HP + D / 2 * zy + 2)}" rx="50" ry="13" fill="url(#${lp})"/>` : ""}
${post(0, D - bw)}${post(W - bw, D - bw)}
${on ? halo(bw, W - bw, D - bw, D - bw, -BH) + halo(bw, bw, bw, D - bw, -bh) + halo(0, W, 0, 0, -BH) : ""}
${box(0, W, -BH, 0, D - bw, D)}
${box(0, bw, -bh, 0, bw, D - bw, "tr")}
${on ? glow(bw, D - bw, W - bw, D - bw, -BH) + glow(bw, bw, bw, D - bw, -bh) : ""}
${louv}
${box(W - bw, W, -bh, 0, bw, D - bw, "tr")}
${box(0, W, -BH, 0, 0, bw)}
${on ? glow(bw, 0, W - bw, 0, -BH) : ""}
${post(0, 0)}${post(W - bw, 0)}
${c.moving ? `<g class="cv-arrow" transform="translate(108 4)"><circle r="7" fill="#1e88e5"/><path d="M-3.6 0 a3.6 3.6 0 1 1 1 2.6" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><path d="M-3.6 3 L-2.6 2.6 L-2.2 3.8" fill="none" stroke="#fff" stroke-width="1.2"/></g>` : ""}`;
}
// A terrace awning: its cassette on the wall, the fabric (striped or plain)
// unrolled to the position on its folding arms, the valance hanging from the
// front bar, its shade on the terrace.
function ntCovAwning(c) {
  const wl = ntId(), gr = ntId(), cs = ntId(), sh = ntId(), bl = ntId();
  const dir = c.moving === "opening" ? "down" : c.moving === "closing" ? "up" : "";
  const e = Math.max(0, Math.min(1, c.p / 100)), cA = c.fabric || "#3f6f8f", cB = c.stripes === false ? cvTone(cA, .06) : "#eef0f1", fc = c.color || "#eef0f2";
  const top = 24, x0 = 18, x1 = 102, fy = top + 2 + 50 * e, spread = 9 * e, fx0 = x0 - spread, fx1 = x1 + spread, n = 8;
  let stripes = "";
  for (let i = 0; i < n; i++) {
    const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n, a2 = fx0 + (fx1 - fx0) * i / n, b2 = fx0 + (fx1 - fx0) * (i + 1) / n;
    stripes += `<polygon points="${cvF(a)} ${top + 2} ${cvF(b)} ${top + 2} ${cvF(b2)} ${cvF(fy)} ${cvF(a2)} ${cvF(fy)}" fill="${i % 2 ? cB : cA}"/>`;
  }
  const scal = []; for (let i = 0; i < n * 2; i++) { const xa = fx0 + (fx1 - fx0) * i / (n * 2), xb = fx0 + (fx1 - fx0) * (i + 1) / (n * 2); scal.push(`<path d="M${cvF(xa)} ${cvF(fy + 1.8)} V${cvF(fy + 6)} Q${cvF((xa + xb) / 2)} ${cvF(fy + 8.6)} ${cvF(xb)} ${cvF(fy + 6)} V${cvF(fy + 1.8)} Z" fill="${Math.floor(i / 2) % 2 ? cB : cA}" stroke="#000" stroke-opacity=".12" stroke-width=".3"/>`); }
  const arm = (wx, fx) => { const ex = wx + (fx - wx) * .5 + (wx < 60 ? 10 : -10) * (1 - e), ey = top + 6 + (fy - top - 6) * .55; return `<path d="M${wx} ${top + 6} L${cvF(ex)} ${cvF(ey)} L${cvF(fx)} ${cvF(fy)}" fill="none" stroke="#7b8288" stroke-width="1.6" stroke-linejoin="round"/><circle cx="${cvF(ex)}" cy="${cvF(ey)}" r="1.3" fill="#5d646b"/>`; };
  return `<defs>${ntV(wl, "#ece4d6", "#d6cab5")}${ntV(gr, "#c9c2b6", "#a99f90")}${ntV(cs, cvTone(fc, .2), cvTone(fc, -.28))}<linearGradient id="${sh}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>${cvBlur(bl, 2.2)}</defs>
${c.wall === false ? "" : `<rect x="-6" y="-10" width="132" height="135" fill="url(#${wl})"/>
<rect x="30" y="34" width="60" height="58" fill="#5f5a52"/><rect x="32" y="36" width="56" height="56" fill="#cfe4f3"/><rect x="59.4" y="36" width="1.2" height="56" fill="#f2f2f2"/>
<polygon points="-6 92 126 92 126 125 -6 125" fill="url(#${gr})"/>`}
${e > .02 ? `<polygon points="${cvF(x0)} 92 ${cvF(x1)} 92 ${cvF(fx1 + 4)} ${cvF(Math.min(124, 92 + 34 * e))} ${cvF(fx0 - 4)} ${cvF(Math.min(124, 92 + 34 * e))}" fill="#000" opacity=".16" filter="url(#${bl})"/>
${arm(x0 + 6, fx0 + 6)}${arm(x1 - 6, fx1 - 6)}<g${dir ? ` class="cv-sway"` : ""}>${stripes}<polygon points="${x0} ${top + 2} ${x1} ${top + 2} ${cvF(fx1)} ${cvF(fy)} ${cvF(fx0)} ${cvF(fy)}" fill="url(#${sh})" opacity=".5"/></g>
<rect x="${cvF(fx0 - 1)}" y="${cvF(fy - .4)}" width="${cvF(fx1 - fx0 + 2)}" height="2.4" rx="1" fill="#8f969c"/>${scal.join("")}` : ""}
<rect x="${x0 - 3}" y="${top - 7}" width="${x1 - x0 + 6}" height="10" rx="4" fill="url(#${cs})" stroke="${cvTone(fc, -.35)}" stroke-width=".4"/>
<path d="M${x0 - 1} ${top - 4.6} H${x1 + 1}" stroke="#fff" stroke-opacity=".8" stroke-width=".9"/>
${cvArrow(dir, 108, 4)}`;
}
// A finger bot (HACF #163): the small box stuck beside a button it cannot
// otherwise reach, its arm swinging down onto it. The Tuya Fingerbot Plus
// (Adaprox, MOES, Zemismart...) with its touch pad on top, SwitchBot's Bot with
// its lever and its own button, and the first, slimmer Fingerbot. Its arm
// presses, or stays down in switch mode; its USB-C lead while it charges.
const FB_BODY = { white: ["#ffffff", "#e3e6e9", "#c3c8cd"], black: ["#45494e", "#24272a", "#16181a"] };
function ntFingerbot(c) {
  const g = ntId(), sd = ntId(), bl = ntId(), pl = ntId(), rk = ntId(), cb = ntId();
  const lay = c.layout || "plus", pal = FB_BODY[c.body] || FB_BODY.white, dark = c.body === "black";
  // The wall plate it is stuck on, the rocker it presses below it.
  const P = { x: 14, y: 26, w: 92, h: 96 }, R = { x: 34, y: 78, w: 52, h: 38 };
  // Body and arm, per model: the Plus a rounded box, the Bot a squarer one,
  // the first Fingerbot a slim one; the pivot where the arm leaves the body.
  const B = lay === "switchbot" ? { x: 33, y: 4, w: 54, h: 50, r: 8 } : lay === "classic" ? { x: 31, y: 22, w: 58, h: 32, r: 6 } : { x: 27, y: 10, w: 66, h: 44, r: 12 };
  const px = B.x + 9, py = B.y + B.h - 4, len = 40, down = c.unav ? 0 : 44;
  const armCls = c.pressing ? ` class="fb-tap"` : "";
  const armFill = dark ? "#2b2e32" : "#f6f7f8", armEdge = dark ? "#121314" : "#b9bfc5";
  const tip = lay === "switchbot"
    ? `<rect x="${px + len - 8}" y="${py - 4}" width="11" height="8" rx="4" fill="${dark ? "#1b1c1e" : "#dfe3e6"}" stroke="${armEdge}" stroke-width=".5"/>`
    : `<rect x="${px + len - 5}" y="${py - 4.2}" width="8" height="8.4" rx="2.4" fill="#50545a"/><rect x="${px + len - 4.2}" y="${py - 3.4}" width="2.2" height="6.8" rx="1.1" fill="#7b8086"/>`;
  const arm = `<g${armCls} style="transform-origin:${px}px ${py}px${c.held ? `;transform:rotate(${down}deg)` : ""}">
<rect x="${px - 3.5}" y="${py - 3.5}" width="${len}" height="7" rx="3.5" fill="${armFill}" stroke="${armEdge}" stroke-width=".6"/>${tip}
<circle cx="${px}" cy="${py}" r="4.2" fill="${dark ? "#1d1f22" : "#e7eaed"}" stroke="${armEdge}" stroke-width=".6"/><circle cx="${px}" cy="${py}" r="1.4" fill="${armEdge}"/></g>`;
  // The plate and its rocker, the top half going down under the finger.
  const plate = `<rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" rx="9" fill="#000" opacity=".16" filter="url(#${bl})" transform="translate(2.5 3.5)"/>
<rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" rx="9" fill="url(#${pl})" stroke="#cdd2d6" stroke-width=".6"/>
<rect x="${R.x}" y="${R.y}" width="${R.w}" height="${R.h}" rx="5" fill="url(#${rk})" stroke="#c2c7cc" stroke-width=".6"/>
<path d="M${R.x + 1} ${R.y + R.h / 2} H${R.x + R.w - 1}" stroke="#d1d6da" stroke-width=".8"/>
${c.held ? `<rect x="${R.x + .5}" y="${R.y + .5}" width="${R.w - 1}" height="${R.h / 2}" rx="4.5" fill="#000" opacity=".09"/>` : ""}
${c.pressing ? `<rect class="fb-hit" x="${R.x + .5}" y="${R.y + .5}" width="${R.w - 1}" height="${R.h / 2}" rx="4.5" fill="#000" opacity="0"/>` : ""}`;
  // The light: blue as it presses, red flashing when its battery runs low,
  // green on charge.
  const led = c.unav ? "" : c.pressing || c.held ? "#2196f3" : c.low ? "#e53935" : c.charging ? "#43a047" : "";
  const ledX = B.x + B.w - 11, ledY = B.y + 10;
  const ledEl = led ? `<circle${c.low && !c.pressing ? ` class="fb-blink"` : ""} cx="${ledX}" cy="${ledY}" r="1.8" fill="${led}"/><circle cx="${ledX}" cy="${ledY}" r="4" fill="${led}" opacity=".25"/>`
    : `<circle cx="${ledX}" cy="${ledY}" r="1.4" fill="${dark ? "#55595e" : "#cfd4d8"}"/>`;
  // The model's own marks: the Plus's touch pad and its ring on top, the
  // Bot's round button and name, a seam on the first one.
  const marks = lay === "switchbot"
    ? `<circle cx="${B.x + 15}" cy="${B.y + 15}" r="6" fill="${pal[1]}" stroke="${pal[2]}" stroke-width=".7"/><circle cx="${B.x + 15}" cy="${B.y + 15}" r="3.2" fill="none" stroke="${pal[2]}" stroke-width=".5"/>
<text x="${B.x + B.w / 2}" y="${B.y + B.h - 15}" font-size="5" text-anchor="middle" fill="${dark ? "#8b9096" : "#9aa1a8"}" ${NT_FONT}>SwitchBot</text>`
    : lay === "plus"
      ? `<ellipse cx="${B.x + B.w / 2 + 1.5}" cy="${B.y - 1.6}" rx="12" ry="2.4" fill="${dark ? "#2f3236" : "#f3f5f7"}" stroke="${c.touch ? "#29b6f6" : pal[2]}" stroke-width="${c.touch ? 1 : .5}"/>`
      : `<path d="M${B.x + 5} ${B.y + B.h * .5} H${B.x + B.w - 5}" stroke="${pal[2]}" stroke-width=".5"/>`;
  // The lead from its USB-C port while it charges, and its bolt.
  const ly = B.y + B.h * .5;
  const lead = c.charging || c.plugged ? `<path d="M${B.x + B.w + 5} ${ly} C${B.x + B.w + 16} ${ly} 116 30 117 -10" fill="none" stroke="#3a3d41" stroke-width="2.4" stroke-linecap="round"/>
<rect x="${B.x + B.w}" y="${ly - 2.6}" width="6.5" height="5.2" rx="1.5" fill="#5d6166"/>
${c.charging ? `<path class="fb-bolt" d="M106 16 l-6 9.5 h5 l-2.5 8.5 l7.5 -11 h-5 l2.5 -7z" fill="#fbc02d" stroke="#f57f17" stroke-width=".5"/>` : ""}` : "";
  // Its battery, a small gauge in the corner.
  const gauge = c.battery === null || c.battery === undefined || c.unav ? "" : `<g transform="translate(2 -6)"><rect width="16" height="8" rx="1.6" fill="none" stroke="${c.low ? "#e53935" : "#8d9399"}" stroke-width=".9"/><rect x="16.3" y="2.5" width="1.7" height="3" rx=".5" fill="${c.low ? "#e53935" : "#8d9399"}"/>
<rect x="1.3" y="1.3" width="${cvF(13.4 * Math.max(0, Math.min(1, c.battery / 100)))}" height="5.4" rx=".9" fill="${c.low ? "#e53935" : c.charging ? "#43a047" : "#8d9399"}"/></g>`;
  return `<defs>${ntV(g, pal[0], pal[1])}${ntV(sd, pal[1], pal[2])}${cvBlur(bl, 2.4)}${ntV(pl, "#ffffff", "#eceff1")}${ntV(rk, "#ffffff", "#e7eaed")}${cvBlur(cb, 1.8)}</defs>
${plate}
<rect x="${B.x + 2}" y="${B.y + 5}" width="${B.w}" height="${B.h}" rx="${B.r}" fill="#000" opacity=".24" filter="url(#${cb})"/>
<rect x="${B.x + 3.5}" y="${B.y - 3.5}" width="${B.w}" height="${B.h}" rx="${B.r}" fill="url(#${sd})"/>
<rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" rx="${B.r}" fill="url(#${g})" stroke="${pal[2]}" stroke-width=".6"/>
<path d="M${B.x + B.r} ${B.y + 1.3} H${B.x + B.w - B.r}" stroke="#fff" stroke-opacity="${dark ? .18 : .9}" stroke-width="1"/>
${marks}${ledEl}${arm}${lead}${gauge}`;
}
// A motorised shut-off valve (#123), after Aqara's Valve Controller T1 and the
// Tuya capsule sold under many names (Moes, Zemismart...): the motor sits on
// a quarter-turn ball valve and turns its handle. Open, the handle lies along
// the pipe and the water runs through; closed, it points across and the water
// stops at the valve. A leak sensor going off drips from the far joint.
const VALVE_HANDLES = { red: ["#e53935", "#b71c1c"], blue: ["#4a78d6", "#2a4f9e"], yellow: ["#f6c21c", "#c99300"], black: ["#3a3f44", "#1c1f22"] };
// The pipe in its fluid's colour as a house shows it: water blue, as its PE
// pipe (EN 12201) and cold water PEX are, gas yellow, as its PE pipe
// (EN 1555) and its marking are. (Industrial marking, NF X08-100 or DIN 2403,
// paints water green and keeps blue for air.) Arrows give the way it flows,
// and run downstream only while the valve is open.
function vlvPipe(c, g) {
  const wet = c.open && !c.unav;
  const arrows = (x0, x1, run) => { let o = ""; for (let x = x0; x <= x1 - 6; x += 12) o += `<path d="M${x} 95.6 l4.4 2.4 l-4.4 2.4" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${c.unav ? 0 : .95}"/>`; return run ? `<g class="vlv-arrows">${o}</g>` : o; };
  return `<rect x="0" y="92.5" width="120" height="11" fill="url(#${g.pipe})"/><path d="M0 94.2 H120" stroke="#fff" stroke-width=".9" opacity=".35"/>
<g clip-path="url(#${g.clipL})">${arrows(-8, 40, wet)}</g>${wet ? `<g clip-path="url(#${g.clipR})">${arrows(76, 124, true)}</g>` : ""}
<path d="M38 89 h8 l1.5 3 v12 l-1.5 3 h-8 l-1.5 -3 v-12 z" fill="url(#${g.brass})" stroke="#7a5c15" stroke-width=".5"/>
<path d="M74 89 h8 l1.5 3 v12 l-1.5 3 h-8 l-1.5 -3 v-12 z" fill="url(#${g.brass})" stroke="#7a5c15" stroke-width=".5"/>
<rect x="45" y="88" width="30" height="20" rx="8" fill="url(#${g.brass})" stroke="#7a5c15" stroke-width=".55"/>
<path d="M49 91.5 Q60 89 71 91.5" stroke="#fff3c4" stroke-width="1.2" fill="none" opacity=".7" stroke-linecap="round"/>
<rect x="57" y="81" width="6" height="8" fill="url(#${g.steel})" stroke="#6d767e" stroke-width=".4"/>`;
}
// A bar turning about the valve's stem in the horizontal plane, seen from a
// little above: along the pipe at 0 degrees, pointing at the viewer at 90.
// Its top, its near side and its end, each a quad, so their shapes morph.
const VLV_STEM = [60, 80];
function vlvBar(deg, a0, a1, d, h, dy) {
  // Cabinet projection: the depth runs down to the left.
  const t = deg * Math.PI / 180, cs = Math.cos(t), sn = Math.sin(t), zx = -.42, zy = .34;
  const at = (a, b, up) => { const x = a * cs - b * sn, z = a * sn + b * cs; return `${(VLV_STEM[0] + x + zx * z).toFixed(2)} ${(VLV_STEM[1] + dy + up + zy * z).toFixed(2)}`; };
  const quad = (pts) => `M${pts.join(" L")} Z`;
  return {
    back: quad([at(a0, -d / 2, 0), at(a1, -d / 2, 0), at(a1, -d / 2, h), at(a0, -d / 2, h)]),
    side: quad([at(a0, d / 2, 0), at(a1, d / 2, 0), at(a1, d / 2, h), at(a0, d / 2, h)]),
    end: quad([at(a1, -d / 2, 0), at(a1, d / 2, 0), at(a1, d / 2, h), at(a1, -d / 2, h)]),
    top: quad([at(a0, -d / 2, 0), at(a1, -d / 2, 0), at(a1, d / 2, 0), at(a0, d / 2, 0)]),
  };
}
// The handle, and the motor's fork riding on it. Turning, each face morphs
// through the quarter turn: a loop while the valve says opening or closing,
// once from the moment a switch changed, so a redraw carries on where it was.
function vlvLever(c, g, fork) {
  const [a, b] = VALVE_HANDLES[c.handle] || VALVE_HANDLES.red;
  const parts = [[-3, 6, 4.4, 4, 0, "url(#" + g.steel + ")", "#8d969e", "#6d767e"], [6, 38, 6, 5, 0, a, b, b], ...(fork ? [fork] : [])];
  const anim = c.moving ? { from: c.moving === "opening" ? 90 : 0, to: c.moving === "opening" ? 0 : 90, loop: true, at: 0 }
    : c.swing ? { from: c.open ? 90 : 0, to: c.open ? 0 : 90, loop: false, at: c.swing / 1000 } : null;
  const still = c.open ? 0 : 90;
  const steps = anim ? (anim.loop ? [0, 0, .1, .25, .4, .55, .7, .85, 1, 1] : [0, .1, .25, .4, .55, .7, .85, 1]).map((f) => anim.from + (anim.to - anim.from) * f) : null;
  const face = (p, key, fill, stroke) => {
    const d0 = vlvBar(anim ? anim.to : still, p[0], p[1], p[2], p[3], p[4])[key];
    const sm = anim ? `<animate attributeName="d" dur="${anim.loop ? 2.8 : 2.5}s" ${anim.loop ? 'repeatCount="indefinite"' : `begin="0s" fill="freeze" data-swing="${anim.at.toFixed(2)}"`} values="${steps.map((x) => vlvBar(x, p[0], p[1], p[2], p[3], p[4])[key]).join(";")}"/>` : "";
    return `<path d="${anim ? vlvBar(anim.from, p[0], p[1], p[2], p[3], p[4])[key] : d0}" fill="${fill}" stroke="${stroke}" stroke-width=".5" stroke-linejoin="round">${sm}</path>`;
  };
  return parts.map((p) => face(p, "back", p[6], p[7]) + face(p, "side", p[6], p[7]) + face(p, "end", p[7], p[7]) + face(p, "top", p[5], p[7])).join("")
    + `<circle cx="60" cy="80" r="2.2" fill="#c3c9ce" stroke="#6d767e" stroke-width=".4"/>`;
}
function vlvLed(c, x, y, r = 1.4) {
  const col = c.unav ? "#cfd6dc" : c.leak ? "#e53935" : c.moving ? "#29b6f6" : c.low ? "#ffa000" : c.open ? "#43a047" : "#e53935";
  return `<circle class="${c.moving || c.leak ? "nta-blinkfast" : c.low ? "nta-blink" : ""}" cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
}
function vlvLeak(c) {
  if (!c.leak || c.unav) return "";
  // Water seeps from under the joint past the valve and drips into a pool.
  const drop = (x, cls) => `<path class="vlv-drip ${cls}" d="M${x} 107.4 q-1.7 3 0 4.4 q1.7 -1.4 0 -4.4 z" fill="#4fc3f7"/>`;
  return `<path d="M76 106.6 q2 1.6 4 0 q2 1.6 4 0" stroke="#4fc3f7" stroke-width="1.1" fill="none" opacity=".85"/>
<ellipse cx="80" cy="119" rx="16" ry="2.6" fill="#4fc3f7" opacity=".45"/>${drop(78.5, "")}${drop(82, "ntd2")}
<ellipse class="vlv-splash" cx="79.5" cy="118.6" rx="4" ry="1.2" fill="none" stroke="#4fc3f7" stroke-width=".6"/>`;
}
const VALVE_FLUID_PIPES = { water: ["#8cc4f2", "#2f7fd0", "#1d528c"], gas: ["#ffd76a", "#efa908", "#b87a00"] };
function vlvDefs(c) {
  const g = { pipe: ntId(), brass: ntId(), steel: ntId(), body: ntId(), clipL: ntId(), clipR: ntId() };
  const [p0, p1, p2] = VALVE_FLUID_PIPES[c.fluid] || VALVE_FLUID_PIPES.water;
  return { g, defs: `<defs><linearGradient id="${g.pipe}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p0}"/><stop offset=".45" stop-color="${p1}"/><stop offset="1" stop-color="${p2}"/></linearGradient>
<clipPath id="${g.clipL}"><rect x="0" y="90" width="37" height="16"/></clipPath><clipPath id="${g.clipR}"><rect x="83" y="90" width="37" height="16"/></clipPath>
<linearGradient id="${g.brass}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd37c"/><stop offset=".5" stop-color="#b8922f"/><stop offset="1" stop-color="#7f6017"/></linearGradient>
<linearGradient id="${g.steel}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d969e"/><stop offset=".5" stop-color="#e6eaed"/><stop offset="1" stop-color="#8d969e"/></linearGradient>
<linearGradient id="${g.body}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f0f2f4"/><stop offset="1" stop-color="#d6dbe0"/></linearGradient></defs>` };
}
// Aqara Valve Controller T1: a square-topped box with a rounded bottom, a
// shield on its face with the brand, two buttons and the PUSH tab under it,
// held on the pipe by a steel bracket beside the valve.
function ntValveAqara(c) {
  const { g, defs } = vlvDefs(c);
  return `${defs}${vlvPipe(c, g)}
<path d="M30 70 h6 v22 h-6 z" fill="url(#${g.steel})" stroke="#6d767e" stroke-width=".4"/><rect x="27" y="88.5" width="12" height="19" rx="2" fill="none" stroke="#8d969e" stroke-width="2.2"/>
<circle cx="33" cy="87.4" r="1.6" fill="#c3c9ce" stroke="#6d767e" stroke-width=".4"/><circle cx="33" cy="108.6" r="1.6" fill="#c3c9ce" stroke="#6d767e" stroke-width=".4"/>
<rect x="57" y="74" width="6" height="6" fill="url(#${g.steel})" stroke="#6d767e" stroke-width=".4"/>
${vlvLever(c, g, [3, 16, 9, 3, -3, "#d4d9dd", "#9aa2a9", "#7d858c"])}
<ellipse cx="60" cy="76.5" rx="27" ry="2.4" fill="#000" opacity=".12"/>
<path d="M34 14 H86 Q92 14 92 20 V54 Q92 76 70 76 H50 Q28 76 28 54 V20 Q28 14 34 14 Z" fill="url(#${g.body})" stroke="#c4cbd1" stroke-width=".7"/>
<path d="M33 16.5 H87" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".9"/><path d="M89.5 20 V54 Q89.5 72 70 73.5" stroke="#cfd5da" stroke-width="1.2" fill="none" opacity=".8"/>
<path d="M60 25 L77 30.5 L75.5 54 Q60 65 44.5 54 L43 30.5 Z" fill="#f3f5f7" stroke="#e0e5e9" stroke-width=".7"/>
<text x="60" y="36.5" font-size="5.4" font-weight="500" text-anchor="middle" fill="#a9b2ba" ${NT_FONT}>Aqara</text>
<text x="60" y="41" font-size="2.3" text-anchor="middle" fill="#bcc4cb" ${NT_FONT}>Valve Controller T1</text>
<circle cx="53" cy="50" r="3.1" fill="#fff" stroke="#cdd4da" stroke-width=".6"/><path d="M53 48.2 v1.6 M51.6 49 a2 2 0 1 0 2.8 0" stroke="#b5bec6" stroke-width=".55" fill="none" stroke-linecap="round"/>
<circle cx="67" cy="50" r="3.1" fill="#fff" stroke="#cdd4da" stroke-width=".6"/><path d="M65.9 51.1 l2.2 -2.2 m-.6 -.5 l1 1" stroke="#b5bec6" stroke-width=".6" stroke-linecap="round"/>
${vlvLed(c, 60, 45.5, 1.1)}
${c.moving ? `<path class="nta-spin" d="M60 41.6 a3.9 3.9 0 1 1 -3.4 2" stroke="#29b6f6" stroke-width=".7" fill="none" stroke-linecap="round"/>` : ""}
<rect x="50" y="66" width="20" height="7.4" rx="1.6" fill="#cfd4d9" stroke="#aeb5bb" stroke-width=".5"/>
<text x="60" y="71.6" font-size="4.6" font-weight="700" text-anchor="middle" fill="#8b939a" ${NT_FONT}>PUSH</text>
${vlvLeak(c)}`;
}
// The Tuya capsule: a white pill on the pipe, a blue PUSH strap round its
// middle, a collar round the pipe and an arm reaching down to the handle.
function ntValveTuya(c) {
  const { g, defs } = vlvDefs(c);
  return `${defs}${vlvPipe(c, g)}
<path d="M34 64 h9 v22 h-9 z" fill="url(#${g.body})" stroke="#c4cbd1" stroke-width=".6"/><circle cx="38.5" cy="98" r="8.4" fill="none" stroke="#e9ecef" stroke-width="3.4"/><circle cx="38.5" cy="98" r="8.4" fill="none" stroke="#c4cbd1" stroke-width=".5"/>
<circle cx="38.5" cy="108.6" r="1.8" fill="#c3c9ce" stroke="#6d767e" stroke-width=".4"/>
<rect x="56.5" y="64" width="7" height="16" fill="url(#${g.body})" stroke="#c4cbd1" stroke-width=".6"/>
${vlvLever(c, g, [2, 36, 9, 3.4, -3.6, "#ffffff", "#dfe3e7", "#b9c1c8"])}
<ellipse cx="60" cy="68" rx="38" ry="2.6" fill="#000" opacity=".1"/>
<rect x="18" y="30" width="84" height="36" rx="18" fill="url(#${g.body})" stroke="#c4cbd1" stroke-width=".7"/>
<path d="M30 34 H90" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
<rect x="53" y="27.5" width="14" height="41" rx="2.4" fill="#3b6fd1" stroke="#26509f" stroke-width=".6"/>
<text x="60" y="41.5" font-size="4.4" font-weight="700" text-anchor="middle" fill="#fff" transform="rotate(90 60 41.5)" ${NT_FONT}>PUSH</text>
<circle cx="60" cy="56" r="2.6" fill="#fff" stroke="#26509f" stroke-width=".5"/>${vlvLed(c, 60, 56, 1.1)}
${c.moving ? `<path class="nta-spin" d="M60 51.6 a4.4 4.4 0 1 1 -3.8 2.2" stroke="#fff" stroke-width=".7" fill="none" stroke-linecap="round"/>` : ""}
${vlvLeak(c)}`;
}
// A wall-mounted drying rack with a contact sensor on it (#124): a box whose
// front drops down onto its rods, a shelf whose accordion arms pull out, or a
// wooden frame that tilts away from the wall. Unfolded, laundry hangs on it.
function rkShirt(x, y, col, dk) {
  return `<path d="M${x} ${y} l-2.6 2.2 h5.2 z" fill="none" stroke="#9aa2a9" stroke-width=".6"/><path d="M${x - 7} ${y + 4} l4 -1.6 q3 2 6 0 l4 1.6 l2.6 7 l-3.4 1.2 l-1 -2.6 v17 h-10.4 v-17 l-1 2.6 l-3.4 -1.2 z" fill="${col}" stroke="${dk}" stroke-width=".5"/><path d="M${x} ${y + 3} v22" stroke="${dk}" stroke-width=".4" opacity=".6"/>`;
}
function rkTowel(x, y, w, h, col, dk) {
  return `<path d="M${x} ${y} h${w} l1 ${h} h-${w + 2} z" fill="${col}" stroke="${dk}" stroke-width=".5"/>${[.25, .5, .75].map((k) => `<path d="M${(x + w * k).toFixed(1)} ${y + 1} v${h - 2}" stroke="${dk}" stroke-width=".35" opacity=".5"/>`).join("")}<path d="M${x - .6} ${y + h - 4} h${w + 1.6}" stroke="#fff" stroke-width="1" opacity=".5"/>`;
}
function rkSensor(c, x, y) {
  return `<rect x="${x}" y="${y}" width="5" height="9" rx="1.2" fill="#fff" stroke="#aeb8c1" stroke-width=".5"/><circle class="${c.open ? "nta-blinkfast" : ""}" cx="${x + 2.5}" cy="${y + 2}" r=".7" fill="${c.unav ? "#cfd6dc" : c.low ? "#ffa000" : c.open ? "#29b6f6" : "#cfd6dc"}"/>`;
}
// A rack folds and unfolds once after its sensor changed (c.trans = the
// seconds since), as the valve's quarter turn does: SMIL, begun at 0 and
// moved on by the card to the time gone by.
const RACK_TRANS_S = 1.6;
function rkAnim(c, attr, closed, open, extra = "") {
  if (!c.trans) return "";
  const v = c.open ? `${closed};${open}` : `${open};${closed}`;
  return `<animate attributeName="${attr}" dur="${RACK_TRANS_S}s" begin="0s" fill="freeze" data-swing="${c.trans.toFixed(2)}" values="${v}" ${extra}/>`;
}
// A height scale about a line, animated: the group's own transform, from one to the other.
function rkScale(c, cx, cy, closed, body) {
  const s1 = c.open ? 1 : closed;
  const anim = c.trans ? `<animateTransform attributeName="transform" type="scale" dur="${RACK_TRANS_S}s" begin="0s" fill="freeze" data-swing="${c.trans.toFixed(2)}" values="${c.open ? `1 ${closed};1 1` : `1 1;1 ${closed}`}"/>` : "";
  return `<g transform="translate(${cx} ${cy})"><g transform="scale(1 ${s1})">${anim}<g transform="translate(${-cx} ${-cy})">${body}</g></g></g>`;
}
// Laundry shows once unfolded, and goes first when it folds.
function rkLaundry(c, body) {
  if (!c.open && !c.trans) return "";
  const a = c.trans ? `<animate attributeName="opacity" dur="${RACK_TRANS_S}s" begin="0s" fill="freeze" data-swing="${c.trans.toFixed(2)}" values="${c.open ? "0;0;1" : "1;0;0"}" keyTimes="${c.open ? "0;.7;1" : "0;.3;1"}"/>` : "";
  return `<g opacity="${c.open ? 1 : 0}">${a}${body}</g>`;
}
// The rack's finish: white, wood or black. A box and an accordion come
// white, a frame in wood.
const RACK_PALETTES = {
  white: { a: "#ffffff", b: "#dde2e6", f0: "#f7f8f9", f1: "#e3e7ea", line: "#c4cbd1", rod: "#c9ced3", hi: "#ffffff", slat: "#d6dbe0", shelf: "#fbfcfd", rung: "#d3d8dd", w0: "#f6f7f8", w1: "#d7dce0", d0: "#fbfcfd", d1: "#c9ced3" },
  wood: { a: "#e9caa0", b: "#c79a66", f0: "#e3c08f", f1: "#c08f5b", line: "#9c6d40", rod: "#b88a58", hi: "#f6e2c4", slat: "#c9a171", shelf: "#e4c393", rung: "#c99f6d", w0: "#e6c49a", w1: "#c79a66", d0: "#d8b07e", d1: "#a9784a" },
  black: { a: "#4d5258", b: "#2a2e32", f0: "#444a50", f1: "#2a2e32", line: "#1b1e21", rod: "#5d636a", hi: "rgba(255,255,255,.25)", slat: "#3a3f44", shelf: "#3f444a", rung: "#4a5056", w0: "#50565c", w1: "#2c3035", d0: "#4a5056", d1: "#26292d" },
};
const rkPal = (c, def) => RACK_PALETTES[c.color] || RACK_PALETTES[def];
function ntRackBox(c) {
  const b = ntId(), f = ntId(), P = rkPal(c, "white");
  const defs = `<defs>${ntV(b, P.a, P.b)}${ntV(f, P.f0, P.f1)}</defs>`;
  // The housing stays; its front, hinged at the bottom, drops forward into the
  // shelf of rods, seen from a little above.
  const rods = [0, 1, 2, 3, 4].map((i) => { const t = (i + 1) / 6, y = 52 + t * 16, x0 = 12 - t * 6, x1 = 108 + t * 6; return `<path d="M${x0.toFixed(1)} ${y.toFixed(1)} H${x1.toFixed(1)}" stroke="${P.rod}" stroke-width="1.6" stroke-linecap="round"/><path d="M${x0.toFixed(1)} ${(y - .5).toFixed(1)} H${x1.toFixed(1)}" stroke="${P.hi}" stroke-width=".5"/>`; }).join("");
  const shelf = `<path d="M12 52 L6 70 H114 L108 52" fill="none" stroke="${P.line}" stroke-width="2.4" stroke-linejoin="round"/>${rods}<path d="M5 70 H115 V74 H5 Z" fill="url(#${f})" stroke="${P.line}" stroke-width=".6"/>`;
  const front = `<rect x="12" y="52" width="96" height="14" rx="2" fill="url(#${b})" stroke="${P.line}" stroke-width=".7"/><rect x="40" y="60" width="40" height="2.6" rx="1.3" fill="${P.slat}"/>`;
  return `${defs}<rect x="12" y="38" width="96" height="14" rx="2" fill="url(#${b})" stroke="${P.line}" stroke-width=".7"/><path d="M14 41 H106" stroke="${P.hi}" stroke-width="1.2" opacity=".9"/>
${c.open || c.trans ? rkScale(c, 60, 52, .02, shelf) : ""}
${!c.open || c.trans ? rkScale({ ...c, open: !c.open }, 60, 66, .02, front) : ""}
${!c.open ? `<ellipse cx="60" cy="69" rx="46" ry="2" fill="#000" opacity=".1"/>` : ""}
${rkLaundry(c, `${rkTowel(22, 67, 22, 28, "#e9dcc6", "#b8a587")}${rkShirt(62, 69, "#efe3c8", "#bba985")}${rkShirt(84, 69, "#f2e7d0", "#bba985")}`)}${rkSensor(c, 100, 42)}`;
}
function ntRackAccordion(c) {
  const b = ntId(), P = rkPal(c, "white");
  const defs = `<defs>${ntV(b, P.a, P.b)}</defs>`;
  const board = `<rect x="18" y="26" width="84" height="46" fill="url(#${b})" stroke="${P.line}" stroke-width=".6"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `<path d="M${22 + i * 7.6} 28 V70" stroke="${P.slat}" stroke-width=".6"/>`).join("")}
<rect x="14" y="20" width="92" height="6" rx="1" fill="${P.shelf}" stroke="${P.line}" stroke-width=".6"/><path d="M16 22 H104" stroke="${P.hi}" stroke-width="1" opacity=".9"/>
<path d="M18 26 l4 6 h-4 z M102 26 l-4 6 h4 z" fill="${P.f1}" stroke="${P.line}" stroke-width=".5"/>
<rect x="22" y="12" width="8" height="8" rx="1" fill="#e04a6d"/><rect x="33" y="10" width="7" height="10" rx="1.5" fill="#4b8de0"/><rect x="88" y="15" width="12" height="5" rx="1" fill="#9aa2a9"/>`;
  // The scissor arms pull out: each node moves out from the wall with the
  // same share of the way, so folding brings every rod back to it.
  const nodes = [0, 1, 2, 3, 4];
  const pt = (i, k, side) => { const dx = i * 4.2 * k, dy = i * 6.4 * k + 2 * (1 - k) * i * .4; return [side + dx, 44 + dy]; };
  const zigD = (x0, k, flip) => nodes.map((i) => { const [x, y] = pt(i, k, x0); return `${i ? "L" : "M"}${(x + ((i % 2 ? 3 : -3) * (flip ? -1 : 1)) * (.3 + .7 * k)).toFixed(2)} ${y.toFixed(2)}`; }).join(" ");
  const rodD = (i, k) => { const [x, y] = pt(i, k, 24); return `M${x.toFixed(2)} ${y.toFixed(2)} H${(x + 72).toFixed(2)}`; };
  const K = c.open ? 1 : 0.06;
  const morph = (fn) => (c.trans ? rkAnim(c, "d", fn(0.06), fn(1)) : "");
  const arms = [24, 96].map((x0) => [false, true].map((fl) => `<path d="${zigD(x0, K, fl)}" fill="none" stroke="${fl ? P.slat : P.line}" stroke-width="1.6" stroke-linejoin="round">${morph((k) => zigD(x0, k, fl))}</path>`).join("")).join("");
  const rods = nodes.map((i) => `<path d="${rodD(i, K)}" stroke="${P.rod}" stroke-width="1.7" stroke-linecap="round">${morph((k) => rodD(i, k))}</path>`).join("");
  return `${defs}${board}${arms}${rods}${rkLaundry(c, rkTowel(40, 70, 26, 34, "#8d9196", "#5f6368"))}${rkSensor(c, 98, 52)}`;
}
function ntRackFrame(c) {
  const w = ntId(), d = ntId(), P = rkPal(c, "wood");
  const defs = `<defs>${ntV(w, P.w0, P.w1)}${ntV(d, P.d0, P.d1)}</defs>`;
  const outer = `<rect x="18" y="8" width="84" height="104" rx="1.5" fill="none" stroke="url(#${w})" stroke-width="5"/><path d="M60 10 V110" stroke="url(#${w})" stroke-width="3.6"/>`;
  const rungD = (i, x0, x1, y0, y1, xt0, xt1) => { const k = (i + .5) / 7, y = y0 + (y1 - y0) * k; const a = x0 + (xt0 - x0) * (1 - k), b = x1 + (xt1 - x1) * (1 - k); return `M${a.toFixed(1)} ${y.toFixed(1)} L${b.toFixed(1)} ${y.toFixed(1)}`; };
  const left = `<rect x="22" y="12" width="36" height="96" fill="none" stroke="url(#${d})" stroke-width="3.4"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="${rungD(i, 24, 56, 12, 108, 24, 56)}" stroke="${P.rung}" stroke-width="1.8"/>`).join("")}`;
  // The right leaf tilts out from its foot: its top comes forward, wider.
  const leafD = (k) => `M62 108 L98 108 L${(98 + 12 * k).toFixed(1)} ${(12 + 6 * k).toFixed(1)} L${(62 - 8 * k).toFixed(1)} ${(12 + 6 * k).toFixed(1)} Z`;
  const rungK = (i, k) => rungD(i, 62, 98, 12 + 6 * k, 108, 62 - 8 * k, 98 + 12 * k);
  const K = c.open ? 1 : 0;
  const morph = (fn) => (c.trans ? rkAnim(c, "d", fn(0), fn(1)) : "");
  const shade = `<path d="${leafD(K)}" fill="rgba(0,0,0,${c.open ? .06 : 0})">${c.trans ? rkAnim(c, "fill", "rgba(0,0,0,0)", "rgba(0,0,0,.06)") : ""}</path>`;
  const leaf = `${shade}<path d="${leafD(K)}" fill="none" stroke="url(#${d})" stroke-width="3.6" stroke-linejoin="round">${morph(leafD)}</path>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="${rungK(i, K)}" stroke="${P.rung}" stroke-width="1.8">${morph((k) => rungK(i, k))}</path>`).join("")}`;
  return `${defs}${outer}${left}${leaf}${rkLaundry(c, `${rkTowel(68, 30, 22, 40, "#f1f3f5", "#b9c0c6")}<path d="M70 34 H88" stroke="#9fb3c8" stroke-width="1.2" opacity=".7"/><path d="M70 62 H88" stroke="#9fb3c8" stroke-width="1.2" opacity=".7"/>`)}${rkSensor(c, 96, 102)}`;
}
// A kitchen robot read from its plug (HACF #170), after Vorwerk's Thermomix:
// the TM31, its stainless bowl in a white base with a grey crescent of
// buttons, an LCD and a dial, and the TM6, a white egg with a touchscreen,
// a silver knob and green lights beside the bowl. Mixing, it hums; cooking,
// steam rises through the measuring cup.
function fpSteam(x, y) {
  return `<g class="nt-run">${[0, 1, 2].map((i) => `<path class="nta-steam ntd${i + 1}" d="M${x - 4 + i * 4} ${y} q-3 -5 0 -10 q3 -5 0 -10" fill="none" stroke="#cfd8dc" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`).join("")}</g>`;
}
function fpBowl(g, x0, x1, y0, y1, taper) {
  return `<path d="M${x0} ${y0} L${x1} ${y0} L${x1 - taper} ${y1} L${x0 + taper} ${y1} Z" fill="url(#${g})" stroke="#7d868f" stroke-width=".6"/>
<path d="M${x0 + 4} ${y0 + 3} L${x0 + taper + 3} ${y1 - 2}" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/><path d="M${x1 - 7} ${y0 + 3} L${x1 - taper - 5} ${y1 - 2}" stroke="#fff" stroke-width="1" opacity=".3" stroke-linecap="round"/>`;
}
// A screen digit has to read on a card, so the displays are drawn larger
// than on the real robot, and say one value at a time.
function fpReadout(c, ready) {
  // Read from its plug, the robot only knows the power it draws: that is
  // what its screen shows, never a time or a temperature it cannot know.
  if (c.unav || !(c.on || ready) || c.watts === null || c.watts === undefined) return "";
  return `${Math.round(c.watts)} W`;
}
function ntFoodTm31(c) {
  const b = ntId(), st = ntId(), lid = ntId(), pn = ntId();
  const lcd = fpReadout(c, c.ready);
  const lit = !!lcd;
  // The keys: an arc of small round buttons each side of the dial.
  const keys = (x0, dir) => [0, 1, 2, 3].map((i) => `<circle cx="${(x0 + dir * i * 3.4).toFixed(1)}" cy="${(102.5 + i * i * .3).toFixed(1)}" r="1.2" fill="#5a6168"/>`).join("") + [0, 1, 2].map((i) => `<circle cx="${(x0 + dir * (1.7 + i * 3.4)).toFixed(1)}" cy="${(107.2 + i * .5).toFixed(1)}" r="1.1" fill="#5a6168"/>`).join("");
  return `<defs>${ntV(b, "#ffffff", "#e2e5e8")}<linearGradient id="${st}" x1="0" x2="1"><stop offset="0" stop-color="#7f8891"/><stop offset=".32" stop-color="#f1f3f5"/><stop offset=".68" stop-color="#b3bbc2"/><stop offset="1" stop-color="#78818a"/></linearGradient>${ntV(lid, "#5b6168", "#383d42")}${ntV(pn, "#f4f5f6", "#d8dcdf")}</defs>
${ntShadow(60, 118, 46)}
<g class="${c.on && !c.heat ? "nta-vib" : ""}">
<path d="M22 113 L27 34 Q28 27 35 27 H85 Q92 27 93 34 L98 113 Q98 116 95 116 H25 Q22 116 22 113 Z" fill="url(#${b})" stroke="#c4c9ce" stroke-width=".7"/>
<path d="M22.4 112 L27 34 Q27.5 30 30 28.5 L31 116 H25 Q22.4 116 22.4 112 Z" fill="#4c5258"/><path d="M97.6 112 L93 34 Q92.5 30 90 28.5 L89 116 H95 Q97.6 116 97.6 112 Z" fill="#5d646b"/>
<path d="M33 31 H87" stroke="#fff" stroke-width="1.4" opacity=".9" stroke-linecap="round"/>
${fpBowl(st, 34, 86, 22, 62, 7)}
<path d="M54 26 Q50 42 55 60 H63 Q59 43 62 26 Z" fill="#41474d" stroke="#24282c" stroke-width=".5"/><path d="M56 30 Q54 43 57 56" stroke="#fff" stroke-width=".7" opacity=".3" fill="none"/>
<path d="M31 116 V64 Q60 50 89 64 V116 Z" fill="url(#${b})" stroke="#cfd3d7" stroke-width=".6"/>
<path d="M34 110 Q34 78 60 75 Q86 78 86 110 Q86 112.6 83.4 112.6 H36.6 Q34 112.6 34 110 Z" fill="url(#${pn})" stroke="#b9bfc5" stroke-width=".6"/>
<rect x="37" y="78.5" width="46" height="18" rx="2.2" fill="${lit ? "#bfe0a2" : "#a7b0a6"}" stroke="#6f7c6d" stroke-width=".7"/>
<text x="60" y="92.2" font-size="${lcd.length > 5 ? 10.5 : 12.5}" font-weight="700" text-anchor="middle" fill="#25331f" ${NT_FONT}>${lcd}</text>
${keys(40, 1)}${keys(80, -1)}
<circle cx="60" cy="104.6" r="5" fill="#eef0f2" stroke="#8f979e" stroke-width=".7"/><rect x="59.1" y="99.8" width="1.8" height="6" rx=".9" fill="#41474d" transform="rotate(${c.on ? 55 : -20} 60 104.6)"/>
<text x="60" y="111.2" font-size="2.4" text-anchor="middle" fill="#8a9097" ${NT_FONT}>Thermomix</text>
<path d="M30 22.5 Q60 28.5 90 22.5 L88 19 Q60 14.5 32 19 Z" fill="url(#${lid})" stroke="#24282c" stroke-width=".6"/>
<path d="M27 21.5 L33 20.5 M93 21.5 L87 20.5" stroke="#383d42" stroke-width="2.6" stroke-linecap="round"/>
<path d="M53 18 V11 Q60 9.6 67 11 V18 Q60 19.4 53 18 Z" fill="rgba(222,236,246,.6)" stroke="#9cadbb" stroke-width=".6"/><ellipse cx="60" cy="11" rx="7" ry="1.5" fill="rgba(255,255,255,.7)" stroke="#9cadbb" stroke-width=".5"/>
</g>
${c.heat ? fpSteam(60, 9) : ""}`;
}
function ntFoodTm6(c) {
  const b = ntId(), st = ntId(), lid = ntId(), sc = ntId(), fr = ntId(), cv = ntId();
  const lit = c.on || c.ready;
  // The black edition (HACF #264): a matt black body and screen frame, the
  // steel bowl unchanged.
  const dk = c.bodyColor === "black";
  const val = fpReadout(c, c.ready);
  const led = (x, y) => [0, 1, 2].map((r) => [0, 1, 2].map((k) => `<circle cx="${x + k * 2.2}" cy="${y + r * 2.2}" r=".75" fill="${lit && !c.unav ? "#4cd964" : (dk ? "#3f454b" : "#d6dbe0")}"/>`).join("")).join("");
  const on = lit && !c.unav;
  // Its screen: three round dials, the time, the temperature and the speed.
  // The one that matters is drawn large so its value reads; the others
  // stay as small rings.
  const big = c.heat ? 1 : c.on ? 2 : 0;
  const ring = (x, r, k) => `<circle cx="${x}" cy="93.5" r="${r}" fill="${on ? "#ffffff" : "#3a4449"}" stroke="${on ? (k === big && c.on ? (c.heat ? "#ef6c00" : "#43a047") : "#c3cad0") : "#4d585e"}" stroke-width="${k === big ? 1.2 : .7}"/>`;
  const smalls = [0, 1, 2].filter((k) => k !== big);
  return `<defs>${dk ? ntV(b, "#4b5157", "#24282c") : ntV(b, "#ffffff", "#e3e6e9")}<linearGradient id="${st}" x1="0" x2="1"><stop offset="0" stop-color="#7f8891"/><stop offset=".32" stop-color="#f1f3f5"/><stop offset=".68" stop-color="#b3bbc2"/><stop offset="1" stop-color="#78818a"/></linearGradient>${ntV(lid, "#4b5259", "#2a2f34")}${ntV(sc, "#fbfcfc", "#e6ebee")}${dk ? ntV(fr, "#4a5056", "#25292d") : ntV(fr, "#d9dde1", "#a9b0b6")}<clipPath id="${cv}"><path d="M31 14 V30 Q31 73 60 75 Q89 73 89 30 V14 Z"/></clipPath></defs>
${ntShadow(60, 118, 46)}
<g class="${c.on && !c.heat ? "nta-vib" : ""}">
<path d="M18 40 Q18 22 34 22 H86 Q102 22 102 40 V100 Q102 116 86 116 H34 Q18 116 18 100 Z" fill="url(#${b})" stroke="${dk ? "#15181b" : "#c4c9ce"}" stroke-width=".7"/>
<path d="M24 34 Q26 25 36 25 H60" stroke="#fff" stroke-width="2" fill="none" opacity="${dk ? .25 : .9}" stroke-linecap="round"/>
<path d="M32 30 Q32 72 60 74 Q88 72 88 30 Z" fill="${dk ? "#2a2f33" : "#c9ced3"}"/><path d="M34 31 Q35 69 60 71 Q85 69 86 31" fill="none" stroke="${dk ? "#41474d" : "#b3b9bf"}" stroke-width=".6"/>
<g clip-path="url(#${cv})">${fpBowl(st, 37, 83, 26, 70, 5)}
<path d="M55 30 Q51 49 56 70 H64 Q60 50 64 30 Z" fill="#3a4046" stroke="#22262a" stroke-width=".5"/><path d="M57 34 Q55 49 58 66" stroke="#fff" stroke-width=".7" opacity=".3" fill="none"/></g>
<path d="M31 25.5 Q60 31.5 89 25.5 L87 22 Q60 17.5 33 22 Z" fill="url(#${lid})" stroke="#22262a" stroke-width=".6"/>
<path d="M26 34 Q24 27 31 24.5 L33 26 Q29 28.5 30.5 34 Z M94 34 Q96 27 89 24.5 L87 26 Q91 28.5 89.5 34 Z" fill="#2f3439" stroke="#1d2125" stroke-width=".5"/>
<path d="M53 22 V12 Q60 10.6 67 12 V22 Q60 23.4 53 22 Z" fill="#3a4046" stroke="#22262a" stroke-width=".5"/><ellipse cx="60" cy="12" rx="7" ry="1.6" fill="#5b636a"/>
${led(24, 64)}${led(91.6, 64)}
<rect x="31.6" y="81" width="55" height="25.6" rx="3.2" fill="url(#${fr})"/><rect x="32.6" y="82" width="53" height="23.6" rx="2.5" fill="#000" opacity=".25"/><rect x="33.2" y="82.6" width="51.8" height="22.4" rx="2.2" fill="${on ? `url(#${sc})` : "#2e373c"}"/><path d="M34.5 84 H83.5" stroke="#fff" stroke-width=".6" opacity="${on ? .9 : .15}"/>
${ring(46.5, 10.4, big)}${ring(68.8, 5, smalls[0])}${ring(79.2, 5, smalls[1])}
<text x="46.5" y="95.4" font-size="${val.length > 4 ? 6.6 : 7.6}" font-weight="700" text-anchor="middle" fill="#263238" ${NT_FONT}>${val.replace(/ W$/, "")}</text>${val ? `<text x="46.5" y="100.6" font-size="3.4" font-weight="700" text-anchor="middle" fill="#607d8b" ${NT_FONT}>W</text>` : ""}
<circle cx="92.6" cy="93.8" r="6.2" fill="url(#${fr})" stroke="#8f979e" stroke-width=".6"/><circle cx="92.6" cy="93.8" r="4.3" fill="none" stroke="#fff" stroke-width=".9" opacity=".85"/>
<text x="26.2" y="94.6" font-size="2" font-weight="700" text-anchor="middle" fill="#9aa1a8" ${NT_FONT}>VORWERK</text><text x="94.5" y="75" font-size="2.5" text-anchor="middle" fill="${dk ? "#9aa1a8" : "#7a8188"}" ${NT_FONT}>thermomix</text>
</g>
${c.heat ? fpSteam(60, 10) : ""}`;
}
// Your own photo in place of the drawing (HACF #167): illustration_image is
// the picture, illustration_image_crop the part of it shown ([x, y, width,
// height] in % of the photo, cut to the drawing's 8:9 box), and
// illustration_area the part of the box where the movement plays ([x, y,
// width, height] in % of the box). A cover's apron, fabric or slats come down
// in that area to its position, over the window of the photo.
const PHOTO_TYPES = ["cover", "detector", "washer", "dryer", "screen", "lamp"];
const PHOTO_ASPECT = 120 / 135;
const PHOTO_AREA = [20, 18, 60, 64];
// Where the movement plays until it is set: the window, the door, the
// porthole, the screen, about where they sit on a photo taken from the front.
const PHOTO_AREAS = { cover: [20, 18, 60, 64], detector: [22, 8, 56, 84], washer: [24, 34, 52, 46], dryer: [24, 34, 52, 46], screen: [6, 28, 88, 42], lamp: [36, 54, 28, 28] };
const photoAreaFor = (type) => (PHOTO_AREAS[type] || PHOTO_AREA).slice();
// Where the picture is: a path or address as given, or a picture uploaded to
// Home Assistant (media-source://image_upload/<id>), served at its own address.
function photoUrlOf(v) {
  if (v && typeof v === "object") v = v.media_content_id || v.url || "";
  const s = String(v || "").trim();
  const up = s.match(/^media-source:\/\/image_upload\/([A-Za-z0-9_-]+)/);
  if (up) return `/api/image/serve/${up[1]}/original`;
  // A path (/local/..., relative) or a web address; no other scheme.
  if (/^data:/i.test(s)) return /^data:image\//i.test(s) ? s : "";
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return /^https?:\/\//i.test(s) ? s : "";
  return s;
}
// [x, y, width, height] in %, as a list or "12, 8, 76, 70", kept inside the
// box and at least 4 % wide and high; anything else is not one.
function photoBoxOf(v) {
  const a = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[\s,;]+/).filter(Boolean) : null;
  if (!a || a.length !== 4) return null;
  let [x, y, w, h] = a.map(Number);
  if (![x, y, w, h].every(Number.isFinite)) return null;
  x = Math.max(0, Math.min(96, x)); y = Math.max(0, Math.min(96, y));
  w = Math.max(4, Math.min(100 - x, w)); h = Math.max(4, Math.min(100 - y, h));
  return [x, y, w, h];
}
// The areas where the movement plays: one, or up to four (a window seen from
// inside, one per pane, so its middle post stays in front of the shutter), as
// a list of lists or "x, y, w, h; x, y, w, h".
const PHOTO_AREAS_MAX = 4;
function photoAreasOf(v) {
  const nested = Array.isArray(v) && v.length > 0 && v.every((x) => Array.isArray(x) || (typeof x === "string" && /[\s,]/.test(x.trim())));
  const list = typeof v === "string" ? v.split(";") : nested ? v : [v];
  return list.slice(0, PHOTO_AREAS_MAX).map(photoBoxOf).filter(Boolean);
}
// Written back as one list, or a list of lists when there are several.
const photoAreasValue = (areas) => areas.length === 1 ? areas[0] : areas;
function photoOf(cfg, type) {
  const href = photoUrlOf(cfg && cfg.illustration_image);
  if (!href) return null;
  const areas = photoAreasOf(cfg.illustration_area);
  return { href, crop: photoBoxOf(cfg.illustration_image_crop), areas: areas.length ? areas : [photoAreaFor(type)] };
}
// The largest part of a photo of that size that fills the drawing's box, in
// the middle: the crop at no zoom.
function photoCoverCrop(nw, nh) {
  const r = nw > 0 && nh > 0 ? (nw / nh) / PHOTO_ASPECT : 1;
  return r >= 1 ? [(100 - 100 / r) / 2, 0, 100 / r, 100] : [0, (100 - 100 * r) / 2, 100, 100 * r];
}
// A phone photo made lighter before it is sent: 1600 px on its long side at
// most, in JPEG, turned the way the camera held it. Kept as it is if the
// browser cannot read it.
async function photoShrink(file, max = 1600) {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    if (k === 1 && file.size < 1500000 && /^image\/(jpeg|png|webp)$/.test(file.type)) return file;
    const cv = document.createElement("canvas");
    cv.width = Math.round(bmp.width * k);
    cv.height = Math.round(bmp.height * k);
    cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
    const blob = await new Promise((res) => cv.toBlob(res, "image/jpeg", 0.88));
    return blob ? new File([blob], `${String(file.name || "photo").replace(/\.[^.]*$/, "")}.jpg`, { type: "image/jpeg" }) : file;
  } catch (e) {
    return file;
  }
}
// The picture in the drawing's box, cut to its crop, else filling it.
function ntPhotoImage(ph, other) {
  const href = esc(other || ph.href);
  if (!ph.crop) return `<image href="${href}" x="0" y="-10" width="120" height="135" preserveAspectRatio="xMidYMid slice"/>`;
  const [cx, cy, cw, ch] = ph.crop;
  return `<image href="${href}" x="${cvF(-cx / cw * 120)}" y="${cvF(-10 - cy / ch * 135)}" width="${cvF(12000 / cw)}" height="${cvF(13500 / ch)}" preserveAspectRatio="none"/>`;
}
// The area in the box's own units.
const ntPhotoArea = (a) => ({ x0: cvF(a[0] * 1.2), y0: cvF(-10 + a[1] * 1.35), x1: cvF((a[0] + a[2]) * 1.2), y1: cvF(-10 + (a[1] + a[3]) * 1.35) });
// A cover over its photo, by its drawing.
function ntPhotoCover(c, b) {
  const arrow = (x) => c.noArrow ? "" : cvArrow(x);
  const { x0, y0, x1, y1 } = b, w = x1 - x0, h = y1 - y0, cl = ntId(), dir = cvDir(c), kind = c.kind;
  const p = Math.max(0, Math.min(100, Number(c.p) || 0)), yb = cvF(y0 + h * (1 - p / 100));
  const clip = (top, bot) => `<clipPath id="${cl}"><rect x="${x0}" y="${top}" width="${cvF(w)}" height="${cvF(Math.max(0, bot - top))}"/></clipPath>`;
  const shade = (y) => y > y0 + .5 ? `<rect x="${x0}" y="${cvF(y)}" width="${cvF(w)}" height="${cvF(Math.min(4, y1 - y + 4))}" fill="#000" opacity=".16"/>` : "";
  const light = c.light ? `<rect x="${x0}" y="${y0}" width="${cvF(w)}" height="${cvF(h)}" fill="${c.lightColor || "#ffe9b0"}" opacity=".22"/>` : "";
  if (kind === "cov_venetian" || kind === "cov_raffstore" || kind === "cov_pergola") {
    const mc = c.color || (kind === "cov_venetian" ? "#eef0f1" : "#9aa1a7");
    const gap = cvF(Math.max(3, Math.min(7, h / 16)));
    const slats = cvSlats(x0, x1, y0, y1, kind === "cov_pergola" ? 100 : p, kind === "cov_pergola" ? p : c.tilt, mc, cvTone(mc, -.4), cvTone(mc, -.3), kind !== "cov_venetian", gap);
    return `<defs>${clip(y0 - 2, y1 + 4)}</defs>${light}<g clip-path="url(#${cl})">${slats}</g>${arrow(dir)}`;
  }
  if (kind === "cov_awning") {
    const e = p / 100, cA = c.fabric || "#3f6f8f", cB = c.stripes === false ? cvTone(cA, .06) : "#eef0f1", fy = y0 + h * e, sp = w * .08 * e, fx0 = x0 - sp, fx1 = x1 + sp, n = 8;
    if (e < .02) return arrow(dir === "up" ? "down" : dir === "down" ? "up" : "");
    let st = "";
    for (let i = 0; i < n; i++) {
      const a = x0 + w * i / n, bb = x0 + w * (i + 1) / n, a2 = fx0 + (fx1 - fx0) * i / n, b2 = fx0 + (fx1 - fx0) * (i + 1) / n;
      st += `<polygon points="${cvF(a)} ${y0} ${cvF(bb)} ${y0} ${cvF(b2)} ${cvF(fy)} ${cvF(a2)} ${cvF(fy)}" fill="${i % 2 ? cB : cA}"/>`;
    }
    let sc = "";
    for (let i = 0; i < n * 2; i++) { const xa = fx0 + (fx1 - fx0) * i / (n * 2), xb = fx0 + (fx1 - fx0) * (i + 1) / (n * 2); sc += `<path d="M${cvF(xa)} ${cvF(fy)} V${cvF(fy + 4)} Q${cvF((xa + xb) / 2)} ${cvF(fy + 6.4)} ${cvF(xb)} ${cvF(fy + 4)} V${cvF(fy)} Z" fill="${Math.floor(i / 2) % 2 ? cB : cA}" stroke="#000" stroke-opacity=".12" stroke-width=".3"/>`; }
    return `${shade(fy + 6)}<g${dir ? ` class="cv-sway"` : ""}>${st}</g><rect x="${cvF(fx0 - 1)}" y="${cvF(fy - .6)}" width="${cvF(fx1 - fx0 + 2)}" height="2" rx="1" fill="#8f969c"/>${sc}${arrow(dir === "up" ? "down" : dir === "down" ? "up" : "")}`;
  }
  if (kind === "cov_curtain") {
    const fd = ntId();
    return `<defs>${cvFold(fd)}</defs>${light}${cvCurtain(x0, x1, y0, y1, p, c.opening || "center", c.fabric || "#d8cab2", dir, fd)}${c.noArrow ? "" : cvArrowH(cvCurtainDir(c))}`;
  }
  if (kind === "cov_blind") {
    const color = c.fabric || "#d8cab2", bar = c.color || "#b6bcc1";
    const weave = []; for (let x = x0 + 2; x < x1; x += 3) weave.push(`<path d="M${cvF(x)} ${y0} V${y1}" stroke="#000" stroke-opacity=".05" stroke-width=".6"/>`);
    return `<defs>${clip(y0, yb)}</defs>${light}<g clip-path="url(#${cl})"><g${dir ? ` class="cv-sway"` : ""}><rect x="${x0}" y="${y0}" width="${cvF(w)}" height="${cvF(h)}" fill="${color}" opacity=".93"/>${weave.join("")}</g></g>
${yb > y0 + 1 ? `<rect x="${cvF(x0 - .5)}" y="${cvF(yb - 2.2)}" width="${cvF(w + 1)}" height="2.6" rx="1" fill="${bar}"/>` : ""}${arrow(dir)}`;
  }
  // A roller shutter: its apron of slats down to the position.
  const mc = c.color || "#e4e7e9", step = cvF(Math.max(2.6, Math.min(5.5, h / 20)));
  const slats = []; for (let y = y0 - step * 2; y < y1 + step * 2; y += step) slats.push(`<path d="M${x0} ${cvF(y)} H${x1}" stroke="${cvTone(mc, .55)}" stroke-width="${cvF(step * .22)}"/><path d="M${x0} ${cvF(y + step * .76)} H${x1}" stroke="${cvTone(mc, -.38)}" stroke-width="${cvF(step * .16)}"/>`);
  return `<defs>${clip(y0, yb)}</defs>${light}${shade(yb)}<g clip-path="url(#${cl})"><rect x="${x0}" y="${y0}" width="${cvF(w)}" height="${cvF(h)}" fill="${mc}"/><g${dir ? ` class="cv-${dir}"` : ""} style="--cv-step:${step}px">${slats.join("")}</g></g>
${yb > y0 + .5 ? `<rect x="${x0}" y="${cvF(yb - step * .6)}" width="${cvF(w)}" height="${cvF(step * .6)}" fill="${cvTone(mc, -.35)}"/><path d="M${x0} ${cvF(yb - .2)} H${x1}" stroke="${cvTone(mc, -.6)}" stroke-width=".6"/>` : ""}${arrow(dir)}`;
}
// A door, a window, a garage door or a gate over its photo, taken shut: the
// piece of the photo in the area is the leaf, and it moves as the real one
// does, swinging to its hinge, sliding aside, rising into the ceiling. Behind
// it the room's darkness for a door, the photo itself for a window. A gate's
// photo is taken open: the gate is drawn over it, closing into the opening.
function ntPhotoDetector(c, b) {
  if (c.kind !== "det_door") return "";
  const { x0, y0, x1, y1 } = b, w = x1 - x0, h = y1 - y0, n2 = (v) => +v.toFixed(2);
  const F = c.smoke ? 1 : 0;
  const swing = c.trans ? `dur="${DOOR_TRANS_S}s" begin="0s" fill="freeze" data-swing="${c.trans.toFixed(2)}" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .25 1"` : "";
  const style = c.window ? (c.wstyle === "sliding" ? "sliding" : c.wstyle === "double" ? "double" : "casement") : c.style || "wood";
  const outside = c.window || style === "gate" || style === "sliding_gate" || style === "garage";
  const img = ntPhotoImage(c.photo);
  const cl = ntId(), dk = ntId(), wide = ntId(), wideR = ntId();
  // What shows once the leaf has gone: the room, dark, its floor lighter
  // towards the front; for a window the view through it, brighter, as air;
  // for a gate what lies beyond it, taken from the photo just above it.
  const behind = c.window
    ? `<g clip-path="url(#${cl})">${img}<rect x="${x0}" y="${y0}" width="${n2(w)}" height="${n2(h)}" fill="#fff" opacity=".18"/></g>`
    : outside
      ? ""
      : `<rect x="${x0}" y="${y0}" width="${n2(w)}" height="${n2(h)}" fill="url(#${dk})"/><path d="M${x0} ${y1} L${n2(x0 + w * .16)} ${n2(y1 - h * .2)} H${n2(x1 - w * .16)} L${x1} ${y1} Z" fill="#4a5057" opacity=".8"/><path d="M${n2(x0 + w * .16)} ${n2(y1 - h * .2)} H${n2(x1 - w * .16)}" stroke="#000" stroke-width=".5" opacity=".5"/>`;
  // The leaf, the photo cut to the area, a shade on it as it turns away.
  const leafOf = (cx0, cx1, shade = .3) => `<g><defs><clipPath id="${cl}l${n2(cx0)}"><rect x="${n2(cx0)}" y="${y0}" width="${n2(cx1 - cx0)}" height="${n2(h)}"/></clipPath></defs><g clip-path="url(#${cl}l${n2(cx0)})">${img}<rect x="${n2(cx0)}" y="${y0}" width="${n2(cx1 - cx0)}" height="${n2(h)}" fill="#000" opacity="${n2(shade * F)}">${c.trans ? `<animate attributeName="opacity" values="${n2(shade * (1 - F))};${n2(shade * F)}" ${swing}/>` : ""}</rect></g></g>`;
  const move = (dx, dy, inner, clip) => `<g clip-path="url(#${clip})"><g transform="translate(${n2(dx * F)} ${n2(dy * F)})">${c.trans ? `<animateTransform attributeName="transform" type="translate" values="${n2(dx * (1 - F))} ${n2(dy * (1 - F))};${n2(dx * F)} ${n2(dy * F)}" ${swing}/>` : ""}${inner}</g></g>`;
  const squash = (hx, inner, k = .74) => `<g transform="translate(${n2(hx)} 0)"><g transform="scale(${n2(1 - k * F)} 1)">${c.trans ? `<animateTransform attributeName="transform" type="scale" values="${n2(1 - k * (1 - F))} 1;${n2(1 - k * F)} 1" ${swing}/>` : ""}<g transform="translate(${n2(-hx)} 0)">${inner}</g></g></g>`;
  // A gate drawn in the opening: its frame, its bars, a rail across.
  const gcol = c.frame === "white" ? "#eef1f3" : "#33393f";
  const bars = (bx0, bx1) => {
    const bw = bx1 - bx0, step = Math.max(2.2, w / 18);
    let o = `<rect x="${n2(bx0 + .8)}" y="${n2(y0 + .8)}" width="${n2(bw - 1.6)}" height="${n2(h - 1.6)}" fill="none" stroke="${gcol}" stroke-width="1.6"/><path d="M${n2(bx0)} ${n2(y0 + h * .34)} H${n2(bx1)}" stroke="${gcol}" stroke-width="1.3"/>`;
    for (let x = bx0 + step; x < bx1 - step * .5; x += step) o += `<path d="M${n2(x)} ${y0} V${y1}" stroke="${gcol}" stroke-width="${n2(Math.max(.6, step * .28))}"/>`;
    return `<g>${o}</g>`;
  };
  let leaf;
  if (style === "garage") {
    // A sectional door drawn in the opening, its panels and their grooves,
    // a seal along the bottom; it rises into the ceiling.
    const gc = c.frame === "white" ? "#eef1f3" : "#3d444b", n = 5;
    let p = `<rect x="${x0}" y="${y0}" width="${n2(w)}" height="${n2(h)}" fill="${gc}"/>`;
    for (let i = 1; i < n; i++) { const y = y0 + h * i / n; p += `<path d="M${x0} ${n2(y)} H${x1}" stroke="#000" stroke-opacity=".28" stroke-width=".7"/><path d="M${x0} ${n2(y + .7)} H${x1}" stroke="#fff" stroke-opacity=".3" stroke-width=".5"/>`; }
    for (let i = 0; i < n; i++) { const y = y0 + h * (i + .5) / n; p += `<path d="M${n2(x0 + w * .04)} ${n2(y)} H${n2(x1 - w * .04)}" stroke="#000" stroke-opacity=".08" stroke-width="${n2(h / n * .35)}"/>`; }
    p += `<rect x="${x0}" y="${n2(y1 - 1.6)}" width="${n2(w)}" height="1.6" fill="#1d2126"/><rect x="${n2(x0 + w / 2 - 3)}" y="${n2(y1 - h / n * .6)}" width="6" height="1.4" rx=".7" fill="#000" opacity=".35"/>`;
    leaf = move(0, -h, `<g>${p}</g>`, cl);
  }
  else if (style === "pocket") leaf = move(-w, 0, leafOf(x0, x1, 0), cl);
  else if (style === "sliding" || style === "sliding_glass" || style === "sliding_wood") leaf = move(-w * .92, 0, leafOf(x0, x1, .12), wide);
  else if (style === "double") {
    const mx = x0 + w / 2;
    leaf = squash(x0, leafOf(x0, mx)) + squash(x1, leafOf(mx, x1));
  } else if (style === "sliding_gate") leaf = move(c.gateSide === "right" ? w * .95 : -w * .95, 0, bars(x0, x1), c.gateSide === "right" ? wideR : wide);
  else if (style === "gate" && c.gateLeaves === 2) {
    const mx = x0 + w / 2;
    leaf = squash(x0, bars(x0, mx), .88) + squash(x1, bars(mx, x1), .88);
  } else if (style === "gate") leaf = squash(c.gateSide === "right" ? x1 : x0, bars(x0, x1), .9);
  else leaf = squash(x0, leafOf(x0, x1));
  // Shaken: the leaf trembles. Broken: the glass cracks.
  const shake = c.vib ? `<animateTransform attributeName="transform" type="translate" values="0 0;.6 0;-.6 0;.4 0;0 0" dur=".25s" repeatCount="indefinite"/>` : "";
  const cx = x0 + w * .55, cy = y0 + h * .4;
  const crack = c.cracked ? `<g stroke="#fff" stroke-width=".7" fill="none" opacity=".9">${[[-.3, -.25], [.32, -.2], [.28, .3], [-.25, .28], [.02, -.4], [-.36, .05]].map(([u, v]) => `<path d="M${n2(cx)} ${n2(cy)} L${n2(cx + u * w * .5)} ${n2(cy + v * h * .45)} l${n2(u * 4)} ${n2(v * 6 + 2)}"/>`).join("")}<circle cx="${n2(cx)}" cy="${n2(cy)}" r="1.4" fill="#fff"/></g>` : "";
  return `<defs><clipPath id="${cl}"><rect x="${x0}" y="${y0}" width="${n2(w)}" height="${n2(h)}"/></clipPath><clipPath id="${wide}"><rect x="${n2(x0 - w)}" y="${y0}" width="${n2(w * 2)}" height="${n2(h)}"/></clipPath><clipPath id="${wideR}"><rect x="${x0}" y="${y0}" width="${n2(w * 2)}" height="${n2(h)}"/></clipPath>${ntV(dk, "#2b3036", "#14171a")}</defs>
${behind}<g>${shake}${leaf}</g>${crack}`;
}
// A cover's arrow while it moves, drawn once over every area (an awning comes
// down as it opens).
const ntPhotoCoverArrow = (c) => { const dir = cvDir(c); if (c.kind === "cov_curtain") return cvArrowH(cvCurtainDir(c)); return cvArrow(c.kind === "cov_awning" ? (dir === "up" ? "down" : dir === "down" ? "up" : "") : dir); };
const NT_PHOTO_OVERLAYS = { cov: [ntPhotoCover, ntPhotoCoverArrow], det: [ntPhotoDetector, () => ""] };
// The photo, its rounded corners, and the movement over it.
function ntPhoto(d) {
  const ph = d.photo, cp = ntId(), over = NT_PHOTO_OVERLAYS[String(d.kind || "").split("_")[0]];
  return `<defs><clipPath id="${cp}"><rect x="0" y="-10" width="120" height="135" rx="7"/></clipPath></defs>
<g clip-path="url(#${cp})"><rect x="0" y="-10" width="120" height="135" fill="#808080" opacity=".18"/><g class="ph-img">${ntPhotoImage(ph)}</g>${over ? ph.areas.map((a) => over[0]({ ...d, noArrow: true }, ntPhotoArea(a))).join("") + over[1](d) : ""}</g>
<rect x=".3" y="-9.7" width="119.4" height="134.4" rx="7" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".6"/>`;
}
// A power strip (HACF): each socket on, off or offline, and what it draws;
// the strip in use while one of them draws something.
function stripReadOf(hass, cfg, st, lines) {
  const sockets = stripOutlets(hass, cfg).map((o, i) => {
    if (o.empty) return { empty: true, name: `${t(hass, "outlet")} ${i + 1}` };
    const s = stateObj(hass, o.entity);
    const raw = s ? String(s.state).trim().toLowerCase() : "";
    const dead = !s || HA_OFFLINE_STATES.includes(raw) || raw === "";
    const on = !dead && NT_ON.includes(raw);
    const w = o.power_entity ? wattsOf(hass, o.power_entity) : null;
    return { entity: o.entity, name: o.name || (s ? stripDeviceName(hass, s.attributes.friendly_name, o.entity, cfg.name) : humanizeEntityId(o.entity)), dead, on, w: on ? w : null, run: on && w !== null && w >= STRIP_RUN_W };
  });
  const live = sockets.filter((k) => !k.empty);
  const usbSt = cfg.usb_entity ? stateObj(hass, cfg.usb_entity) : null;
  const usbDead = !usbSt || HA_OFFLINE_STATES.includes(String(usbSt.state).toLowerCase());
  const usb = cfg.usb_entity ? { entity: cfg.usb_entity, dead: usbDead, on: !usbDead && ntOnOff(hass, cfg.usb_entity) } : null;
  const metered = live.filter((k) => k.w !== null);
  if (!cfg.power_entity && metered.length > 1) {
    lines.push({ key: "strip_total", icon: "mdi:flash", label: t(hass, "history_total"), value: keepTogether(`${Math.round(metered.reduce((a, k) => a + k.w, 0))} W`), entity: metered[0].entity });
  }
  const valueOf = (k) => (k.dead ? t(hass, "ev_offline") : !k.on ? t(hass, "strip_off") : k.w !== null ? `${Math.round(k.w)} W` : t(hass, "strip_on"));
  const usbValue = usb ? (usb.dead ? t(hass, "ev_offline") : t(hass, usb.on ? "strip_usb_on" : "strip_usb_off")) : "";
  // Standing, each socket's name and state are drawn beside it: no line of
  // its own under the drawing.
  const layout = stripLayoutOf(cfg, st);
  const plug = layout === "plug";
  const vertical = !plug && cfg.strip_orientation !== "horizontal";
  // A plug alone: what it draws, a line under the drawing.
  if (plug) {
    const k = sockets.find((x) => !x.empty);
    if (k) lines.push({ key: "strip_1", icon: k.on ? "mdi:power-plug" : "mdi:power-plug-off-outline", label: t(hass, "power"), value: k.w !== null && k.on && !k.dead ? keepTogether(valueOf(k)) : valueOf(k), entity: k.entity, open: true, dim: !k.on });
  } else if (!vertical) {
    sockets.forEach((k, i) => { if (!k.empty) lines.push({ key: `strip_${i + 1}`, icon: k.on ? "mdi:power-plug" : "mdi:power-plug-off-outline", label: k.name, value: k.w !== null && k.on && !k.dead ? keepTogether(valueOf(k)) : valueOf(k), entity: k.entity, open: true, dim: !k.on }); });
    if (usb) lines.push({ key: "strip_usb", icon: "mdi:usb-port", label: t(hass, "strip_usb"), value: usbValue, entity: usb.entity, open: true, dim: !usb.on });
  }
  const unav = !live.length || live.every((k) => k.dead);
  const run = live.some((k) => k.run);
  const draw = { kind: `strip_${layout}`, on: run, unav, usb,
    sockets: sockets.map((k) => (k.empty ? { empty: true, name: k.name } : { entity: k.entity, dead: k.dead, on: k.on, run: k.run, ...(plug ? { w: k.w } : {}), ...(vertical ? { name: k.name, value: valueOf(k) } : {}) })) };
  if (vertical) {
    draw.vertical = true;
    if (usb) Object.assign(usb, { name: t(hass, "strip_usb"), value: usbValue });
  }
  const res = (mode, key, color) => ({ mode, label: t(hass, key), color, lines, draw });
  if (unav) return res("unav", "ev_offline", NT_COLORS.unav);
  if (run) return res("run", "strip_running", NT_COLORS.run);
  if (live.some((k) => k.on) || (usb && usb.on)) return res("on", "strip_on", NT_COLORS.lit);
  return res("off", "strip_off", NT_COLORS.off);
}
// A socket of the strip: its ring lit while it is on, a halo while it draws,
// its button under it. A tap on it switches it (data-outlet).
function stripSocket(k, x, y, r, rot) {
  const ring = k.on ? "#4fc3f7" : "#d3d9de";
  const id = String(k.entity || "").replace(/[^\w.]/g, "");
  return `<g${k.dead || k.empty || !id ? (k.empty ? ' opacity=".45"' : "") : ` data-outlet="${id}" style="cursor:pointer"`}>
${k.run ? `<circle cx="${x}" cy="${y}" r="${r + 1.6}" fill="none" stroke="#4fc3f7" stroke-width="2.4" opacity=".35"><animate attributeName="opacity" values=".12;.55;.12" dur="2s" repeatCount="indefinite"/></circle>` : ""}
<circle cx="${x}" cy="${y}" r="${r}" fill="#eef1f3" stroke="${ring}" stroke-width="1.3"${k.dead ? ' stroke-dasharray="1.6 1.4"' : ""}/>
<g transform="rotate(${rot} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${(r * .8).toFixed(2)}" fill="#e5e9ec" stroke="#c9d0d6" stroke-width=".5"/>
<circle cx="${(x - r * .3).toFixed(2)}" cy="${y}" r="${(r * .13).toFixed(2)}" fill="#5f6b74"/><circle cx="${(x + r * .3).toFixed(2)}" cy="${y}" r="${(r * .13).toFixed(2)}" fill="#5f6b74"/>
<rect x="${(x - r * .1).toFixed(2)}" y="${(y - r * .84).toFixed(2)}" width="${(r * .2).toFixed(2)}" height="${(r * .18).toFixed(2)}" rx=".3" fill="#aab3ba"/><rect x="${(x - r * .1).toFixed(2)}" y="${(y + r * .66).toFixed(2)}" width="${(r * .2).toFixed(2)}" height="${(r * .18).toFixed(2)}" rx=".3" fill="#aab3ba"/></g></g>`;
}
// The strip's USB ports, lit when switched on.
function stripUsb(u, x, y) {
  const id = String(u.entity || "").replace(/[^\w.]/g, "");
  return `<g${u.dead ? "" : ` data-outlet="${id}" style="cursor:pointer"`}>${[0, 1].map((i) => `<rect x="${x}" y="${y + i * 7}" width="9" height="4.4" rx=".6" fill="#3f474e" stroke="${u.on ? "#4fc3f7" : "#aab3ba"}" stroke-width=".8"/><rect x="${x + 1.6}" y="${y + i * 7 + 1.2}" width="5.8" height="1.3" fill="${u.on ? "#4fc3f7" : "#8a949c"}"/>`).join("")}
<text x="${x + 4.5}" y="${y + 17.6}" font-size="3.2" text-anchor="middle" fill="#8a949c" ${NT_FONT}>USB</text></g>`;
}
// Shelly's Power Strip 4: an oblong white body, its sockets in a row with a
// clear ring and a button under each, the S at the cable's end.
function ntStripShelly(c) {
  if (c.vertical) return ntStripStanding(c, "shelly");
  const ks = c.sockets && c.sockets.length ? c.sockets : [{}, {}, {}, {}];
  const n = ks.length, gap = 23, w = 26 + n * gap + (c.usb ? 13 : 0), sc = Math.min(1.25, 128 / w), x0 = (120 - w * sc) / 2;
  const g = `ntsb${ntN++}`;
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e7ea"/></linearGradient></defs>
<g transform="rotate(-26 60 61) translate(${x0.toFixed(2)} ${(61 - 61 * sc).toFixed(2)}) scale(${sc.toFixed(3)})">
<path d="M2 60 C-6 61 -8 70 -10 76" fill="none" stroke="#e6eaed" stroke-width="3.4" stroke-linecap="round"/><path d="M2 60 C-6 61 -8 70 -10 76" fill="none" stroke="#c4cbd1" stroke-width=".5"/>
<rect x="-3" y="57.6" width="6" height="5" rx="1" fill="#e9edf0" stroke="#c4cbd1" stroke-width=".5"/>
<ellipse cx="${w / 2}" cy="79" rx="${w / 2}" ry="3" fill="#000" opacity=".1"/>
<rect x="0" y="44" width="${w}" height="33" rx="16.5" fill="url(#${g})" stroke="#c4cbd1" stroke-width=".7"/>
<path d="M14 46.6 H${w - 14}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
<circle cx="8.5" cy="60.5" r="3.6" fill="none" stroke="#c9d0d6" stroke-width=".7"/><text x="8.5" y="62.2" font-size="4.6" text-anchor="middle" fill="#b6bec5" font-family="Georgia, serif" font-style="italic">S</text>
${ks.map((k, i) => `${stripSocket(k, 27 + i * gap, 56, 8.8, 0)}<circle cx="${27 + i * gap}" cy="69.6" r="1.8" fill="#fff" stroke="#c4cbd1" stroke-width=".5"/><circle cx="${27 + i * gap}" cy="69.6" r=".75" fill="${k.on ? "#29b6f6" : "#cfd6dc"}"/>`).join("")}
${c.usb ? stripUsb(c.usb, w - 22, 50) : ""}</g>`;
}
// A plain strip: a long box, its sockets turned a quarter, a lit switch at
// its end.
function ntStripClassic(c) {
  if (c.vertical) return ntStripStanding(c, "classic");
  const ks = c.sockets && c.sockets.length ? c.sockets : [{}, {}, {}];
  const n = ks.length, gap = 20, w = 22 + n * gap + (c.usb ? 14 : 0), sc = Math.min(1.25, 128 / w), x0 = (120 - w * sc) / 2;
  const g = `ntsc${ntN++}`;
  const on = ks.some((k) => k.on);
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset="1" stop-color="#dde2e6"/></linearGradient></defs>
<g transform="rotate(-26 60 61) translate(${x0.toFixed(2)} ${(61 - 61 * sc).toFixed(2)}) scale(${sc.toFixed(3)})">
<path d="M0 62 C-8 63 -9 71 -11 77" fill="none" stroke="#e6eaed" stroke-width="3.2" stroke-linecap="round"/><path d="M0 62 C-8 63 -9 71 -11 77" fill="none" stroke="#c4cbd1" stroke-width=".5"/>
<ellipse cx="${w / 2}" cy="78" rx="${w / 2 + 2}" ry="2.6" fill="#000" opacity=".1"/>
<rect x="0" y="46" width="${w}" height="29" rx="5" fill="url(#${g})" stroke="#c4cbd1" stroke-width=".7"/>
<path d="M4 48.4 H${w - 4}" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".9"/>
<rect x="4.5" y="54" width="8" height="13" rx="1.6" fill="${on ? "#e53935" : "#b9c1c8"}" stroke="${on ? "#b71c1c" : "#9aa3aa"}" stroke-width=".5"/><path d="M5.6 ${on ? 56 : 62} h5.8" stroke="#fff" stroke-width="1" opacity=".7"/>
${ks.map((k, i) => stripSocket(k, 24 + i * gap, 60.5, 8, 45)).join("")}
${c.usb ? stripUsb(c.usb, w - 13, 52) : ""}</g>`;
}
// A smart plug on its own (HACF #263), drawn after the Shelly Plug S and
// the Nous A1, Tapo P110 and Meross plugs: a rounded white body in a wall
// socket, the appliance's plug in its face and its cord going down. Its ring
// lights as the Shelly's does, green, yellow from 1000 W, red from 2000 W,
// and glows while the plug draws something. A tap on it switches it.
function ntStripPlug(c) {
  const k = (c.sockets || []).find((x) => !x.empty) || {};
  const pl = ntId(), bd = ntId(), sd = ntId(), cap = ntId();
  const on = !!k.on && !k.dead;
  const w = typeof k.w === "number" ? k.w : null;
  const ring = !on ? "#d3d9de" : w !== null && w >= 2000 ? "#f44336" : w !== null && w >= 1000 ? "#ffc107" : "#43d65a";
  const id = String(k.entity || "").replace(/[^\w.]/g, "");
  const act = !k.dead && id;
  const cord = "M60 66 V80 C60 96 70 100 78 106 C84 110 86 116 86 125";
  return `<defs>${ntV(bd, "#ffffff", "#e4e7e9")}${ntV(sd, "#dde2e6", "#b9c1c8")}<radialGradient id="${cap}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#5b636b"/><stop offset=".6" stop-color="#2f353b"/><stop offset="1" stop-color="#1b1f23"/></radialGradient></defs>
${ntKeep(`<defs>${ntV(pl, "#ffffff", "#e3e7ea")}</defs><rect x="16" y="4" width="88" height="88" rx="9" fill="url(#${pl})" stroke="#c4cbd1" stroke-width=".7"/><rect x="21" y="9" width="78" height="78" rx="6" fill="none" stroke="#d9dee2" stroke-width=".6"/><path d="M22 7.6 H98" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".9"/>`)}
<g${act ? ` data-outlet="${id}" style="cursor:pointer"` : ""}${k.dead ? ' opacity=".6"' : ""}>
<rect x="34" y="23" width="56" height="56" rx="17" fill="#000" opacity=".12"/>
<rect x="31" y="20" width="58" height="58" rx="17" fill="url(#${sd})" stroke="#aab3ba" stroke-width=".6"/>
<rect x="31" y="16" width="58" height="58" rx="17" fill="url(#${bd})" stroke="#c4cbd1" stroke-width=".7"${k.dead ? ' stroke-dasharray="1.8 1.4"' : ""}/>
<path d="M44 18.4 H76" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".95"/>
<rect x="85.6" y="26" width="3" height="9" rx="1.4" fill="#d5dade" stroke="#aab3ba" stroke-width=".4"/>
${on && k.run ? `<circle cx="60" cy="45" r="23.6" fill="none" stroke="${ring}" stroke-width="3.4" opacity=".3"><animate attributeName="opacity" values=".1;.5;.1" dur="2s" repeatCount="indefinite"/></circle>` : ""}
<circle cx="60" cy="45" r="20.6" fill="none" stroke="${ring}" stroke-width="2"${on ? "" : ' opacity=".9"'}/>
<circle cx="60" cy="45" r="18.4" fill="#eef1f3" stroke="#c9d0d6" stroke-width=".6"/>
<circle cx="60" cy="45" r="15.6" fill="#e2e6e9" stroke="#c4cbd1" stroke-width=".5"/>
<rect x="58.4" y="29.8" width="3.2" height="2.6" rx=".5" fill="#aab3ba"/><rect x="58.4" y="57.6" width="3.2" height="2.6" rx=".5" fill="#aab3ba"/>
<path d="M60 58 V66" stroke="#2b3036" stroke-width="5.4" stroke-linecap="round"/>
<circle cx="60" cy="45" r="12.2" fill="url(#${cap})" stroke="#15181b" stroke-width=".5"/>
${[-6, -3, 0, 3, 6].map((d) => `<path d="M${60 + d} ${(45 - Math.sqrt(144 - d * d) * .82).toFixed(2)} V${(45 - Math.sqrt(144 - d * d) * .55).toFixed(2)}" stroke="#4a5158" stroke-width=".7" stroke-linecap="round"/>`).join("")}
<path d="M52.6 40 A9 9 0 0 1 60 36" stroke="#fff" stroke-width="1.1" fill="none" opacity=".35" stroke-linecap="round"/>
</g>
<path d="${cord}" fill="none" stroke="#2b3036" stroke-width="3.6" stroke-linecap="round"/><path d="${cord}" fill="none" stroke="#5b636b" stroke-width=".8" opacity=".6"/>
`;
}
// A strip standing (HACF #207): its sockets one under the other, each with
// a tag beside it giving its name and state, lit while it is on. A tap on the
// socket or on its tag switches it. The red switch of the plain strip only
// shows whether anything is on; it does not switch the strip.
function stripTag(k, x, y, w) {
  const id = String(k.entity || "").replace(/[^\w.]/g, "");
  const act = !k.dead && !k.empty && id;
  const name = String(k.name || "");
  const short = name.length > 15 ? `${name.slice(0, 14)}\u2026` : name;
  const lit = k.on && !k.dead;
  const box = lit ? 'fill="#4fc3f7" fill-opacity=".16" stroke="#4fc3f7"' : 'fill="#8a949c" fill-opacity=".12" stroke="#8a949c" stroke-opacity=".4"';
  return `<!--k--><g${act ? ` data-outlet="${id}" style="cursor:pointer"` : ""}${k.empty ? ' opacity=".55"' : ""}>
<rect x="${x}" y="${y - 9}" width="${w}" height="18" rx="9" ${box} stroke-width=".6"${k.empty || k.dead ? ' stroke-dasharray="1.6 1.4"' : ""}/>
<circle cx="${x + 8}" cy="${y}" r="2.6" ${lit ? 'fill="#4fc3f7"' : 'style="fill:var(--disabled-text-color, #c4cbd1)"'}/>
<text x="${x + 14}" y="${y - 0.8}" font-size="6.4" font-weight="600" style="fill:var(--primary-text-color, #1f2933)" ${NT_FONT}>${esc(short)}</text>
<text x="${x + 14}" y="${y + 5.8}" font-size="5" ${lit ? 'fill="#29a8e0"' : 'style="fill:var(--secondary-text-color, #8a949c)"'} ${NT_FONT}>${esc(k.empty ? "\u2014" : k.value || "")}</text></g><!--/k-->`;
}
function ntStripStanding(c, layout) {
  const ks = c.sockets && c.sockets.length ? c.sockets : [{}, {}, {}, {}];
  const shelly = layout === "shelly";
  const n = ks.length, gap = shelly ? 23 : 22, top = shelly ? 20 : 24, bx = shelly ? 17 : 18, bw = shelly ? 30 : 26;
  const H = top + n * gap + (c.usb ? (shelly ? 26 : 22) : 6), tagX = 53, tagW = 74, W = tagX + tagW + 2, total = H + 12;
  const sc = Math.min(120 / W, 135 / total), tx = (120 - W * sc) / 2, ty = -10 + (135 - total * sc) / 2;
  const g = `ntsv${ntN++}`, mid = bx + bw / 2;
  const on = ks.some((k) => k.on);
  const lead = (x1, y) => `<!--k--><path d="M${x1} ${y} H${tagX}" style="stroke:var(--divider-color, #d6dbe0)" stroke-width=".6" stroke-dasharray="1.4 1.2"/><!--/k-->`;
  const top0 = shelly
    ? `<circle cx="${mid}" cy="13" r="3.6" fill="none" stroke="#c9d0d6" stroke-width=".7"/><text x="${mid}" y="14.7" font-size="4.6" text-anchor="middle" fill="#b6bec5" font-family="Georgia, serif" font-style="italic">S</text>`
    : `<rect x="${bx + 7}" y="9" width="12" height="8" rx="1.6" fill="${on ? "#e53935" : "#b9c1c8"}" stroke="${on ? "#b71c1c" : "#9aa3aa"}" stroke-width=".5"/><path d="M${bx + 8.2} ${on ? 11 : 15} h9.6" stroke="#fff" stroke-width="1" opacity=".7"/>`;
  const rows = ks.map((k, i) => {
    const y = top + (shelly ? 10 : 8) + i * gap, x = shelly ? mid - 3 : mid;
    const led = shelly ? `<circle cx="${x + 12}" cy="${y}" r="1.8" fill="#fff" stroke="#c4cbd1" stroke-width=".5"/><circle cx="${x + 12}" cy="${y}" r=".75" fill="${k.on ? "#29b6f6" : "#cfd6dc"}"/>` : "";
    return stripSocket(k, x, y, shelly ? 8.6 : 8, shelly ? 90 : 45) + led + lead(x + (shelly ? 15 : 11), y) + stripTag(k, tagX, y, tagW);
  }).join("");
  let usb = "";
  if (c.usb) {
    const u = c.usb, uy = top + n * gap + (shelly ? 6 : 4), id = String(u.entity || "").replace(/[^\w.]/g, "");
    usb = `<g${u.dead ? "" : ` data-outlet="${id}" style="cursor:pointer"`}>${[0, 1].map((i) => `<rect x="${bx + (shelly ? 6 : 4) + i * 10}" y="${uy}" width="8" height="4.2" rx=".6" fill="#3f474e" stroke="${u.on ? "#4fc3f7" : "#aab3ba"}" stroke-width=".8"/>`).join("")}</g>`
      + lead(bx + bw + 1, uy + 2) + stripTag(u, tagX, uy + 2, tagW);
  }
  const cable = shelly ? `M${mid} ${H} C${mid} ${H + 6} ${mid - 6} ${H + 7} ${mid - 9} ${H + 12}` : `M${mid} ${H} C${mid} ${H + 6} ${mid + 6} ${H + 7} ${mid + 8} ${H + 12}`;
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shelly ? "#ffffff" : "#fbfcfd"}"/><stop offset="1" stop-color="${shelly ? "#e3e7ea" : "#dde2e6"}"/></linearGradient></defs>
<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${sc.toFixed(3)})">
<path d="${cable}" fill="none" stroke="#e6eaed" stroke-width="3.3" stroke-linecap="round"/><path d="${cable}" fill="none" stroke="#c4cbd1" stroke-width=".5"/>
<rect x="${bx}" y="4" width="${bw}" height="${H - 4}" rx="${shelly ? 15 : 5}" fill="url(#${g})" stroke="#c4cbd1" stroke-width=".7"/>
<path d="M${bx + 2.4} ${shelly ? 18 : 9} V${H - (shelly ? 14 : 5)}" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".9"/>
${top0}${rows}${usb}</g>`;
}
// An arcade cabinet (HACF #198): a bartop on a table, or a full-size
// cabinet on the floor. Its T-molding and both players' buttons in the
// colours chosen; on a game, the sticks move a little, buttons go down now
// and then, and the screen shows the game's own picture or three small games.
const arcN = (v) => +v.toFixed(2);
// T-molding colours: the edge, its shade, and the colour of the lit buttons.
const ARC_COLORS = { blue: ["#2f5bd3", "#1a3584"], red: ["#d32f2f", "#7f1414"], green: ["#2fae5c", "#17602f"], yellow: ["#f2c230", "#8a6a0b"], orange: ["#f57c1f", "#8a3f08"], purple: ["#8e4fd6", "#4b2385"], white: ["#e8ecf0", "#9aa3ad"], black: ["#3a3f47", "#16191e"] };
// The players' buttons and sticks: lit, and at rest.
const ARC_BUTTONS = { green: ["#38e07b", "#2c9a5c"], blue: ["#4d7dff", "#3258b8"], red: ["#ff4d4d", "#a33a3a"], yellow: ["#ffd35c", "#b08a1e"], orange: ["#ff9a3c", "#a85a1a"], purple: ["#b46bff", "#6c3aa8"], white: ["#f5f7fa", "#9aa3ad"] };
const arcBtnColor = (name, def, on) => (ARC_BUTTONS[name] || ARC_BUTTONS[def])[on ? 0 : 1];
// An arcade button seen from above and in front: its bezel, its dome, the
// light inside it when the cabinet is on.
function arcBtn(c, x, y, col, r = 2.2, gl = "", press = "") {
  const dome = `<ellipse cx="${x}" cy="${arcN(y - r * .12)}" rx="${r}" ry="${arcN(r * .55)}" fill="${col}" opacity="${c.on ? 1 : .55}"/><ellipse cx="${arcN(x - r * .32)}" cy="${arcN(y - r * .3)}" rx="${arcN(r * .42)}" ry="${arcN(r * .17)}" fill="#fff" opacity="${c.on ? .75 : .35}"/>`;
  const moving = c.playing && press ? `<animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 ${arcN(r * .22)};0 0" keyTimes="0;.7;.8;1" dur="${press}" repeatCount="indefinite"/>` : "";
  const flash = c.playing && press ? `<ellipse cx="${x}" cy="${arcN(y - r * .12)}" rx="${r}" ry="${arcN(r * .55)}" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;0;.55;0" keyTimes="0;.7;.8;1" dur="${press}" repeatCount="indefinite"/></ellipse>` : "";
  return `${c.on ? `<ellipse cx="${x}" cy="${y}" rx="${arcN(r * 1.8)}" ry="${arcN(r * 1.15)}" fill="${col}" opacity=".4" filter="url(#${gl})"/>` : ""}<ellipse cx="${x}" cy="${arcN(y + r * .32)}" rx="${arcN(r * 1.14)}" ry="${arcN(r * .64)}" fill="#05070c"/><ellipse cx="${x}" cy="${y}" rx="${arcN(r * 1.14)}" ry="${arcN(r * .64)}" fill="#c9ced6"/><ellipse cx="${x}" cy="${arcN(y + r * .05)}" rx="${arcN(r * 1.02)}" ry="${arcN(r * .55)}" fill="#7d8591"/><g>${moving}${dome}${flash}</g>`;
}
function arcStick(c, x, y, col, gl = "", r = 2.3, k = 1) {
  const sway = c.playing ? `<animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};-8 ${x} ${y};-8 ${x} ${y};0 ${x} ${y};6 ${x} ${y};0 ${x} ${y};0 ${x} ${y};-4 ${x} ${y};0 ${x} ${y}" keyTimes="0;.1;.22;.3;.42;.52;.7;.8;1" dur="${arcN(2.4 * k)}s" repeatCount="indefinite"/>` : "";
  return `<ellipse cx="${x}" cy="${y}" rx="${arcN(r * 1.5)}" ry="${arcN(r * .66)}" fill="#05070c"/><ellipse cx="${x}" cy="${arcN(y - .3)}" rx="${arcN(r * 1.2)}" ry="${arcN(r * .48)}" fill="#3b414b"/><g>${sway}<path d="M${arcN(x - r * .22)} ${arcN(y - .4)} L${arcN(x - r * .18)} ${arcN(y - r * 2.4)} H${arcN(x + r * .18)} L${arcN(x + r * .22)} ${arcN(y - .4)} Z" fill="#aeb6c1"/>${c.on ? `<circle cx="${x}" cy="${arcN(y - r * 2.9)}" r="${arcN(r * 1.6)}" fill="${col}" opacity=".45" filter="url(#${gl})"/>` : ""}<circle cx="${x}" cy="${arcN(y - r * 2.9)}" r="${r}" fill="${col}" opacity="${c.on ? 1 : .6}"/><circle cx="${arcN(x - r * .35)}" cy="${arcN(y - r * 3.25)}" r="${arcN(r * .33)}" fill="#fff" opacity=".7"/></g>`;
}
// What the screen shows: a game list while it waits, a game while one runs,
// a dark glass when off.
function arcScreen(c, x, y, w, h, id) {
  const glass = `<path d="M${x} ${y} H${arcN(x + w * .42)} L${x} ${arcN(y + h * .8)} Z" fill="#fff" opacity="${c.on ? .07 : .08}"/>`;
  if (!c.on) return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="#14181e"/>${glass}`;
  const sx = (u) => arcN(x + w * u), sy = (v) => arcN(y + h * v), sw = (u) => arcN(w * u), sh = (v) => arcN(h * v);
  const clip = `${id}c`;
  const defs = `<defs><pattern id="${id}" width="2" height="1" patternUnits="userSpaceOnUse"><rect width="2" height=".45" fill="#000" opacity=".22"/></pattern><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6"/></clipPath></defs>`;
  const end = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>${glass}`;
  // The game's own picture (Recalbox's Gamepic), filling the screen.
  if (c.playing && c.image) {
    return `${defs}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="#000"/><image href="${esc(c.image)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clip})"/>${end}`;
  }
  if (c.playing) {
    // Three games in turn, four seconds each: a shooter, a race, a platformer.
    const scene = (i, body) => `<g opacity="${i ? 0 : 1}"><animate attributeName="opacity" values="${["1;0;0", "0;1;0", "0;0;1"][i]}" keyTimes="0;.333;.667" calcMode="discrete" dur="12s" repeatCount="indefinite"/>${body}</g>`;
    const shooter = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#070a24"/>
${[[.08, .12], [.3, .34], [.55, .08], [.75, .22], [.9, .44], [.18, .55], [.62, .5], [.4, .66]].map(([u, v], i) => `<rect x="${sx(u)}" y="${sy(v)}" width=".7" height=".7" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="${1 + (i % 3) * .5}s" repeatCount="indefinite"/></rect>`).join("")}
<g><animateTransform attributeName="transform" type="translate" values="0 0;${sw(.08)} 0;0 0;${-sw(.08)} 0;0 0" dur="2s" repeatCount="indefinite"/>
${[0, 1].map((j) => [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${sx(.235 + i * .13)}" cy="${sy(.2 + j * .13)}" rx="${sw(.04)}" ry="${sh(.025)}" fill="${j ? "#ff5ca8" : "#4fc3f7"}"/><ellipse cx="${sx(.235 + i * .13)}" cy="${sy(.18 + j * .13)}" rx="${sw(.018)}" ry="${sh(.025)}" fill="#e0f7fa" opacity=".8"/>`).join("")).join("")}</g>
<g><animateTransform attributeName="transform" type="translate" values="0 0;${sw(.22)} 0;${-sw(.18)} 0;0 0" dur="3s" repeatCount="indefinite"/>
<path d="M${sx(.46)} ${sy(.9)} l${sw(.04)} ${-sh(.1)} l${sw(.04)} ${sh(.1)} Z" fill="#69f0ae"/>
<rect x="${sx(.495)}" y="${sy(.7)}" width=".7" height="${sh(.08)}" fill="#ffee58"><animate attributeName="y" values="${sy(.76)};${sy(.1)}" dur=".7s" repeatCount="indefinite"/></rect></g>
<text x="${sx(.04)}" y="${sy(.09)}" font-size="${sh(.08)}" fill="#fff" font-family="monospace">1UP 04250</text>`;
    const race = `<rect x="${x}" y="${y}" width="${w}" height="${sh(.42)}" fill="#5ec8ff"/><rect x="${x}" y="${sy(.42)}" width="${w}" height="${sh(.58)}" fill="#3e9b3e"/>
<path d="M${sx(.47)} ${sy(.42)} H${sx(.53)} L${sx(.86)} ${sy(1)} H${sx(.14)} Z" fill="#5a5f6a"/>
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${sh(.18)}" dur=".45s" repeatCount="indefinite"/>${[0, 1, 2, 3].map((i) => `<rect x="${sx(.495)}" y="${sy(.32 + i * .18)}" width="${sw(.01 + i * .008)}" height="${sh(.06 + i * .02)}" fill="#fff"/>`).join("")}</g>
<path d="M${sx(.2)} ${sy(.42)} q${sw(.08)} ${-sh(.18)} ${sw(.16)} 0 Z M${sx(.62)} ${sy(.42)} q${sw(.1)} ${-sh(.22)} ${sw(.2)} 0 Z" fill="#7d8aa6"/>
<g><animateTransform attributeName="transform" type="translate" values="0 0;${-sw(.12)} 0;${sw(.1)} 0;0 0" dur="2.2s" repeatCount="indefinite"/>
<rect x="${sx(.43)}" y="${sy(.74)}" width="${sw(.14)}" height="${sh(.12)}" rx=".8" fill="#e53935"/><rect x="${sx(.455)}" y="${sy(.7)}" width="${sw(.09)}" height="${sh(.06)}" rx=".5" fill="#ffcdd2"/>
<rect x="${sx(.42)}" y="${sy(.85)}" width="${sw(.035)}" height="${sh(.04)}" fill="#111"/><rect x="${sx(.545)}" y="${sy(.85)}" width="${sw(.035)}" height="${sh(.04)}" fill="#111"/></g>`;
    const platform = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7ec8ff"/>
<circle cx="${sx(.82)}" cy="${sy(.2)}" r="${sh(.1)}" fill="#fff59d"/>
<g><animateTransform attributeName="transform" type="translate" values="0 0;${-sw(.25)} 0" dur="1.6s" repeatCount="indefinite"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${sx(i * .25)}" y="${sy(.82)}" width="${sw(.245)}" height="${sh(.18)}" fill="${i % 2 ? "#c46a2b" : "#d9803c"}"/>`).join("")}
${[0, 1, 2].map((i) => `<rect x="${sx(.35 + i * .25)}" y="${sy(.5)}" width="${sw(.08)}" height="${sh(.1)}" fill="#ffb300" stroke="#8d5a00" stroke-width=".3"/>`).join("")}</g>
<circle cx="${sx(.62)}" cy="${sy(.36)}" r="${sh(.05)}" fill="#ffd54f"><animate attributeName="rx" values="1;.2;1" dur=".8s" repeatCount="indefinite"/></circle>
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${-sh(.32)};0 0;0 0" keyTimes="0;.35;.7;1" dur="1.6s" repeatCount="indefinite"/>
<rect x="${sx(.28)}" y="${sy(.66)}" width="${sw(.06)}" height="${sh(.16)}" rx=".5" fill="#e53935"/><rect x="${sx(.285)}" y="${sy(.6)}" width="${sw(.05)}" height="${sh(.07)}" rx=".5" fill="#ffcc80"/><rect x="${sx(.275)}" y="${sy(.59)}" width="${sw(.07)}" height="${sh(.03)}" fill="#e53935"/></g>`;
    return `${defs}<g clip-path="url(#${clip})">${scene(0, shooter)}${scene(1, race)}${scene(2, platform)}</g>${end}`;
  }
  // Waiting: the game list, its cursor going down the systems, the art turning.
  return `${defs}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="#1b2a8f"/><rect x="${x}" y="${y}" width="${sw(.22)}" height="${h}" fill="#101a5e"/>
${["#ffcc33", "#ff6b6b", "#7fd1ff", "#c9a0ff", "#ff8c42", "#69f0ae"].map((col, i) => `<rect x="${sx(.03)}" y="${sy(.1 + i * .14)}" width="${sw(.15)}" height="${sh(.055)}" rx=".3" fill="${col}"/>`).join("")}
<rect x="${sx(.02)}" y="${sy(.08)}" width="${sw(.17)}" height="${sh(.1)}" fill="none" stroke="#fff" stroke-width=".45"><animate attributeName="y" values="${[0, 1, 2, 3, 4, 5].map((i) => sy(.08 + i * .14)).join(";")}" calcMode="discrete" dur="4.8s" repeatCount="indefinite"/></rect>
<rect x="${sx(.28)}" y="${sy(.1)}" width="${sw(.64)}" height="${sh(.05)}" fill="#fff" opacity=".55"/><rect x="${sx(.28)}" y="${sy(.19)}" width="${sw(.5)}" height="${sh(.035)}" fill="#fff" opacity=".35"/>
<g><animateTransform attributeName="transform" type="rotate" values="0 ${sx(.42)} ${sy(.58)};360 ${sx(.42)} ${sy(.58)}" dur="4s" repeatCount="indefinite"/><circle cx="${sx(.42)}" cy="${sy(.58)}" r="${sh(.14)}" fill="none" stroke="#ffd54f" stroke-width="1.3" stroke-dasharray="2 1"/></g><path d="M${sx(.42)} ${sy(.5)} v${sh(.08)} h${sw(.04)}" stroke="#ffd54f" stroke-width=".9" fill="none"/>
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${-sh(.06)};0 0" dur="1.2s" repeatCount="indefinite"/><rect x="${sx(.62)}" y="${sy(.5)}" width="${sw(.08)}" height="${sh(.12)}" fill="#4fc3f7"/><rect x="${sx(.6)}" y="${sy(.62)}" width="${sw(.12)}" height="${sh(.14)}" fill="#ff5252"/></g><rect x="${sx(.78)}" y="${sy(.48)}" width="${sw(.07)}" height="${sh(.28)}" fill="#ffd54f"/>
<text x="${sx(.6)}" y="${sy(.95)}" font-size="${sh(.07)}" text-anchor="middle" fill="#fff" font-family="monospace">PRESS START<animate attributeName="opacity" values="1;0;1" dur="1s" calcMode="discrete" repeatCount="indefinite"/></text>
${end}`;
}
// A marquee lit from behind: its plain lettering in the light.
function arcMarquee(c, x, y, w, h, gl) {
  const g = ntId();
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.on ? "#fff3c4" : "#2a2f3a"}"/><stop offset=".5" stop-color="${c.on ? "#ffd35c" : "#1c2029"}"/><stop offset="1" stop-color="${c.on ? "#ff9f2e" : "#14171e"}"/></linearGradient></defs>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
<text x="${arcN(x + w / 2)}" y="${arcN(y + h * .72)}" font-size="${arcN(h * .62)}" font-weight="900" font-style="italic" text-anchor="middle" fill="${c.on ? "#c62828" : "#4a2a2a"}" stroke="${c.on ? "#fff" : "#2a2f3a"}" stroke-width=".35" font-family="Arial Black, Arial, sans-serif" letter-spacing=".6">ARCADE</text>
<rect x="${x}" y="${y}" width="${w}" height="${arcN(h * .3)}" fill="#fff" opacity="${c.on ? .18 : .05}"/>`;
}
// The screen sunk into the cabinet: its four inner walls going back to the
// bezel, lit from the left, the screen at the bottom of that well.
function arcWell(c, o, i, sc) {
  const [ox0, oy0, ox1, oy1] = o, [ix0, iy0, ix1, iy1] = i;
  const l = ntId(), r = ntId(), t = ntId();
  return `<defs><linearGradient id="${l}" x1="0" x2="1"><stop offset="0" stop-color="#2a3246"/><stop offset="1" stop-color="#151a26"/></linearGradient><linearGradient id="${r}" x1="1" x2="0"><stop offset="0" stop-color="#1a2030"/><stop offset="1" stop-color="#0c0f17"/></linearGradient>${ntV(t, "#05070b", "#111622")}</defs>
<path d="M${ox0} ${oy0} H${ox1} L${ix1} ${iy0} H${ix0} Z" fill="url(#${t})"/>
<path d="M${ox0} ${oy0} L${ix0} ${iy0} V${iy1} L${ox0} ${oy1} Z" fill="url(#${l})"/>
<path d="M${ox1} ${oy0} L${ix1} ${iy0} V${iy1} L${ox1} ${oy1} Z" fill="url(#${r})"/>
<path d="M${ix0} ${iy1} H${ix1} L${ox1} ${oy1} H${ox0} Z" fill="#1c2232"/>
${c.on ? `<path d="M${ox0} ${oy0} L${ix0} ${iy0} V${iy1} L${ox0} ${oy1} Z M${ox1} ${oy0} L${ix1} ${iy0} V${iy1} L${ox1} ${oy1} Z" fill="#4f6bff" opacity=".12"/>` : ""}
<path d="M${ox0} ${oy0} L${ix0} ${iy0} M${ox1} ${oy0} L${ix1} ${iy0} M${ox0} ${oy1} L${ix0} ${iy1} M${ox1} ${oy1} L${ix1} ${iy1}" stroke="#000" stroke-width=".4" opacity=".5"/>
<rect x="${ix0}" y="${iy0}" width="${arcN(ix1 - ix0)}" height="${arcN(iy1 - iy0)}" rx=".8" fill="#06080d" stroke="#2b3346" stroke-width=".5"/>
${arcScreen(c, arcN(ix0 + 1.6), arcN(iy0 + 1.6), arcN(ix1 - ix0 - 3.2), arcN(iy1 - iy0 - 3.2), sc)}`;
}
// The two side panels seen from the front: their outer sides straight, the
// front edge with its T-molding following the cabinet's profile, set back
// where the screen is and coming forward at the marquee and the panel, as
// the eye sees what is further back closer in. prof is the left edge,
// [[x, y], ...] from top to bottom; the right one mirrors it.
function arcSides(x0, x1, prof, edge, fill) {
  const y0 = prof[0][1], y1 = prof[prof.length - 1][1];
  const mid = (x0 + x1) / 2, mx = (x) => arcN(2 * mid - x);
  // Each bend rounded: the line stops short of the corner and curves round it.
  const round = (pts, r = 3) => pts.map(([x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    if (i === pts.length - 1) return `L${x} ${y}`;
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i + 1];
    const la = Math.hypot(x - ax, y - ay), lb = Math.hypot(bx - x, by - y), k = Math.min(r, la / 2, lb / 2);
    return `L${arcN(x + (ax - x) * k / la)} ${arcN(y + (ay - y) * k / la)} Q${x} ${y} ${arcN(x + (bx - x) * k / lb)} ${arcN(y + (by - y) * k / lb)}`;
  }).join(" ");
  const lineL = round(prof), lineR = round(prof.map(([x, y]) => [mx(x), y]));
  const left = `${lineL} L${x0} ${y1} L${x0} ${y0} Z`, right = `${lineR} L${x1} ${y1} L${x1} ${y0} Z`;
  return `<path d="${left}" fill="${fill}"/><path d="${right}" fill="${fill}"/><path d="${left}" fill="#fff" opacity=".04"/>
<path d="${lineL}" fill="none" stroke="${edge}" stroke-width="1.8" stroke-linejoin="round"/><path d="${lineR}" fill="none" stroke="${edge}" stroke-width="1.8" stroke-linejoin="round"/>`;
}
// A bartop (HACF #198): a cabinet on a table, its screen upright, the two
// players' buttons on the panel, their start buttons in front.
function arcBartop(c) {
  const [edge] = ARC_COLORS[c.color] || ARC_COLORS.blue;
  const side = ntId(), front = ntId(), panel = ntId(), gl = ntId(), sc = ntId(), base = ntId();
  const p1 = arcBtnColor(c.p1, "green", c.on), p2 = arcBtnColor(c.p2, "blue", c.on);
  return `<defs>${ntV(side, "#232a3a", "#121722")}${ntV(front, "#1d2333", "#0f131d")}${ntV(panel, "#2a3558", "#151c35")}${ntV(base, "#1a2030", "#0b0e16")}${ntBlur(gl, 1.6)}</defs>
<ellipse cx="60" cy="113" rx="54" ry="3.2" fill="#000" opacity=".24" filter="url(#${gl})"/>
<rect x="13" y="17.5" width="94" height="94.5" fill="url(#${front})"/>
${arcMarquee(c, 13, 17.5, 94, 15.5, gl)}
<path d="M13 33.5 H107" stroke="#06080d" stroke-width="1.4"/>
${arcWell(c, [19, 40, 101, 82], [27, 44.5, 93, 79], sc)}
<path d="M13 34 H107 L101 40 H19 Z" fill="#0d111a"/><path d="M19 82 H101 L107 97.5 H13 Z" fill="url(#${panel})"/>
${c.on ? `<path d="M13 97.5 H107" stroke="${p1}" stroke-width="1" opacity=".9"/>` : ""}
<path d="M20 83.2 H100" stroke="#fff" stroke-width=".4" opacity=".14"/>
${arcStick(c, 26, 93, p1, gl, 2.8)}${[[34, 88.6], [41.4, 88.1], [48.8, 88.6], [34.8, 93.6], [42.2, 93.1], [49.6, 93.6]].map(([x, y], i) => arcBtn(c, x, y, p1, 2.9, gl, ["1.1s", "", "1.7s", "", "1.4s", ""][i])).join("")}
${arcStick(c, 72, 93, p2, gl, 2.8, 1.3)}${[[80.6, 88.6], [88, 88.1], [95.4, 88.6], [81.4, 93.6], [88.8, 93.1], [96.2, 93.6]].map(([x, y], i) => arcBtn(c, x, y, p2, 2.9, gl, ["", "1.3s", "", "1.9s", "", ""][i])).join("")}
<rect x="13" y="97.5" width="94" height="14.5" fill="url(#${base})"/>
<path d="M50 99.6 h20 l-2.4 6 h-15.2 z" fill="#2b4fb8" opacity=".85"/><path d="M53 101.2 h14 l-1.3 3 h-11.4 z" fill="#0b0e16" opacity=".6"/>
${arcBtn(c, 23, 104.4, p1, 2.9, gl)}${arcBtn(c, 31, 104.4, p1, 2.9, gl)}${arcBtn(c, 89, 104.4, p2, 2.9, gl)}${arcBtn(c, 97, 104.4, p2, 2.9, gl)}
${arcSides(11.6, 108.4, [[13, 17.5], [13, 34], [19, 40], [19, 82], [13, 97.5], [13, 112.5]], edge, `url(#${side})`)}
<rect x="11.2" y="17" width="97.6" height="95.8" rx="1.2" fill="none" stroke="#fff" stroke-width=".6" opacity=".22"/>`;
}
// A full-size cabinet standing on the floor: marquee, screen, the panel
// jutting out, the coin door lit, the kick plate at the foot.
function arcUpright(c) {
  const [edge] = ARC_COLORS[c.color] || ARC_COLORS.blue;
  const side = ntId(), front = ntId(), panel = ntId(), gl = ntId(), sc = ntId(), door = ntId();
  const p1 = arcBtnColor(c.p1, "red", c.on), p2 = arcBtnColor(c.p2, "blue", c.on);
  return `<defs>${ntV(side, "#1e2433", "#10141d")}${ntV(front, "#1b2130", "#0e1219")}${ntV(panel, "#2c3759", "#151c34")}${ntV(door, "#4b525e", "#262b33")}${ntBlur(gl, 1.4)}</defs>
<ellipse cx="60" cy="122" rx="38" ry="3" fill="#000" opacity=".26" filter="url(#${gl})"/>
<rect x="30" y="-7.5" width="60" height="128.5" fill="url(#${front})"/>
${arcMarquee(c, 30, -7.5, 60, 15, gl)}
<path d="M30 8.5 H90" stroke="#06080d" stroke-width="1.2"/>
<path d="M30 8.5 H90 L85 13.5 H35 Z" fill="#0d111a"/>${arcWell(c, [35, 13.5, 85, 45], [41, 17.5, 79, 42.2], sc)}
<path d="M35 45 H85 L90 57 H30 Z" fill="url(#${panel})"/>
${c.on ? `<path d="M30 57 H90" stroke="#ffd35c" stroke-width=".7" opacity=".9"/>` : ""}
${arcStick(c, 37.6, 53.6, p1, gl, 2)}${[[43, 49.8], [47.8, 49.4], [52.6, 49.8], [43.6, 53.8], [48.4, 53.4], [53.2, 53.8]].map(([x, y], i) => arcBtn(c, x, y, p1, 2, gl, ["1.1s", "", "1.6s", "", "", "1.3s"][i])).join("")}
${arcStick(c, 68, 53.6, p2, gl, 2, 1.3)}${[[73.4, 49.8], [78.6, 49.4], [83.8, 49.8], [74, 53.8], [79.2, 53.4], [84.4, 53.8]].map(([x, y], i) => arcBtn(c, x, y, p2, 2, gl, ["", "1.4s", "", "1.8s", "", ""][i])).join("")}
${arcBtn(c, 57.8, 48.6, "#ffd35c", 1.5, gl)}${arcBtn(c, 62.4, 48.6, "#ffd35c", 1.5, gl)}
<rect x="30" y="57" width="60" height="6" fill="#0b0e16"/><path d="M30 57.4 H90" stroke="#fff" stroke-width=".4" opacity=".15"/>
<rect x="30" y="63" width="60" height="1.6" fill="#06080d"/>
<rect x="46" y="67" width="28" height="26" rx="1.2" fill="url(#${door})" stroke="#15181d" stroke-width=".6"/>
<rect x="47.2" y="68.2" width="25.6" height="1.2" fill="#fff" opacity=".2"/>
${[52, 68].map((x) => `${c.on ? `<rect x="${x - 3.4}" y="72" width="6.8" height="9" rx=".8" fill="#ff3b30" opacity=".5" filter="url(#${gl})"/>` : ""}<rect x="${x - 3}" y="72.5" width="6" height="8" rx=".8" fill="${c.on ? "#ff4d3d" : "#5a2a2a"}" stroke="#15181d" stroke-width=".4"/><rect x="${x - .5}" y="73.6" width="1" height="4.6" rx=".3" fill="#15181d"/>`).join("")}
<rect x="50" y="84" width="20" height="5.6" rx=".6" fill="#15181d"/><rect x="56" y="85.8" width="8" height="2" rx=".6" fill="#3a404a"/>
<rect x="30" y="104" width="60" height="17" fill="#0b0e16"/><path d="M30 104 H90" stroke="${edge}" stroke-width="1"/>
${arcSides(28.6, 91.4, [[30, -7.5], [30, 8.5], [35, 13.5], [35, 45], [30, 57], [30, 121.5]], edge, `url(#${side})`)}
<rect x="28.2" y="-7.6" width="63.6" height="129.4" rx="1.2" fill="none" stroke="#fff" stroke-width=".6" opacity=".22"/>`;
}

// A water dispenser, chiller and carbonator (#140). Under the sink: its
// steel box seen three quarters, the CO2 cylinder with its gauge, the
// three-way tap on the worktop over a glass. Or a standing column with its
// display and the niche with three spouts. Cooling frosts the panel while the
// compressor blows its heat out of the grille; carbonating sends bubbles up
// and the gauge twitches; dispensing fills the glass, fizzing when sparkling.
const wdBub = (cx, y0, y1, n, dur, r = .7, col = "#fff") => Array.from({ length: n }, (_, i) => {
  const x = cx + ((i * 37) % 7 - 3) * .7, d = (i * dur / n).toFixed(2);
  return `<circle cx="${x.toFixed(1)}" cy="${y0}" r="${r}" fill="${col}" opacity="0"><animate attributeName="cy" values="${y0};${y1}" dur="${dur}s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${dur}s" begin="${d}s" repeatCount="indefinite"/></circle>`;
}).join("");
// The glass and what pours into it.
function wdGlass(x, y, c, w = 11, h = 15) {
  const pour = c.mode === "dispensing";
  const sparkling = c.water === "sparkling";
  // Cold water a deeper blue than still water; the glass's own shape holds it.
  const water = c.water === "cold" ? "#4fb3ec" : sparkling ? "#9fd6f3" : "#c4e6f7";
  const cid = `wg${Math.round(x * 10)}_${Math.round(y * 10)}`;
  const inside = `M${x + .5} ${y} L${x + 1.4} ${y + h - .5} H${x + w - 1.4} L${x + w - .5} ${y} Z`;
  const fill = pour ? `<clipPath id="${cid}"><path d="${inside}"/></clipPath><g clip-path="url(#${cid})"><rect x="${x}" y="${y + h}" width="${w}" height="${h}" fill="${water}" opacity=".85"><animate attributeName="y" values="${y + h};${y + 3.5};${y + 3.5}" keyTimes="0;.85;1" dur="4s" repeatCount="indefinite"/></rect></g>` : "";
  const fizz = pour && sparkling ? wdBub(x + w / 2, y + h - 2, y + 5, 6, 1.4, .55) : "";
  return `<path d="M${x} ${y} L${x + 1} ${y + h} H${x + w - 1} L${x + w} ${y}" fill="#e3f2fb" fill-opacity=".35" stroke="#9fb7c4" stroke-width=".7"/>${fill}${fizz}
<path d="M${x + 1.6} ${y + 2} L${x + 2.3} ${y + h - 2}" stroke="#fff" stroke-width=".7" opacity=".7"/>`;
}
function wdStream(x, y0, y1, c) {
  if (c.mode !== "dispensing") return "";
  const col = c.water === "cold" ? "#6ec1ee" : "#9fd6f3";
  return `<rect x="${x - .6}" y="${y0}" width="1.2" height="${y1 - y0}" fill="${col}" opacity=".9"/>
<rect x="${x - .25}" y="${y0}" width=".5" height="${y1 - y0}" fill="#fff" opacity=".7"><animate attributeName="opacity" values=".2;.8;.2" dur=".4s" repeatCount="indefinite"/></rect>
${c.water === "sparkling" ? wdBub(x, y1, y0, 4, .9, .35) : ""}`;
}
// Cold: a blue frost on the panel, little crystals coming and going.
const wdFrost = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#4fc3f7" opacity=".12"><animate attributeName="opacity" values=".06;.2;.06" dur="3s" repeatCount="indefinite"/></rect>`
  + [[.2, .2], [.75, .3], [.45, .55], [.15, .8], [.8, .75], [.5, .12]].map(([fx, fy], i) =>
    `<g opacity="0">${wdFlake(x + w * fx, y + h * fy, .55, "#29b6f6")}<animate attributeName="opacity" values="0;.9;0;0" keyTimes="0;.15;.4;1" dur="3.6s" begin="${(i * .6).toFixed(1)}s" repeatCount="indefinite"/></g>`).join("");
// The compressor's fan pushes its heat out of the grille.
const wdExhaust = (x, y, h, dir = 1) => [0, 1, 2].map(i => `<path d="M${x} ${y + h * (i + .5) / 3} h${4 * dir}" stroke="#b0bec5" stroke-width=".8" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="1.2s" begin="${i * .4}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${3 * dir} 0" dur="1.2s" begin="${i * .4}s" repeatCount="indefinite"/></path>`).join("");
const wdFlake = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${col}" stroke-width=".9" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -4 V4 M-1.2 -2.8 L0 -1.6 L1.2 -2.8 M-1.2 2.8 L0 1.6 L1.2 2.8" transform="rotate(${a})"/>`).join("")}</g>`;

// 1. Under the sink: a steel box with its CO2 cylinder, the tap on the worktop.
function ntWdUnderSink(c) {
  const k = ntId();
  const on = c.mode !== "off";
  const cooling = c.mode === "cooling", carb = c.mode === "carbonating", refill = c.mode === "refilling";
  const led = !on ? "#3a3f46" : c.alert ? "#ff9800" : cooling ? "#29b6f6" : carb ? "#80deea" : "#4caf50";
  return `<g transform="translate(-2.4 -8) scale(1.3)"><defs>
<linearGradient id="${k}wdSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9edf0"/><stop offset=".55" stop-color="#cfd6db"/><stop offset="1" stop-color="#aab3ba"/></linearGradient>
<linearGradient id="${k}wdSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa3aa"/><stop offset="1" stop-color="#848d94"/></linearGradient>
<linearGradient id="${k}wdChrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d969d"/><stop offset=".4" stop-color="#f4f6f7"/><stop offset="1" stop-color="#8d969d"/></linearGradient>
<linearGradient id="${k}wdCo2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d4248"/><stop offset=".35" stop-color="#6b737b"/><stop offset="1" stop-color="#2d3136"/></linearGradient>
<linearGradient id="${k}wdTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3efe8"/><stop offset="1" stop-color="#ddd5c8"/></linearGradient><filter id="${k}wdSh" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="1.2"/></filter></defs>
<path d="M35 95.6 H70 L75.4 91.4 H40.4 Z" fill="#000" opacity=".16" filter="url(#${k}wdSh)"/><path d="M19.4 95.4 Q27 97.6 34.6 95.4 Q27 93.6 19.4 95.4 Z" fill="#000" opacity=".2" filter="url(#${k}wdSh)"/>
<path d="M4 34 H92 L88 39 H8 Z" fill="url(#${k}wdTop)"/><rect x="8" y="39" width="80" height="2.2" fill="#c8bfb1"/>
<rect x="58" y="31" width="7" height="3.4" rx="1" fill="url(#${k}wdChrome)"/>
<rect x="59.6" y="12" width="3.8" height="20" rx="1.6" fill="url(#${k}wdChrome)"/>
<path d="M61.5 13 Q61.5 5 53 5 Q45 5 45 12 V15" stroke="url(#${k}wdChrome)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M61.5 13 Q61.5 5 53 5 Q45 5 45 12 V15" stroke="#fff" stroke-width=".5" fill="none" opacity=".6"/>
<rect x="43.6" y="14.6" width="2.8" height="1.6" rx=".5" fill="#8d969d"/>
${[0, 1, 2].map(i => { const y = 16 + i * 5; const open = c.mode === "dispensing" && ["still", "cold", "sparkling"].indexOf(c.water || "cold") === i;
  return `<g transform="rotate(${open ? -28 : 0} 63.4 ${y})"><rect x="62.8" y="${y - .7}" width="6.4" height="1.4" rx=".7" fill="url(#${k}wdChrome)"/><circle cx="69.4" cy="${y}" r="1.25" fill="${["#9fd6f3", "#3a8fd0", "#80deea"][i]}" opacity="${on ? 1 : .55}"/></g>`; }).join("")}
${wdStream(45, 16.3, 30.5, c)}
${wdGlass(39.5, 18, c, 11, 15.5)}
<path d="M61.5 41 V50 Q61.5 53 58 53 H52" stroke="#4fc3f7" stroke-width="1" fill="none" opacity=".8"/>
<path d="M27 70 V58 Q27 54 31 54 H39" stroke="#b0bec5" stroke-width=".9" fill="none"/>
<path d="M36 56 L41 52 H74 L69 56 Z" fill="#dfe4e7"/>
<path d="M69 56 L74 52 V91 L69 95 Z" fill="url(#${k}wdSide)"/>
${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M70.2 ${62 + i * 3.6} l2.6 -2" stroke="#5f686f" stroke-width=".8"/>`).join("")}
<rect x="36" y="56" width="33" height="39" fill="url(#${k}wdSteel)"/>
<rect x="43" y="57" width="19" height="38" fill="#e2e7ea" stroke="#b6bec4" stroke-width=".4"/>
<rect x="38.2" y="70" width="3.2" height="3.6" rx=".4" fill="${on ? "#2e7d32" : "#33691e"}"/><rect x="38.6" y="70.4" width="2.4" height="1.4" fill="${on ? "#8bc34a" : "#556b2f"}"/>
<circle cx="65.5" cy="63" r="2.2" fill="#1a3a6b"/><path d="M65.5 63 l1.3 -.9" stroke="#fff" stroke-width=".5"/>
<circle cx="65.5" cy="69" r=".9" fill="${led}">${cooling || carb ? `<animate attributeName="opacity" values="1;.4;1" dur="1.4s" repeatCount="indefinite"/>` : ""}</circle>
<rect x="38" y="95" width="3" height="1.6" fill="#222"/><rect x="64" y="95" width="3" height="1.6" fill="#222"/>
${c.mode === "dispensing" && (c.water || "cold") === "cold" ? [[47, 63], [57, 70], [50, 80], [59, 88]].map(([fx, fy], i) => `<g opacity="0">${wdFlake(fx, fy, .6, "#29b6f6")}<animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${(i * .45).toFixed(2)}s" repeatCount="indefinite"/></g>`).join("") : ""}
${cooling ? wdFrost(43, 57, 19, 38) + wdExhaust(75, 62, 24) : ""}
${refill ? `<path d="M90 84 H80 Q77 84 77 81 V78 H73" stroke="#0288d1" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M90 84 H80 Q77 84 77 81 V78 H73" stroke="#4fc3f7" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M90 84 H80 Q77 84 77 81 V78 H73" stroke="#e1f5fe" stroke-width=".6" fill="none" stroke-dasharray="1.4 1.8"><animate attributeName="stroke-dashoffset" values="8;0" dur=".5s" repeatCount="indefinite"/></path>
<rect x="38.4" y="78" width="2.6" height="14" rx=".6" fill="#15202b" stroke="#78909c" stroke-width=".3"/><rect x="38.8" y="91.6" width="1.8" height="0" fill="#29b6f6"><animate attributeName="y" values="91.6;79;79" keyTimes="0;.85;1" dur="3s" repeatCount="indefinite"/><animate attributeName="height" values="0;12.6;12.6" keyTimes="0;.85;1" dur="3s" repeatCount="indefinite"/></rect>` : ""}
${refill ? "" : `<path d="M90 84 H80 Q77 84 77 81 V78 H73" stroke="#90a4ae" stroke-width="1.3" fill="none"/>`}<rect x="86" y="82.4" width="3" height="3.2" rx=".5" fill="#78909c"/>
<path d="M20 60 Q20 56 24 55.5 H30 Q34 56 34 60 V95 H20 Z" fill="url(#${k}wdCo2)"/>
<rect x="20" y="66" width="14" height="5" fill="${c.co2Low ? "#ff9800" : "#c9d2d8"}" opacity=".9"/>
<text x="27" y="70" font-size="3.4" text-anchor="middle" fill="#263238" font-family="sans-serif" font-weight="700">CO\u2082</text>
<rect x="25.4" y="51.5" width="3.2" height="4.4" fill="#6d757c"/>
<circle cx="27" cy="49.6" r="3" fill="#eceff1" stroke="#78909c" stroke-width=".6"/>
<path d="M27 49.6 L${c.co2Low ? 25.2 : 28.6} ${c.co2Low ? 50.8 : 48}" stroke="${c.co2Low ? "#e53935" : "#263238"}" stroke-width=".6">${carb ? `<animateTransform attributeName="transform" type="rotate" values="0 27 49.6;-25 27 49.6;0 27 49.6" dur=".8s" repeatCount="indefinite"/>` : ""}</path>
${carb ? wdBub(52.5, 90, 60, 7, 1.6, .7, "#80deea") : ""}
${c.alert ? `<g transform="translate(78 62)"><circle r="5" fill="#ff9800"/><text y="2.1" font-size="6" text-anchor="middle" fill="#fff" font-weight="700" font-family="sans-serif">!</text></g>` : ""}
</g>`;
}

// 2. A standing column, like an office water cooler: its display, the niche
// with the taps, the drip tray.
function ntWdColumn(c) {
  const k = ntId();
  const on = c.mode !== "off";
  const cooling = c.mode === "cooling", carb = c.mode === "carbonating", refill = c.mode === "refilling";
  const body = c.body || "#3a3f45", hi = c.hi || "#555b62";
  const disp = on ? "#e0f7fa" : "#20242a";
  return `<g transform="translate(-2.4 -8) scale(1.3)"><defs>
<linearGradient id="${k}wcBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${hi}"/><stop offset=".6" stop-color="${body}"/><stop offset="1" stop-color="${body}"/></linearGradient>
<linearGradient id="${k}wcNiche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1d21"/><stop offset="1" stop-color="#2c3137"/></linearGradient></defs>
<filter id="${k}wcSh" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="1.2"/></filter><path d="M31.5 100.4 H60.5 L65 98 H36 Z" fill="#000" opacity=".2" filter="url(#${k}wcSh)"/>
${(() => {
  // The column as a rounded box seen three quarters: its top and right side
  // follow the rounded corners, from the silhouette at the top left to the
  // one at the bottom right.
  const x0 = 32, x1 = 60, y0 = 8, y1 = 100, r = 3.5, dx = 4, dy = -2, f = (v) => +v.toFixed(2);
  const t1 = [f(x0 + r - r * .447), f(y0 + r - r * .894)], t2 = [f(x1 - r + r * .447), f(y1 - r + r * .894)], m = [f(x1 - r + r * .707), f(y0 + r - r * .707)];
  const b = ([x, y]) => `${f(x + dx)} ${f(y + dy)}`;
  const top = `M${t1.join(" ")} A${r} ${r} 0 0 1 ${x0 + r} ${y0} H${x1 - r} A${r} ${r} 0 0 1 ${m.join(" ")} L${b(m)} A${r} ${r} 0 0 0 ${b([x1 - r, y0])} H${f(x0 + r + dx)} A${r} ${r} 0 0 0 ${b(t1)} Z`;
  const side = `M${m.join(" ")} A${r} ${r} 0 0 1 ${x1} ${y0 + r} V${y1 - r} A${r} ${r} 0 0 1 ${t2.join(" ")} L${b(t2)} A${r} ${r} 0 0 0 ${b([x1, y1 - r])} V${f(y0 + r + dy)} A${r} ${r} 0 0 0 ${b(m)} Z`;
  return `<path d="${side}" fill="${body}"/><path d="${side}" fill="#000" opacity=".22"/><path d="${top}" fill="${hi}"/><path d="${top}" fill="#fff" opacity=".12"/>`;
})()}
<rect x="32" y="8" width="28" height="92" rx="3.5" fill="url(#${k}wcBody)"/>
<rect x="34.5" y="12" width="23" height="7" rx="1.2" fill="#0f1215"/>
${on ? `<text x="46" y="17.5" font-size="4.6" text-anchor="middle" fill="${cooling ? "#4fc3f7" : "#e0f7fa"}" font-family="monospace" font-weight="700">${c.temp != null ? c.temp + "\u00b0" : "--"}</text>
<g>${wdFlake(37.8, 15.5, .38, cooling ? "#4fc3f7" : "#607d8b")}${cooling ? `<animate attributeName="opacity" values="1;.35;1" dur="1.4s" repeatCount="indefinite"/>` : ""}</g>${carb ? wdBub(54.5, 17.4, 13.2, 4, 1, .55, "#80deea") : `<g fill="#607d8b"><circle cx="54" cy="16.6" r=".7"/><circle cx="55.4" cy="15" r=".55"/><circle cx="53.6" cy="14.3" r=".45"/></g>`}` : ""}
<rect x="34.5" y="21" width="23" height="27" rx="1.5" fill="url(#${k}wcNiche)"/>
<rect x="34.5" y="21" width="23" height="3.2" rx="1" fill="#0b0d10"/>
${[40, 46, 52].map((x, i) => `<rect x="${x - 1.3}" y="23.5" width="2.6" height="2.6" rx=".6" fill="#b0bec5"/><circle cx="${x}" cy="22.4" r=".5" fill="${on ? ["#9fd6f3", "#3a8fd0", "#80deea"][i] : "#455a64"}"/>`).join("")}
${wdStream(c.water === "still" ? 40 : c.water === "sparkling" ? 52 : 46, 26.1, 43.2, c)}
${wdGlass((c.water === "still" ? 40 : c.water === "sparkling" ? 52 : 46) - 4.5, 31, c, 9, 12.4)}
<rect x="35.5" y="43.5" width="21" height="2.6" rx=".8" fill="#5f6870"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${37 + i * 3.2}" y="44.2" width="1.6" height="1.2" fill="#3b4249"/>`).join("")}
<path d="M34 54 H58" stroke="#000" stroke-width=".4" opacity=".35"/>
<path d="M34 90 H58" stroke="#000" stroke-width=".4" opacity=".35"/>
${c.mode === "dispensing" && (c.water || "cold") === "cold" ? [[38, 60], [52, 66], [42, 76], [54, 84]].map(([fx, fy], i) => `<g opacity="0">${wdFlake(fx, fy, .6, "#29b6f6")}<animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${(i * .45).toFixed(2)}s" repeatCount="indefinite"/></g>`).join("") : ""}
${cooling ? wdFrost(34.5, 21, 23, 27) + wdExhaust(65, 70, 20) : ""}
${refill ? `<rect x="40" y="58" width="12" height="26" rx="1.2" fill="#15202b" stroke="#78909c" stroke-width=".4"/><rect x="41" y="83" width="10" height="0" fill="#29b6f6" opacity=".9"><animate attributeName="y" values="83;60;60" keyTimes="0;.85;1" dur="3s" repeatCount="indefinite"/><animate attributeName="height" values="0;23;23" keyTimes="0;.85;1" dur="3s" repeatCount="indefinite"/></rect>` : ""}
${c.co2Low ? `<g transform="translate(46 94)"><rect x="-8" y="-3" width="16" height="6" rx="1" fill="#ff9800"><animate attributeName="opacity" values="1;.5;1" dur="1.2s" repeatCount="indefinite"/></rect><text y="1.6" font-size="4" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="700">CO\u2082</text></g>` : ""}
<rect x="33" y="98" width="26" height="2" rx=".8" fill="#1d2024"/>
${c.alert ? `<g transform="translate(70 22)"><circle r="5" fill="#ff9800"/><text y="2.1" font-size="6" text-anchor="middle" fill="#fff" font-weight="700" font-family="sans-serif">!</text></g>` : ""}
</g>`;
}

// A 1970s jukebox (HACF #200) seen from the front: the header with its two
// blocks of big blue selection keys on a curving surface, the trim arching
// over the display, the keypad, the inclined glass of title cards, the
// chrome bar with its blue letters, three grilles backlit blue. Playing, the
// keys pulse like a VU meter and a red frame hops from card to card.
function ntJukebox(c) {
  const on = c.on, play = c.playing;
  const body = ntId(), chrome = ntId(), glow = ntId(), grillPat = ntId(), glass = ntId(), soft = ntId(), grillGlow = ntId(), side = ntId();
  const blue = "#3d8bff";
  // The selection keys: big blue squares in two blocks on the header's
  // shoulders, on a surface curving away, so each reads as a trapezoid,
  // narrower and flatter towards the top; a VU meter while it plays.
  const bil = (q, u, v) => { const [a, b, cc, d] = q; const top = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], bot = [d[0] + (cc[0] - d[0]) * u, d[1] + (cc[1] - d[1]) * u]; return [arcN(top[0] + (bot[0] - top[0]) * v), arcN(top[1] + (bot[1] - top[1]) * v)]; };
  const rowsV = [[.02, .24], [.32, .6], [.68, 1]];
  const keys = (q, flip) => rowsV.map(([v0, v1], r) => [0, 1, 2, 3].map((k) => {
    const kk = flip ? 3 - k : k, u0 = kk * .26 + .015, u1 = u0 + .21;
    const p = [bil(q, u0, v0), bil(q, u1, v0), bil(q, u1, v1), bil(q, u0, v1)];
    const lit = on && (play || r >= 1 || k % 2);
    const anim = play ? `<animate attributeName="opacity" values="${[".35;1;.35", "1;.4;1", ".55;1;.3", "1;.6;1"][(r + k) % 4]}" dur="${(.5 + ((r * 3 + k) % 5) * .12).toFixed(2)}s" repeatCount="indefinite"/>` : "";
    return `<path d="M${p.map((xy) => xy.join(" ")).join(" L")} Z" fill="${lit ? blue : "#1a2236"}">${anim}</path><path d="M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]}" stroke="#fff" stroke-width=".3" opacity="${lit ? .45 : .12}"/>`;
  }).join("")).join("");
  const qL = [[28.5, 3.2], [45, 2.6], [43.6, 14.6], [24.2, 14.6]], qR = [[75, 2.6], [91.5, 3.2], [95.8, 14.6], [76.4, 14.6]];
  // The trim around them: orange outside, cyan inside, arching over the
  // display between the two blocks.
  const trim = (k) => `M${23.5 + k} ${16.4 - k} V${arcN(4 - k * .4)} Q${23.5 + k} ${1 + k} ${27 + k} ${1 + k} H${93 - k} Q${96.5 - k} ${1 + k} ${96.5 - k} ${arcN(4 - k * .4)} V${16.4 - k} M${23.5 + k} ${16.4 - k} H${45 - k} V${arcN(8.6 + k)} Q${45 - k} ${arcN(6.2 + k)} ${48 - k} ${arcN(6.2 + k)} H${72 + k} Q${75 + k} ${arcN(6.2 + k)} ${75 + k} ${arcN(8.6 + k)} V${16.4 - k} H${96.5 - k}`;
  // Title cards: eight columns, five rows, laid on the inclined glass so
  // each follows its trapezoid, the columns fanning out towards the bottom.
  const gq = [[23.2, 27.4], [96.8, 27.4], [103.6, 48.8], [16.4, 48.8]];
  const picks = [[0, 0], [2, 2], [5, 1], [3, 4], [6, 3]];
  const quad = (u0, u1, v0, v1) => [bil(gq, u0, v0), bil(gq, u1, v0), bil(gq, u1, v1), bil(gq, u0, v1)];
  const P = (p) => `M${p.map((xy) => xy.join(" ")).join(" L")} Z`;
  const cards = [0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
    const u0 = k / 8 + .008, u1 = (k + 1) / 8 - .008, v0 = r / 5 + .02, v1 = (r + 1) / 5 - .03;
    const top = (k + r) % 3 ? "#d8e46a" : "#8fd36a";
    const pi = picks.findIndex(([pk, pr]) => pk === k && pr === r);
    const hl = play && pi >= 0 ? `<path d="${P(quad(u0, u1, v0, v1))}" fill="none" stroke="#ff5252" stroke-width=".6" opacity="0"><animate attributeName="opacity" values="${picks.map((_, x) => (x === pi ? 1 : 0)).join(";")}" calcMode="discrete" dur="6s" repeatCount="indefinite"/></path>` : "";
    return `<path d="${P(quad(u0, u1, v0, v1))}" fill="${on ? "#fbfbe6" : "#9a9c88"}"/><path d="${P(quad(u0, u1, v0, v0 + (v1 - v0) * .3))}" fill="${on ? top : "#6f7550"}"/><path d="${P(quad(u0 + .015, u1 - .015, v0 + (v1 - v0) * .55, v0 + (v1 - v0) * .65))}" fill="#7a7a6a" opacity=".5"/>${hl}`;
  }).join("")).join("");
  const pick = "";
  const letters = "JUKEBOX".split("").map((ch, i) => { const x = arcN(26 + i * 11.3);
    return `<rect x="${arcN(x - 3)}" y="53.2" width="6" height="4.2" rx=".6" fill="${on ? "#0a1f4a" : "#20242b"}" stroke="${on ? blue : "#3a3f48"}" stroke-width=".4"/>${on ? `<rect x="${arcN(x - 3)}" y="53.2" width="6" height="4.2" rx=".6" fill="${blue}" opacity=".35" filter="url(#${soft})"/>` : ""}<text x="${x}" y="56.5" font-size="3.3" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" fill="${on ? "#9cc4ff" : "#4a505a"}">${ch}${play ? `<animate attributeName="opacity" values="1;.45;1" dur="1.4s" begin="${(i * .2).toFixed(1)}s" repeatCount="indefinite"/>` : ""}</text>`; }).join("");
  // Three grilles, rounded, the geometric cloth backlit blue.
  const grille = (x, w) => { const y = 62, h = 50, gid = ntId();
    const shape = `M${x + 3} ${y} H${x + w - 3} Q${x + w} ${y} ${x + w} ${y + 4} V${y + h - 6} Q${x + w} ${y + h} ${x + w - 4} ${y + h} H${x + 4} Q${x} ${y + h} ${x} ${y + h - 6} V${y + 4} Q${x} ${y} ${x + 3} ${y} Z`;
    return `<clipPath id="${gid}"><path d="${shape}"/></clipPath><path d="${shape}" fill="${on ? "#0d2a5c" : "#1c232c"}" stroke="#7b838e" stroke-width="1"/>
<g clip-path="url(#${gid})">${on ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${grillGlow})">${play ? `<animate attributeName="opacity" values=".7;1;.75;1;.7" dur="1.1s" repeatCount="indefinite"/>` : ""}</rect>` : ""}
${Array.from({ length: 8 }, (_, i) => { const m = i * 2.6; if (w - 3 - 2 * m <= 0 || h - 4 - 3.2 * m <= 0) return ""; return `<rect x="${arcN(x + 1.5 + m)}" y="${arcN(y + 2 + m * 1.6)}" width="${arcN(w - 3 - 2 * m)}" height="${arcN(h - 4 - 3.2 * m)}" fill="none" stroke="${on ? (i % 2 ? "#8fe0ff" : "#4f7fb8") : (i % 2 ? "#5e6e70" : "#3b464a")}" stroke-width="1.1" stroke-dasharray="1.6 1.2" opacity=".85"/>`; }).join("")}
<path d="M${x} ${y} L${x + w} ${y + h}" stroke="#fff" stroke-width="4" opacity=".05"/></g>`; };
  return `<defs><linearGradient id="${body}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c1f24"/><stop offset=".5" stop-color="#2b2f36"/><stop offset="1" stop-color="#16181c"/></linearGradient>
<linearGradient id="${chrome}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".55" stop-color="#d9dee3"/><stop offset="1" stop-color="#7d858f"/></linearGradient>
<radialGradient id="${grillGlow}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#5aa9ff"/><stop offset="1" stop-color="#0b2d6b"/></radialGradient>
<linearGradient id="${glass}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="${soft}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"/></filter>
<filter id="${glow}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>
<ellipse cx="60" cy="123" rx="50" ry="2.6" fill="#000" opacity=".18" filter="url(#${soft})"/>
${on ? `<rect x="8" y="58" width="104" height="58" rx="8" fill="${blue}" opacity="${play ? .22 : .14}" filter="url(#${glow})">${play ? `<animate attributeName="opacity" values=".12;.28;.12" dur="1.1s" repeatCount="indefinite"/>` : ""}</rect>` : ""}
<path d="M24 -2 H96 Q100 -2 100 2 V26 L106 50 H107 V120 Q107 122 105 122 H15 Q13 122 13 120 V50 H14 L20 26 V2 Q20 -2 24 -2 Z" fill="url(#${body})"/>
<rect x="22.5" y="0" width="75" height="17" rx="1.2" fill="#0a0c10"/>
<path d="${trim(0)}" fill="none" stroke="${on ? "#f2a33a" : "#5a4a2a"}" stroke-width=".7"/><path d="${trim(1)}" fill="none" stroke="${on ? "#4fd8e8" : "#2a4a50"}" stroke-width=".5"/>
${keys(qL, false)}${keys(qR, true)}
<path d="M53 3.2 Q60 1.9 67 3.2" stroke="${on ? "#ffd43a" : "#5a4a2a"}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<rect x="48.5" y="9" width="23" height="6" rx=".6" fill="${on ? "#262b31" : "#15181d"}" stroke="#3a404a" stroke-width=".3"/>
<rect x="50" y="10.2" width="8" height="1" fill="#8a9099" opacity=".5"/><rect x="50" y="12.4" width="6" height="1" fill="#8a9099" opacity=".5"/><circle cx="60.5" cy="11.6" r=".5" fill="${on ? "#ff5252" : "#3a2020"}"/>
${on ? `<text x="67" y="13.5" font-size="3" text-anchor="middle" font-family="monospace" font-weight="700" fill="#6ec1ff">${play ? "B7" : "--"}${play ? `<animate attributeName="opacity" values="1;.5;1" dur="1s" repeatCount="indefinite"/>` : ""}</text>` : ""}
<rect x="22.5" y="18" width="75" height="6.6" rx=".6" fill="#aab2bb"/><rect x="22.5" y="18" width="75" height="1.1" fill="#eef1f4" opacity=".8"/>
<rect x="24" y="19.4" width="14" height="3.8" rx=".5" fill="#12151a"/><rect x="25.5" y="20.6" width="7" height="1.4" rx=".3" fill="${on ? "#3d6dd8" : "#2a3040"}"/><rect x="32.8" y="20.6" width="3.6" height="1.4" rx=".3" fill="${on ? "#d8503d" : "#402a2a"}"/>
<rect x="43.4" y="19.4" width="33.2" height="3.8" rx=".5" fill="#12151a"/>
<rect x="44.2" y="19.9" width="2.4" height="2.8" rx=".5" fill="${on ? "#f0e6b0" : "#4a4636"}"/>
${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, k) => { const x = arcN(47.8 + k * 2.8); return `<rect x="${x}" y="19.9" width="2.3" height="2.8" rx=".5" fill="${on ? "#4d8cff" : "#232a36"}"/><rect x="${x}" y="19.9" width="2.3" height=".7" rx=".3" fill="#fff" opacity="${on ? .35 : .08}"/><text x="${arcN(x + 1.15)}" y="22.2" font-size="1.7" text-anchor="middle" font-family="Arial, sans-serif" fill="${on ? "#e3eeff" : "#4a5260"}">${d}</text>`; }).join("")}
<rect x="81" y="19.4" width="9" height="3.8" rx=".5" fill="#12151a"/><rect x="82.4" y="20.6" width="5.5" height="1.2" rx=".3" fill="#c9ced6" opacity=".5"/>
<rect x="91" y="19.2" width="1.4" height="4.2" rx=".4" fill="${on ? "#3fe0d0" : "#24403e"}"/><circle cx="95" cy="21.3" r="1.2" fill="#2b3038" stroke="#8a9099" stroke-width=".3"/>
<path d="M21.5 25 H98.5 L106 50 H14 Z" fill="#0b0d11"/>
${on ? `<path d="M21.5 27.5 H98.5 L103.5 49 H16.5 Z" fill="#f4ffb0" opacity=".25" filter="url(#${soft})"/>` : ""}
${cards}${pick}
<path d="M21.5 25 H98.5 L106 50 H14 Z" fill="url(#${glass})"/>
<circle cx="60" cy="51.2" r=".9" fill="#c9ced6"/>
<rect x="12" y="52" width="96" height="6.8" rx="1.6" fill="url(#${chrome})"/>${[53.6, 55.4, 57.2].map((y) => `<path d="M13 ${y} H107" stroke="#6d757e" stroke-width=".25" opacity=".6"/>`).join("")}
${letters}
${grille(17, 26)}${grille(47, 26)}${grille(77, 26)}
<rect x="13" y="115" width="94" height="7" rx="1" fill="#101216"/>
<path d="M13 50 V120 M107 50 V120" stroke="#3c414a" stroke-width=".8"/>`;
}

// A virtual pinball cabinet (pincab, HACF #203), three quarters from the
// front left and drawn from a small 3D model, so each face, leg and button
// sits in its own plane: the backbox with its backglass and score display,
// the playfield screen under glass, the side art, the legs on the floor.
// In its menu the lights chase; on a table, the ball runs and the flippers
// strike, and the backglass shows the table's own picture.
// The ball's run on the playfield, as [x, y, time] in the playfield's own
// units (30 across, 60 from the back): struck by the left flipper, it hits
// the left bumper, then the right one, rounds the top arch, comes down the
// left lane onto the slingshot, rolls to the right flipper, is struck again,
// hits the bottom bumper and falls back onto the left flipper. Each contact
// is the bumper's radius plus the ball's away from its centre.
const PB_DUR = 5;
const PB_HIT = { a: .15, b: .24, sling: .55, right: .7, c: .8 };
const PB_PATH = [[13.7, 51.5, 0], [13.7, 51.5, .02], [11.3, 18.2, .15], [17.8, 17.6, .24], [24, 10, .29], [20.5, 5.2, .32], [15, 4.4, .34], [9.5, 5.2, .36], [6, 9, .39], [5.2, 28, .46],
  [8.6, 44, .55], [16.3, 51.5, .66], [16.3, 51.5, .7], [14.2, 25.6, .8], [13.7, 51.5, .97], [13.7, 51.5, 1]];
const pbT = (v) => Math.max(0, Math.min(1, v)).toFixed(3);
function arcPincab(c) {
  const sideG = ntId(), glassG = ntId(), blur = ntId(), soft = ntId(), dots = ntId();
  const on = c.on, play = c.playing;
  const [edge] = ARC_COLORS[c.color] || ARC_COLORS.purple;
  // The lit trim and side art: the frame colour, lighter.
  const neon = "#" + [1, 3, 5].map((i) => Math.round((parseInt(edge.slice(i, i + 2), 16) + 255 * 1.2) / 2.2).toString(16).padStart(2, "0")).join("");
  // x across (0 left, 30 right), y up from the floor, z along (0 back, 60 front).
  const s = 1.06, ex = [s, -s / 3], ez = [s * .933, s * .433], ey = [0, -s], O = [16.4, 92.8];
  const p = (x, y, z) => [arcN(O[0] + x * ex[0] + z * ez[0]), arcN(O[1] + x * ex[1] + z * ez[1] + y * ey[1])];
  const P = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ") + " Z";
  const poly = (pts, fill, extra = "") => `<path d="${P(pts.map((q) => p(...q)))}" fill="${fill}" ${extra}/>`;
  // A plane through o spanned by u and v (3D), for drawing in its own units.
  const plane = (o, u, v) => { const a = p(...o), b = p(o[0] + u[0], o[1] + u[1], o[2] + u[2]), d = p(o[0] + v[0], o[1] + v[1], o[2] + v[2]);
    return `matrix(${arcN(b[0] - a[0])} ${arcN(b[1] - a[1])} ${arcN(d[0] - a[0])} ${arcN(d[1] - a[1])} ${a[0]} ${a[1]})`; };
  const W = 30, L = 60, yb = 23, ytB = 41, ytF = 38, bbH = 38, bbD = 7;
  const yt = (z) => ytB + (ytF - ytB) * z / L;
  // A leg: a square tube from under the body to the floor, its leveler foot.
  const leg = (x, z) => { const t = 1.6, y0 = yb - .2;
    return poly([[x, y0, z + t], [x + t, y0, z + t], [x + t, 1.2, z + t], [x, 1.2, z + t]], "#2a2f38")
      + poly([[x, y0, z], [x, y0, z + t], [x, 1.2, z + t], [x, 1.2, z]], "#1a1e25")
      + `<g transform="${plane([x + t / 2, 1.2, z + t / 2], [1, 0, 0], [0, -1, 0])}"><rect x="-.5" y="0" width="1" height=".9" fill="#5b636e"/></g>`
      + `<g transform="${plane([x + t / 2, 0, z + t / 2], [1, 0, 0], [0, 0, 1])}"><ellipse rx="1.3" ry="1.3" fill="#11141a"/></g>`; };
  // Floor shadow under the cabinet and each foot.
  const shadow = poly([[-1, 0, -1], [W + 1, 0, -1], [W + 1, 0, L + 1], [-1, 0, L + 1]], "#000", `opacity=".11" filter="url(#${blur})"`)
    + [[1, 1], [W - 1, 1], [1, L - 1], [W - 1, L - 1]].map(([x, z]) => `<g transform="${plane([x, 0, z], [1, 0, 0], [0, 0, 1])}"><ellipse rx="2" ry="2" fill="#000" opacity=".3" filter="url(#${soft})"/></g>`).join("");
  // Playfield, in its own frame: 30 across, 60 from the back.
  const pfMat = plane([0, ytB, 0], [1, 0, 0], [0, (ytF - ytB) / L, 1]);
  const playfield = `<g transform="${pfMat}">
<rect x="1.4" y="1" width="27.2" height="57" fill="${on ? "#0d1430" : "#0b0e15"}"/>
${on ? `<path d="M3 57 V18 Q3 4 15 4 Q27 4 27 18 V57" fill="none" stroke="${neon}" stroke-width=".8" opacity=".7"/>
${[[9.5, 15, PB_HIT.a], [20.5, 15, PB_HIT.b], [15, 22, PB_HIT.c]].map(([x, y, hit], i) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${["#ff5252", "#ffd740", "#40c4ff"][i]}">${play ? `<animate attributeName="opacity" values=".55;.55;1;.55;.55" keyTimes="0;${pbT(hit - .01)};${pbT(hit)};${pbT(hit + .05)};1" dur="${PB_DUR}s" repeatCount="indefinite"/><animate attributeName="r" values="2.6;2.6;3.2;2.6;2.6" keyTimes="0;${pbT(hit - .01)};${pbT(hit)};${pbT(hit + .05)};1" dur="${PB_DUR}s" repeatCount="indefinite"/>` : `<animate attributeName="opacity" values="1;.35;1" dur="1.6s" begin="${i * .3}s" repeatCount="indefinite"/>`}</circle><circle cx="${x}" cy="${y}" r="1.1" fill="#fff" opacity=".8"/>`).join("")}
<path d="M5.5 40 L9.5 49 L5.5 47 Z" fill="${edge}" stroke="#fff" stroke-width=".3">${play ? `<animate attributeName="fill" values="${edge};${edge};#fff;${edge};${edge}" keyTimes="0;${pbT(PB_HIT.sling - .01)};${pbT(PB_HIT.sling)};${pbT(PB_HIT.sling + .04)};1" dur="${PB_DUR}s" repeatCount="indefinite"/>` : ""}</path><path d="M24.5 40 L20.5 49 L24.5 47 Z" fill="${edge}" stroke="#fff" stroke-width=".3"/>
${[0, 1, 2, 3, 4].map(i => `<circle cx="${7 + i * 4}" cy="31" r=".9" fill="#ffd740"><animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="${i * .3}s" repeatCount="indefinite"/></circle>`).join("")}
${[0, 1, 2].map(i => `<path d="M${10 + i * 5} 36 l1.2 2.4 h-2.4 z" fill="${neon}"><animate attributeName="opacity" values=".2;1;.2" dur="1.2s" begin="${i * .4}s" repeatCount="indefinite"/></path>`).join("")}
<path d="M9.5 51 L14 54" stroke="#fff" stroke-width="1.6" stroke-linecap="round">${play ? `<animateTransform attributeName="transform" type="rotate" values="0 9.5 51;-35 9.5 51;-35 9.5 51;0 9.5 51;0 9.5 51" keyTimes="0;.02;.05;.1;1" dur="${PB_DUR}s" repeatCount="indefinite"/>` : ""}</path>
<path d="M20.5 51 L16 54" stroke="#fff" stroke-width="1.6" stroke-linecap="round">${play ? `<animateTransform attributeName="transform" type="rotate" values="0 20.5 51;0 20.5 51;35 20.5 51;35 20.5 51;0 20.5 51;0 20.5 51" keyTimes="0;${pbT(PB_HIT.right)};${pbT(PB_HIT.right + .02)};${pbT(PB_HIT.right + .05)};${pbT(PB_HIT.right + .1)};1" dur="${PB_DUR}s" repeatCount="indefinite"/>` : ""}</path>
${play ? `<circle r="1.1" fill="#e8eef5" stroke="#9aa6b2" stroke-width=".25"><animateMotion values="${PB_PATH.map(([x, y]) => `${x},${y}`).join(";")}" keyTimes="${PB_PATH.map(([, , t]) => t).join(";")}" calcMode="linear" dur="${PB_DUR}s" repeatCount="indefinite"/></circle>` : ""}` : ""}
<path d="M2 2 L12 2 L4 56 L2 56 Z" fill="#fff" opacity="${on ? .06 : .09}"/>
</g>`;
  // Backbox on the back of the cabinet: front face upright, side and top.
  const bz0 = -bbD + 1, bz1 = 1;
  const bbFront = plane([0, ytB + bbH, bz1], [1, 0, 0], [0, -1, 0]);
  const bgArt = on ? (c.image ? `<image href="${esc(c.image)}" x="2" y="2" width="26" height="23" preserveAspectRatio="xMidYMid slice"/>`
    : `<rect x="2" y="2" width="26" height="23" fill="#170a2e"/>
<circle cx="15" cy="12" r="8" fill="${edge}" opacity=".5"><animate attributeName="r" values="7;9;7" dur="2s" repeatCount="indefinite"/></circle>
<text x="15" y="14.5" font-size="6" text-anchor="middle" font-weight="900" font-style="italic" fill="#fff" stroke="${edge}" stroke-width=".4" font-family="Arial Black, Arial, sans-serif">PINBALL</text>
${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${3.5 + i * 3.3}" cy="23" r=".7" fill="#ffd740"><animate attributeName="opacity" values="1;.1;1" dur=".9s" begin="${i * .11}s" repeatCount="indefinite"/></circle>`).join("")}`) : `<rect x="2" y="2" width="26" height="23" fill="#0c0f16"/>`;
  const dmd = !on ? "" : play ? `<text x="15" y="31.2" font-size="3.4" text-anchor="middle" fill="#ff9f2e" font-family="monospace" font-weight="700">1,250,400<animate attributeName="opacity" values="1;.6;1" dur=".3s" repeatCount="indefinite"/></text>`
    : `<text x="15" y="31" font-size="3" text-anchor="middle" fill="#ff9f2e" font-family="monospace" font-weight="700">PRESS START<animate attributeName="opacity" values="1;0;1" dur="1s" calcMode="discrete" repeatCount="indefinite"/></text>`;
  const backbox = poly([[0, ytB, bz0], [0, ytB + bbH, bz0], [0, ytB + bbH, bz1], [0, ytB, bz1]], "#161b25")
    + poly([[0, ytB + bbH, bz0], [W, ytB + bbH, bz0], [W, ytB + bbH, bz1], [0, ytB + bbH, bz1]], "#2a313d")
    + `<g transform="${bbFront}"><rect width="30" height="${bbH}" fill="#0b0e14"/>${bgArt}<rect x="2" y="2" width="26" height="23" fill="url(#${glassG})"/>
<rect x="5" y="27" width="20" height="5.6" rx=".4" fill="#1b0f05"/>${dmd}<rect x="5" y="27" width="20" height="5.6" fill="url(#${dots})"/>
${[2.6, 27.4].map(x => `<circle cx="${x}" cy="29.8" r="1.6" fill="#2a2f3a" stroke="#454c58" stroke-width=".3"/><circle cx="${x}" cy="29.8" r=".6" fill="#14171d"/>`).join("")}
<rect y="${bbH - 3}" width="30" height="3" fill="#151a23"/></g>`;
  // Body: left side with its art, front with coin door and plunger, top rim.
  const sideMat = plane([0, yb, 0], [0, 0, 1], [0, 1, 0]);
  const side = poly([[0, yb, 0], [0, yb, L], [0, ytF, L], [0, ytB, 0]], `url(#${sideG})`)
    + `<g transform="${sideMat}">
<path d="M4 3 Q30 12 56 6" stroke="${neon}" stroke-width="1.4" fill="none" opacity="${on ? .9 : .4}"/>
<path d="M8 6 l7 6 l-1 -5 l8 6" stroke="#ffd740" stroke-width=".9" fill="none" opacity="${on ? .9 : .35}"/>
<path d="M28 4 Q40 9 50 4" stroke="${edge}" stroke-width="1" fill="none" opacity="${on ? .8 : .3}"/>
<ellipse cx="56" cy="11.5" rx="1.1" ry="1.1" fill="#0b0d12"/><ellipse cx="56" cy="11.5" rx=".8" ry=".8" fill="${on ? "#ff5252" : "#5a2a2a"}"/></g>`;
  const front = poly([[0, yb, L], [W, yb, L], [W, ytF, L], [0, ytF, L]], "#11151d")
    + `<g transform="${plane([0, yb, L], [1, 0, 0], [0, 1, 0])}">
${[11.5, 18.5].map(x => `<rect x="${x - 1.4}" y="3.5" width="2.8" height="5" rx=".4" fill="${on ? "#ff4d3d" : "#5a2a2a"}"/><rect x="${x - .25}" y="4.4" width=".5" height="3" fill="#15181d"/>`).join("")}
<rect x="9" y="1.4" width="12" height="9" rx=".6" fill="none" stroke="#3a404a" stroke-width=".4"/>
<circle cx="25.5" cy="11" r="1.1" fill="#c9ced6"/><circle cx="25.5" cy="11" r=".5" fill="#7d8591"/>
<circle cx="4.5" cy="11.5" r="1" fill="${on ? "#ffd740" : "#6b5a20"}"/></g>`;
  const rimTop = poly([[0, ytB, 0], [W, ytB, 0], [W, ytF, L], [0, ytF, L]], "#1b2029");
  const lockdown = poly([[0, ytF, L - 1.6], [W, ytF, L - 1.6], [W, ytF + .9, L - .4], [0, ytF + .9, L - .4]], "#d5dbe2")
    + poly([[0, ytF + .9, L - .4], [W, ytF + .9, L - .4], [W, ytF, L], [0, ytF, L]], "#8d969f");
  const rimEdge = `<path d="${P([p(0, ytB, 0), p(0, ytF, L)])}" stroke="${edge}" stroke-width="1.1"/>`;
  const inset = .6;
  return `<defs>
<linearGradient id="${sideG}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#151a3a"/><stop offset="1" stop-color="${on ? "#2b1450" : "#1a1328"}"/></linearGradient>
<linearGradient id="${glassG}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="${blur}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2"/></filter><filter id="${soft}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation=".7"/></filter>
<pattern id="${dots}" width=".7" height=".7" patternUnits="userSpaceOnUse"><rect width=".7" height=".7" fill="#000" opacity=".35"/></pattern></defs>
${shadow}${leg(W - 2.2, inset)}${leg(W - 2.2, L - 2.2)}
${side}${front}${rimTop}${playfield}${lockdown}${rimEdge}
${leg(inset, inset)}${leg(inset, L - 2.2)}
${backbox}`;
}

// Ninja CREAMi and SLUSHi (HACF #217), drawn from each model's photos. Read
// from the plug: off, ready, the motor (or the compressor) at work, done.
// FTS holds the phase and the flavour while one drawing is built.
const FT_LAYOUTS = ["creami", "creami_bar", "creami_deluxe", "creami_xl", "creami_swirl", "creami_scoop_swirl", "slushi", "slushi_duo"];
const FT_LAYOUT_NAMES = { creami: "CREAMi (NC300)", creami_bar: "CREAMi (NC302)", creami_deluxe: "CREAMi Deluxe", creami_xl: "CREAMi XL", creami_swirl: "CREAMi Swirl", creami_scoop_swirl: "CREAMi Scoop & Swirl", slushi: "SLUSHi", slushi_duo: "SLUSHi Duo" };
// [light, dark, slush] colour of each flavour.
const FT_FLAVORS = { vanilla: ["#f7eccd", "#e6d3a1", "#f2e2b3"], strawberry: ["#f8c9d3", "#e1879c", "#ef3d5a"], chocolate: ["#a37557", "#6e4631", "#7b4a2f"], pistachio: ["#dfe9b8", "#a9c06a", "#9cc24a"], mango: ["#ffd48a", "#f4a12d", "#ff9416"], blue_raspberry: ["#bfe3ff", "#5aa7ef", "#2f8cf2"] };
let FTS = { st: "off", fl: "vanilla" };
// When each machine last ran, by its plug: a CREAMi says done for ten minutes
// after its program, a SLUSHi ready to serve for half an hour after its
// compressor stops. Seen while the page is open only.
const FT_LAST_RUN = new Map();
const FT_DONE_MS = 10 * 60 * 1000;
const FT_HOLD_MS = 30 * 60 * 1000;
const ftOff = () => FTS.st === "off";
const ftRun = () => FTS.st === "run";
const ftServe = () => FTS.st === "serve";
const ftDone = () => FTS.st === "done";
const FT_LOGO = `font-family="'Arial Black', Arial, sans-serif" font-weight="900"`;
function ftDraw(c, fn) {
  FTS = { st: c.unav ? "off" : ["idle", "run", "serve", "done"].includes(c.ph) ? c.ph : "off", fl: FT_FLAVORS[c.flavor] ? c.flavor : "vanilla" };
  return `<g transform="translate(0 -8)">${fn()}</g>`;
}
// ---------------------------------------------------------------- helpers
const ftGrad = (id, stops, h = false) => `<linearGradient id="${id}" ${h ? 'x1="0" x2="1" y1="0" y2="0"' : 'x1="0" x2="0" y1="0" y2="1"'}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
const ftSteel = (id, tint = ["#5c6369", "#a9b0b6", "#eef1f3", "#ffffff", "#c9cfd4", "#7c848a", "#4f565b"]) => ftGrad(id, tint.map((c, i) => [i / (tint.length - 1), c]), true);
const ftGlassG = (id) => ftGrad(id, [[0, "#b8c4cc", .55], [.12, "#ffffff", .5], [.3, "#e9eff3", .18], [.75, "#dfe7ec", .15], [.9, "#ffffff", .38], [1, "#9fadb7", .55]], true);
const ftLogo = (x, y, s, fill, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${s}" ${FT_LOGO} letter-spacing="${(s * .05).toFixed(2)}" text-anchor="${anchor}" fill="${fill}">NINJA</text>`;
const ftTxt = (x, y, s, t, fill, anchor = "middle", w = 600) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${anchor}" fill="${fill}" ${NT_FONT}>${t}</text>`;
const ftShadow = (cx, y, rx) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="2.8" fill="#000" opacity=".14"/><ellipse cx="${cx}" cy="${y}" rx="${rx * .7}" ry="1.6" fill="#000" opacity=".12"/>`;
// Seven segment digit, h tall.
const FT_SEG = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g" };
function ftSeg7(x, y, h, d, on, dim = "#1f2a33") {
  const w = h * .52, t = h * .11, hh = h / 2;
  const P = { a: [x + t, y, w - 2 * t, t], d: [x + t, y + h - t, w - 2 * t, t], g: [x + t, y + hh - t / 2, w - 2 * t, t], f: [x, y + t, t, hh - 1.5 * t], b: [x + w - t, y + t, t, hh - 1.5 * t], e: [x, y + hh + t / 2, t, hh - 1.5 * t], c: [x + w - t, y + hh + t / 2, t, hh - 1.5 * t] };
  const lit = FT_SEG[d] || "";
  return Object.entries(P).map(([k, [a, b, c, e]]) => `<rect x="${a.toFixed(2)}" y="${b.toFixed(2)}" width="${c.toFixed(2)}" height="${e.toFixed(2)}" rx="${(t / 2).toFixed(2)}" fill="${lit.includes(k) ? on : dim}"/>`).join("");
}
// Little program icons from the Ninja panels.
const FT_ICON = {
  cone: (x, y, c) => `<path d="M${x - 1.2} ${y - .2} L${x} ${y + 2.4} L${x + 1.2} ${y - .2} Z" fill="none" stroke="${c}" stroke-width=".35"/><circle cx="${x}" cy="${y - 1}" r="1.1" fill="none" stroke="${c}" stroke-width=".35"/>`,
  bowl: (x, y, c) => `<path d="M${x - 1.7} ${y} Q${x} ${y + 2.6} ${x + 1.7} ${y} Z" fill="none" stroke="${c}" stroke-width=".35"/><path d="M${x - 1} ${y - .2} q1 -1.8 2 0" fill="none" stroke="${c}" stroke-width=".35"/>`,
  glass: (x, y, c) => `<path d="M${x - 1.3} ${y - 1.4} L${x - .9} ${y + 1.8} H${x + .9} L${x + 1.3} ${y - 1.4} Z M${x + .5} ${y - 1.4} l.8 -1.2" fill="none" stroke="${c}" stroke-width=".35"/>`,
  scoop: (x, y, c) => `<circle cx="${x}" cy="${y}" r="1.3" fill="none" stroke="${c}" stroke-width=".35"/><path d="M${x + .9} ${y + .9} l1 1" stroke="${c}" stroke-width=".45"/>`,
  power: (x, y, c, r = 1.6) => `<path d="M${x - r * .62} ${y - r * .55} A${r} ${r} 0 1 0 ${x + r * .62} ${y - r * .55}" fill="none" stroke="${c}" stroke-width="${r * .26}" stroke-linecap="round"/><path d="M${x} ${y - r * 1.05} V${y - r * .1}" stroke="${c}" stroke-width="${r * .26}" stroke-linecap="round"/>`,
  respin: (x, y, c) => `<path d="M${x + 1.3} ${y - .2} A1.3 1.3 0 1 1 ${x + .6} ${y - 1.2}" fill="none" stroke="${c}" stroke-width=".35"/><path d="M${x + .2} ${y - 1.7} l.6 .5 l-.6 .5" fill="none" stroke="${c}" stroke-width=".35"/>`,
  mixin: (x, y, c) => `<path d="M${x - 1.5} ${y + .2} Q${x} ${y + 2.2} ${x + 1.5} ${y + .2} Z" fill="none" stroke="${c}" stroke-width=".35"/><circle cx="${x - .5}" cy="${y - .6}" r=".35" fill="${c}"/><circle cx="${x + .6}" cy="${y - 1}" r=".35" fill="${c}"/><circle cx="${x + .1}" cy="${y - 1.7}" r=".35" fill="${c}"/>`,
  pint: (x, y, c, lvl) => `<path d="M${x - 1.4} ${y - 1.8} H${x + 1.4} L${x + 1.2} ${y + 1.8} H${x - 1.2} Z" fill="none" stroke="${c}" stroke-width=".35"/>${lvl === "top" ? `<rect x="${x - 1.2}" y="${y - 1.6}" width="2.4" height="1.2" fill="${c}"/>` : lvl === "bottom" ? `<rect x="${x - 1.1}" y="${y + .5}" width="2.2" height="1.2" fill="${c}"/>` : `<rect x="${x - 1.2}" y="${y - 1.6}" width="2.4" height="3.3" fill="${c}"/>`}`,
};

// Contents of a CREAMi pint: frozen block with frost when ready, churned
// while the paddle works, smooth and creamy with a swirl once done.
function ftPint(x, y, w, h, fl, clip) {
  const [lt, dk] = FT_FLAVORS[fl];
  const top = y + h * .14;
  let s = `<g clip-path="url(#${clip})">`;
  const g = ntId();
  s += `<defs>${ftGrad(g, [[0, lt], [1, dk]])}</defs>`;
  if (ftRun()) {
    s += `<path d="M${x} ${top + 3} Q${x + w * .25} ${top + 1} ${x + w * .5} ${top + 7} Q${x + w * .75} ${top + 1} ${x + w} ${top + 3} V${y + h} H${x} Z" fill="url(#${g})"/>`;
    for (let k = 0; k < 4; k++) s += `<path d="M${x - 6} ${top + 10 + k * 6} q${w * .3} -3 ${w * .55} 0 t${w * .55} 0" stroke="#fff" stroke-opacity=".45" stroke-width=".9" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0;${(w * .55).toFixed(1)} 0" dur="${(.8 + k * .15).toFixed(2)}s" repeatCount="indefinite"/></path>`;
  } else if (ftDone() || ftServe()) {
    s += `<path d="M${x} ${top + 2} Q${x + w * .5} ${top - 4} ${x + w} ${top + 2} V${y + h} H${x} Z" fill="url(#${g})"/>`;
    s += `<path d="M${x + w * .22} ${top + 1} q${w * .28} -3.2 ${w * .56} 0 M${x + w * .32} ${top + 3.2} q${w * .18} -2 ${w * .36} 0" stroke="#fff" stroke-opacity=".7" stroke-width=".8" fill="none"/>`;
    for (let k = 0; k < 5; k++) s += `<path d="M${x + 2 + k * w / 5} ${top + 8 + (k % 2) * 5} q2 -1 4 0" stroke="${dk}" stroke-opacity=".6" stroke-width=".7" fill="none"/>`;
  } else {
    s += `<rect x="${x}" y="${top}" width="${w}" height="${y + h - top}" fill="url(#${g})" opacity=".95"/><rect x="${x}" y="${top}" width="${w}" height="${y + h - top}" fill="#e9f6ff" opacity=".35"/>`;
    s += `<path d="M${x} ${top} H${x + w}" stroke="#fff" stroke-width="1.2" opacity=".9"/>`;
    for (let k = 0; k < 16; k++) { const cx = x + 2 + (k * 7.3) % (w - 4), cy = top + 3 + (k * 4.7) % (h * .8); s += `<path d="M${cx - .7} ${cy} h1.4 M${cx} ${cy - .7} v1.4" stroke="#fff" stroke-width=".35" opacity=".85"/>`; }
  }
  return s + "</g>";
}
// The CREAMi paddle: a twisted two-blade auger on a shaft. While it runs it
// goes down into the pint and turns (the blade flips through its width).
function ftPaddle(cx, y0, depth, col = "#3d4348") {
  const blade = `<path d="M-11 0 Q-5 -3 0 -1.2 Q5 3 11 0 Q5 1.6 0 1.2 Q-5 -1.6 -11 0 Z" fill="${col}" stroke="#1c1f22" stroke-width=".3"/><path d="M-9 -.3 Q-4 -2.2 0 -1" stroke="#fff" stroke-opacity=".35" stroke-width=".5" fill="none"/>`;
  if (!ftRun()) return `<rect x="${cx - 1.4}" y="${y0 - 2}" width="2.8" height="4.5" rx=".6" fill="${col}"/><g transform="translate(${cx} ${y0 + 3})"><path d="M-6 0 Q-2 -1.6 0 -.6 Q2 1.6 6 0 Q2 .9 0 .6 Q-2 -.9 -6 0Z" fill="${col}"/></g>`;
  return `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${depth};0 ${depth};0 ${depth}" keyTimes="0;.35;.92;1" dur="6s" repeatCount="indefinite"/>
    <rect x="${cx - 1.4}" y="${y0 - 2 - depth}" width="2.8" height="${depth + 6}" rx=".6" fill="${col}"/><rect x="${cx - .5}" y="${y0 - 2 - depth}" width=".6" height="${depth + 6}" fill="#fff" opacity=".25"/>
    <g transform="translate(${cx} ${y0 + 5})"><g>${blade}<animateTransform attributeName="transform" type="scale" values="1 1;.08 1;-1 1;.08 1;1 1" dur=".55s" repeatCount="indefinite"/></g></g>
    <g transform="translate(${cx} ${y0 + 9.5}) scale(.85)"><g>${blade}<animateTransform attributeName="transform" type="scale" values="-1 1;.08 1;1 1;.08 1;-1 1" dur=".55s" repeatCount="indefinite"/></g></g></g>`;
}
// Bowl assembly: lid with the LID lock tab, clear outer bowl with its
// handle, the pint inside with the embossed NINJA badge, the paddle.
function ftBowl(o) {
  const { x, y, w, h, handle = ["#aeb5bb", "#e8ecef"], lid = ["#3b4045", "#1b1e21"], ribs = false, marks = false, fl = FTS.fl } = o;
  const L = ntId(), G = ntId(), C = ntId();
  const cx = x + w / 2, lidH = 6.5, by = y + lidH, bh = h - lidH - 4;
  let s = `<defs>${ftGrad(L, [[0, lid[0]], [1, lid[1]]])}${ftGlassG(G)}<clipPath id="${C}"><rect x="${x + 5}" y="${by + 1.5}" width="${w - 10}" height="${bh - 3}" rx="2.2"/></clipPath></defs>`;
  s += `<path d="M${x + w - 1.5} ${by + 4} H${x + w + 7} Q${x + w + 12.5} ${by + 4} ${x + w + 12.5} ${by + 9.5} V${by + bh - 11} Q${x + w + 12.5} ${by + bh - 5} ${x + w + 7} ${by + bh - 5} H${x + w - 1.5}" fill="none" stroke="${handle[0]}" stroke-width="4.4" stroke-linejoin="round"/>`;
  s += `<path d="M${x + w} ${by + 2.6} H${x + w + 7} Q${x + w + 11.2} ${by + 2.6} ${x + w + 11.2} ${by + 7}" fill="none" stroke="${handle[1]}" stroke-width="1" stroke-linecap="round" opacity=".9"/>`;
  s += `<path d="M${x + w + 8.6} ${by + 9.5} V${by + bh - 11}" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>`;
  s += `<rect x="${x + 5}" y="${by + 1.5}" width="${w - 10}" height="${bh - 3}" rx="2.2" fill="#f4f7f9" opacity=".85"/>`;
  s += ftPint(x + 5, by + 1.5, w - 10, bh - 3, fl, C);
  if (ribs) for (let k = 1; k < 12; k++) s += `<path d="M${x + 5 + k * (w - 10) / 12} ${by + 3} V${by + bh - 3}" stroke="#fff" stroke-opacity=".35" stroke-width=".55"/>`;
  if (marks) s += `<path d="M${x + 7} ${by + 6} H${cx - 2} M${cx + 2} ${by + 6} H${x + w - 7}" stroke="#fff" stroke-opacity=".8" stroke-width=".4" stroke-dasharray="1 .8"/>${ftTxt(cx - 6, by + 5.2, 1.5, "SCOOPABLE", "#5d6a74")}${ftTxt(cx + 6, by + 5.2, 1.5, "DRINKABLE", "#5d6a74")}`;
  s += ftPaddle(cx, by - 1, bh * .52);
  s += `<path d="M${x + 1} ${by} H${x + w - 1} L${x + w - 2} ${by + bh - 2} Q${x + w - 2.2} ${by + bh} ${x + w - 4.5} ${by + bh} H${x + 4.5} Q${x + 2.2} ${by + bh} ${x + 2} ${by + bh - 2} Z" fill="url(#${G})" stroke="#9aa8b2" stroke-width=".55"/>`;
  s += `<path d="M${x + 4} ${by + 2} V${by + bh - 3} M${x + w - 4} ${by + 2} V${by + bh - 3}" stroke="#fff" stroke-width=".8" opacity=".6"/>`;
  s += `<rect x="${cx - 9}" y="${by + bh * .55}" width="18" height="6.4" rx="3.2" fill="#fff" opacity=".22" stroke="#fff" stroke-opacity=".5" stroke-width=".35"/>${ftLogo(cx, by + bh * .55 + 4.7, 4.2, "#ffffff")}`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${lidH}" rx="1.4" fill="url(#${L})"/><path d="M${x + 1} ${y + .7} H${x + w - 1}" stroke="#fff" stroke-opacity=".28" stroke-width=".7"/><path d="M${x} ${y + lidH - 1.4} H${x + w}" stroke="#000" stroke-opacity=".4" stroke-width=".8"/>`;
  s += `<rect x="${x + w - .5}" y="${y + .8}" width="10.5" height="5" rx="1.2" fill="#c7ccd0" stroke="#8c949a" stroke-width=".4"/>${ftTxt(x + w + 3.4, y + 4.3, 2.5, "LID", "#3a4046", "middle", 800)}<rect x="${x + w + 6.4}" y="${y + 2.8}" width="2.2" height="1.8" rx=".3" fill="#3a4046"/><path d="M${x + w + 6.8} ${y + 2.8} v-.7 a.7 .7 0 0 1 1.4 0 v.7" fill="none" stroke="#3a4046" stroke-width=".35"/>`;
  s += `<rect x="${x + 3}" y="${by + bh - .5}" width="${w - 6}" height="4.5" rx="1" fill="#1d2023"/><path d="M${x + 4} ${by + bh + .4} H${x + w - 4}" stroke="#fff" stroke-opacity=".18" stroke-width=".5"/>`;
  return s;
}

// --------------------------------------------------------- CREAMi NC300/302
function ftCreamiClassic(progress) {
  const sg = ntId(), pg = ntId(), bp = ntId();
  const dim = ftOff() ? "#3a4046" : "#7c868e", lit = ftOff() ? "#3a4046" : "#f1f4f6";
  const sel = ftOff() ? "#3a4046" : "#ffffff";
  const prog = (cx, y, ic, l1, l2, chosen) => {
    const c = chosen && (ftRun() || ftDone() || ftServe()) ? sel : FTS.st === "idle" ? lit : dim;
    return FT_ICON[ic](cx, y, c) + ftTxt(cx, y + 4.6, 1.75, l1, c) + (l2 ? ftTxt(cx, y + 6.6, 1.75, l2, c) : "") + (chosen && ftRun() ? `<circle cx="${cx - 5.2}" cy="${y}" r=".55" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="1s" repeatCount="indefinite"/></circle>` : "");
  };
  let s = `<defs>${ftSteel(sg)}${ftGrad(pg, [[0, "#26292d"], [.08, "#15181b"], [1, "#0c0e10"]])}${ftGrad(bp, [[0, "#3c4146"], [1, "#22262a"]])}</defs>`;
  s += ftShadow(58, 130, 42);
  s += `<path d="M20 118 Q20 115 23 115 H89 Q92 115 92 118 V125 Q92 128 88 128 H24 Q20 128 20 125 Z" fill="url(#${sg})"/><rect x="22" y="114" width="68" height="5" rx="1.6" fill="url(#${bp})"/><path d="M23 114.6 H89" stroke="#fff" stroke-opacity=".2" stroke-width=".5"/>`;
  s += ftBowl({ x: 29, y: 66, w: 52, h: 49 });
  s += `<rect x="33" y="61" width="44" height="6" rx="1" fill="#1c1f22"/><rect x="33" y="61" width="44" height="1.4" fill="#000" opacity=".4"/>`;
  s += `<path d="M24 62 V13 Q24 4 33 4 H77 Q86 4 86 13 V62 Z" fill="url(#${sg})"/><path d="M26 60 V14 Q26 6 33 6" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>`;
  s += `<path d="M36 62 V9 Q36 5 40 5 H70 Q74 5 74 9 V62 Z" fill="url(#${pg})"/><path d="M37.5 8 Q38 6.4 40.5 6.4 H58" stroke="#fff" stroke-opacity=".18" stroke-width=".8" fill="none"/>`;
  s += `<rect x="24" y="58.5" width="62" height="3.5" fill="url(#${sg})"/>`;
  s += ftLogo(55, 13.4, 5, ftOff() ? "#c9ced2" : "#ffffff");
  s += `<rect x="39" y="17" width="32" height="38" rx="1.6" fill="#0b0d0f" stroke="#2a2f34" stroke-width=".4"/>`;
  if (progress) {
    const n = ftRun() ? 2 : ftDone() || ftServe() ? 4 : 0;
    for (let k = 0; k < 4; k++) s += `<rect x="${45 + k * 5.4}" y="19.6" width="4.4" height=".9" rx=".45" fill="${ftOff() ? "#2c3136" : k < n ? "#ffffff" : "#3b4248"}">${ftRun() && k === 2 ? `<animate attributeName="fill" values="#3b4248;#ffffff;#3b4248" dur="1.4s" repeatCount="indefinite"/>` : ""}</rect>`;
    s += ftTxt(42, 20.4, 1.2, "INSTALL", dim, "start");
  }
  s += `<path d="M55 24 V45" stroke="#22272c" stroke-width=".4"/>`;
  s += prog(47.5, 26, "cone", "ICE CREAM", "", true) + prog(62.5, 26, "bowl", "SORBET", "", false);
  s += prog(47.5, 34, "cone", "LIGHT", "ICE CREAM", false) + prog(62.5, 34, "bowl", "SMOOTHIE", "BOWL", false);
  s += prog(47.5, 42.5, "scoop", "GELATO", "", false) + prog(62.5, 42.5, "glass", "MILKSHAKE", "", false);
  s += ftTxt(55, 49.6, 1.6, "+ EXTRAS", FTS.st === "idle" ? lit : dim);
  s += `<circle cx="47.5" cy="52.4" r="2" fill="none" stroke="${ftOff() ? "#4a2626" : "#e53935"}" stroke-width=".55"/>` + FT_ICON.power(47.5, 52.5, ftOff() ? "#4a2626" : "#ff5a52", 1.05);
  s += FT_ICON.respin(62.5, 52, dim) + ftTxt(62.5, 54.9, 1.3, "RE-SPIN", dim);
  return s;
}

// ------------------------------------------------- CREAMi Deluxe / XL
function ftCreamiDeluxe() {
  const sg = ntId(), pg = ntId(), bp = ntId(), dg = ntId();
  const dim = ftOff() ? "#30363b" : "#9aa3aa", lit = ftOff() ? "#30363b" : "#f1f4f6";
  const on = (c) => (ftOff() ? "#30363b" : c);
  let s = `<defs>${ftSteel(sg, ["#3d4348", "#666d73", "#9aa2a8", "#b6bdc2", "#8a9298", "#5a6167", "#363b40"])}${ftGrad(pg, [[0, "#1d2024"], [1, "#0b0d0f"]])}${ftGrad(bp, [[0, "#545b61"], [1, "#2f3439"]])}${ftSteel(dg, ["#7c848a", "#e6eaed", "#ffffff", "#b6bdc2", "#6f777d"])}</defs>`;
  s += ftShadow(57, 130, 42);
  s += `<path d="M19 118 Q19 114 23 114 H90 Q94 114 94 118 V125 Q94 128 90 128 H23 Q19 128 19 125 Z" fill="url(#${bp})"/><path d="M19 122 H94" stroke="#7c848a" stroke-width="1.4"/><path d="M22 114.6 H91" stroke="#fff" stroke-opacity=".2" stroke-width=".5"/>`;
  s += ftBowl({ x: 28, y: 63, w: 54, h: 52 });
  s += `<rect x="32" y="58" width="46" height="6" rx="1" fill="#1c1f22"/>`;
  s += `<path d="M22 60 V12 Q22 3 31 3 H79 Q88 3 88 12 V60 Z" fill="url(#${sg})"/><path d="M24.5 58 V13 Q24.5 5.5 31 5.5" fill="none" stroke="#fff" stroke-width=".9" opacity=".45"/>`;
  s += ftLogo(55, 11, 5.2, "#ffffff");
  s += `<rect x="33" y="14" width="44" height="44" rx="2.4" fill="#aab2b8"/><rect x="34" y="15" width="42" height="42" rx="2" fill="url(#${pg})"/>`;
  s += `<rect x="49.5" y="17" width="11" height="9" rx="1.6" fill="#050607" stroke="#2b3136" stroke-width=".4"/>`;
  const dgt = ftRun() ? "2" : ftDone() || ftServe() ? "0" : FTS.st === "idle" ? "3" : "";
  s += ftSeg7(52.6, 18.4, 6.2, dgt, ftOff() ? "#16191c" : "#e9f7ff", "#11161a");
  s += `<circle cx="37.4" cy="20.6" r=".5" fill="${on("#4fc3f7")}"/>` + ftTxt(38.4, 21.1, 1.2, "INSTALL", dim, "start") + ftTxt(72.6, 21.1, 1.2, "EMPTY", dim, "end") + `<circle cx="73.6" cy="20.6" r=".5" fill="${ftOff() ? "#30363b" : "#5a6168"}"/>`;
  s += `<rect x="36" y="27.6" width="38" height="2" rx=".4" fill="#1a1e22"/>` + ftTxt(55, 29.1, 1.15, "ADVANCED CREAMIFY TECHNOLOGY", dim, "middle", 700);
  s += FT_ICON.pint(48, 33, dim, "top") + FT_ICON.pint(55, 33, on("#ffffff"), "full") + FT_ICON.pint(62, 33, dim, "bottom");
  s += ftTxt(48, 37.6, 1.2, "TOP", dim) + ftTxt(55, 37.6, 1.2, "FULL", on("#ffffff")) + ftTxt(62, 37.6, 1.2, "BOTTOM", dim);
  ["ICE CREAM", "LITE ICE CREAM", "SORBET", "GELATO", "FROZEN YOGURT"].forEach((l, k) => { s += ftTxt(36.4, 41.4 + k * 2.9, 1.3, l, k === 0 && !ftOff() && FTS.st !== "idle" ? "#ffffff" : FTS.st === "idle" ? lit : dim, "start"); });
  ["FRAPP\u00c9", "FROZEN DRINK", "SLUSHI", "MILKSHAKE"].forEach((l, k) => { s += ftTxt(73.6, 41.4 + k * 2.9, 1.3, l, FTS.st === "idle" ? lit : dim, "end"); });
  for (let k = 0; k < 9; k++) { const a = Math.PI * (.75 + k * .1875); s += `<circle cx="${55 + 7 * Math.cos(a)}" cy="${46 + 7 * Math.sin(a)}" r=".42" fill="${k === 0 && !ftOff() ? "#ffffff" : "#4d555c"}"/>`; }
  s += `<circle cx="55" cy="46" r="5.4" fill="url(#${dg})" stroke="#5d656c" stroke-width=".4"/><circle cx="55" cy="46" r="5.4" fill="none" stroke="#565e65" stroke-width="1.1" stroke-dasharray=".35 .45" opacity=".8"/><circle cx="55" cy="46" r="3.6" fill="url(#${dg})"/><path d="M52 47.6 A3.4 3.4 0 0 1 52.5 43.3" stroke="#000" stroke-opacity=".5" stroke-width=".5" fill="none"/>`;
  s += `<circle cx="41" cy="54" r="1.7" fill="none" stroke="${ftOff() ? "#4a2626" : "#e53935"}" stroke-width=".5"/>` + FT_ICON.power(41, 54.1, ftOff() ? "#4a2626" : "#ff5a52", .9);
  s += FT_ICON.mixin(55, 54, dim) + ftTxt(55, 56.6, 1.05, "MIX-IN", dim) + FT_ICON.respin(69, 54, dim) + ftTxt(69, 56.6, 1.05, "RE-SPIN", dim);
  return s;
}
function ftCreamiXL() {
  const sg = ntId(), pg = ntId(), bp = ntId(), ch = ntId();
  const W = (c) => (ftOff() ? "#34465f" : c);
  const dim = W("#9bb0c9"), lit = W("#ffffff");
  const navy = ["#14223a", "#1f3352", "#2e4a72", "#3b5a86", "#2d4870", "#1c2f4d", "#132038"];
  let s = `<defs>${ftSteel(sg, navy)}${ftGrad(pg, [[0, "#3b5579"], [1, "#2c4363"]])}${ftGrad(bp, [[0, "#22344f"], [1, "#152238"]])}${ftSteel(ch, ["#a8926a", "#e8d7b4", "#fbf1dc", "#d6c099", "#9c865e"])}</defs>`;
  s += ftShadow(57, 130, 42);
  s += `<path d="M20 118 Q20 114 24 114 H90 Q94 114 94 118 V125 Q94 128 90 128 H24 Q20 128 20 125 Z" fill="url(#${bp})"/><rect x="20" y="119.4" width="74" height="2.6" fill="url(#${ch})"/>`;
  s += `<rect x="21" y="122" width="3.5" height="4" rx=".6" fill="url(#${ch})"/>`;
  s += ftBowl({ x: 28, y: 62, w: 54, h: 53, handle: ["#c9b28a", "#f3e6cb"], lid: ["#2c4060", "#17253b"], ribs: true, marks: true });
  s += `<rect x="32" y="57" width="46" height="6" rx="1" fill="#16243a"/><rect x="31" y="56.2" width="48" height="1.6" fill="url(#${ch})"/>`;
  s += `<path d="M22 57 V12 Q22 3 31 3 H79 Q88 3 88 12 V57 Z" fill="url(#${sg})"/><rect x="29" y="3.2" width="52" height="1.6" rx=".8" fill="url(#${ch})"/><path d="M24.5 55 V13 Q24.5 5.5 31 5.5" fill="none" stroke="#fff" stroke-width=".8" opacity=".35"/>`;
  s += ftLogo(55, 12.4, 5.4, "#ffffff");
  s += `<rect x="35" y="16" width="40" height="38" rx="3" fill="url(#${pg})" stroke="#4f6a91" stroke-width=".4"/>`;
  s += `<circle cx="39.4" cy="19.6" r="1.8" fill="none" stroke="${dim}" stroke-width=".35"/>` + FT_ICON.power(39.4, 19.7, dim, .9);
  s += `<rect x="43.4" y="17.8" width="28.6" height="3.8" rx="1.9" fill="#23385a"/><path d="M53 18.2 v3 M62.4 18.2 v3" stroke="#3b5579" stroke-width=".3"/>`;
  s += ftTxt(48.2, 20.3, 1.3, "Top", dim, "middle", 500) + FT_ICON.pint(57.7, 19.5, lit, "full").replace(/stroke-width=".35"/g, 'stroke-width=".25"') + ftTxt(57.7, 21.2, .9, "Full", lit, "middle", 500) + ftTxt(67.2, 20.3, 1.3, "Bottom", dim, "middle", 500);
  ["Ice Cream", "Lite Ice Cream", "Gelato", "Sorbet", "Frozen Yogurt"].forEach((l, k) => { s += ftTxt(37.4, 26.4 + k * 3.2, 1.35, l, k === 0 && FTS.st !== "idle" && !ftOff() ? lit : FTS.st === "idle" ? lit : dim, "start", 500); });
  s += `<circle cx="47.6" cy="25.9" r=".45" fill="${W("#ffffff")}"/>`;
  ["Dairy Free", "Smoothie Bowl", "CreamiFit", "Frapp\u00e9", "Milkshake"].forEach((l, k) => { s += ftTxt(72.6, 26.4 + k * 3.2, 1.35, l, FTS.st === "idle" ? lit : dim, "end", 500); });
  s += `<path d="M51.6 23 V39.5 M58.4 23 V39.5" stroke="#4f6a91" stroke-width=".25"/>`;
  const dgt = ftRun() ? "2" : ftDone() || ftServe() ? "0" : FTS.st === "idle" ? "3" : "";
  s += ftSeg7(53.2, 25, 7.4, dgt, W("#f4f8ff"), "#30496c");
  s += `<rect x="51.8" y="35.4" width="6.4" height="2.6" rx="1.3" fill="#23385a"/>` + ftTxt(55, 37.2, 1.1, "Install", dim, "middle", 500);
  s += `<circle cx="42" cy="47" r="3.2" fill="#2a4166" stroke="#5a7499" stroke-width=".4"/><circle cx="68" cy="47" r="3.2" fill="#2a4166" stroke="#5a7499" stroke-width=".4"/>` + FT_ICON.mixin(42, 47, dim) + FT_ICON.respin(68, 47, dim) + ftTxt(68, 52, 1.1, "Re-Spin", dim, "middle", 500);
  s += `<circle cx="55" cy="47" r="5.2" fill="url(#${ch})" stroke="#8e7a55" stroke-width=".4"/><circle cx="55" cy="47" r="5.2" fill="none" stroke="#9c865e" stroke-width="1.2" stroke-dasharray=".35 .45"/><circle cx="55" cy="47" r="3.4" fill="url(#${ch})"/><path d="M53 45.4 A2.6 2.6 0 0 1 57.4 45.6" stroke="#fff" stroke-width=".5" fill="none" opacity=".8"/>`;
  return s;
}

// ------------------------------------------- CREAMi Swirl / Scoop & Swirl
function ftCreamiSwirl(blue) {
  const tg = ntId(), sg = ntId(), pg = ntId(), dg = ntId(), cg = ntId(), rg = ntId();
  const body = blue ? ["#5c7896", "#7b97b5", "#93aecb", "#86a1be", "#6d88a6"] : ["#7d858b", "#a2aaaf", "#bfc6ca", "#b0b7bc", "#8e969b"];
  const dim = ftOff() ? "#3a4046" : "#8e979e", lit = ftOff() ? "#3a4046" : "#ffffff";
  const [lt, dk] = FT_FLAVORS[FTS.fl];
  let s = `<defs>${ftSteel(tg, body)}${ftSteel(sg)}${ftGrad(pg, [[0, "#1d2024"], [1, "#0b0d0f"]])}${ftSteel(dg, ["#c9d0d5", "#ffffff", "#eef2f5", "#d6dde2"])}${ftGrad(cg, [[0, "#f1c47c"], [1, "#c98b36"]])}${ftGrad(rg, [[0, lt], [1, dk]])}</defs>`;
  s += ftShadow(60, 130, 54);
  s += `<rect x="6" y="117" width="108" height="8" rx="2.4" fill="url(#${sg})"/><rect x="8" y="116" width="104" height="2" rx="1" fill="#2b2f33"/>`;
  s += `<rect x="9" y="22" width="36" height="95" rx="3" fill="url(#${tg})"/>`;
  for (let k = 0; k < 14; k++) s += `<path d="M${11.4 + k * 2.35} 60 V115" stroke="#000" stroke-opacity=".16" stroke-width=".8"/><path d="M${12.2 + k * 2.35} 60 V115" stroke="#fff" stroke-opacity=".18" stroke-width=".4"/>`;
  s += `<path d="M9 58 H45" stroke="#000" stroke-opacity=".18" stroke-width=".6"/>`;
  s += `<circle cx="27" cy="30" r="19" fill="${blue ? "#4b637d" : "#5d656b"}"/><circle cx="27" cy="30" r="17.6" fill="${blue ? "#8aa5c2" : "#c5cbcf"}"/><circle cx="27" cy="30" r="15.2" fill="url(#${dg})" stroke="#aeb6bc" stroke-width=".5"/>`;
  let vanes = "";
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; const p = (r, da) => `${(27 + r * Math.cos(a + da)).toFixed(2)} ${(30 + r * Math.sin(a + da)).toFixed(2)}`; vanes += `<path d="M${p(5, 0)} Q${p(10, .25)} ${p(14.5, .1)} L${p(14.5, .42)} Q${p(10, .5)} ${p(5, .3)} Z" fill="#dde3e7" stroke="#b5bdc3" stroke-width=".3"/>`; }
  s += `<g>${vanes}${ftServe() ? `<animateTransform attributeName="transform" type="rotate" from="0 27 30" to="360 27 30" dur="3s" repeatCount="indefinite"/>` : ""}</g>`;
  s += `<circle cx="27" cy="30" r="5" fill="#ffffff" stroke="#c3cad0" stroke-width=".4"/><path d="M25.6 30 L27 33.6 L28.4 30 Z" fill="#e0a65a"/><circle cx="27" cy="29" r="1.6" fill="${blue ? "#5c86b8" : "#7fa7d6"}"/>`;
  s += `<path d="M23 47 H31 L30 52 H24 Z" fill="#eef1f3" stroke="#aab2b8" stroke-width=".4"/><rect x="25.4" y="52" width="3.2" height="2.2" rx=".5" fill="#d9dee2"/>`;
  s += `<path d="M10 119 H44 L46 124 H8 Z" fill="#26292d"/><rect x="8" y="123.6" width="38" height="2" rx=".8" fill="#17191b"/><ellipse cx="27" cy="119.4" rx="6" ry="1.2" fill="#3b4045"/>`;
  if (ftServe() || ftDone()) {
    s += `<path d="M21.2 98 L27 119 L32.8 98 Z" fill="url(#${cg})" stroke="#b07a2f" stroke-width=".4"/>`;
    for (let k = 0; k < 5; k++) s += `<path d="M${21.8 + k * 1.2} ${100 + k * 3.6} l${9.6 - k * 2.2} 0" stroke="#b07a2f" stroke-width=".35" opacity=".8"/><path d="M${22.5 + k * 2} 98 l${2.5 - k * .2} 14" stroke="#b07a2f" stroke-width=".3" opacity=".6"/>`;
    const swirl = `<path d="M20.6 98.6 Q19.6 94.6 23.4 93.8 Q20.6 91 24.6 89.4 Q22.2 86.4 26 85.2 Q24.8 82.4 27.6 81.2 Q28.8 79.6 28.4 78 Q31 80.8 29.6 83.4 Q33 84.6 31 87.8 Q34.4 89.4 31.8 92.4 Q35 94 33.4 98.6 Z" fill="url(#${rg})" stroke="#fff" stroke-opacity=".7" stroke-width=".45"/><path d="M22 95.4 Q27 97 32 95.2 M23 91.4 Q27.4 93 31 91.2 M24.6 87.4 Q27.6 88.8 30.2 87.4" stroke="${dk}" stroke-opacity=".45" stroke-width=".5" fill="none"/>`;
    s += ftServe() ? `<g>${swirl}<animateTransform attributeName="transform" type="matrix" values="1 0 0 .25 0 73.95;1 0 0 1 0 0;1 0 0 1 0 0" keyTimes="0;.8;1" dur="3s" repeatCount="indefinite"/></g><path d="M27 54 V82" stroke="${lt}" stroke-width="3.2" stroke-linecap="round"><animate attributeName="stroke-dasharray" values="0 40;28 40" dur="3s" repeatCount="indefinite"/></path>` : swirl;
  }
  s += `<path d="M50 62 V11 Q50 4 57 4 H90 Q97 4 97 11 V62 Z" fill="url(#${sg})"/>`;
  s += ftLogo(73.5, 10.6, 4.4, "#7c848a");
  s += `<rect x="56" y="13" width="35" height="44" rx="2" fill="url(#${pg})"/>`;
  s += FT_ICON.power(59.6, 16.6, ftOff() ? "#4a2626" : "#ff5a52", 1) + `<circle cx="84.6" cy="16" r=".5" fill="${ftOff() ? "#30363b" : "#4fc3f7"}"/><circle cx="87.2" cy="16" r=".5" fill="${ftOff() ? "#30363b" : "#5a6168"}"/>`;
  const soft = ftServe() || ftDone();
  s += ftTxt(66.5, 20.2, 1.35, "SOFT SERVE", soft && !ftOff() ? lit : dim) + ftTxt(81.5, 20.2, 1.35, "SCOOP", !soft && ftRun() ? lit : dim);
  s += FT_ICON.cone(66.5, 23, soft && !ftOff() ? lit : dim) + FT_ICON.scoop(81.5, 23.2, !soft && ftRun() ? lit : dim);
  ["ICE CREAM", "LITE ICE CREAM", "FROZEN YOGURT", "FRUIT WHIP"].forEach((l, k) => { s += `<rect x="58" y="${28.4 + k * 4.6}" width="4" height=".6" fill="${dim}"/>` + ftTxt(58, 31.2 + k * 4.6, 1.15, l, FTS.st === "idle" ? lit : dim, "start"); });
  ["CREAMIFIT", "MILKSHAKE", "SORBET", "GELATO"].forEach((l, k) => { s += `<rect x="85" y="${28.4 + k * 4.6}" width="4" height=".6" fill="${dim}"/>` + ftTxt(89, 31.2 + k * 4.6, 1.15, l, FTS.st === "idle" ? lit : dim, "end"); });
  s += `<circle cx="73.5" cy="37" r="4.6" fill="#050607" stroke="${ftOff() ? "#2b3136" : "#cfd8dc"}" stroke-width=".5"/>`;
  if (ftRun()) s += `<circle cx="73.5" cy="37" r="4.6" fill="none" stroke="#4fc3f7" stroke-width=".7" stroke-dasharray="6 23"><animateTransform attributeName="transform" type="rotate" from="0 73.5 37" to="360 73.5 37" dur="1.4s" repeatCount="indefinite"/></circle>`;
  s += ftSeg7(71.9, 34.6, 4.8, ftRun() || FTS.st === "idle" ? "5" : ftDone() || ftServe() ? "0" : "", ftOff() ? "#16191c" : "#e9f7ff", "#11161a");
  [["RETRACT", 62], ["MIX-IN", 73.5], ["RE-SPIN", 85]].forEach(([l, x]) => { s += `<rect x="${x - 3.6}" y="49" width="7.2" height="5.6" rx="1" fill="none" stroke="#2c3238" stroke-width=".35"/>` + ftTxt(x, 50.9, 1.05, l, dim); });
  s += FT_ICON.mixin(73.5, 52.8, dim) + FT_ICON.respin(85, 53, dim) + `<path d="M61 53.4 h2 M62 52.4 v2" stroke="${dim}" stroke-width=".35"/>`;
  s += `<path d="M103.2 5 V30" stroke="#8f979d" stroke-width="4" stroke-linecap="round"/><path d="M102.4 6 V29" stroke="#ffffff" stroke-width="1.1" opacity=".85"/>`;
  s += `<path d="M97 30 H101 Q106 30 106 35 V38 H97 Z" fill="url(#${sg})" stroke="#8f979d" stroke-width=".4"/>`;
  s += ftBowl({ x: 53, y: 66, w: 41, h: 50 });
  s += `<rect x="56" y="61" width="35" height="6" rx="1" fill="#1c1f22"/>`;
  return s;
}

// ---------------------------------------------------------------- SLUSHi
function ftDrum(o) {
  const { x, y, w, h, color, tap = true, k = 0 } = o;
  const G = ntId(), C = ntId(), A = ntId();
  const cx = x + w / 2, r = Math.min(w * .38, 15);
  const shape = `M${x} ${y + h} V${y + r} Q${x} ${y} ${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h} Z`;
  let s = `<defs>${ftGlassG(G)}<clipPath id="${C}"><path d="${shape}"/></clipPath><pattern id="${A}" width="10" height="${h}" patternUnits="userSpaceOnUse"><path d="M-2 ${h} L8 0 M8 ${h} L18 0" stroke="#fff" stroke-opacity=".5" stroke-width="1.6"/></pattern></defs>`;
  s += `<path d="${shape}" fill="#e9f0f4" opacity=".45"/>`;
  if (!ftOff()) {
    const lvl = y + h * .26;
    const frozen = ftRun() || ftServe() || ftDone();
    s += `<g clip-path="url(#${C})"><path d="M${x} ${lvl + 1.2} Q${x + w * .25} ${lvl - 1} ${x + w * .5} ${lvl + .8} T${x + w} ${lvl} V${y + h} H${x} Z" fill="${color}" opacity="${frozen ? .95 : .78}"/>`;
    if (frozen) {
      for (let j = 0; j < 30; j++) { const px = x + 1.5 + (j * 6.7 + k * 3) % (w - 3), py = lvl + 2 + (j * 4.3) % (y + h - lvl - 3); s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${.35 + (j % 3) * .2}" fill="#fff" opacity=".75"/>`; }
      if (ftRun() || ftServe()) s += `<rect x="${x - 10}" y="${lvl - 2}" width="${w + 20}" height="${y + h - lvl + 2}" fill="url(#${A})"><animateTransform attributeName="transform" type="translate" values="0 0;10 0" dur=".7s" repeatCount="indefinite"/></rect>`;
    }
    s += `<path d="M${x + 2} ${y + h - 3} Q${cx} ${y + h + 1} ${x + w - 2} ${y + h - 3}" stroke="#fff" stroke-opacity=".3" stroke-width=".8" fill="none"/></g>`;
  }
  s += `<path d="${shape}" fill="url(#${G})" stroke="#8d9ba5" stroke-width=".6"/>`;
  s += `<path d="M${x + w - 6} ${y + h * .2} h4 M${x + w - 6} ${y + h * .35} h3 M${x + w - 6} ${y + h * .5} h3" stroke="#fff" stroke-width=".4" opacity=".9"/>` + ftTxt(x + w - 6.4, y + h * .2 + .5, 1.35, "MAX FILL", "#ffffff", "end", 700);
  s += `<path d="M${x + 2.6} ${y + h - 4} V${y + r} Q${x + 2.6} ${y + 2.6} ${x + r} ${y + 2.6}" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7"/>`;
  if (tap) {
    const SG = ntId();
    s += `<defs>${ftSteel(SG)}</defs>`;
    const pull = ftServe() && k === 0;
    s += `<g${pull ? ` transform="rotate(-9 ${cx} ${y + h * .78})"` : ""}><rect x="${cx - 2.6}" y="${y - 4}" width="5.2" height="${h * .72}" rx="2.6" fill="url(#${SG})" stroke="#7c848a" stroke-width=".35"/></g>`;
    s += `<path d="M${cx - 6} ${y + h * .62} H${cx + 6} L${cx + 4.6} ${y + h + 4} H${cx - 4.6} Z" fill="#e5ecf0" opacity=".75" stroke="#9aa8b2" stroke-width=".45"/><path d="M${cx - 4.2} ${y + h * .66} V${y + h + 2}" stroke="#fff" stroke-width=".7" opacity=".8"/>`;
    s += `<rect x="${cx - 2.2}" y="${y + h + 3.4}" width="4.4" height="2.4" rx=".6" fill="#3a4046"/>`;
  }
  return s;
}
function ftGlass(cx, base, color) {
  const C = ntId(), G = ntId();
  const top = base - 31;
  const cup = `M${cx - 6.4} ${top} Q${cx - 7.8} ${top + 9} ${cx - 4.4} ${top + 14} Q${cx - 2.4} ${top + 17} ${cx - 4} ${top + 21} Q${cx - 3.4} ${top + 25} ${cx} ${top + 25} Q${cx + 3.4} ${top + 25} ${cx + 4} ${top + 21} Q${cx + 2.4} ${top + 17} ${cx + 4.4} ${top + 14} Q${cx + 7.8} ${top + 9} ${cx + 6.4} ${top} Z`;
  let s = `<defs><clipPath id="${C}"><path d="${cup}"/></clipPath>${ftGlassG(G)}</defs>`;
  const fill = ftDone() ? top + 1.2 : top + 12;
  s += `<g clip-path="url(#${C})"><rect x="${cx - 9}" y="${fill}" width="18" height="30" fill="${color}">${ftServe() ? `<animate attributeName="y" values="${top + 25};${top + 3}" dur="3.5s" repeatCount="indefinite"/>` : ""}</rect>`;
  for (let j = 0; j < 12; j++) s += `<circle cx="${cx - 5 + (j * 3.7) % 10}" cy="${top + 4 + (j * 2.9) % 20}" r=".35" fill="#fff" opacity=".7"/>`;
  s += `</g><path d="${cup}" fill="url(#${G})" stroke="#9aa8b2" stroke-width=".45"/>`;
  s += `<path d="M${cx - .9} ${top + 25} V${base - 2.5} H${cx + .9} V${top + 25}" fill="#dfe7ec" stroke="#9aa8b2" stroke-width=".35"/><ellipse cx="${cx}" cy="${base - 1.6}" rx="5" ry="1.2" fill="#dfe7ec" stroke="#9aa8b2" stroke-width=".35"/>`;
  if (ftDone()) s += `<path d="M${cx + 2} ${top - 6} L${cx - .5} ${top + 10}" stroke="#e53935" stroke-width="1.1" stroke-linecap="round"/>`;
  return s;
}
function ftSlushi() {
  const bg = ntId(), sg = ntId(), tg = ntId();
  const c = FT_FLAVORS[FTS.fl][2];
  const dim = ftOff() ? "#3a4046" : "#9aa3aa", lit = ftOff() ? "#3a4046" : "#ffffff";
  let s = `<defs>${ftGrad(bg, [[0, "#3a3f44"], [1, "#23272b"]])}${ftSteel(sg)}${ftSteel(tg, ["#5a6b80", "#7e94ad", "#94a9c0", "#7086a0", "#566679"])}</defs>`;
  s += ftShadow(62, 130, 40);
  s += `<path d="M27 64 V30 Q27 14 43 14 H81 Q97 14 97 30 V64 Z" fill="#2a2e32"/><path d="M30 60 V31 Q30 17 44 17" stroke="#fff" stroke-opacity=".1" stroke-width="1" fill="none"/>`;
  s += `<path d="M25 62 H99 V122 Q99 126 95 126 H29 Q25 126 25 122 Z" fill="url(#${bg})"/>`;
  s += `<path d="M25 62 H32 V126 H29 Q25 126 25 122 Z" fill="url(#${tg})"/><path d="M92 62 H99 V122 Q99 126 95 126 H92 Z" fill="url(#${tg})"/>`;
  for (let r = 0; r < 16; r++) for (let q = 0; q < 2; q++) s += `<circle cx="${27.3 + q * 2.4}" cy="${66 + r * 3.6}" r=".55" fill="#2a3442"/>`;
  s += `<rect x="35" y="66" width="13" height="44" rx="1.6" fill="#1b1e21"/>`;
  s += `<circle cx="41.5" cy="70.4" r="2.2" fill="none" stroke="${ftOff() ? "#4a2626" : "#e53935"}" stroke-width=".5"/>` + FT_ICON.power(41.5, 70.5, ftOff() ? "#4a2626" : "#ff5a52", 1.1);
  ["SLUSH", "SPIKED SLUSH", "FROZEN JUICE", "MILKSHAKE", "FRAPP\u00c9"].forEach((l, k) => { const chosen = k === 0 && !ftOff() && FTS.st !== "idle"; s += `<circle cx="37.4" cy="${76.6 + k * 5}" r=".55" fill="${chosen ? "#4fc3f7" : ftOff() ? "#2c3136" : "#4a5157"}"/>` + ftTxt(39, 77.1 + k * 5, 1.3, l, chosen ? lit : FTS.st === "idle" ? "#d5dbe0" : dim, "start"); });
  s += `<rect x="37" y="101" width="9" height="4" rx="2" fill="none" stroke="${dim}" stroke-width=".35"/>` + ftTxt(41.5, 103.6, 1.2, "TEMP", dim);
  s += ftLogo(80, 80, 5.2, "#e8eaec");
  s += `<path d="M45 116 H79 Q82 116 82 119 V122 Q82 125 79 125 H45 Q42 125 42 122 V119 Q42 116 45 116 Z" fill="#26292d"/><ellipse cx="62" cy="117.4" rx="16" ry="1.8" fill="url(#${sg})"/>`;
  for (let k = 0; k < 9; k++) s += `<path d="M${48.4 + k * 3.4} 116.2 v2.4" stroke="#6b7177" stroke-width=".5"/>`;
  s += ftDrum({ x: 31, y: 16, w: 62, h: 47, color: c });
  if (ftServe()) s += `<path d="M62 69 V96" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3 1.6"><animate attributeName="stroke-dashoffset" values="0;-9.2" dur=".45s" repeatCount="indefinite"/></path>`;
  if (ftServe() || ftDone()) s += ftGlass(62, 117, c);
  return s;
}
function ftSlushiDuo() {
  const bg = ntId(), fg = ntId(), sg = ntId();
  const dim = ftOff() ? "#3a4046" : "#c8c1b6", lit = ftOff() ? "#3a4046" : "#ffffff";
  let s = `<defs>${ftGrad(bg, [[0, "#3b3734"], [1, "#24211f"]])}${ftSteel(fg, ["#6d665e", "#968e83", "#aca397", "#8e877c", "#665f58"])}${ftSteel(sg)}</defs>`;
  s += ftShadow(60, 130, 50);
  s += `<path d="M13 62 V30 Q13 14 29 14 H91 Q107 14 107 30 V62 Z" fill="#2a2725"/>`;
  s += `<path d="M14 62 H106 V121 Q106 126 101 126 H19 Q14 126 14 121 Z" fill="url(#${bg})"/>`;
  s += `<path d="M18 66 H102 V96 Q102 100 98 100 H22 Q18 100 18 96 Z" fill="url(#${fg})"/><path d="M19 66.6 H101" stroke="#fff" stroke-opacity=".25" stroke-width=".5"/>`;
  s += ftLogo(60, 74, 4.6, "#f3efe9");
  s += `<circle cx="60" cy="86" r="6" fill="#2a2725" stroke="${ftOff() ? "#3d4a55" : "#64b5f6"}" stroke-width=".8"/>` + ftTxt(60, 84.8, 1.25, "SLUSH", lit) + ftTxt(60, 86.6, 1.25, "ASSIST", lit) + ftTxt(60, 88.4, 1.25, "DUO", lit);
  if (ftRun()) s += `<circle cx="60" cy="86" r="6" fill="none" stroke="#64b5f6" stroke-width="1"><animate attributeName="stroke-opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/></circle>`;
  [36, 84].forEach((x, k) => {
    s += `<circle cx="${x}" cy="85" r="4.2" fill="#2a2725" stroke="#4a4540" stroke-width=".4"/>` + ftTxt(x, 84.6, 1.05, "SLUSH", lit) + ftTxt(x, 86.2, 1.05, "ASSIST", lit);
    s += `<path d="M${x - 7} 78 h14" stroke="${dim}" stroke-width=".25"/>` + ftTxt(x, 77.4, 1.1, k ? "RIGHT" : "LEFT", dim) + `<rect x="${x - 3}" y="92.2" width="6" height="2.6" rx="1.3" fill="none" stroke="${dim}" stroke-width=".3"/>` + ftTxt(x, 94, 1, "Menu", dim);
    s += `<circle cx="${x + (k ? 7 : -7)}" cy="85" r=".6" fill="${ftRun() || ftServe() || ftDone() ? "#64b5f6" : ftOff() ? "#2c3136" : "#5a5550"}"/>`;
  });
  s += FT_ICON.power(23, 71, ftOff() ? "#4a2626" : "#ff5a52", 1);
  s += `<ellipse cx="60" cy="121" rx="17" ry="3.6" fill="#1a1817"/><ellipse cx="60" cy="119.6" rx="15" ry="2.6" fill="url(#${sg})"/>`;
  for (let k = 0; k < 6; k++) s += `<ellipse cx="60" cy="119.6" rx="${13 - k * 2}" ry="${2.2 - k * .34}" fill="none" stroke="#7c848a" stroke-width=".3"/>`;
  s += ftDrum({ x: 16, y: 16, w: 42, h: 46, color: "#e53935", tap: false, k: 0 }) + ftDrum({ x: 62, y: 16, w: 42, h: 46, color: "#fdd835", tap: false, k: 1 });
  s += `<path d="M58 14 H62 V60 H58 Z" fill="#1d1b1a"/>`;
  const tap = (cx, side) => {
    const pull = false;
    return `<g${pull ? ` transform="rotate(-8 ${cx} 52)"` : ""}><path d="M${60 + side * 1.5} 10 Q${cx} 9 ${cx} 18 V48" stroke="#8f979d" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M${60 + side * 1.5} 9 Q${cx - side * 1} 8.4 ${cx - side * 1.3} 18 V47" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/></g>` +
      (() => { const tip = 60 + side * 7; return `<path d="M${cx - 5.4} 44 H${cx + 5.4} L${tip + 3.2} 65 H${tip - 3.2} Z" fill="#e5ecf0" opacity=".78" stroke="#9aa8b2" stroke-width=".45"/><path d="M${cx - side * 3.6} 46 L${tip - side * 1.8} 63" stroke="#fff" stroke-width=".7" opacity=".8"/><rect x="${tip - 2}" y="64.6" width="4" height="2.2" rx=".6" fill="#3a4046"/>`; })();
  };
  s += tap(37, -1) + tap(83, 1) + `<rect x="57" y="6.4" width="6" height="5" rx="1.6" fill="url(#${sg})"/>`;
  if (ftServe()) s += `<path d="M53 67 Q55 78 59 95" stroke="#e53935" stroke-width="2.4" stroke-linecap="round" fill="none" stroke-dasharray="3 1.6"><animate attributeName="stroke-dashoffset" values="0;-9.2" dur=".45s" repeatCount="indefinite"/></path>`;
  if (ftServe() || ftDone()) s += ftGlass(60, 119, "#e53935");
  return s;
}


// Workshop tools, a food steamer and a canister vacuum (HACF #260), drawn.
// A switch on the tool: green when it is live, dark when it is not.
const toolLed = (x, y, c) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${(c.on || c.ready) && !c.unav ? "#69f0ae" : "#4a5157"}" stroke="#1d2125" stroke-width=".3"/>${(c.on || c.ready) && !c.unav ? `<circle cx="${x}" cy="${y}" r="2.6" fill="#69f0ae" opacity=".25"/>` : ""}`;
// Chips and dust flying while the tool works.
const toolChips = (pts, color) => `<g class="nt-run">${pts.map(([x, y, r, cls]) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join("")}</g>`;
// A saw blade: its teeth all round, a hub and its slots, centred on cx, cy.
function toolBlade(cx, cy, r, n) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + .55) / n) * Math.PI * 2;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`, `${(cx + Math.cos(b) * (r - 1.8)).toFixed(2)} ${(cy + Math.sin(b) * (r - 1.8)).toFixed(2)}`);
  }
  const slots = [0, 1, 2, 3].map((i) => { const a = i * Math.PI / 2 + .4; return `<path d="M${(cx + Math.cos(a) * r * .45).toFixed(2)} ${(cy + Math.sin(a) * r * .45).toFixed(2)} L${(cx + Math.cos(a) * r * .72).toFixed(2)} ${(cy + Math.sin(a) * r * .72).toFixed(2)}" stroke="#5f6870" stroke-width=".8" stroke-linecap="round"/>`; }).join("");
  return `<polygon points="${pts.join(" ")}" fill="#c9d0d6" stroke="#6b747c" stroke-width=".4"/><circle cx="${cx}" cy="${cy}" r="${(r * .82).toFixed(2)}" fill="#b5bec5"/>${slots}<circle cx="${cx}" cy="${cy}" r="${(r * .2).toFixed(2)}" fill="#7a838b" stroke="#4d555c" stroke-width=".4"/>`;
}
// A round dial gauge, its needle from the value given (0 to 1), sweeping
// while the tool fills when nothing says the pressure.
function toolGauge(x, y, r, frac, sweep) {
  const a = -135 + 270 * Math.max(0, Math.min(1, frac));
  const ticks = [0, 1, 2, 3, 4, 5, 6].map((i) => { const t = (-135 + i * 45) * Math.PI / 180 - Math.PI / 2; return `<path d="M${(x + Math.cos(t) * r * .62).toFixed(2)} ${(y + Math.sin(t) * r * .62).toFixed(2)} L${(x + Math.cos(t) * r * .82).toFixed(2)} ${(y + Math.sin(t) * r * .82).toFixed(2)}" stroke="#455a64" stroke-width=".45"/>`; }).join("");
  const needle = `<path d="M${x} ${y} L${x} ${(y - r * .74).toFixed(2)}" stroke="#d32f2f" stroke-width=".8" stroke-linecap="round"/>`;
  return `<circle cx="${x}" cy="${y}" r="${r + .9}" fill="#9aa3aa" stroke="#5c656c" stroke-width=".4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fbfcfc"/><path d="M${(x + Math.cos(Math.PI * .25) * r * .72).toFixed(2)} ${(y + Math.sin(Math.PI * .25) * r * .72).toFixed(2)} A${(r * .72).toFixed(2)} ${(r * .72).toFixed(2)} 0 0 0 ${(x + Math.cos(Math.PI * -.05) * r * .72).toFixed(2)} ${(y + Math.sin(Math.PI * -.05) * r * .72).toFixed(2)}" stroke="#e53935" stroke-width="1" fill="none"/>${ticks}
${sweep ? `<g class="ntw-sweep" style="transform-origin:${x}px ${y}px">${needle}</g>` : `<g transform="rotate(${a.toFixed(1)} ${x} ${y})">${needle}</g>`}<circle cx="${x}" cy="${y}" r=".9" fill="#263238"/>`;
}
// The pressure a compressor's tank holds, as a share of a full tank: bar up
// to 10, psi up to 150.
function toolPressureFrac(c) {
  if (c.pressure === null || c.pressure === undefined) return c.on ? .5 : c.ready ? .8 : 0;
  return c.pressure > 16 ? c.pressure / 150 : c.pressure / 10;
}
// A compressor's tank in the colours they are sold in (HACF #264): red for
// Einhell and Mecafer, blue for Abac and Scheppach, yellow for Kaeser and
// Stanley, fir green for Bosch and Parkside, grey for Hyundai and Prodiff.
// [light, body, shade, dark, edge].
const TANK_COLORS = {
  red: ["#ef5350", "#e53935", "#b71c1c", "#7f1414", "#6d1212"], blue: ["#4f8fd9", "#2f6fc4", "#1d4c8f", "#123463", "#0f2a50"],
  yellow: ["#ffe066", "#f9c80e", "#c99a00", "#8a6a00", "#6e5400"], fir_green: ["#3f9866", "#257a49", "#165a33", "#0e3d22", "#0b311b"],
  grey: ["#c2c8cd", "#a3aab0", "#767d84", "#52585e", "#454b50"], black: ["#5a6168", "#3a3f45", "#24282c", "#15181b", "#0f1113"],
};
function ntToolCompressor(c) {
  const tk = ntId(), hi = ntId(), mo = ntId(), al = ntId();
  const sweep = c.on && !c.unav && (c.pressure === null || c.pressure === undefined);
  const T = TANK_COLORS[c.bodyColor] || TANK_COLORS.red;
  return `<defs><linearGradient id="${tk}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T[0]}"/><stop offset=".35" stop-color="${T[1]}"/><stop offset=".8" stop-color="${T[2]}"/><stop offset="1" stop-color="${T[3]}"/></linearGradient>${ntV(hi, "#ffffff", "#ffffff")}${ntV(mo, "#3d4349", "#1c2024")}<linearGradient id="${al}" x1="0" x2="1"><stop offset="0" stop-color="#8e979e"/><stop offset=".45" stop-color="#e7ebee"/><stop offset="1" stop-color="#7c858c"/></linearGradient></defs>
${ntShadow(60, 117, 50)}
<g class="nta-vib">
<path d="M20 77 V44 Q20 38 26 38 H34" stroke="#2f353a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M20 77 V44 Q20 38 26 38 H34" stroke="#5d656c" stroke-width="1" fill="none" stroke-linecap="round" opacity=".6"/><path d="M34 38 V48" stroke="#2f353a" stroke-width="3.4" stroke-linecap="round"/>
<path d="M24 74 H96 Q106 74 106 90 Q106 106 96 106 H24 Q14 106 14 90 Q14 74 24 74 Z" fill="url(#${tk})" stroke="${T[4]}" stroke-width=".6"/>
<path d="M26 78 H94" stroke="#fff" stroke-width="2.2" opacity=".35" stroke-linecap="round"/><path d="M20 90 Q20 80 24 78" stroke="#fff" stroke-width="1" opacity=".3" fill="none"/>
<ellipse cx="24" cy="90" rx="3" ry="15" fill="none" stroke="${T[3]}" stroke-width=".5" opacity=".6"/><ellipse cx="96" cy="90" rx="3" ry="15" fill="none" stroke="${T[3]}" stroke-width=".5" opacity=".6"/>
<rect x="34" y="66" width="34" height="9" rx="1.5" fill="#2a2f34"/>
<rect x="36" y="48" width="26" height="20" rx="4" fill="url(#${mo})" stroke="#111" stroke-width=".5"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${39 + i * 5} 51 V65" stroke="#4d555c" stroke-width="1.1"/>`).join("")}
<rect x="44" y="38" width="12" height="12" rx="1" fill="url(#${al})" stroke="#5f686f" stroke-width=".4"/>${[0, 1, 2, 3].map((i) => `<path d="M43 ${40 + i * 2.6} H57" stroke="#6f787f" stroke-width=".7"/>`).join("")}

<circle cx="74" cy="60" r="11" fill="#22272b" stroke="#111" stroke-width=".5"/>
<g class="nta-spin">${[0, 1, 2, 3, 4].map((i) => `<path d="M74 60 Q${(74 + Math.cos(i * 1.2566) * 6 - Math.sin(i * 1.2566) * 3).toFixed(2)} ${(60 + Math.sin(i * 1.2566) * 6 + Math.cos(i * 1.2566) * 3).toFixed(2)} ${(74 + Math.cos(i * 1.2566) * 9).toFixed(2)} ${(60 + Math.sin(i * 1.2566) * 9).toFixed(2)}" stroke="#7d868d" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("")}<circle cx="74" cy="60" r="9.6" fill="none" stroke="none"/></g>
${[0, 1, 2, 3, 4].map((i) => `<path d="M${64 + i * 5} ${50.5} V69.5" stroke="#3a4046" stroke-width=".6" opacity=".8"/>`).join("")}<circle cx="74" cy="60" r="2" fill="#5d656c"/>
<rect x="84" y="54" width="18" height="18" rx="2" fill="#30363b" stroke="#16191c" stroke-width=".5"/><path d="M56 42 H86 Q89 42 89 45 V54.4" stroke="#b87333" stroke-width="2" fill="none"/><path d="M56 42 H86 Q89 42 89 45 V54.4" stroke="#f0b27a" stroke-width=".6" fill="none" opacity=".7"/>${toolGauge(93, 62, 6, toolPressureFrac(c), sweep)}
<rect x="97" y="68" width="5" height="4" rx=".8" fill="#ffca28" stroke="#8d6e00" stroke-width=".3"/><rect x="86" y="68" width="5" height="4" rx=".8" fill="#b0bec5"/>${toolLed(88.5, 56.5, c)}
<path d="M101.6 69.4 h6 v3.6 h-6 Z" fill="#c0a14a" stroke="#7c6620" stroke-width=".4"/>
</g>
<circle cx="30" cy="108" r="8" fill="#212121"/><circle cx="30" cy="108" r="4" fill="#9e9e9e"/><circle cx="30" cy="108" r="1.4" fill="#616161"/>
<path d="M88 106 L86 114 H100 L98 106 Z" fill="#2a2f34"/>
${c.on && !c.unav ? `<g class="nt-run">${[0, 1, 2].map((i) => `<path class="nta-flow ntd${i + 1}" d="M${86 + i * 4} 49 q-3 -4 0 -8" fill="none" stroke="#b0bec5" stroke-width=".9" stroke-dasharray="3 9" opacity=".8"/>`).join("")}</g>` : ""}`;
}
function ntToolDrillPress(c) {
  const bd = ntId(), cl = ntId(), wd = ntId(), mo = ntId();
  return `<defs>${ntV(bd, "#5b7083", "#33424f")}<linearGradient id="${cl}" x1="0" x2="1"><stop offset="0" stop-color="#8b949b"/><stop offset=".45" stop-color="#f0f3f5"/><stop offset="1" stop-color="#7a838a"/></linearGradient>${ntV(wd, "#e2b878", "#b98545")}${ntV(mo, "#4b5359", "#262b2f")}</defs>
${ntShadow(54, 117, 38)}
<path d="M18 108 L22 102 H82 L88 108 Z" fill="url(#${bd})" stroke="#1f2830" stroke-width=".5"/><rect x="18" y="108" width="70" height="5" rx="1" fill="#2e3a44"/>
<rect x="30" y="16" width="7" height="88" fill="url(#${cl})" stroke="#6f777e" stroke-width=".4"/>
<path d="M33 80 H50" stroke="#3b4954" stroke-width="5"/><rect x="28.5" y="76" width="10" height="9" rx="1.5" fill="url(#${bd})"/>
<ellipse cx="62" cy="84" rx="22" ry="5" fill="#4a5b69" stroke="#25313a" stroke-width=".5"/><ellipse cx="62" cy="82.6" rx="22" ry="5" fill="url(#${bd})"/><path d="M44 82.6 H80" stroke="#1d262d" stroke-width=".6" opacity=".6"/>
<path d="M58 76 H78 L82 81 H62 Z" fill="url(#${wd})" stroke="#8a5a26" stroke-width=".4"/><ellipse cx="71" cy="78.4" rx="1.6" ry=".6" fill="#5d3a12"/>
<rect x="8" y="10" width="20" height="26" rx="5" fill="url(#${mo})" stroke="#111" stroke-width=".5"/>${[0, 1, 2, 3].map((i) => `<path d="M11 ${15 + i * 5} H25" stroke="#5b636a" stroke-width=".8"/>`).join("")}
<path d="M14 6 Q14 2 20 2 H80 Q88 2 88 10 V14 H14 Z" fill="url(#${bd})" stroke="#1f2830" stroke-width=".5"/><path d="M18 5 H80" stroke="#fff" stroke-width=".8" opacity=".35"/>
<path d="M26 14 H86 Q88 14 88 18 V42 Q88 46 84 46 H30 Q26 46 26 42 Z" fill="url(#${bd})" stroke="#1f2830" stroke-width=".5"/><path d="M30 18 H84" stroke="#fff" stroke-width=".8" opacity=".3"/>
<rect x="74" y="20" width="10" height="7" rx="1" fill="#222"/><rect x="75.5" y="21.5" width="3.4" height="4" rx=".6" fill="#ffc107"/><rect x="79.3" y="21.5" width="3.4" height="4" rx=".6" fill="#e53935"/>${toolLed(79, 31, c)}
<circle cx="52" cy="36" r="3" fill="#2a3239"/>${[[-90, 0], [30, 0], [150, 0]].map(([a]) => { const r = a * Math.PI / 180; const x2 = 52 + Math.cos(r) * 14, y2 = 36 + Math.sin(r) * 14; return `<path d="M52 36 L${x2.toFixed(2)} ${y2.toFixed(2)}" stroke="#a4adb4" stroke-width="1.6" stroke-linecap="round"/><circle cx="${x2.toFixed(2)}" cy="${y2.toFixed(2)}" r="2.4" fill="#1e1e1e"/>`; }).join("")}
<g class="ntw-down">
<rect x="67" y="46" width="8" height="8" fill="url(#${cl})" stroke="#6f777e" stroke-width=".4"/>
<path d="M66 54 H76 L74 62 H68 Z" fill="url(#${cl})" stroke="#6f777e" stroke-width=".4"/>${c.on && !c.unav ? `<g class="nt-run">${[0, 1, 2].map((i) => `<path class="nta-flow-fast" d="M${67.4 + i * 3.6} 55 V61.5" stroke="#5d656c" stroke-width=".7" stroke-dasharray="2 4"/>`).join("")}</g>` : `<path d="M68.6 56 V61" stroke="#8a9299" stroke-width=".5"/><path d="M73.4 56 V61" stroke="#8a9299" stroke-width=".5"/>`}
<rect x="70.2" y="62" width="1.6" height="12" fill="#3e464c"/><path d="M70.2 63 L71.8 65 M70.2 66 L71.8 68 M70.2 69 L71.8 71" stroke="#9aa3aa" stroke-width=".45" class="${c.on && !c.unav ? "nta-flow-fast" : ""}" stroke-dasharray="1.2 1.8"/>
</g>
${toolChips([[66, 76, .9, "nta-spreadL ntd1"], [76, 76, .9, "nta-spreadR ntd3"], [70, 75, .7, "nta-spreadL ntd5"], [72, 75, .7, "nta-spreadR ntd2"]], "#d7a35a")}`;
}
function ntToolTableSaw(c) {
  const tp = ntId(), cb = ntId(), wd = ntId(), clp = ntId();
  return `<defs>${ntV(tp, "#eef1f3", "#aab3ba")}${ntV(cb, "#3a4249", "#1d2226")}${ntV(wd, "#e8c088", "#bf8c4c")}<clipPath id="${clp}"><rect x="0" y="40" width="120" height="25.6"/></clipPath></defs>
${ntShadow(60, 117, 50)}
<path d="M28 76 L18 114 M92 76 L102 114 M34 76 L46 114 M86 76 L74 114" stroke="#3b4248" stroke-width="2.6" stroke-linecap="round"/><path d="M24 98 H96" stroke="#3b4248" stroke-width="2"/>
<path d="M24 70 H96 V86 Q96 90 92 90 H28 Q24 90 24 86 Z" fill="url(#${cb})" stroke="#111" stroke-width=".5"/>
<rect x="24" y="70" width="72" height="3" fill="#fbc02d"/><circle cx="40" cy="80" r="5.2" fill="#2b3137" stroke="#6f777e" stroke-width=".7"/><path d="M40 80 L44 76.5" stroke="#9aa3aa" stroke-width="1"/><circle cx="44" cy="76.5" r="1.1" fill="#9aa3aa"/>
<rect x="76" y="75" width="12" height="9" rx="1.2" fill="#222"/><rect x="78" y="77" width="3.6" height="5" rx=".6" fill="#43a047"/><rect x="82.4" y="77" width="3.6" height="5" rx=".6" fill="#e53935"/>${toolLed(70.5, 79.5, c)}
<path d="M94 78 h8 q4 0 4 4 v6" stroke="#2e3439" stroke-width="3" fill="none"/>
<path d="M10 62 H110 L106 66 H14 Z" fill="url(#${tp})" stroke="#7b848b" stroke-width=".5"/><rect x="14" y="66" width="92" height="4" fill="#8f989f"/><path d="M14 66.6 H106" stroke="#fff" stroke-width=".5" opacity=".6"/>
<rect x="16" y="56" width="88" height="5" rx=".8" fill="#5f686f" opacity=".85"/><path d="M18 57.2 H102" stroke="#fff" stroke-width=".5" opacity=".4"/>
<path d="M76 61.6 H106 L104 58 H78 Z" fill="url(#${wd})" stroke="#8a5a26" stroke-width=".4"/>
<g clip-path="url(#${clp})"><g class="nta-spin">${toolBlade(56, 72, 15, 24)}</g></g>
<path d="M64 62 Q70 50 62 46 L60 48 Q66 52 62 62 Z" fill="#9ea7ae" stroke="#5f686f" stroke-width=".4"/>
<path d="M44 58 Q44 48 56 48 Q70 48 70 58" fill="rgba(200,220,235,.45)" stroke="#78909c" stroke-width=".6"/>
${toolChips([[70, 58, 1, "nta-spreadR ntd1"], [72, 56, .8, "nta-spreadR ntd3"], [68, 57, .7, "nta-spreadR ntd5"], [74, 59, .9, "nta-spreadR ntd2"], [42, 59, .8, "nta-spreadL ntd4"]], "#d7a35a")}`;
}
function ntToolMiterSaw(c) {
  const bs = ntId(), al = ntId(), wd = ntId(), gd = ntId();
  const lowered = c.on && !c.unav;
  return `<defs>${ntV(bs, "#4a5259", "#262b30")}<linearGradient id="${al}" x1="0" x2="1"><stop offset="0" stop-color="#8f989f"/><stop offset=".5" stop-color="#e9edf0"/><stop offset="1" stop-color="#7d868d"/></linearGradient>${ntV(wd, "#e8c088", "#bf8c4c")}${ntV(gd, "#fbc02d", "#c79100")}</defs>
${ntShadow(60, 117, 50)}
<rect x="10" y="104" width="100" height="10" rx="2" fill="url(#${bs})" stroke="#111" stroke-width=".5"/>
<ellipse cx="58" cy="104" rx="32" ry="5.4" fill="url(#${al})" stroke="#6f777e" stroke-width=".5"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${40 + i * 6} 101 V102.6" stroke="#5f686f" stroke-width=".4"/>`).join("")}
<rect x="18" y="88" width="80" height="12" rx="1" fill="url(#${al})" stroke="#6f777e" stroke-width=".4" opacity=".9"/><path d="M58 88 V100" stroke="#6f777e" stroke-width="2.4"/>
<path d="M16 102 H100 L98 96 H18 Z" fill="url(#${wd})" stroke="#8a5a26" stroke-width=".4"/><path d="M22 99 H94" stroke="#a87436" stroke-width=".4" opacity=".6"/>
<rect x="88" y="62" width="10" height="42" rx="2" fill="url(#${bs})"/><circle cx="93" cy="66" r="3" fill="#6f777e"/>
<g transform="rotate(${lowered ? 0 : -16} 93 66)">
<path d="M93 66 L64 62" stroke="#3a4148" stroke-width="7" stroke-linecap="round"/>
<g class="nta-spin">${toolBlade(54, 74, 19, 30)}</g>
<path d="M33 74 A21 21 0 0 1 75 74 L71 74 A17 17 0 0 0 37 74 Z" fill="url(#${gd})" stroke="#8d6e00" stroke-width=".5"/>
<path d="M36 76 A18 18 0 0 0 72 76" fill="rgba(200,220,235,.35)" stroke="#78909c" stroke-width=".5"/>
<circle cx="54" cy="74" r="7" fill="#2a2f34" stroke="#111" stroke-width=".5"/><rect x="58" y="58" width="18" height="10" rx="4" fill="#2a2f34"/>${[0, 1, 2].map((i) => `<path d="M${61 + i * 4} 60 V66" stroke="#4f575e" stroke-width=".8"/>`).join("")}
<path d="M44 58 Q36 44 46 40 H58 Q62 40 62 46 V54" stroke="#262b30" stroke-width="4.4" fill="none" stroke-linecap="round"/><rect x="46" y="42" width="3" height="5" rx="1" fill="#e53935"/>${toolLed(59, 50, c)}
</g>
${lowered ? toolChips([[30, 94, 1, "nta-spreadL ntd1"], [34, 92, .8, "nta-spreadL ntd3"], [80, 94, .9, "nta-spreadR ntd2"], [28, 96, .7, "nta-spreadL ntd5"]], "#d7a35a") : ""}`;
}
function ntToolCnc(c) {
  const al = ntId(), bd = ntId(), wd = ntId(), clp = ntId();
  const done = c.progress !== null && c.progress !== undefined ? Math.max(0, Math.min(100, c.progress)) / 100 : c.on ? .55 : 0;
  return `<defs><linearGradient id="${al}" x1="0" x2="1"><stop offset="0" stop-color="#8f989f"/><stop offset=".5" stop-color="#e9edf0"/><stop offset="1" stop-color="#7d868d"/></linearGradient>${ntV(bd, "#3c4349", "#202529")}${ntV(wd, "#ecc791", "#c4925a")}<clipPath id="${clp}"><rect x="36" y="80" width="${(48 * done).toFixed(1)}" height="20"/></clipPath></defs>
${ntShadow(60, 117, 50)}
<path d="M18 92 H102 L110 104 H10 Z" fill="url(#${bd})" stroke="#111" stroke-width=".5"/>${[0, 1, 2, 3].map((i) => `<path d="M${16 + i * 1.6} ${95 + i * 2.6} H${104 - i * 1.6}" stroke="#555d63" stroke-width=".5" opacity=".7"/>`).join("")}
<path d="M10 104 H110 V110 H10 Z" fill="url(#${al})" stroke="#6f777e" stroke-width=".4"/><path d="M12 110 V114 M108 110 V114" stroke="#2a2f34" stroke-width="3"/>
<path d="M38 88 H82 L86 98 H34 Z" fill="url(#${wd})" stroke="#8a5a26" stroke-width=".4"/>
<g clip-path="url(#${clp})"><path d="M42 92 H78 M40 95 H80" stroke="#7a4f22" stroke-width="1.2" stroke-linecap="round"/><path d="M50 90 Q60 86 70 90" stroke="#7a4f22" stroke-width="1" fill="none"/></g>
<rect x="14" y="38" width="7" height="58" fill="url(#${al})" stroke="#6f777e" stroke-width=".4"/><rect x="99" y="38" width="7" height="58" fill="url(#${al})" stroke="#6f777e" stroke-width=".4"/>
<rect x="12" y="36" width="96" height="9" rx="1" fill="url(#${al})" stroke="#6f777e" stroke-width=".4"/><path d="M14 47.5 H106" stroke="#c3cad0" stroke-width="1.6"/><path d="M14 50 H106" stroke="#9aa3aa" stroke-width="1.2"/>
<rect x="104" y="30" width="8" height="8" rx="1" fill="#22272b"/><rect x="8" y="30" width="8" height="8" rx="1" fill="#22272b"/>
<g class="ntw-travel">
<rect x="50" y="34" width="20" height="24" rx="2" fill="#262b30" stroke="#111" stroke-width=".5"/><rect x="52" y="27" width="16" height="8" rx="1.2" fill="#2f353a"/>
<rect x="55" y="56" width="10" height="20" rx="2" fill="url(#${al})" stroke="#6f777e" stroke-width=".4"/>${[0, 1, 2].map((i) => `<path d="M55 ${60 + i * 4} H65" stroke="#8f989f" stroke-width=".5"/>`).join("")}
<path d="M57.5 76 H62.5 L61.4 80 H58.6 Z" fill="#9aa3aa"/><path d="M59.4 80 H60.6 V87 H59.4 Z" fill="#5d656c"/>
${c.on && !c.unav ? `<g class="nt-run"><ellipse cx="60" cy="88" rx="3" ry=".9" fill="none" stroke="#c4925a" stroke-width=".5" class="nta-blinkfast"/>${[[57, 87, "nta-spreadL ntd1"], [63, 87, "nta-spreadR ntd3"], [58, 88, "nta-spreadL ntd4"], [62, 88, "nta-spreadR ntd2"]].map(([x, y, k]) => `<circle class="${k}" cx="${x}" cy="${y}" r=".7" fill="#c4925a"/>`).join("")}</g>` : ""}
</g>
<rect x="14" y="98" width="16" height="6" rx="1" fill="#1d2125"/>${toolLed(18, 101, c)}<circle cx="104" cy="101" r="3.4" fill="#e53935" stroke="#7f1414" stroke-width=".5"/><circle cx="104" cy="100.4" r="2" fill="#ef5350"/>`;
}
function ntToolLathe(c) {
  const bd = ntId(), wd = ntId(), clp = ntId(), cl = ntId();
  return `<defs>${ntV(bd, "#56636d", "#2f3a42")}${ntV(wd, "#efcd98", "#b98545")}<linearGradient id="${cl}" x1="0" x2="1"><stop offset="0" stop-color="#8f989f"/><stop offset=".5" stop-color="#e9edf0"/><stop offset="1" stop-color="#7d868d"/></linearGradient>
<clipPath id="${clp}"><path d="M38 58 Q46 56 52 60 Q58 64 64 58 Q72 54 78 60 Q82 62 86 60 V72 Q82 70 78 72 Q72 78 64 74 Q58 68 52 72 Q46 76 38 74 Z"/></clipPath></defs>
${ntShadow(60, 117, 48)}
<path d="M20 90 L16 114 H28 L30 90 M100 90 L104 114 H92 L90 90" fill="#3b4652"/><path d="M20 104 H100" stroke="#3b4652" stroke-width="2"/>
<rect x="12" y="84" width="96" height="7" rx="1.2" fill="url(#${bd})" stroke="#1d262d" stroke-width=".5"/><path d="M14 85.5 H106" stroke="#fff" stroke-width=".5" opacity=".3"/>
<rect x="12" y="48" width="24" height="36" rx="2.4" fill="url(#${bd})" stroke="#1d262d" stroke-width=".5"/><rect x="15" y="52" width="13" height="6" rx="1" fill="#0f1a14"/><text x="21.5" y="56.6" font-size="3.8" font-weight="700" text-anchor="middle" fill="${(c.on || c.ready) && !c.unav ? "#69f0ae" : "#2e3b33"}" ${NT_FONT}>${c.on && !c.unav ? "1800" : (c.ready && !c.unav) ? "0" : ""}</text>
<circle cx="22" cy="68" r="4" fill="#2a2f34" stroke="#8f979e" stroke-width=".6"/><path d="M22 68 L24.5 65.5" stroke="#cfd8dc" stroke-width=".8"/>${toolLed(30, 62, c)}<rect x="16" y="76" width="5" height="4" rx=".8" fill="#43a047"/><rect x="23" y="76" width="5" height="4" rx=".8" fill="#e53935"/>
<rect x="36" y="62" width="3.4" height="8" fill="url(#${cl})"/>
<path d="M38 58 Q46 56 52 60 Q58 64 64 58 Q72 54 78 60 Q82 62 86 60 V72 Q82 70 78 72 Q72 78 64 74 Q58 68 52 72 Q46 76 38 74 Z" fill="url(#${wd})" stroke="#8a5a26" stroke-width=".5"/>
<g clip-path="url(#${clp})"><g class="ntw-roll">${[...Array(10).keys()].map((i) => `<path d="M38 ${52 + i * 5} Q62 ${50 + i * 5} 86 ${52 + i * 5}" stroke="#a87436" stroke-width=".5" fill="none" opacity=".55"/>`).join("")}</g><path d="M38 60 H86" stroke="#fff" stroke-width="1.6" opacity=".35"/></g>
<path d="M86 66 L90 66" stroke="#9aa3aa" stroke-width="2"/><rect x="88" y="56" width="12" height="28" rx="2" fill="url(#${bd})" stroke="#1d262d" stroke-width=".5"/><path d="M100 66 H104" stroke="#9aa3aa" stroke-width="1.6"/><circle cx="106" cy="66" r="4.4" fill="none" stroke="#8f979e" stroke-width="1.2"/><circle cx="106" cy="66" r="1" fill="#8f979e"/>
<rect x="56" y="76" width="6" height="8" fill="#56636d"/><path d="M48 76 H72" stroke="#3b4652" stroke-width="2.2" stroke-linecap="round"/>
<path d="M60 75 L84 92" stroke="#a7afb5" stroke-width="1.4" stroke-linecap="round"/><path d="M76 86.4 L90 96" stroke="#e8a33c" stroke-width="3" stroke-linecap="round"/>
${toolChips([[58, 76, 1, "nta-spreadR ntd1"], [60, 75, .8, "nta-spreadR ntd3"], [57, 77, .9, "nta-spreadL ntd2"], [61, 76, .7, "nta-spreadR ntd5"]], "#e6b26e")}`;
}
function ntToolRouterTable(c) {
  const tp = ntId(), lg = ntId(), fn = ntId(), mo = ntId();
  return `<defs>${ntV(tp, "#cfd8dc", "#90a4ae")}${ntV(lg, "#3a4249", "#1d2226")}${ntV(fn, "#e8c088", "#bf8c4c")}${ntV(mo, "#4b5359", "#22272b")}</defs>
${ntShadow(60, 117, 48)}
<path d="M24 76 L20 114 M96 76 L100 114 M30 76 L36 112 M90 76 L84 112" stroke="#3b4248" stroke-width="2.6" stroke-linecap="round"/><path d="M24 100 H96" stroke="#3b4248" stroke-width="1.8"/>
<rect x="52" y="74" width="16" height="22" rx="3" fill="url(#${mo})" stroke="#111" stroke-width=".5"/><circle cx="60" cy="90" r="2.4" fill="#8f979e"/>${[0, 1, 2].map((i) => `<path d="M54 ${78 + i * 3} H66" stroke="#5b636a" stroke-width=".7"/>`).join("")}
<rect x="24" y="80" width="11" height="8" rx="1.2" fill="#222"/><rect x="25.6" y="81.6" width="3.6" height="4.8" rx=".6" fill="#43a047"/><rect x="30" y="81.6" width="3.6" height="4.8" rx=".6" fill="#e53935"/>${toolLed(29.6, 91.5, c)}
<path d="M14 64 H96 L106 74 H24 Z" fill="url(#${tp})" stroke="#6f7f88" stroke-width=".5"/><path d="M24 74 H106 V77 H24 Z" fill="#78909c"/><path d="M14 64 L24 74 V77 L14 67 Z" fill="#607d8b"/>
<path d="M50 67 H70 L74 71 H54 Z" fill="#b0bec5" stroke="#78909c" stroke-width=".4"/><ellipse cx="62" cy="69" rx="2.6" ry="1" fill="#37474f"/>
<path d="M18 54 H92 L94 64 H20 Z" fill="url(#${fn})" stroke="#8a5a26" stroke-width=".4"/><rect x="54" y="54" width="10" height="10" fill="#6f4a22" opacity=".55"/><path d="M58 54 V46 H66" stroke="#50585e" stroke-width="3.4" fill="none"/>
<path d="M60.4 62.4 V68 H63.6 V62.4 Z" fill="#9aa3aa" stroke="#5f686f" stroke-width=".3"/>
${c.on && !c.unav ? `<g class="nt-run"><ellipse class="nta-blinkfast" cx="62" cy="65" rx="3.4" ry="1.4" fill="none" stroke="#cfd8dc" stroke-width=".6"/></g>` : ""}
${toolChips([[58, 63, .9, "nta-spreadL ntd1"], [66, 63, .9, "nta-spreadR ntd3"], [62, 61, .7, "nta-spreadL ntd4"]], "#d7a35a")}`;
}
function ntToolDustExtractor(c) {
  const dr = ntId(), cn = ntId(), mo = ntId(), clp = ntId();
  return `<defs>${ntV(dr, "#5c7a96", "#334b60")}<linearGradient id="${cn}" x1="0" x2="1"><stop offset="0" stop-color="rgba(160,180,195,.55)"/><stop offset=".4" stop-color="rgba(245,248,250,.8)"/><stop offset="1" stop-color="rgba(150,170,185,.55)"/></linearGradient>${ntV(mo, "#3f464c", "#1e2226")}
<clipPath id="${clp}"><path d="M40 38 H80 L66 74 H54 Z"/></clipPath></defs>
${ntShadow(60, 117, 34)}
<path d="M30 78 H90 L88 112 Q88 115 85 115 H35 Q32 115 32 112 Z" fill="url(#${dr})" stroke="#1f2f3c" stroke-width=".5"/><path d="M34 82 V110" stroke="#fff" stroke-width="1.2" opacity=".25"/>
<rect x="28" y="74" width="64" height="6" rx="1.4" fill="#2c3e4e"/>${[0, 1, 2].map((i) => `<path d="M38 ${90 + i * 8} H82" stroke="#2c3e4e" stroke-width=".6" opacity=".6"/>`).join("")}
<path d="M40 38 H80 L66 74 H54 Z" fill="url(#${cn})" stroke="#78909c" stroke-width=".6"/>
<g clip-path="url(#${clp})">${[[44, 16.6], [52, 13.6], [60, 10.4], [68, 7.2]].map(([y, rx], i) => `<ellipse class="nta-flow ntd${i + 1}" cx="60" cy="${y}" rx="${rx}" ry="${(rx * .2).toFixed(2)}" fill="none" stroke="#a1887f" stroke-width=".9" stroke-dasharray="3 9" opacity="${c.on && !c.unav ? .85 : .25}"/>`).join("")}
<path d="M54 70 Q60 66 66 70 L66 74 H54 Z" fill="#a1887f" opacity=".7"/></g>
<path d="M24 46 H42" stroke="#2c3138" stroke-width="7"/><path d="M24 46 Q6 46 8 64 Q10 84 18 100" stroke="#2c3138" stroke-width="5" fill="none"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${9 + i * .6} ${54 + i * 8} h-0.1" stroke="#555d63" stroke-width="5.4" opacity=".35" stroke-dasharray="1 2"/>`).join("")}
<rect x="40" y="30" width="40" height="9" rx="2" fill="url(#${mo})"/><rect x="46" y="8" width="28" height="23" rx="4" fill="url(#${mo})" stroke="#111" stroke-width=".5"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M50 ${12 + i * 3.6} H70" stroke="#5b636a" stroke-width="1"/>`).join("")}
<path d="M80 34 H94 Q100 34 100 40 V52" stroke="#3a4148" stroke-width="5" fill="none"/><rect x="94" y="52" width="12" height="24" rx="3" fill="#e0e4e7" stroke="#8f979e" stroke-width=".5"/>${[0, 1, 2, 3].map((i) => `<path d="M96 ${56 + i * 5} H104" stroke="#a7afb5" stroke-width=".7"/>`).join("")}
<rect x="76" y="14" width="8" height="10" rx="1.2" fill="#222"/>${toolLed(80, 19, c)}
${c.on && !c.unav ? `<g class="nt-run"><path class="nta-flow" d="M18 100 Q10 84 8 64 Q6 46 24 46 H44" fill="none" stroke="#a1887f" stroke-width="1.6" stroke-linecap="round" stroke-dasharray=".1 5.9"/></g>` : ""}`;
}
function ntToolSandblaster(c) {
  const cb = ntId(), gl = ntId(), clp = ntId();
  const lit = c.on && !c.unav;
  return `<defs>${ntV(cb, "#d84343", "#8e1f1f")}${ntV(gl, lit ? "#fff8e1" : "#5d6a72", lit ? "#d7ccc8" : "#37434a")}<clipPath id="${clp}"><path d="M30 34 H90 L94 54 H26 Z"/></clipPath></defs>
${ntShadow(60, 117, 46)}
<path d="M24 80 L20 114 M96 80 L100 114 M30 80 L34 112 M90 80 L86 112" stroke="#3a3f44" stroke-width="2.6" stroke-linecap="round"/>
<path d="M40 80 H80 L66 96 H54 Z" fill="url(#${cb})" stroke="#5c1414" stroke-width=".5"/><rect x="57" y="96" width="6" height="5" fill="#3a3f44"/>
<path d="M22 30 H98 L104 56 V80 H16 V56 Z" fill="url(#${cb})" stroke="#5c1414" stroke-width=".6"/><path d="M24 33 H96" stroke="#fff" stroke-width=".8" opacity=".3"/>
<path d="M28 32 H92 L96 56 H24 Z" fill="#2a2f34"/><path d="M30 34 H90 L94 54 H26 Z" fill="url(#${gl})"/>
<g clip-path="url(#${clp})">${lit ? `<rect x="26" y="34" width="68" height="20" fill="#fff3e0" opacity=".25" class="nta-blinkfast"/>` : ""}<path d="M52 52 L58 46 L66 46 L70 52 Z" fill="#78909c"/>
${lit ? `<g class="nt-run"><path d="M44 38 L56 47" stroke="#4e342e" stroke-width="2" stroke-linecap="round"/>${[0, 1, 2].map((i) => `<path class="nta-flow-fast ntd${i + 1}" d="M${48 + i} ${40 + i} L${58 + i * 2} ${47 - i}" stroke="#bcaaa4" stroke-width=".9" stroke-dasharray="1.5 3"/>`).join("")}${[[60, 46, "nta-spreadR ntd1"], [62, 45, "nta-spreadL ntd3"], [58, 46, "nta-spreadR ntd4"]].map(([x, y, k]) => `<circle class="${k}" cx="${x}" cy="${y}" r="1.2" fill="#d7ccc8" opacity=".8"/>`).join("")}</g>` : ""}</g>
<path d="M30 34 L40 34 L34 54 H26 Z" fill="#fff" opacity=".12"/>
<circle cx="42" cy="68" r="7" fill="#1f2326" stroke="#000" stroke-width=".5"/><circle cx="78" cy="68" r="7" fill="#1f2326" stroke="#000" stroke-width=".5"/><circle cx="42" cy="68" r="5" fill="#2e3338"/><circle cx="78" cy="68" r="5" fill="#2e3338"/>
<path d="M98 50 H104 V58 H98" fill="#3a3f44"/>${toolGauge(106, 44, 4, (c.on || c.ready) && !c.unav ? .6 : 0, false)}
<rect x="18" y="58" width="8" height="10" rx="1.2" fill="#222"/>${toolLed(22, 63, c)}
<path d="M58 113 H72 L70 110 H60 Z" fill="#2a2f34"/><path d="M65 110 Q66 100 62 101" stroke="#2a2f34" stroke-width=".8" fill="none"/>`;
}
// The workshop of HACF #264, each tool after the ones people have: a
// benchtop planer thicknesser (Scheppach HMS 850, Metabo HC 260), a band
// saw (Scheppach Basa), a scroll saw (Einhell TC-SS 405, Hegner), a bench
// grinder (Einhell TC-BG, Scheppach), a belt grinder (2x72 knife grinders),
// an electro-hydraulic shop press (HBM, Mw-Tools), an inverter welder
// (Telwin, GYS), a plasma cutter (Parkside PPSK 40) and a power tool's
// battery on its charger (Makita DC18RC and BL1850).
const toolLive = (c) => c.on && !c.unav;
// A yellow switch box with its green and red buttons and the tool's light.
const toolSwitchBox = (x, y, c) => `<rect x="${x}" y="${y}" width="11" height="10" rx="1.4" fill="#f9c80e" stroke="#8a6a00" stroke-width=".4"/><rect x="${x + 1.6}" y="${y + 1.6}" width="3.4" height="4" rx=".6" fill="#43a047"/><rect x="${x + 6}" y="${y + 1.6}" width="3.4" height="4" rx=".6" fill="#e53935"/>${toolLed(x + 5.5, y + 8, c)}`;
// Sparks thrown from a point, along short streaks.
function toolSparks(x, y, dir, n) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (dir + (i - (n - 1) / 2) * 11) * Math.PI / 180, l = 6 + (i * 7) % 9;
    const x2 = +(x + Math.cos(a) * l).toFixed(2), y2 = +(y + Math.sin(a) * l).toFixed(2);
    s += `<path class="nta-blinkfast ntd${(i % 5) + 1}" style="animation-delay:${((i * .13) % .45).toFixed(2)}s" d="M${x} ${y} L${x2} ${y2}" stroke="${i % 3 ? "#ffb300" : "#fff59d"}" stroke-width="${i % 2 ? .7 : .5}" stroke-linecap="round"/>`;
  }
  return `<g class="nt-run">${s}</g>`;
}

function ntToolPlaner(c) {
  const bd = ntId(), al = ntId(), fn = ntId(), ch = ntId();
  const live = toolLive(c);
  const knives = [0, 1, 2].map((i) => { const a = i * 2.094; return `<path d="M60 50.5 L${(60 + Math.cos(a) * 5.4).toFixed(2)} ${(50.5 + Math.sin(a) * 5.4).toFixed(2)}" stroke="#eceff1" stroke-width="1.1"/>`; }).join("");
  return `<defs>${ntV(bd, "#3d7fd1", "#1f4f93")}<linearGradient id="${al}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".55" stop-color="#c9d0d6"/><stop offset="1" stop-color="#8f989f"/></linearGradient><linearGradient id="${fn}" x1="0" x2="1"><stop offset="0" stop-color="#9aa3aa"/><stop offset=".5" stop-color="#eef1f3"/><stop offset="1" stop-color="#8f989f"/></linearGradient>${ntV(ch, "#bfc6cc", "#6f777e")}</defs>
${ntShadow(60, 117, 50)}
<path d="M28 108 H92 L95 114 H25 Z" fill="#1f4f93" stroke="#13325e" stroke-width=".5"/><rect x="29" y="112" width="8" height="3" rx="1" fill="#222"/><rect x="83" y="112" width="8" height="3" rx="1" fill="#222"/>
<g class="nta-vib">
<path d="M33 54 H87 Q90 54 90 57 V106 Q90 109 87 109 H33 Q30 109 30 106 V57 Q30 54 33 54 Z" fill="url(#${bd})" stroke="#13325e" stroke-width=".5"/>
<path d="M34 58 V104" stroke="#fff" stroke-width="1.2" opacity=".25"/><path d="M36 60 H84 V102 H36 Z" fill="none" stroke="#13325e" stroke-width=".5" opacity=".6"/>
<rect x="52" y="64" width="16" height="7" rx="1" fill="#e3eaf2"/><path d="M55 67.5 H65" stroke="#1f4f93" stroke-width="1.4"/>
${toolSwitchBox(64, 90, c)}
<path d="M30 66 H22" stroke="#1e2226" stroke-width="9"/><ellipse cx="21" cy="66" rx="2.4" ry="4.8" fill="#2c3136" stroke="#111" stroke-width=".4"/><ellipse cx="21" cy="66" rx="1.4" ry="3.4" fill="#0d0f11"/>
<rect x="52" y="44" width="16" height="12" fill="#2a2f34"/>
<circle cx="60" cy="50.5" r="5.6" fill="url(#${ch})" stroke="#4d555c" stroke-width=".4"/><g class="nta-spin">${knives}<circle cx="60" cy="50.5" r="5.6" fill="none" stroke="none"/></g><circle cx="60" cy="50.5" r="1.2" fill="#4d555c"/>
<rect x="48" y="28" width="58" height="14" rx="1" fill="url(#${fn})" stroke="#6f777e" stroke-width=".4"/><path d="M50 31 H104" stroke="#fff" stroke-width=".6" opacity=".7"/>
<path d="M4 44 H56 V48 Q56 50 54 50 H6 Q4 50 4 48 Z" fill="url(#${al})" stroke="#6f777e" stroke-width=".4"/><path d="M6 45 H54" stroke="#fff" stroke-width=".6" opacity=".8"/>
<path d="M64 44 H116 V48 Q116 50 114 50 H66 Q64 50 64 48 Z" fill="url(#${al})" stroke="#6f777e" stroke-width=".4"/><path d="M66 45 H114" stroke="#fff" stroke-width=".6" opacity=".8"/>
<path d="M31 64 L16 50 M89 64 L104 50" stroke="#3a4148" stroke-width="2.4" stroke-linecap="round"/>
<rect x="20" y="36" width="5" height="8" rx="1" fill="#3a4148"/><path d="M22 38 H70 Q73 38 73 41 V42 H22 Z" fill="#dfe4e8" stroke="#8f989f" stroke-width=".4"/><circle cx="22.5" cy="39.8" r="2.2" fill="#1e2226"/>
<path d="M110 42 V34" stroke="#3a4148" stroke-width="1.6"/><path d="M110 34 H116" stroke="#3a4148" stroke-width="1.6"/><circle cx="116" cy="34" r="1.8" fill="#1e1e1e"/>
${live ? `<g class="nt-run"><rect x="10" y="40.6" width="44" height="3.4" rx=".6" fill="#e2b878" stroke="#a8743a" stroke-width=".4"><animate attributeName="x" values="4;14" dur="2s" repeatCount="indefinite"/></rect></g>` : ""}
</g>
${toolChips([[18, 66, 1, "nta-spreadL ntd1"], [18, 64, .8, "nta-spreadL ntd3"], [18, 68, .9, "nta-spreadL ntd2"], [18, 66, .7, "nta-spreadL ntd5"], [18, 65, .8, "nta-spreadL ntd4"]], "#e2b878")}`;
}

function ntToolBandSaw(c) {
  const bd = ntId(), tp = ntId(), st = ntId();
  const live = toolLive(c);
  const door = (y, h) => `<path d="M24 ${y + 3} Q24 ${y} 27 ${y} H${y < 40 ? 74 : 80} Q${y < 40 ? 80 : 86} ${y} ${y < 40 ? 80 : 86} ${y + 6} V${y + h - 3} Q${y < 40 ? 80 : 86} ${y + h} ${y < 40 ? 77 : 83} ${y + h} H27 Q24 ${y + h} 24 ${y + h - 3} Z" fill="url(#${bd})" stroke="#13325e" stroke-width=".5"/><path d="M28 ${y + 4} H${y < 40 ? 74 : 80}" stroke="#fff" stroke-width=".8" opacity=".3"/><rect x="26" y="${y + h / 2 - 3}" width="2.4" height="6" rx="1" fill="#1e2226"/>`;
  return `<defs>${ntV(bd, "#3d7fd1", "#1f4f93")}<linearGradient id="${tp}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset="1" stop-color="#9aa3aa"/></linearGradient>${ntV(st, "#3a4148", "#1d2226")}</defs>
${ntShadow(58, 117, 40)}
<path d="M32 98 L26 115 M84 98 L90 115 M38 98 L42 113 M78 98 L74 113" stroke="url(#${st})" stroke-width="3" stroke-linecap="round"/><rect x="30" y="106" width="56" height="3" fill="#2a2f34"/>
<rect x="30" y="94" width="56" height="6" rx="1" fill="url(#${st})"/>
<g class="nta-vib">
<rect x="24" y="36" width="14" height="30" fill="url(#${bd})" stroke="#13325e" stroke-width=".5"/>
${door(8, 32)}${door(60, 36)}
<rect x="40" y="13" width="18" height="6" rx="1" fill="#e3eaf2"/><path d="M44 16 H54" stroke="#1f4f93" stroke-width="1.4"/>
<circle cx="52" cy="6" r="2.6" fill="#1e2226"/><path d="M52 8.6 V8" stroke="#1e2226" stroke-width="1.4"/>
<rect x="66" y="40" width="9" height="12" rx="1" fill="#2f353a" stroke="#111" stroke-width=".4"/><rect x="67.6" y="52" width="5.8" height="3" fill="#8f989f"/>
<path d="M70.5 52 V62" stroke="#c9d0d6" stroke-width="1.4"/><path class="${live ? "nta-flow-fast" : ""}" d="M70.5 46 V64" stroke="#7b848b" stroke-width="1.4" stroke-dasharray=".5 1.5" opacity=".8"/>
<path d="M36 58 H102 L106 64 H40 Z" fill="url(#${tp})" stroke="#7b848b" stroke-width=".5"/><rect x="40" y="64" width="66" height="2.6" fill="#8f989f"/><path d="M70.5 58.4 L72.5 63.6" stroke="#5f686f" stroke-width=".6"/>
<path d="M88 58 H92 L95.4 63 H91.4 Z" fill="#3a4148"/>
<rect x="68" y="66" width="5" height="4" fill="#5f686f"/>
${toolSwitchBox(68, 76, c)}
${live ? `<g class="nt-run"><path d="M52 54 H80 L82 58 H50 Z" fill="#e2b878" stroke="#a8743a" stroke-width=".4"/><path d="M58 56 Q64 55 70.5 56" stroke="#a8743a" stroke-width=".5" fill="none"/></g>` : ""}
</g>
${toolChips([[71, 59, .9, "nta-spreadL ntd1"], [71, 59, .8, "nta-spreadR ntd3"], [70, 60, .7, "nta-spreadL ntd2"], [72, 60, .8, "nta-spreadR ntd4"]], "#e2b878")}`;
}

function ntToolScrollSaw(c) {
  const bd = ntId(), tp = ntId(), dk = ntId();
  const live = toolLive(c);
  const blade = `<path d="M45 52 V86" stroke="#9aa3aa" stroke-width=".9"/>`;
  return `<defs>${ntV(bd, "#e8473f", "#a81e1a")}<radialGradient id="${tp}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#f1f3f5"/><stop offset="1" stop-color="#a3abb2"/></radialGradient>${ntV(dk, "#3a4148", "#1d2226")}</defs>
${ntShadow(60, 116, 46)}
<g class="nta-vib">
<path d="M22 86 H100 L104 110 Q104 113 101 113 H21 Q18 113 18 110 Z" fill="url(#${bd})" stroke="#7a1512" stroke-width=".5"/><path d="M22 106 H100 L101 113 H21 Z" fill="url(#${dk})"/>
<path d="M24 90 H98" stroke="#fff" stroke-width="1" opacity=".3"/>
<rect x="26" y="94" width="18" height="8" rx="1" fill="#e3e6e8"/><path d="M30 98 H40" stroke="#a81e1a" stroke-width="1.4"/>
<circle cx="80" cy="97" r="3.6" fill="#1e2226" stroke="#9aa3aa" stroke-width=".5"/><path d="M80 97 L82.4 94.8" stroke="#cfd8dc" stroke-width=".8"/>
<rect x="88" y="93" width="8" height="8" rx="1" fill="#1e2226"/><rect x="89.6" y="94.6" width="4.8" height="2.6" rx=".5" fill="#43a047"/>${toolLed(92, 99.4, c)}
<path d="M90 86 V50 Q90 44 84 44 H52" stroke="url(#${dk})" stroke-width="9" fill="none"/><path d="M93 86 V51 Q93 41 84 41 H52" stroke="#e8473f" stroke-width="2" fill="none" opacity=".9"/>
<rect x="40" y="38" width="13" height="14" rx="2.4" fill="url(#${dk})" stroke="#111" stroke-width=".4"/><circle cx="46.5" cy="42" r="1.6" fill="#9aa3aa"/>
<path d="M52 41 Q60 34 64 38 Q66 42 60 46 Q54 50 50 60" stroke="#1e2226" stroke-width="1.6" fill="none" stroke-dasharray="1.6 .6"/>
<g>${live ? `<animateTransform attributeName="transform" type="translate" values="0 0;0 3.4;0 0" dur=".14s" repeatCount="indefinite"/>` : ""}${blade}<rect x="43.6" y="50" width="2.8" height="3" fill="#5f686f"/></g>
<path d="M41 70 H49 V74" stroke="#5f686f" stroke-width="1" fill="none"/><path d="M42 69 V66 H48" stroke="#5f686f" stroke-width="1" fill="none"/>
<ellipse cx="60" cy="80" rx="42" ry="7.4" fill="#7b848b"/><ellipse cx="60" cy="78.4" rx="42" ry="7.4" fill="url(#${tp})" stroke="#7b848b" stroke-width=".4"/><ellipse cx="45" cy="78.6" rx="2.4" ry=".9" fill="#4d555c"/>
${live ? `<g class="nt-run"><path d="M30 76 Q40 72 52 74 Q60 76 66 80 L56 84 Q44 82 32 82 Z" fill="#e8c088" stroke="#a8743a" stroke-width=".4"/><path d="M38 79 Q44 76 45 78.6" stroke="#8a5a26" stroke-width=".6" fill="none"/></g>` : ""}
</g>
${toolChips([[45, 78, .7, "nta-spreadL ntd1"], [45, 78, .6, "nta-spreadR ntd3"], [46, 79, .6, "nta-spreadR ntd2"]], "#e8c088")}`;
}

function ntToolBenchGrinder(c) {
  const mo = ntId(), bs = ntId(), gd = ntId(), wl = ntId(), wr = ntId();
  const live = toolLive(c);
  const wheel = (cx, id, dots) => `<circle cx="${cx}" cy="72" r="17" fill="url(#${id})" stroke="#4d555c" stroke-width=".5"/><g class="nta-spin">${[...Array(14).keys()].map((i) => { const a = i * 2.39, r = 4 + (i * 5) % 11; return `<circle cx="${(cx + Math.cos(a) * r).toFixed(2)}" cy="${(72 + Math.sin(a) * r).toFixed(2)}" r=".6" fill="${dots}"/>`; }).join("")}<circle cx="${cx}" cy="72" r="17" fill="none" stroke="none"/></g><circle cx="${cx}" cy="72" r="4.4" fill="#9aa3aa" stroke="#5f686f" stroke-width=".4"/><circle cx="${cx}" cy="72" r="1.6" fill="#4d555c"/>`;
  const guard = (cx) => `<path d="M${cx - 19.6} 74 A19.6 19.6 0 0 1 ${cx + 19.6} 74 L${cx + 16.5} 74 A16.5 16.5 0 0 0 ${cx - 16.5} 74 Z" fill="url(#${gd})" stroke="#5f686f" stroke-width=".4"/>`;
  const shield = (cx) => `<path d="M${cx} 53 V47" stroke="#5f686f" stroke-width="1.4"/><path d="M${cx - 10} 49 L${cx + 10} 49 L${cx + 12} 39 L${cx - 8} 39 Z" fill="rgba(210,230,240,.45)" stroke="#90a4ae" stroke-width=".5"/><path d="M${cx - 9} 47.6 H${cx + 9.6}" stroke="#fff" stroke-width=".6" opacity=".7"/>`;
  const rest = (cx) => `<path d="M${cx - 8} 84 H${cx + 8} L${cx + 6} 87.4 H${cx - 6} Z" fill="#b0b8bf" stroke="#5f686f" stroke-width=".4"/><path d="M${cx + (cx < 60 ? 6 : -6)} 86 L${cx < 60 ? 38 : 82} 86" stroke="#5f686f" stroke-width="1.4"/>`;
  return `<defs>${ntV(mo, "#e8473f", "#a81e1a")}${ntV(bs, "#3a4148", "#1d2226")}<linearGradient id="${gd}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d0d6"/><stop offset="1" stop-color="#6f777e"/></linearGradient>
<radialGradient id="${wl}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#7d858c"/><stop offset="1" stop-color="#4b5258"/></radialGradient><radialGradient id="${wr}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f4f4f0"/><stop offset="1" stop-color="#c8c8c0"/></radialGradient></defs>
${ntShadow(60, 116, 52)}
<g class="nta-vib">
<path d="M38 98 H82 L88 113 H32 Z" fill="url(#${bs})" stroke="#111" stroke-width=".5"/><rect x="54" y="102" width="12" height="7" rx="1.2" fill="#1e2226"/><rect x="56.4" y="103.4" width="7.2" height="4.2" rx=".8" fill="#e53935"/>${toolLed(72, 105.6, c)}
<path d="M30 72 H90" stroke="#8f989f" stroke-width="3"/>
${wheel(20, wl, "#2f353a")}${wheel(100, wr, "#a9a9a0")}
${guard(20)}${guard(100)}
<path d="M42 62 Q42 54 50 54 H70 Q78 54 78 62 V90 Q78 98 70 98 H50 Q42 98 42 90 Z" fill="url(#${mo})" stroke="#7a1512" stroke-width=".5"/>
<path d="M42 84 H78 M42 88 H78" stroke="#7a1512" stroke-width=".5" opacity=".5"/><path d="M46 60 H74" stroke="#fff" stroke-width="1.2" opacity=".3"/><path d="M45 62 V90" stroke="#fff" stroke-width="1" opacity=".18"/>
<rect x="49" y="68" width="22" height="8" rx="1" fill="#1e2226"/><path d="M53 72 H67" stroke="#fff" stroke-width="1.6"/>
<rect x="36" y="64" width="6" height="16" rx="1.6" fill="#2f353a"/><rect x="78" y="64" width="6" height="16" rx="1.6" fill="#2f353a"/>
${shield(20)}${shield(100)}${rest(20)}${rest(100)}
${live ? `<g class="nt-run"><path d="M2 82 L15 84" stroke="#5f686f" stroke-width="2.4" stroke-linecap="round"/></g>` : ""}
</g>
${live ? toolSparks(16, 88, 115, 9) : ""}`;
}

function ntToolBeltGrinder(c) {
  const mo = ntId(), fr = ntId(), wh = ntId();
  const live = toolLive(c);
  const belt = "M53 94 L57 18 A7 7 0 0 1 71 18 L75 94 A11 11 0 0 1 53 94 Z";
  return `<defs>${ntV(mo, "#3d7fd1", "#1f4f93")}${ntV(fr, "#5a6168", "#2a2f34")}<radialGradient id="${wh}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#f1f3f5"/><stop offset="1" stop-color="#8f989f"/></radialGradient></defs>
${ntShadow(60, 116, 50)}
<rect x="10" y="106" width="100" height="8" rx="1.6" fill="url(#${fr})" stroke="#111" stroke-width=".5"/>
<g class="nta-vib">
<rect x="10" y="80" width="34" height="24" rx="5" fill="url(#${mo})" stroke="#13325e" stroke-width=".5"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${15 + i * 5.6} 82 V102" stroke="#13325e" stroke-width=".7" opacity=".6"/>`).join("")}<rect x="4" y="84" width="7" height="16" rx="2" fill="#2a2f34"/><path d="M14 82 H40" stroke="#fff" stroke-width="1" opacity=".3"/>
<rect x="16" y="100" width="24" height="7" fill="#2a2f34"/>
<rect x="44" y="90" width="10" height="5" fill="#8f989f"/>
<rect x="79" y="20" width="6" height="88" fill="url(#${fr})" stroke="#111" stroke-width=".4"/><path d="M71 18 H82" stroke="#3a4148" stroke-width="3"/><circle cx="86" cy="12" r="3" fill="#1e1e1e"/><path d="M82 15 L85 13" stroke="#3a4148" stroke-width="1.4"/>
<rect x="72" y="28" width="5" height="56" fill="#9aa3aa" stroke="#5f686f" stroke-width=".4"/>
<circle cx="64" cy="94" r="11" fill="url(#${wh})" stroke="#5f686f" stroke-width=".5"/><circle cx="64" cy="18" r="7" fill="url(#${wh})" stroke="#5f686f" stroke-width=".5"/>
<path d="${belt}" fill="none" stroke="#6d2a1a" stroke-width="3.2" stroke-linejoin="round"/><path class="${live ? "nta-flow-fast" : ""}" d="${belt}" fill="none" stroke="#b5583a" stroke-width="2.2" stroke-dasharray="1 2" stroke-linejoin="round"/>
<g class="${live ? "nta-spin" : ""}"><path d="M64 87 V101 M57 94 H71" stroke="#6f777e" stroke-width="1.2"/><circle cx="64" cy="94" r="11" fill="none" stroke="none"/></g><circle cx="64" cy="94" r="2" fill="#4d555c"/><circle cx="64" cy="18" r="1.4" fill="#4d555c"/>
<path d="M80 60 H106 V64 H80 Z" fill="#c9d0d6" stroke="#5f686f" stroke-width=".4"/><path d="M98 64 V76 H86" stroke="#5f686f" stroke-width="1.6" fill="none"/>
${toolSwitchBox(92, 94, c)}
${live ? `<g class="nt-run"><path d="M78 57 L84 56 H108 V60 H84 Z" fill="#b0bec5" stroke="#5f686f" stroke-width=".4"/><path d="M86 57.4 H106" stroke="#fff" stroke-width=".5" opacity=".7"/></g>` : ""}
</g>
${live ? toolSparks(76, 59, 100, 9) : ""}`;
}

function ntToolPress(c) {
  const fr = ntId(), cy = ntId(), pk = ntId(), mo = ntId();
  const live = toolLive(c);
  const holes = (x) => [...Array(9).keys()].map((i) => `<circle cx="${x}" cy="${26 + i * 8.4}" r="1.3" fill="#5a1210"/>`).join("");
  const frac = live ? .78 : (c.ready && !c.unav) ? .1 : 0;
  return `<defs>${ntV(fr, "#e8473f", "#a81e1a")}<linearGradient id="${cy}" x1="0" x2="1"><stop offset="0" stop-color="#8f989f"/><stop offset=".45" stop-color="#f1f3f5"/><stop offset="1" stop-color="#7d868d"/></linearGradient>${ntV(pk, "#3a4148", "#15181b")}${ntV(mo, "#dfe4e8", "#8f989f")}</defs>
${ntShadow(62, 117, 52)}
<path d="M12 110 H38 V114 H12 Z M64 110 H90 V114 H64 Z" fill="url(#${fr})" stroke="#7a1512" stroke-width=".4"/>
<rect x="20" y="14" width="10" height="97" fill="url(#${fr})" stroke="#7a1512" stroke-width=".5"/><rect x="72" y="14" width="10" height="97" fill="url(#${fr})" stroke="#7a1512" stroke-width=".5"/>${holes(25)}${holes(77)}
<rect x="16" y="8" width="70" height="12" rx="1" fill="url(#${fr})" stroke="#7a1512" stroke-width=".5"/><path d="M18 10 H84" stroke="#fff" stroke-width=".8" opacity=".35"/>
<rect x="44" y="20" width="14" height="18" rx="1.4" fill="url(#${cy})" stroke="#5f686f" stroke-width=".4"/>
<g>${live ? `<animateTransform attributeName="transform" type="translate" values="0 0;0 4.4;0 4.4;0 0" keyTimes="0;.55;.85;1" dur="5s" repeatCount="indefinite"/>` : ""}<rect x="48" y="36" width="6" height="16" fill="url(#${cy})" stroke="#5f686f" stroke-width=".3"/><rect x="45" y="51" width="12" height="3" rx=".6" fill="#5f686f"/></g>
${toolGauge(51, 2, 5, frac, false)}
<rect x="18" y="68" width="66" height="10" fill="url(#${pk})" stroke="#111" stroke-width=".4"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<path d="M${22 + i * 7} 69 l4 8" stroke="#f9c80e" stroke-width="2.4"/>`).join("")}<rect x="18" y="68" width="66" height="10" fill="none" stroke="#111" stroke-width=".4"/>
<circle cx="25" cy="73" r="2" fill="#cfd8dc"/><circle cx="77" cy="73" r="2" fill="#cfd8dc"/>
<path d="M40 68 L44 60 H58 L62 68 Z" fill="#5f686f" stroke="#2a2f34" stroke-width=".4"/><circle cx="51" cy="62" r="4.6" fill="#2a2f34" stroke="#111" stroke-width=".4"/><circle cx="51" cy="62" r="2.2" fill="#8f989f"/>
<path d="M58 26 Q92 22 98 40 Q102 54 100 78" stroke="#1e2226" stroke-width="1.8" fill="none"/>${live ? `<path class="nta-flow" d="M100 78 Q102 54 98 40 Q92 22 58 26" stroke="#ffcf6b" stroke-width=".7" fill="none" stroke-dasharray="2 4"/>` : ""}
<g class="nta-vib">
<rect x="90" y="88" width="26" height="24" rx="1.6" fill="url(#${pk})" stroke="#111" stroke-width=".5"/><path d="M92 92 H114" stroke="#fff" stroke-width=".6" opacity=".2"/>
<rect x="94" y="96" width="12" height="7" rx="1" fill="#f9c80e"/><path d="M95 102 l3 -5 l3 5 Z" fill="#1e1e1e"/>${toolLed(111, 99.5, c)}
<rect x="94" y="74" width="18" height="14" rx="3" fill="url(#${mo})" stroke="#5f686f" stroke-width=".4"/>${[0, 1, 2, 3].map((i) => `<path d="M${97 + i * 4} 76 V86" stroke="#8f989f" stroke-width=".7"/>`).join("")}<rect x="99" y="70" width="8" height="5" rx="1" fill="#2a2f34"/>
</g>`;
}

// An inverter welder or a plasma cutter in its colours: [light, body, dark].
const toolBox = (x, y, w, h, col, id) => `<path d="M${x} ${y} L${x + 6} ${y - 5} H${x + w + 6} L${x + w} ${y} Z" fill="${col[0]}" stroke="${col[2]}" stroke-width=".4"/><path d="M${x + w} ${y} L${x + w + 6} ${y - 5} V${y + h - 5} L${x + w} ${y + h} Z" fill="${col[2]}"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4" fill="url(#${id})" stroke="${col[2]}" stroke-width=".5"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${x + w + 1.6} ${y + 6 + i * (h - 14) / 4} l3 -2.4" stroke="#111" stroke-width=".8" opacity=".5"/>`).join("")}`;
const toolClamp = (x, y) => `<path d="M${x} ${y} l-9 -3 l1.4 -2.4 l9 2.6 Z M${x} ${y} l-9 3 l1.4 2.4 l9 -2.6 Z" fill="#c62828" stroke="#7f1414" stroke-width=".4"/><circle cx="${x - 1}" cy="${y}" r="1.4" fill="#b87333"/>`;

function ntToolWelder(c) {
  const bx = ntId(), pl = ntId(), arc = ntId();
  const live = toolLive(c), lit = (c.on || c.ready) && !c.unav;
  return `<defs><linearGradient id="${bx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef5350"/><stop offset="1" stop-color="#b71c1c"/></linearGradient>${ntV(pl, "#b0b8bf", "#6f777e")}<radialGradient id="${arc}"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#bbdefb"/><stop offset="1" stop-color="#64b5f6" stop-opacity="0"/></radialGradient></defs>
${ntShadow(58, 117, 54)}
<path d="M18 56 Q30 38 52 56" stroke="#1e2226" stroke-width="3" fill="none" stroke-linecap="round"/>
${toolBox(10, 58, 46, 42, ["#ef5350", "#d32f2f", "#7f1414"], bx)}
<rect x="14" y="62" width="38" height="24" rx="1.4" fill="#1e2226"/>
<rect x="18" y="65" width="16" height="8" rx="1" fill="#0f1a14"/><text x="26" y="71.2" font-size="5" font-weight="700" text-anchor="middle" fill="${lit ? "#69f0ae" : "#24302a"}" ${NT_FONT}>${lit ? (live ? "118" : "120") : ""}</text>
<circle cx="43" cy="72" r="6" fill="#2f353a" stroke="#9aa3aa" stroke-width=".6"/><path d="M43 72 L46.6 68.4" stroke="#e53935" stroke-width="1.1"/>${toolLed(26, 80, c)}<text x="38" y="82" font-size="3.2" text-anchor="middle" fill="#cfd8dc" ${NT_FONT}>MMA</text>
<circle cx="20" cy="93" r="3.6" fill="#1e2226" stroke="#e53935" stroke-width=".9"/><circle cx="44" cy="93" r="3.6" fill="#1e2226" stroke="#9aa3aa" stroke-width=".9"/>
<path d="M44 96 Q48 112 66 108 Q80 104 84 74" stroke="#1e2226" stroke-width="2" fill="none"/><path d="M20 96 Q24 114 60 114 Q98 114 106 104" stroke="#1e2226" stroke-width="2" fill="none"/>
<path d="M62 104 H114 L112 108 H60 Z" fill="url(#${pl})" stroke="#5f686f" stroke-width=".4"/><rect x="60" y="108" width="52" height="2" fill="#5f686f"/>
${toolClamp(110, 104)}
<path d="M66 104.6 H${live ? 88 : 76}" stroke="${live ? "#ff9800" : "#8f989f"}" stroke-width="1.6" stroke-linecap="round"/>${live ? `<path d="M66 104.6 H86" stroke="#ffe0b2" stroke-width=".5" class="nta-glow"/>` : ""}
<path d="M84 74 L94 64" stroke="#1e2226" stroke-width="5" stroke-linecap="round"/><path d="M83 75 L80 78" stroke="#ffca28" stroke-width="3"/><path d="M79 79 L${live ? 88.4 : 86} ${live ? 101.6 : 96}" stroke="#8d6e63" stroke-width="1.2"/>
${live ? `<g class="nt-run"><circle class="nta-blinkfast" cx="89" cy="103" r="9" fill="url(#${arc})"/><circle cx="89" cy="103" r="2.4" fill="#fff"/><g class="nta-smoke ntd2"><circle cx="89" cy="96" r="3" fill="#cfd8dc" opacity=".5"/></g><g class="nta-smoke ntd4"><circle cx="88" cy="96" r="2.4" fill="#cfd8dc" opacity=".5"/></g></g>${toolSparks(89, 103, -90, 11)}` : ""}`;
}

function ntToolPlasma(c) {
  const bx = ntId(), pl = ntId(), jet = ntId();
  const live = toolLive(c), lit = (c.on || c.ready) && !c.unav;
  return `<defs><linearGradient id="${bx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6168"/><stop offset="1" stop-color="#25292d"/></linearGradient>${ntV(pl, "#b0b8bf", "#6f777e")}<linearGradient id="${jet}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b39ddb"/><stop offset="1" stop-color="#7e57c2" stop-opacity=".2"/></linearGradient></defs>
${ntShadow(58, 117, 54)}
<path d="M16 38 Q30 26 46 38" stroke="#1e2226" stroke-width="3" fill="none" stroke-linecap="round"/>
${toolBox(8, 40, 42, 62, ["#6b737a", "#3a4046", "#16191c"], bx)}
<rect x="12" y="44" width="34" height="34" rx="1.4" fill="#1b1e21" stroke="#9aa3aa" stroke-width=".3"/>
<rect x="15" y="47" width="14" height="8" rx="1" fill="#0f1a14"/><text x="22" y="53.2" font-size="5" font-weight="700" text-anchor="middle" fill="${lit ? "#69f0ae" : "#24302a"}" ${NT_FONT}>${lit ? "40" : ""}</text>
${toolGauge(38, 51, 4.2, lit ? .55 : 0, false)}<circle cx="22" cy="66" r="5" fill="#2f353a" stroke="#9aa3aa" stroke-width=".6"/><path d="M22 66 L25 62.6" stroke="#ffb300" stroke-width="1.1"/>
<rect x="33" y="62" width="9" height="5" rx="1" fill="#1e88e5"/>${toolLed(37.5, 72, c)}<text x="29" y="76.6" font-size="3.2" text-anchor="middle" fill="#cfd8dc" ${NT_FONT}>CUT</text>
<circle cx="18" cy="92" r="3.6" fill="#1e2226" stroke="#e53935" stroke-width=".9"/><rect x="31" y="88" width="10" height="8" rx="1.6" fill="#9aa3aa" stroke="#5f686f" stroke-width=".4"/><circle cx="36" cy="92" r="2" fill="#1e2226"/>
<path d="M36 96 Q40 112 62 108 Q104 100 96 58" stroke="#1e2226" stroke-width="3" fill="none"/>
<path d="M18 96 Q22 114 58 114 Q98 114 108 98" stroke="#1e2226" stroke-width="2" fill="none"/>
<path d="M64 90 H114 L112 94 H62 Z" fill="url(#${pl})" stroke="#5f686f" stroke-width=".4"/><rect x="62" y="94" width="50" height="2" fill="#5f686f"/><path d="M68 96 V112 M106 96 V112" stroke="#3a4148" stroke-width="2"/>
${toolClamp(112, 90)}
${live ? `<path d="M68 90.8 H84" stroke="#ff9800" stroke-width="1.2"/><path d="M68 90.8 H84" stroke="#ffe0b2" stroke-width=".4" class="nta-glow"/>` : `<path d="M68 90.8 H76" stroke="#5f686f" stroke-width=".8"/>`}
<path d="M83 70 L95 58" stroke="#1e2226" stroke-width="5.6" stroke-linecap="round"/><path d="M84 69 L94 59" stroke="#454c53" stroke-width="1" stroke-linecap="round"/><path d="M87.6 66.6 Q91 70 89 72.4" stroke="#e53935" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M83 70 L85 82" stroke="#1e2226" stroke-width="4.4" stroke-linecap="round"/><path d="M84 81 L87.4 81 L86.8 88 L85.2 88 Z" fill="#b87333" stroke="#7a4a1e" stroke-width=".3"/>
${live ? `<g class="nt-run"><path class="nta-blinkfast" d="M86 88 L86.2 104" stroke="url(#${jet})" stroke-width="2.4" stroke-linecap="round"/><circle cx="86.6" cy="90.6" r="3.4" fill="#ede7f6" opacity=".8"/></g>${toolSparks(86.8, 97, 90, 11)}` : ""}`;
}

// A power tool's battery pack in its maker's colour: [light, body, dark].
const TOOL_PACK_COLORS = {
  teal: ["#4fc3c7", "#1fa3a6", "#0d6e70"], blue: ["#4a86d4", "#1f5aa8", "#123a6e"], green: ["#53b06a", "#2e8b46", "#1b5a2c"], lime: ["#d4e86a", "#b5d334", "#7d9620"],
  yellow: ["#ffd84d", "#f6c200", "#a68200"], red: ["#ef4b55", "#d22630", "#8a1219"], orange: ["#ffa04d", "#f07d1a", "#a5500a"],
};
function ntToolBatteryCharger(c) {
  const ch = ntId(), bt = ntId(), cl = ntId();
  const K = TOOL_PACK_COLORS[c.bodyColor] || TOOL_PACK_COLORS.teal;
  const charging = toolLive(c), full = !c.on && c.ready && !c.unav;
  const bars = [0, 1, 2, 3].map((i) => `<rect class="${charging ? `nta-bar${i + 1}` : ""}" x="${66 + i * 4.2}" y="65" width="3.2" height="2.2" rx=".5" fill="${charging || full ? "#69f0ae" : "#3a4148"}"/>`).join("");
  return `<defs>${ntV(ch, "#3a4046", "#16191c")}${ntV(bt, "#3a4046", "#121416")}<linearGradient id="${cl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K[0]}"/><stop offset="1" stop-color="${K[2]}"/></linearGradient></defs>
${ntShadow(60, 112, 50)}
<path d="M104 100 Q114 104 112 114" stroke="#1e2226" stroke-width="2" fill="none"/>
<path d="M14 86 L26 76 H108 L98 86 Z" fill="#4a5157" stroke="#16191c" stroke-width=".4"/><path d="M98 86 L108 76 V98 L98 108 Z" fill="#1d2125"/>
<rect x="14" y="86" width="84" height="22" rx="2" fill="url(#${ch})" stroke="#0d0f11" stroke-width=".5"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${101 + i * 1.4} ${84 + i * 3} l2.4 -2.4" stroke="#0d0f11" stroke-width=".7"/>`).join("")}
<path d="M18 90 H60 V104 H18 Z" fill="url(#${cl})" opacity=".95"/><text x="39" y="98.6" font-size="4" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>18V Li-ion</text>
<rect x="68" y="91" width="24" height="12" rx="1.4" fill="#1e2226"/>
<circle cx="74" cy="97" r="2.2" fill="${charging ? "#ff5252" : full ? "#69f0ae" : "#4a5157"}" class="${charging ? "nta-blink" : ""}"/>${charging || full ? `<circle cx="74" cy="97" r="4.4" fill="${charging ? "#ff5252" : "#69f0ae"}" opacity=".25" class="${charging ? "nta-blink" : ""}"/>` : ""}
<circle cx="84" cy="97" r="2.2" fill="#4a5157"/><path d="M82.6 97 h2.8 M84 95.6 v2.8" stroke="#1e2226" stroke-width=".5"/>
<g transform="translate(0 5)"><path d="M28 74 L34 69 H80 L74 74 Z" fill="#2a2f34"/>
<path d="M26 54 L32 48 H86 L80 54 Z" fill="#4a5157" stroke="#121416" stroke-width=".4"/><path d="M80 54 L86 48 V68 L80 74 Z" fill="${K[2]}"/>
<rect x="26" y="54" width="54" height="20" rx="1.6" fill="url(#${bt})" stroke="#0d0f11" stroke-width=".5"/>
<rect x="26" y="54" width="10" height="20" rx="1.6" fill="url(#${cl})"/><rect x="38" y="57" width="22" height="6" rx="1" fill="url(#${cl})"/><text x="49" y="61.6" font-size="3.6" font-weight="700" text-anchor="middle" fill="#fff" ${NT_FONT}>5.0Ah</text>
<rect x="64" y="63" width="18" height="6" rx="1" fill="#111"/>${bars}
<rect x="40" y="66" width="10" height="4" rx="1.4" fill="#2a2f34" stroke="#5f686f" stroke-width=".3"/></g>
${charging ? `<g class="nt-run">${[0, 1, 2].map((i) => `<path class="nta-flow ntd${i + 1}" d="M${100 + i * 3} 86 q-2 -4 0 -8" fill="none" stroke="#b0bec5" stroke-width=".7" stroke-dasharray="2 8" opacity=".7"/>`).join("")}</g>` : ""}`;
}

function ntSteamer(c) {
  const bs = ntId(), bk = ntId(), wt = ntId();
  const on = c.on && !c.unav;
  const basket = (y0, y1, w0, w1, fill) => `<path d="M${60 - w0} ${y0} H${60 + w0} L${60 + w1} ${y1} H${60 - w1} Z" fill="url(#${bk})" stroke="#9fb3bf" stroke-width=".6"/>${fill}<path d="M${60 - w0 - 1.6} ${y0} H${60 + w0 + 1.6}" stroke="#b9c8d1" stroke-width="2.2" stroke-linecap="round"/>`;
  // Potatoes at the bottom, vegetables in the middle, salmon on top.
  const potato = (x, y, rx, ry, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#c99a5b" stroke="#9c7238" stroke-width=".4"/><ellipse cx="${x - rx * .3}" cy="${y - ry * .35}" rx="${rx * .45}" ry="${ry * .3}" fill="#e3c48e" opacity=".8"/><circle cx="${x + rx * .35}" cy="${y + ry * .1}" r=".45" fill="#7a5426"/><circle cx="${x - rx * .1}" cy="${y + ry * .4}" r=".4" fill="#7a5426"/></g>`;
  const potatoes = potato(43, 88, 5.6, 3.6, -8) + potato(55, 87.4, 6.2, 4, 6) + potato(68, 88, 5.4, 3.5, -4) + potato(78.5, 88.4, 4.6, 3.2, 10) + potato(49, 84.2, 4.4, 2.9, 14) + potato(62, 84, 4.8, 3, -10);
  const broccoli = (x, y) => `<path d="M${x - 1} ${y + 4} L${x - .6} ${y} H${x + .6} L${x + 1} ${y + 4} Z" fill="#9ccc65"/>${[[-2.6, 0, 2.3], [0, -1.6, 2.6], [2.6, 0, 2.3], [-1.2, 1.2, 1.9], [1.3, 1.1, 1.9]].map(([dx, dy, r]) => `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="${dy < -1 ? "#43a047" : "#2e7d32"}"/>`).join("")}<circle cx="${x - .8}" cy="${y - 2.4}" r=".9" fill="#66bb6a"/>`;
  const carrot = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.7" ry="1.6" fill="#ef6c00"/><ellipse cx="${x}" cy="${y - .2}" rx="1.4" ry=".8" fill="#ffa726"/>`;
  const greens = broccoli(44, 70) + broccoli(56, 69.6) + carrot(50, 73.4) + carrot(63, 73.2) + carrot(68.6, 72.6) + broccoli(73, 70) + `<path d="M60 74 L76 72.6" stroke="#7cb342" stroke-width="1.4" stroke-linecap="round"/><path d="M38.5 74 L47 73" stroke="#7cb342" stroke-width="1.3" stroke-linecap="round"/>`;
  const salmon = `<path d="M40 57.6 Q44 52.4 56 52.6 Q70 52.4 79 55.6 Q80.6 57 78.6 58.2 Q66 59.4 52 59 Q42 59 40 57.6 Z" fill="#a1887f"/><path d="M40.6 57 Q44.6 52 56 52 Q70 51.8 78.4 55 Q66 57.2 52 57.2 Q43 57.4 40.6 57 Z" fill="#ff8a65"/>${[46, 51, 56, 61, 66, 71].map((x) => `<path d="M${x} 52.6 Q${x + 2.2} 54.6 ${x + .6} 57" fill="none" stroke="#ffccbc" stroke-width=".7" opacity=".9"/>`).join("")}<circle cx="70" cy="54" r="2.4" fill="#fff59d" stroke="#fbc02d" stroke-width=".4"/><path d="M70 51.8 V56.2 M67.8 54 H72.2" stroke="#fbc02d" stroke-width=".3"/><path d="M49 53.2 q1.6 -1.6 3 -.4 M50.4 52.4 l.2 -1.4 M51.6 52.8 l1.2 -1" stroke="#558b2f" stroke-width=".5" fill="none"/>`;
  return `<defs>${ntV(bs, "#ffffff", "#dfe4e8")}<linearGradient id="${bk}" x1="0" x2="1"><stop offset="0" stop-color="rgba(190,210,222,.55)"/><stop offset=".4" stop-color="rgba(248,251,252,.85)"/><stop offset="1" stop-color="rgba(180,200,212,.55)"/></linearGradient>${ntV(wt, "#81d4fa", "#29b6f6")}</defs>
${ntShadow(60, 117, 38)}
<path d="M24 98 Q24 92 30 92 H90 Q96 92 96 98 V108 Q96 114 90 114 H30 Q24 114 24 108 Z" fill="url(#${bs})" stroke="#bfc6cc" stroke-width=".6"/>
<rect x="32" y="98" width="20" height="10" rx="2" fill="#dbe9f1" stroke="#a7b9c4" stroke-width=".4"/><rect x="33" y="102" width="18" height="5" rx="1.4" fill="url(#${wt})"/>${on ? [0, 1, 2].map((i) => `<circle class="nta-rise ntd${i + 1}" cx="${36 + i * 6}" cy="106" r=".8" fill="#e1f5fe"/>`).join("") : ""}
<circle cx="80" cy="103" r="5" fill="#eceff1" stroke="#9aa3aa" stroke-width=".6"/><path d="M80 103 L82.6 100.4" stroke="#546e7a" stroke-width="1"/>${toolLed(68, 103, c)}
${basket(78, 92, 30, 28, potatoes)}${basket(62, 76, 31, 29, greens)}${basket(46, 60, 32, 30, salmon)}
<path d="M27 46 Q30 30 60 30 Q90 30 93 46 Z" fill="url(#${bk})" stroke="#9fb3bf" stroke-width=".6"/><rect x="56" y="26" width="8" height="5" rx="1.6" fill="#cfd8dc" stroke="#90a4ae" stroke-width=".4"/>
${on ? fpSteam(60, 24) : ""}`;
}
// A canister vacuum's body (HACF #264): red as the Henry, or black, white,
// grey, blue or yellow. [top, bottom, edge].
const VACUUM_COLORS = {
  red: ["#d84343", "#8e1f1f", "#5c1414"], black: ["#4a5057", "#1f2327", "#0f1113"], white: ["#ffffff", "#cfd5da", "#9aa3aa"],
  grey: ["#bcc3c9", "#7c848b", "#4f565c"], blue: ["#4f8fd9", "#1d4c8f", "#123463"], yellow: ["#ffd84d", "#d9a400", "#8a6a00"],
};
function ntCanister(c) {
  const bd = ntId(), cp = ntId();
  const on = c.on && !c.unav;
  const V = VACUUM_COLORS[c.bodyColor] || VACUUM_COLORS.red;
  return `<defs>${ntV(bd, V[0], V[1])}<linearGradient id="${cp}" x1="0" x2="1"><stop offset="0" stop-color="#8f989f"/><stop offset=".5" stop-color="#e9edf0"/><stop offset="1" stop-color="#7d868d"/></linearGradient></defs>
${ntShadow(46, 117, 30)}${ntShadow(98, 117, 12)}
<path d="M2 104 Q8 108 16 104" stroke="#1d2125" stroke-width="1.2" fill="none"/>
<g class="nta-vib">
<path d="M18 104 Q16 82 40 80 Q64 80 68 98 Q70 110 58 112 H26 Q18 112 18 104 Z" fill="url(#${bd})" stroke="${V[2]}" stroke-width=".6"/>
<path d="M24 92 Q30 84 44 84" stroke="#fff" stroke-width="1.6" opacity=".35" fill="none" stroke-linecap="round"/>
<path d="M32 82 Q40 72 50 82" stroke="#3a3f44" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="34" y="92" width="18" height="6" rx="3" fill="#2a2f34"/>${toolLed(38, 95, c)}<circle cx="46" cy="95" r="1.6" fill="#8f979e"/>
<path d="M66 96 Q72 96 72 90" stroke="#3a3f44" stroke-width="4" fill="none" stroke-linecap="round"/>
</g>
<circle cx="26" cy="110" r="6" fill="#212121"/><circle cx="26" cy="110" r="2.6" fill="#9e9e9e"/><circle cx="58" cy="113" r="2.4" fill="#212121"/>
<path d="M72 90 Q74 60 64 46 Q58 38 66 34 Q74 30 78 38" stroke="#4a5157" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M72 90 Q74 60 64 46 Q58 38 66 34 Q74 30 78 38" stroke="#6f777e" stroke-width="5" fill="none" stroke-dasharray="1.2 1.6" opacity=".6"/>
<path d="M76 34 L84 44" stroke="#2a2f34" stroke-width="5" stroke-linecap="round"/><path d="M82 42 L98 104" stroke="url(#${cp})" stroke-width="3.2" stroke-linecap="round"/>
<path d="M88 104 H112 Q114 104 114 107 V110 Q114 112 112 112 H88 Q85 112 85 109 V107 Q85 104 88 104 Z" fill="#2a2f34"/><path d="M87 112 H113" stroke="#555d63" stroke-width="1"/>
${on ? `<g class="nt-run">${[0, 1, 2].map((i) => `<path class="nta-flow ntd${i + 1}" d="M${80 - i * 8} 114 H${88}" stroke="#a1887f" stroke-width="1" stroke-dasharray="1 5" stroke-linecap="round"/>`).join("")}</g>` : ""}`;
}
// A European propane cylinder (#154), drawn after the real ones: the 5 and
// 11 kg steel bottles (229 x 505 mm, 300 x 610 mm) with the two guards that
// rise from the shoulder around the red cap, the hazard label and the foot
// ring with its cut-outs; the tall 33 kg one (318 x 1300 mm) with its round
// collar around the valve. A cut in the steel shows the liquid left, its
// surface rocking; under it the level sensor, its light blinking.
function ntGasCylinder(c) {
  const g = GAS_SIZES[c.layout] || GAS_SIZES["11kg"], tall = c.layout === "33kg";
  const w = g[0], H = g[1], cx = 60, foot = 112, fh = tall ? 5 : 7, r = w / 2, x0 = cx - r, x1 = cx + r;
  const capH = tall ? 9 : H * .11, bodyTop = foot - H + capH * (tall ? .7 : .62), bot = foot - fh + 1.5;
  const dt = tall ? r * .85 : r * .62, db = r * .24, col = c.color || GAS_COLORS[tall ? "red" : "grey"];
  const bd = ntId(), cl = ntId(), lq = ntId(), wc = ntId(), cp = ntId(), sh = ntId();
  // A rounded head on top and a shallower one at the bottom, as pressed.
  const body = `M${x0} ${cvF(bodyTop + dt)} A${cvF(r)} ${cvF(dt)} 0 0 1 ${x1} ${cvF(bodyTop + dt)} V${cvF(bot - db)} A${cvF(r)} ${cvF(db)} 0 0 1 ${x0} ${cvF(bot - db)} Z`;
  const capTop = foot - H;
  let top = "";
  if (tall) {
    // A round collar on the dome, the valve's handwheel inside it.
    const cw = w * .56, cy0 = capTop + 2, cy1 = bodyTop + dt * .35;
    top = `<ellipse cx="${cx}" cy="${cvF(cy0 + 1)}" rx="5" ry="1.6" fill="#9aa1a7"/><rect x="${cx - 1.3}" y="${cvF(cy0 + 1)}" width="2.6" height="4" fill="#8a6a2a"/>
<path d="M${cvF(cx - cw / 2)} ${cvF(cy0 + 2)} V${cvF(cy1)} Q${cx} ${cvF(cy1 + 2.4)} ${cvF(cx + cw / 2)} ${cvF(cy1)} V${cvF(cy0 + 2)} Z" fill="url(#${bd})" stroke="${cvTone(col, -.45)}" stroke-width=".5"/>
<ellipse cx="${cx}" cy="${cvF(cy0 + 2)}" rx="${cvF(cw / 2)}" ry="1.7" fill="${cvTone(col, -.5)}"/><ellipse cx="${cx}" cy="${cvF(cy0 + 2)}" rx="${cvF(cw / 2 - 1)}" ry="1.1" fill="#2a2d30"/>
<rect x="${cvF(cx - 2)}" y="${cvF(cy0 + 5)}" width="4" height="2.6" rx=".8" fill="#1c1f22" opacity=".7"/>`;
  } else {
    // Two guards rising from the shoulder, splayed, and the red cap between.
    const cw = w * .36, gy = bodyTop + dt * .32;
    const guard = (k) => { const bx = cx + k * w * .19, tx = cx + k * w * .33; return `<path d="M${cvF(bx - 2.8)} ${cvF(gy + 2)} L${cvF(tx - 3.4)} ${cvF(capTop + capH * .25)} L${cvF(tx + 3.4)} ${cvF(capTop + capH * .05)} L${cvF(bx + 3.4)} ${cvF(gy)} Z" fill="url(#${bd})" stroke="${cvTone(col, -.5)}" stroke-width=".5" stroke-linejoin="round"/><rect x="${cvF(tx - 1.6)}" y="${cvF(capTop + capH * .45)}" width="3.2" height="3.4" rx=".8" fill="#1c1f22" opacity=".55" transform="rotate(${k * 24} ${cvF(tx)} ${cvF(capTop + capH * .6)})"/>`; };
    top = `${guard(-1)}${guard(1)}
<path d="M${cvF(cx - cw / 2)} ${cvF(capTop + cw * .32)} Q${cvF(cx - cw / 2)} ${cvF(capTop)} ${cx} ${cvF(capTop)} Q${cvF(cx + cw / 2)} ${cvF(capTop)} ${cvF(cx + cw / 2)} ${cvF(capTop + cw * .32)} V${cvF(capTop + capH)} H${cvF(cx - cw / 2)} Z" fill="url(#${cp})"/>
<path d="M${cvF(cx - cw / 2)} ${cvF(capTop + capH)} H${cvF(cx + cw / 2)}" stroke="#7f1414" stroke-width="1"/><path d="M${cvF(cx - cw * .28)} ${cvF(capTop + cw * .3)} V${cvF(capTop + capH - 1.5)}" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/>`;
  }
  // The hazard label on the shoulder: white, its red diamond, two lines of text.
  const ly0 = bodyTop + dt * (tall ? .5 : .62), lw = w * (tall ? .74 : .58), lx = cx - lw / 2;
  const label = `<rect x="${cvF(lx)}" y="${cvF(ly0)}" width="${cvF(lw)}" height="${cvF(tall ? 5.4 : 6.2)}" rx="1.2" fill="#f6f6f4"/><path d="M${cvF(lx + 3.2)} ${cvF(ly0 + .8)} l2.2 2.3 l-2.2 2.3 l-2.2 -2.3 Z" fill="#d32f2f"/><path d="M${cvF(lx + 7)} ${cvF(ly0 + 2.2)} h${cvF(lw * .58)} M${cvF(lx + 7)} ${cvF(ly0 + 4)} h${cvF(lw * .4)}" stroke="#333" stroke-width=".9"/>`;
  // The cut in the steel: the gas above, the liquid below, its surface rocking.
  const wx0 = cvF(cx - w * (tall ? .2 : .13)), wx1 = cvF(cx + w * (tall ? .2 : .13)), wy0 = cvF(ly0 + 10), wy1 = cvF(bot - db - 2.5);
  const p = c.pct === null || c.pct === undefined ? null : Math.max(0, Math.min(100, c.pct));
  const lyq = p === null ? wy1 : cvF(wy1 - (wy1 - wy0) * p / 100);
  const liquid = c.mode === "critical" ? ["#ff8a80", "#e53935"] : c.mode === "low" ? ["#ffcc80", "#fb8c00"] : ["#b3e5fc", "#4fa8dc"];
  const ticks = [25, 50, 75].map((k) => { const y = cvF(wy1 - (wy1 - wy0) * k / 100); return `<path d="M${wx0} ${y} h2.4 M${wx1} ${y} h-2.4" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>`; }).join("");
  const wave = p === null || p <= 0 ? "" : `<g clip-path="url(#${wc})"><rect x="${wx0}" y="${lyq}" width="${cvF(wx1 - wx0)}" height="${cvF(wy1 - lyq + 1)}" fill="url(#${lq})"/>
<g><path d="M${cvF(wx0 - 12)} ${lyq} q3 -1.6 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 V${cvF(lyq + 3)} H${cvF(wx0 - 12)} Z" fill="${liquid[0]}" opacity=".9"/><animateTransform attributeName="transform" type="translate" values="0 0;-12 0" dur="2.6s" repeatCount="indefinite"/></g>
${p > 6 ? [.3, .62, .45].map((k, i) => `<circle cx="${cvF(wx0 + (wx1 - wx0) * k)}" r=".7" fill="#fff" opacity=".7"><animate attributeName="cy" values="${cvF(wy1 - 1)};${cvF(lyq + 1)}" dur="${2.4 + i * .7}s" begin="${i * .9}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;.7;0" dur="${2.4 + i * .7}s" begin="${i * .9}s" repeatCount="indefinite"/></circle>`).join("") : ""}</g>`;
  const win = `<rect x="${cvF(wx0 - 1.2)}" y="${cvF(wy0 - 1.2)}" width="${cvF(wx1 - wx0 + 2.4)}" height="${cvF(wy1 - wy0 + 2.4)}" rx="3.4" fill="${cvTone(col, -.5)}"/>
<rect x="${wx0}" y="${wy0}" width="${cvF(wx1 - wx0)}" height="${cvF(wy1 - wy0)}" rx="2.6" fill="#28313a"/>${wave}${ticks}
<path d="M${cvF(wx0 + 1.6)} ${cvF(wy0 + 3)} V${cvF(wy1 - 3)}" stroke="#fff" stroke-opacity=".22" stroke-width="1.4" stroke-linecap="round"/>`;
  // The foot ring and its cut-outs; the sensor under the bottom shows in one.
  const fw = w * .9, fx0 = cx - fw / 2;
  const holes = tall ? "" : [-1, 1].map((k) => `<rect x="${cvF(cx + k * fw * .3 - 3)}" y="${cvF(foot - fh + 2.2)}" width="6" height="${cvF(fh - 3.6)}" rx="1" fill="#1c1f22" opacity=".75"/>`).join("");
  const ring = `<path d="M${cvF(fx0)} ${cvF(foot - fh)} H${cvF(fx0 + fw)} V${foot} H${cx + 6} V${cvF(foot - 2.2)} Q${cx} ${cvF(foot - 4.6)} ${cx - 6} ${cvF(foot - 2.2)} V${foot} H${cvF(fx0)} Z" fill="${cvTone(col, -.3)}" stroke="${cvTone(col, -.55)}" stroke-width=".4"/>${holes}`;
  const sensor = c.sensor ? `<rect x="${cx - 5}" y="${foot - 3.6}" width="10" height="3.2" rx="1.4" fill="#2b2f33"/><circle cx="${cx + 3}" cy="${foot - 2}" r=".75" fill="#42a5f5">${c.mode === "unav" ? "" : `<animate attributeName="opacity" values="1;.15;1" dur="2s" repeatCount="indefinite"/>`}</circle>
${c.mode === "unav" ? "" : [0, 1].map((i) => `<path d="M${cx - 3} ${foot - 5} q3 -1.6 6 0" fill="none" stroke="#90caf9" stroke-width=".6"><animate attributeName="opacity" values=".8;0" dur="1.6s" begin="${i * .8}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -4" dur="1.6s" begin="${i * .8}s" repeatCount="indefinite"/></path>`).join("")}` : "";
  // A low or almost empty cylinder says so beside its shoulder.
  const warn = c.mode === "low" || c.mode === "critical" ? `<g transform="translate(${cvF(x1 + 5.5)} ${cvF(bodyTop + dt)})"><path d="M0 -6.4 L6 4.2 H-6 Z" fill="${c.mode === "critical" ? "#e53935" : "#fb8c00"}" stroke="#fff" stroke-width=".8" stroke-linejoin="round"/><path d="M0 -2.6 V1" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><circle cy="2.8" r=".7" fill="#fff"/>${c.mode === "critical" ? `<animate attributeName="opacity" values="1;.35;1" dur="1.1s" repeatCount="indefinite"/>` : ""}</g>` : "";
  return `<defs>${cvH(bd, [[0, cvTone(col, -.4)], [.28, cvTone(col, .28)], [.5, col], [1, cvTone(col, -.5)]])}${cvH(cp, [[0, "#9e1b1b"], [.35, "#ef3b36"], [1, "#8a1414"]])}${ntV(lq, liquid[0], liquid[1])}<clipPath id="${wc}"><rect x="${wx0}" y="${wy0}" width="${cvF(wx1 - wx0)}" height="${cvF(wy1 - wy0)}" rx="2.6"/></clipPath><clipPath id="${cl}"><path d="${body}"/></clipPath><filter id="${sh}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
${ntShadow(cx, foot + 1, w * .62)}
${sensor}${ring}
<path d="${body}" fill="url(#${bd})" stroke="${cvTone(col, -.5)}" stroke-width=".6"/>
<g clip-path="url(#${cl})"><path d="M${x0} ${cvF((bodyTop + bot) / 2 + 4)} H${x1}" stroke="${cvTone(col, -.4)}" stroke-width=".9" opacity=".7"/><path d="M${x0} ${cvF((bodyTop + bot) / 2 + 5)} H${x1}" stroke="${cvTone(col, .4)}" stroke-width=".5" opacity=".5"/></g>
${top}${label}${win}${warn}`;
}

// A BBQ thermometer (#156) and the meat it watches: Weber's iGrill Mini and
// iGrill 2/3, a MEATER and its block, or a box with a screen. Its light, and
// each probe's ring, from blue when cold to red at the target.
function bbqColor(t, aim) {
  if (t === null || t === undefined) return "#78909c";
  if (aim !== null && aim !== undefined && aim > 0) {
    const r = t / aim;
    return r >= 1 ? "#e53935" : r >= .9 ? "#fb8c00" : r >= .75 ? "#fdd835" : "#43a047";
  }
  return t >= 85 ? "#e53935" : t >= 70 ? "#fb8c00" : t >= 55 ? "#fdd835" : t >= 30 ? "#43a047" : "#42a5f5";
}
// The meat on a kettle grill, a probe in it for each probe read, smoke
// rising and the embers glowing while it cooks.
function bbqMeat(c, n, wireless) {
  const kt = ntId(), gc = ntId(), mt = ntId(), ms = ntId(), em = ntId(), cooking = c.mode === "cooking" || c.mode === "done";
  const bars = []; for (let x = 32; x <= 114; x += 6) bars.push(`<path d="M${x} 76 V110" stroke="#9aa4ab" stroke-width="1.1"/>`);
  const sear = [0, 1, 2, 3, 4].map((i) => `<path d="M${58 + i * 7} 77 l-4 8" stroke="#3e1a08" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>`).join("");
  const smoke = cooking ? [0, 1, 2].map((i) => `<path d="M${64 + i * 11} 68 q-4 -7 0 -14 t0 -14" fill="none" stroke="#b0bec5" stroke-width="1.8" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.6;0" dur="3.2s" begin="${i * 1.05}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 6;0 -8" dur="3.2s" begin="${i * 1.05}s" repeatCount="indefinite"/></path>`).join("") : "";
  // Up to four probes along the roast, each with its colour.
  const at = (i) => [62 + i * 9 - (n - 1) * 2, 79 + (i % 2) * 2.4];
  const probes = (c.probes || []).slice(0, n).map((p, i) => {
    const [x, base] = at(i);
    return wireless
      ? `<path d="M${x} ${base} l2.6 -13" stroke="#d7dde1" stroke-width="2.6" stroke-linecap="round"/><path d="M${x + 1.8} ${base - 9} l1.6 -7" stroke="#3e2723" stroke-width="2.8" stroke-linecap="round"/><circle cx="${x + 3.5}" cy="${base - 16.4}" r="1.2" fill="${p.color}"/>`
      : `<path d="M${x} ${base} l2 -11" stroke="#d7dde1" stroke-width="1.3" stroke-linecap="round"/><path d="M${x + 2} ${base - 11} l.9 -4.6" stroke="#263238" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x + 2.5}" cy="${base - 13}" r="1.3" fill="${p.color}"/>`;
  }).join("");
  return { probes, ends: (c.probes || []).slice(0, n).map((p, i) => { const [x, base] = at(i); return [x + 2.9, base - 15.6]; }),
    scene: `<defs><linearGradient id="${kt}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f1113"/><stop offset=".3" stop-color="#3a4046"/><stop offset=".55" stop-color="#1c2024"/><stop offset="1" stop-color="#08090a"/></linearGradient>
<clipPath id="${gc}"><ellipse cx="73" cy="93" rx="44" ry="14"/></clipPath>${ntV(mt, "#a0532a", "#6a3015")}${ntV(ms, "#7a3a18", "#4a2009")}
<radialGradient id="${em}"><stop offset="0" stop-color="#ff9800" stop-opacity=".85"/><stop offset=".6" stop-color="#e65100" stop-opacity=".45"/><stop offset="1" stop-color="#e65100" stop-opacity="0"/></radialGradient></defs>
${ntShadow(73, 120, 40)}
<path d="M26 93 A47 16 0 0 0 120 93 L115 104 Q73 128 31 104 Z" fill="url(#${kt})"/>
<ellipse cx="73" cy="93" rx="47" ry="16" fill="#141618"/>
${cooking ? `<ellipse cx="73" cy="96" rx="38" ry="11" fill="url(#${em})"><animate attributeName="opacity" values=".7;1;.7" dur="2.2s" repeatCount="indefinite"/></ellipse>` : ""}
<g clip-path="url(#${gc})">${bars.join("")}</g>
<ellipse cx="73" cy="93" rx="44" ry="14" fill="none" stroke="#b0bec5" stroke-width="1.3"/>
<ellipse cx="73" cy="93" rx="47" ry="16" fill="none" stroke="#2a2f34" stroke-width="2"/>
<ellipse cx="75" cy="91" rx="27" ry="7" fill="#000" opacity=".35"/>
<path d="M48 80 V88 C48 93 100 93 100 88 V80 Z" fill="url(#${ms})"/>
<ellipse cx="74" cy="80" rx="26" ry="8.6" fill="url(#${mt})"/>
<path d="M53 78 C57 73 68 71.6 80 72" fill="none" stroke="#f3dcc0" stroke-width="1.5" opacity=".5" stroke-linecap="round"/>${sear}${smoke}` };
}
function ntBbq(c) {
  const layout = BBQ_LAYOUTS.includes(c.layout) ? c.layout : "igrill_mini";
  const n = Math.max(1, Math.min(layout === "igrill_mini" ? 1 : 4, (c.probes || []).length || 1));
  const wireless = layout === "meater";
  const m = bbqMeat(c, n, wireless), led = c.led || "#78909c", glow = ntId(), bd = ntId();
  const live = c.mode !== "unav" && c.mode !== "idle";
  const blink = c.mode === "done" ? `<animate attributeName="opacity" values="1;.25;1" dur="1s" repeatCount="indefinite"/>` : "";
  let device = "", jacks = [];
  if (layout === "igrill_mini") {
    // A white puck, its light around its top and one jack on its side.
    device = `<defs>${ntV(bd, "#f7f9fa", "#cfd6db")}<radialGradient id="${glow}"><stop offset="0" stop-color="${led}" stop-opacity=".8"/><stop offset="1" stop-color="${led}" stop-opacity="0"/></radialGradient></defs>
${ntShadow(21, 114, 17)}
${live ? `<ellipse cx="21" cy="101" rx="24" ry="12" fill="url(#${glow})">${blink}</ellipse>` : ""}
<path d="M4 101 V109 C4 115.6 38 115.6 38 109 V101 Z" fill="#37474f"/>
<ellipse cx="21" cy="101" rx="17" ry="6.8" fill="url(#${bd})"/>
<ellipse cx="21" cy="101" rx="15.4" ry="6" fill="none" stroke="${live ? led : "#90a4ae"}" stroke-width="2">${blink}</ellipse>
<ellipse cx="21" cy="100.6" rx="6.6" ry="2.5" fill="#e6eaed" stroke="#b0bac1" stroke-width=".5"/>
<rect x="34" y="104.6" width="5" height="3.2" rx="1" fill="#263238"/>`;
    jacks = [[38, 106]];
  } else if (layout === "igrill") {
    // iGrill 2 and 3: a dark puck, a ring of light, four jacks in front, each
    // with its own little light.
    device = `<defs>${ntV(bd, "#454c53", "#1e2226")}<radialGradient id="${glow}"><stop offset="0" stop-color="${led}" stop-opacity=".75"/><stop offset="1" stop-color="${led}" stop-opacity="0"/></radialGradient></defs>
${ntShadow(23, 116, 22)}
${live ? `<ellipse cx="23" cy="96" rx="28" ry="13" fill="url(#${glow})">${blink}</ellipse>` : ""}
<path d="M2 96 V109 C2 117 44 117 44 109 V96 Z" fill="#20252a"/>
<ellipse cx="23" cy="96" rx="21" ry="8.2" fill="url(#${bd})"/>
<ellipse cx="23" cy="96" rx="19" ry="7.2" fill="none" stroke="${live ? led : "#607d8b"}" stroke-width="1.8">${blink}</ellipse>
<ellipse cx="23" cy="95.6" rx="7.6" ry="2.9" fill="#2c3237" stroke="#556068" stroke-width=".5"/>
${[0, 1, 2, 3].map((i) => `<rect x="${7 + i * 9}" y="106" width="5" height="4" rx="1.2" fill="#0e1012"/><circle cx="${9.5 + i * 9}" cy="103.4" r="1.1" fill="${(c.probes || [])[i] ? c.probes[i].color : "#455a64"}"/>`).join("")}`;
    jacks = [0, 1, 2, 3].slice(0, n).map((i) => [9.5 + i * 9, 109]);
  } else if (layout === "meater") {
    // A MEATER block: wood, its screen and its light; the probes are in the
    // meat, with no cable.
    device = `<defs>${ntV(bd, "#c89663", "#8d6239")}</defs>
${ntShadow(22, 118, 22)}
<path d="M2 98 L40 98 L40 115 L2 115 Z" fill="url(#${bd})"/><path d="M2 98 L9 91 L47 91 L40 98 Z" fill="#dbb07e"/><path d="M40 98 L47 91 V108 L40 115 Z" fill="#7a5230"/>
${[0, 1, 2, 3].map((i) => `<rect x="${9 + i * 8.4}" y="92.4" width="6" height="2.6" rx="1.2" fill="#5a3b20" opacity=".75"/>`).join("")}
<rect x="6" y="102" width="24" height="9" rx="1.6" fill="#16191c"/><text x="18" y="108.8" font-size="6" font-weight="bold" text-anchor="middle" fill="${live ? "#e0f2f1" : "#455a64"}" font-family="sans-serif">${live ? c.screen || "--" : "--"}</text>
<circle cx="35" cy="106.4" r="1.5" fill="${live ? led : "#607d8b"}">${blink}</circle>`;
  } else {
    // A box with a screen (Inkbird, ThermoPro): the hottest probe and its target.
    device = `<defs>${ntV(bd, "#383e44", "#16191c")}</defs>
${ntShadow(21, 118, 20)}
<rect x="3" y="64" width="38" height="52" rx="6" fill="url(#${bd})"/><rect x="6.5" y="69" width="31" height="25" rx="2.4" fill="${live ? "#a7dcc8" : "#33413d"}"/>
<text x="22" y="84" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f2a22" font-family="sans-serif">${live ? c.screen || "--" : ""}</text>
<text x="22" y="91" font-size="4.4" text-anchor="middle" fill="#1c3d33" font-family="sans-serif">${live && c.screenAim ? c.screenAim : ""}</text>
${[0, 1, 2, 3].map((i) => `<circle cx="${10 + i * 8}" cy="104" r="2.6" fill="#0b0d0f" stroke="${(c.probes || [])[i] ? c.probes[i].color : "#455a64"}" stroke-width="1.2"/>`).join("")}`;
    jacks = [0, 1, 2, 3].slice(0, n).map((i) => [10 + i * 8, 106]);
  }
  // A cable from each jack to its probe, over the rim of the grill.
  const cables = wireless ? "" : jacks.map(([x, y], i) => {
    const [ex, ey] = m.ends[i] || m.ends[0];
    return `<path d="M${x} ${y} C${x + 10} ${y + 6} ${ex - 26} ${ey - 30} ${ex} ${ey}" fill="none" stroke="#1f2427" stroke-width="1.1" stroke-linecap="round"/>`;
  }).join("");
  return `<g transform="translate(0 -14)">${m.scene}${m.probes}${device}${cables}</g>`;
}
// A heated blanket (#157) over a bed seen from its foot, the two sides apart
// on a double one, or a folded throw. Quilted in channels; the wire in each
// one glows from dull to bright with the level, and pulses while it draws
// power; warm air rises from it while it heats. Its hand controller hangs
// from it, its screen showing the level, one for each side.
// A record player (HACF #263): a plinth, its platter and record, the tone
// arm on its rest or on the record while it plays, the dust cover raised.
// With a light (c.cabinet), it sits on a pulled-out tray in a TV unit's
// cupboard, under a LED strip shining in the light's own colour.
// How long ago an entity changed state, in seconds: the tone arm swings and
// the strip fades in or out for a moment after a change, and a redraw in
// between picks the movement up where it was.
const TT_MOVE = 1.6;
// Within it: the lid takes 0.7 s, the arm 1 s. Starting, the lid opens and
// then the arm swings over; stopping, the arm goes back and the lid closes.
const TT_LID = .7;
const TT_ARM = 1;
const TT_ARM_AT = .6;
const TT_LID_AT = .9;
function ttAgo(st) {
  const at = st ? Date.parse(st.last_changed) : NaN;
  return Number.isFinite(at) ? Math.max(0, (Date.now() - at) / 1000) : Infinity;
}
// The strip's colour, kept while it is lit so that it fades out in it.
const TT_LAST_COLOR = new Map();
function ttLightColor(id, rgb) {
  if (!id) return "";
  if (rgb) TT_LAST_COLOR.set(id, "#" + rgb.slice(0, 3).map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join(""));
  return TT_LAST_COLOR.get(id) || "";
}
function ntSpkTurntable(c) {
  const pl = ntId(), fr = ntId(), rim = ntId(), wd = ntId(), ni = ntId(), cone = ntId(), back = ntId(), lidG = ntId();
  const on = !!c.on, live = !c.st || c.st !== "off" || on;
  const lc = c.lightColor || "#ffd59a", lit = !!c.light;
  const F = (v) => cvF(v);
  // The tone arm, from its pivot to its head, on its rest or on the record.
  // For a moment after the player starts or stops it swings across: lifted
  // off its rest, carried over and lowered onto the record, or back.
  const px = 88, py = 75.5, rest = [91.4, 89.2], play = [69.5, 84.5];
  const polar = (p) => [Math.atan2(p[1] - py, p[0] - px), Math.hypot(p[0] - px, p[1] - py)];
  const [a0, r0] = polar(rest), [a1, r1] = polar(play);
  const armAt = (f) => {
    const e = f * f * (3 - 2 * f), a = a0 + (a1 - a0) * e, r = r0 + (r1 - r0) * e;
    const lift = 3.2 * Math.min(1, f * 5, (1 - f) * 5);
    const tip = [px + Math.cos(a) * r, py + Math.sin(a) * r - lift];
    return { tip, back: [px - Math.cos(a) * 5.5, py - Math.sin(a) * 5.5 - lift * .3], deg: Math.atan2(tip[1] - py, tip[0] - px) * 180 / Math.PI };
  };
  const armMoving = c.armAgo < TT_MOVE;
  const steps = armMoving ? Array.from({ length: 11 }, (_, k) => armAt(on ? k / 10 : 1 - k / 10)) : [armAt(on ? 1 : 0)];
  // Drawn where it starts, so that it waits there for the lid.
  const fin = steps[0];
  const mover = (dur, at) => (attr, vals, type) => armMoving
    ? `<animate${type ? "Transform" : ""} attributeName="${attr}"${type ? ` type="${type}"` : ""} values="${vals.join(";")}" dur="${dur}s" begin="${F(at - c.armAgo)}s" fill="freeze"/>` : "";
  const anim = mover(TT_ARM, on ? TT_ARM_AT : 0);
  // The dust cover, hinged at the back of the plinth: a smoked lid on its
  // skirt, closed over the record while it is off, raised while it plays.
  // f runs from 0 (closed) to 1 (open); it is worked out in depth and
  // height over the plinth's top, then drawn in the plinth's slant.
  const pt = (d, h, side) => [60 + side * (33 + 9 * d), 70 + 22 * d - 35 * h];
  const lidAt = (f) => {
    const e = f * f * (3 - 2 * f), th = e * 105 * Math.PI / 180, sk = .17, n = [Math.sin(th) * sk, -Math.cos(th) * sk];
    const far = [Math.cos(th), sk + Math.sin(th)], hin = [0, sk];
    const q = (a, side) => pt(a[0], a[1], side), lo = (a) => [a[0] + n[0], a[1] + n[1]];
    return { HL: q(hin, -1), HR: q(hin, 1), FL: q(far, -1), FR: q(far, 1), LL: q(lo(far), -1), LR: q(lo(far), 1), BL: q(lo(hin), -1), BR: q(lo(hin), 1) };
  };
  const lidSteps = armMoving ? Array.from({ length: 9 }, (_, k) => lidAt(on ? k / 8 : 1 - k / 8)) : [lidAt(on ? 1 : 0)];
  const lidAnim = mover(TT_LID, on ? 0 : TT_LID_AT);
  const quad = (L) => (a, b, cc, d) => `M${F(L[a][0])} ${F(L[a][1])} L${F(L[b][0])} ${F(L[b][1])} L${F(L[cc][0])} ${F(L[cc][1])} L${F(L[d][0])} ${F(L[d][1])} Z`;
  const mix = (P, Q, u) => [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u];
  const streak = (L, s0, s1, s2, s3) => { const at = (sv, r) => mix(mix(L.HL, L.HR, sv), mix(L.FL, L.FR, sv), r);
    return [at(s0, .06), at(s1, .06), at(s3, .94), at(s2, .94)].map((p) => `${F(p[0])} ${F(p[1])}`).join(" L").replace(/^/, "M") + " Z"; };
  const lidPath = (shape, attrs, fn) => `<path d="${fn(lidSteps[0])}" ${attrs}>${lidAnim("d", lidSteps.map(fn))}</path>`;
  const lid = `${lidPath("side", 'fill="#cfdce4" opacity=".16"', (L) => quad(L)("HL", "FL", "LL", "BL"))}${lidPath("side", 'fill="#0c1116" opacity=".26"', (L) => quad(L)("HR", "FR", "LR", "BR"))}
${lidPath("panel", `fill="url(#${lidG})" stroke="#aebdc7" stroke-width=".5" stroke-opacity=".55"`, (L) => quad(L)("HL", "HR", "FR", "FL"))}
${lidPath("glare", 'fill="#fff" opacity=".08"', (L) => streak(L, .18, .27, .3, .39))}${lidPath("glare", 'fill="#fff" opacity=".05"', (L) => streak(L, .34, .37, .46, .49))}
${lidPath("skirt", 'fill="#3c4750" opacity=".5" stroke="#aebdc7" stroke-width=".35" stroke-opacity=".5"', (L) => quad(L)("FL", "FR", "LR", "LL"))}
<rect x="${F(pt(0, 0, -1)[0] + 5)}" y="67.4" width="7" height="3.2" rx=".7" fill="#1f2328"/><rect x="${F(pt(0, 0, -1)[0] + 5.6)}" y="67.7" width="5.8" height="1" rx=".4" fill="#8a949c"/><rect x="${F(pt(0, 0, 1)[0] - 12)}" y="67.4" width="7" height="3.2" rx=".7" fill="#1f2328"/><rect x="${F(pt(0, 0, 1)[0] - 11.4)}" y="67.7" width="5.8" height="1" rx=".4" fill="#8a949c"/>`;
  const line = (w, col, op) => `<path d="M${F(fin.back[0])} ${F(fin.back[1])} L${F(fin.tip[0])} ${F(fin.tip[1])}" stroke="${col}" stroke-width="${w}"${op ? ` opacity="${op}"` : ' stroke-linecap="round"'}>${anim("d", steps.map((p) => `M${F(p.back[0])} ${F(p.back[1])} L${F(p.tip[0])} ${F(p.tip[1])}`))}</path>`;
  const head = `<g transform="translate(${F(fin.tip[0])} ${F(fin.tip[1])})">${anim("transform", steps.map((p) => `${F(p.tip[0])} ${F(p.tip[1])}`), "translate")}<g transform="rotate(${F(fin.deg)})">${anim("transform", steps.map((p) => F(p.deg)), "rotate")}<rect x="-1" y="-1.6" width="4.4" height="3.2" rx=".5" fill="#2b3035"/><rect x="2.6" y="-.6" width="1.6" height="1.2" fill="#c9cfd4"/></g></g>`;
  const arm = `<ellipse cx="${px}" cy="${py + 1.4}" rx="4.4" ry="2.1" fill="#2a2f34"/><ellipse cx="${px}" cy="${py}" rx="3.2" ry="1.6" fill="#9aa3aa"/>
<rect x="90.6" y="87.6" width="1.6" height="2.4" rx=".4" fill="#6b737a"/>${line(1.3, "#c9cfd4")}${line(.4, "#fff", ".6")}
<ellipse cx="${F(fin.back[0])}" cy="${F(fin.back[1])}" rx="2.1" ry="1.5" fill="#3a4046">${anim("cx", steps.map((p) => F(p.back[0])))}${anim("cy", steps.map((p) => F(p.back[1])))}</ellipse>${head}`;
  // The record, seen from above and squashed to the plinth's slant; it
  // turns at 33 rpm while it plays.
  const spin = on ? `<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.8s" repeatCount="indefinite"/>`
    : armMoving ? `<animateTransform attributeName="transform" type="rotate" values="0;200" keyTimes="0;1" calcMode="spline" keySplines="0 0 .4 1" dur="${TT_MOVE}s" begin="${F(-c.armAgo)}s" fill="freeze"/>` : "";
  const record = `<g transform="translate(54 81) scale(1 .38)"><g>${spin}
<circle r="23" fill="#121314"/>${[20.5, 17.8, 15.2, 12.4].map((r) => `<circle r="${r}" fill="none" stroke="#2c2e30" stroke-width=".55"/>`).join("")}
<path d="M0 0 L23 -4 A23 23 0 0 1 23 4 Z" fill="#fff" opacity=".07"/><path d="M0 0 L-23 4 A23 23 0 0 1 -23 -4 Z" fill="#fff" opacity=".05"/>
${ntKeep(`<circle r="7" fill="#c62828"/><circle r="5.2" fill="none" stroke="#ef9a9a" stroke-width=".5"/><rect x="-3.4" y="-1.6" width="6.8" height="1.1" rx=".5" fill="#ffcdd2"/><rect x="-2.4" y="1" width="4.8" height=".8" rx=".4" fill="#ffcdd2"/>`)}
<circle r=".9" fill="#d6dbdf"/></g></g>`;
  const body = `<defs>${ntV(pl, "#5a4433", "#3b2c21")}${ntV(fr, "#33281f", "#1e1712")}<linearGradient id="${rim}" x1="0" x2="1"><stop offset="0" stop-color="#7d868d"/><stop offset=".5" stop-color="#e9edf0"/><stop offset="1" stop-color="#737c83"/></linearGradient>
<linearGradient id="${lidG}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#5d6b76" stop-opacity=".5"/><stop offset=".55" stop-color="#36414a" stop-opacity=".36"/><stop offset="1" stop-color="#232a31" stop-opacity=".5"/></linearGradient></defs>
<rect x="21" y="97.4" width="7" height="2.4" rx=".6" fill="#15181b"/><rect x="92" y="97.4" width="7" height="2.4" rx=".6" fill="#15181b"/>
<path d="M27 70 H93 L102 92 H18 Z" fill="url(#${pl})"/><path d="M18 92 H102 V98 H18 Z" fill="url(#${fr})"/>
<path d="M27 70 H93" stroke="#7a5f49" stroke-width=".6"/>
<ellipse cx="54" cy="82" rx="25.4" ry="10" fill="#1c1f22"/><ellipse cx="54" cy="81.2" rx="25.2" ry="9.7" fill="url(#${rim})"/>
${record}${arm}${lid}
<rect x="23" y="94" width="6" height="2" rx=".6" fill="#c9cfd4"/>
<text x="34" y="96" font-size="2.2" fill="${on ? "#4fc3f7" : "#8a949c"}" ${NT_FONT}>33</text><text x="38.6" y="96" font-size="2.2" fill="#8a949c" ${NT_FONT}>45</text>
${ntKeep(`<circle cx="97" cy="95" r=".9" fill="${on ? "#ef5350" : live ? "#5d1f1f" : "#3a3f44"}"/>`)}`;
  if (!c.cabinet) return `${ntShadow(60, 101, 50)}${on ? spkNotes(60, 18) : ""}<g transform="translate(60 99) scale(1.22) translate(-60 -99)">${body}</g>`;
  // The cupboard: its frame, the niche, the tray pulled out on its runners,
  // the LED strip under the top and the light it pours down the niche.
  // The strip fades in when it is switched on, and out in its last colour.
  const fading = c.lightAgo < TT_MOVE * .7;
  const glow = (inner) => lit || fading ? `<g opacity="${lit ? 1 : 0}">${fading ? `<animate attributeName="opacity" values="${lit ? "0;1" : "1;0"}" dur="${F(TT_MOVE * .7)}s" begin="${F(-c.lightAgo)}s" fill="freeze"/>` : ""}${inner}</g>` : "";
  return `<defs>${ntV(wd, "#c9a67c", "#9b7752")}${ntV(ni, "#2e2a26", "#1b1916")}${ntV(back, "#3a352f", "#242019")}
<linearGradient id="${cone}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lc}" stop-opacity=".55"/><stop offset=".55" stop-color="${lc}" stop-opacity=".16"/><stop offset="1" stop-color="${lc}" stop-opacity="0"/></linearGradient></defs>
${ntShadow(60, 117, 58)}
<rect x="3" y="12" width="114" height="104" rx="2" fill="url(#${wd})"/><rect x="3" y="12" width="114" height="3" rx="1.4" fill="#e0c39c"/>
<rect x="10" y="20" width="100" height="88" fill="url(#${ni})"/><path d="M10 20 H110 L104 26 H16 Z" fill="url(#${back})" opacity=".7"/>
${ntKeep(`<rect x="12" y="20.4" width="96" height="2.2" rx="1" fill="#6b6f73"/>${glow(`<rect x="12" y="20.4" width="96" height="2.2" rx="1" fill="${lc}"/><rect x="12" y="22" width="96" height="1.6" fill="${lc}" opacity=".55"/><path d="M12 22 H108 V108 H12 Z" fill="url(#${cone})"/><ellipse cx="60" cy="30" rx="44" ry="7" fill="${lc}" opacity=".16"/>`)}`)}
<path d="M12 92 L6 103 M108 92 L114 103" stroke="#8d969d" stroke-width="1.2"/>
<path d="M14 90 H106 L114 102 H6 Z" fill="#b28a62"/><rect x="6" y="102" width="108" height="4" fill="#94704c"/><path d="M6 102 H114" stroke="#d8b98f" stroke-width=".5"/>
<g transform="translate(0 2.6) scale(1 1)">${body}</g>
${on ? spkNotes(60, 38) : ""}${glow(`<path d="M12 22 H108 V108 H12 Z" fill="${lc}" opacity=".06"/>`)}`;
}
// The multimedia of HACF #264: a hi-fi system, a DAB+ radio, a clock radio,
// a CD player and a cassette deck as speakers.
// Seven-segment digits, as on a clock radio or a video recorder: the lit
// segments in their colour, the others faintly, the whole slanted a little.
const SEG7 = { 0: "abcdef", 1: "bc", 2: "abdeg", 3: "abcdg", 4: "bcfg", 5: "acdfg", 6: "acdefg", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g" };
function seg7(text, x, y, h, on, off, cls = "") {
  const w = h * .52, t = h * .13, F = (v) => cvF(v);
  let out = "", cx = x;
  for (const ch of String(text)) {
    if (ch === ":") { out += `<circle cx="${F(cx + t)}" cy="${F(y + h * .32)}" r="${F(t * .6)}" fill="${on}"/><circle cx="${F(cx + t)}" cy="${F(y + h * .7)}" r="${F(t * .6)}" fill="${on}"/>`; cx += t * 3; continue; }
    if (ch === " ") { cx += w + t * 1.6; continue; }
    const lit = SEG7[ch] || "";
    const S = { a: [cx + t * .7, y, w - t * 1.4, t], g: [cx + t * .7, y + h / 2 - t / 2, w - t * 1.4, t], d: [cx + t * .7, y + h - t, w - t * 1.4, t],
      f: [cx, y + t * .7, t, h / 2 - t * 1.2], b: [cx + w - t, y + t * .7, t, h / 2 - t * 1.2], e: [cx, y + h / 2 + t * .5, t, h / 2 - t * 1.2], c: [cx + w - t, y + h / 2 + t * .5, t, h / 2 - t * 1.2] };
    out += Object.entries(S).map(([k, r]) => `<rect x="${F(r[0])}" y="${F(r[1])}" width="${F(r[2])}" height="${F(r[3])}" rx="${F(t / 2)}" fill="${lit.includes(k) ? on : off}"/>`).join("");
    cx += w + t * 1.6;
  }
  return `<g transform="translate(${F(x)} ${F(y + h)}) skewX(-6) translate(${F(-x)} ${F(-y - h)})"${cls ? ` class="${cls}"` : ""}>${out}</g>`;
}
// The time of a clock's display, its hours and minutes, and AM or PM when
// the clock says them.
function clockParts(s) {
  const m = /(\d{1,2})[:.h](\d{2})/.exec(String(s || ""));
  return m ? { hm: `${m[1].padStart(2, " ")}:${m[2]}`, ap: /pm|p\.?\s?m/i.test(s) ? "PM" : /am|a\.?\s?m/i.test(s) ? "AM" : "" } : { hm: "--:--", ap: "" };
}
// A front panel's fluorescent display: dark, its text glowing while lit.
const hfDisp = (x, y, w, h, txt, col, lit, fs = 4.2, cls = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="#05080a" stroke="#2a2f35" stroke-width=".5"/>${lit && txt ? `<text x="${cvF(x + w / 2)}" y="${cvF(y + h / 2 + fs * .36)}" text-anchor="middle" font-size="${cvF(ntFit(txt, w, fs))}" fill="${col}"${cls ? ` class="${cls}"` : ""} ${NT_FONT}>${esc(txt)}</text>` : ""}`;
// A speaker's cone: a surround, the cone and its dust cap, which pumps while
// it plays.
function hfCone(cx, cy, r, on, gid) {
  const pump = (a, b) => on ? `<animate attributeName="r" values="${a};${b};${a}" dur=".46s" repeatCount="indefinite"/>` : "";
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b0c0e"/><circle cx="${cx}" cy="${cy}" r="${cvF(r * .86)}" fill="url(#${gid})">${pump(cvF(r * .86), cvF(r * .9))}</circle>
<circle cx="${cx}" cy="${cy}" r="${cvF(r * .62)}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".5"/><circle cx="${cx}" cy="${cy}" r="${cvF(r * .3)}" fill="#2a2e33">${pump(cvF(r * .3), cvF(r * .36))}</circle>
<path d="M${cvF(cx - r * .5)} ${cvF(cy - r * .5)} A${cvF(r * .7)} ${cvF(r * .7)} 0 0 1 ${cvF(cx + r * .3)} ${cvF(cy - r * .66)}" stroke="#fff" stroke-opacity=".18" stroke-width="1" fill="none"/>`;
}
// A micro hi-fi system (Denon D-M41, Yamaha MCR, JVC UX): the CD receiver
// between its two bookshelf speakers, its display naming what plays, the
// cones pumping while it plays.
function ntSpkHifi(c) {
  const sf = ntId(), ss = ntId(), st = ntId(), uf = ntId(), us = ntId(), ut = ntId(), cone = ntId(), k = ntId();
  const silver = c.color === "silver" || c.color === "white";
  const lit = c.st !== "off", on = !!c.on;
  const txt = c.st === "off" ? "" : c.st === "paused" ? "II  PAUSE" : on ? String(c.title || c.src || "\u25b6 PLAY").slice(0, 16) : String(c.src || "STANDBY").slice(0, 12).toUpperCase();
  const spk = (x0) => `${spkBoxShadow(x0, 100, 24, 6)}${ntRoundBox(x0, 50, 24, 50, 6, 1.4, `url(#${sf})`, `url(#${ss})`, `url(#${st})`)}
<rect x="${x0 + 1.6}" y="51.6" width="20.8" height="46.8" rx="1" fill="#17191c"/>
<circle cx="${x0 + 12}" cy="61" r="4" fill="#0b0c0e"/><circle cx="${x0 + 12}" cy="61" r="2.6" fill="#3b4046"/><circle cx="${x0 + 12}" cy="60.4" r="1" fill="#cfd4d8" opacity=".6"/>
${hfCone(x0 + 12, 80, 9, on, cone)}<rect x="${x0 + 7}" y="93.4" width="10" height="2" rx="1" fill="#050607"/>`;
  return `<defs>${ntV(sf, "#8a5b37", "#5d3a22")}${ntV(ss, "#5a3a23", "#3e2817")}${ntV(st, "#a06d45", "#7c5133")}
${ntV(uf, silver ? "#e8ebee" : "#3a3f45", silver ? "#b9bfc5" : "#17191c")}${ntV(us, silver ? "#a7aeb5" : "#202327", silver ? "#7d858c" : "#0d0e10")}${ntV(ut, silver ? "#f4f6f7" : "#4a5057", silver ? "#cdd2d6" : "#24272b")}
<radialGradient id="${cone}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#4a4f55"/><stop offset="1" stop-color="#16181b"/></radialGradient>
<radialGradient id="${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#eef0f2"/><stop offset=".55" stop-color="#8b9299"/><stop offset="1" stop-color="#3a3f44"/></radialGradient></defs>
${spkNotes(60, 30)}
${spk(8)}${spk(86)}
${spkBoxShadow(38, 100, 40, 6)}${ntRoundBox(38, 62, 40, 38, 6, 1.6, `url(#${uf})`, `url(#${us})`, `url(#${ut})`)}
${hfDisp(41, 65.4, 34, 9, txt, "#8fe6ff", lit, 4.4, on ? "nta-glow" : "")}
<rect x="44" y="78" width="28" height="1.6" rx=".8" fill="#050607"/>
${[0, 1, 2, 3].map((i) => `<rect x="${42 + i * 5}" y="83" width="3.6" height="1.6" rx=".8" fill="${silver ? "#8d949b" : "#5b6168"}"/>`).join("")}
<circle cx="67" cy="89" r="6.6" fill="#0b0c0e"/><circle cx="67" cy="89" r="5.6" fill="url(#${k})"/><path d="M67 89 L67 84.4" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".7" transform="rotate(${cvF(((c.vol === null || c.vol === undefined ? .35 : c.vol) * 270) - 135)} 67 89)"/>
<circle cx="44" cy="95" r="1.4" fill="#1a1d20" stroke="${silver ? "#8d949b" : "#4a5056"}" stroke-width=".4"/>${ntKeep(`<circle cx="44" cy="95" r=".7" fill="${lit ? "#4fc3f7" : "#e53935"}"/>`)}
<rect x="50" y="94" width="8" height="2" rx=".6" fill="#050607"/>
${c.muted ? spkMute(96, 30) : ""}`;
}
// A DAB+ table radio (Pure Evoke, Roberts, Bush, Sangean): a wooden case,
// its silver front with the speaker's grille, the backlit screen naming the
// station while it plays and the clock otherwise, the buttons and the knob,
// the aerial pulled out behind it.
function ntSpkDab(c) {
  const wd = ntId(), ws = ntId(), wt = ntId(), fp = ntId(), h = ntId(), lcd = ntId(), k = ntId(), cl = ntId();
  const on = !!c.on, lit = c.st !== "off";
  const name = esc(String(c.station || c.title || c.src || "DAB+").slice(0, 28));
  const time = clockParts(c.clock);
  const scroll = on && name.length > 11;
  return `<defs>${ntV(wd, "#b98552", "#8a5a31")}${ntV(ws, "#7d5130", "#5b3a20")}${ntV(wt, "#c8955f", "#9b6a3d")}${ntV(fp, "#eef0f2", "#c4c9ce")}
<pattern id="${h}" width="2.2" height="2.2" patternUnits="userSpaceOnUse"><circle cx="1.1" cy="1.1" r=".62" fill="#6e757c"/></pattern>
${ntV(lcd, lit ? "#ffd27a" : "#9aa28f", lit ? "#f0a53a" : "#7d8573")}<radialGradient id="${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f6f7f8"/><stop offset=".6" stop-color="#a5acb2"/><stop offset="1" stop-color="#5d646b"/></radialGradient>
<clipPath id="${cl}"><rect x="62" y="59" width="31" height="11"/></clipPath></defs>
${spkNotes(34, 24)}
<path d="M98 52 L112 8" stroke="#aeb5bb" stroke-width="1.4" stroke-linecap="round"/><path d="M98 52 L104 34" stroke="#d9dee2" stroke-width="1.9" stroke-linecap="round"/><circle cx="112" cy="8" r="1.2" fill="#8a9198"/>
${spkBoxShadow(12, 100, 88, 10)}${ntRoundBox(12, 50, 88, 50, 10, 3, `url(#${wd})`, `url(#${ws})`, `url(#${wt})`)}
<rect x="16" y="54" width="80" height="42" rx="1.6" fill="url(#${fp})" stroke="#9aa1a8" stroke-width=".4"/>
<rect x="20" y="57" width="34" height="36" rx="5" fill="#d3d7db"/><rect x="21.4" y="58.4" width="31.2" height="33.2" rx="4.4" fill="url(#${h})"/>
<rect x="60" y="57.4" width="35" height="14.2" rx="1" fill="#2e3338"/><rect x="61.4" y="58.6" width="32.2" height="11.8" rx=".6" fill="url(#${lcd})"/>
${lit ? ntKeep(`<g clip-path="url(#${cl})" ${NT_FONT} fill="#3a2a10">${on ? `<g>${scroll ? `<animateTransform attributeName="transform" type="translate" values="0 0;${cvF(-(name.length * 2.7 - 26))} 0;0 0" dur="${cvF(Math.max(4, name.length * .45))}s" repeatCount="indefinite"/>` : ""}<text x="${scroll ? 63 : 77.5}" y="64.4" font-size="4.6" font-weight="700"${scroll ? "" : ` text-anchor="middle"`}>${name}</text></g>
<text x="77.5" y="69.2" text-anchor="middle" font-size="2.8" letter-spacing=".3">DAB+  \u25b6</text>` : `<text x="77.5" y="66.6" text-anchor="middle" font-size="7.2" font-weight="700">${esc(time.hm.trim())}</text>`}</g>`)
    : `<text x="77.5" y="66.6" text-anchor="middle" font-size="7.2" font-weight="700" fill="#5d6455" opacity=".6" ${NT_FONT}>${esc(time.hm.trim())}</text>`}
${[0, 1, 2, 3].map((i) => `<rect x="${61 + i * 5.6}" y="75" width="4" height="2.4" rx="1.2" fill="#9aa1a8"/><rect x="${61 + i * 5.6}" y="80.4" width="4" height="2.4" rx="1.2" fill="#9aa1a8"/>`).join("")}
${ntKeep(`<rect x="61" y="86" width="4" height="2.4" rx="1.2" fill="${lit ? "#e53935" : "#7b2b2b"}"/>`)}<rect x="66.6" y="86" width="9.6" height="2.4" rx="1.2" fill="#9aa1a8"/>
<circle cx="88" cy="83" r="6" fill="#6b7279"/><circle cx="88" cy="83" r="5.2" fill="url(#${k})"/><path d="M88 83 L88 78.8" stroke="#3a3f44" stroke-width=".8" stroke-linecap="round" transform="rotate(${cvF(((c.vol === null || c.vol === undefined ? .35 : c.vol) * 270) - 135)} 88 83)"/>
<text x="91" y="94" text-anchor="end" font-size="2.4" font-weight="700" fill="#6b7279" ${NT_FONT}>DAB+</text>
${c.muted ? spkMute(96, 34) : ""}`;
}
// A clock radio (Philips, Sony, Morphy Richards): a low dark box, its grille
// on top, the time big in red segments, the alarms and the radio's lights by
// it. It keeps the time off; playing, the radio light is lit and the station
// shows under it.
function ntSpkClockRadio(c) {
  const f = ntId(), s = ntId(), tp = ntId(), gl = ntId();
  const on = !!c.on, time = clockParts(c.clock);
  const red = "#ff3b30", dim = "#3a1512";
  const name = esc(String(c.station || c.title || "").slice(0, 18));
  return `<defs>${ntV(f, "#3b4046", "#1c1f23")}${ntV(s, "#25282c", "#121416")}${ntV(tp, "#4a5056", "#2b2f34")}${ntV(gl, "#160807", "#050202")}</defs>
${spkNotes(96, 30)}${ntWaves(16, 70, "var(--primary-color, #03a9f4)", 2)}
${spkBoxShadow(10, 98, 92, 16)}${ntRoundBox(10, 62, 92, 36, 16, 6, `url(#${f})`, `url(#${s})`, `url(#${tp})`)}
${Array.from({ length: 9 }, (_, i) => `<path d="M${30 + i * 4.6} 59 L${38 + i * 4.6} 51" stroke="#15171a" stroke-width="1.6" stroke-linecap="round"/>`).join("")}
<path d="M76 58 H85 L88 55 H79 Z" fill="#5d646b"/><path d="M89 58 H95 L98 55 H92 Z" fill="#5d646b"/>
<rect x="18" y="68" width="76" height="24" rx="3" fill="url(#${gl})" stroke="#0b0c0e" stroke-width=".6"/>
${ntKeep(`${seg7(time.hm, 24, 71.4, 15, red, dim)}
${time.ap ? `<text x="85" y="75" font-size="3" fill="${red}" ${NT_FONT}>${time.ap}</text>` : ""}
<circle cx="88" cy="80.6" r=".9" fill="${c.alarm ? red : dim}"/><text x="85.6" y="81.6" text-anchor="end" font-size="2.2" fill="${c.alarm ? red : "#5a2622"}" ${NT_FONT}>AL</text>
<circle cx="88" cy="86.6" r=".9" fill="${on ? "#4caf50" : "#1d3320"}"${on ? ` class="nta-glow"` : ""}/><text x="85.6" y="87.6" text-anchor="end" font-size="2.2" fill="${on ? "#81c784" : "#2c4a30"}" ${NT_FONT}>FM</text>
${on && name ? `<text x="52" y="90.6" text-anchor="middle" font-size="2.6" fill="${red}" opacity=".85" ${NT_FONT}>${name}</text>` : ""}`)}
<path d="M20 69 L44 69 L34 91 L20 91 Z" fill="#fff" opacity=".05"/>
${c.muted ? spkMute(96, 40) : ""}`;
}
// A hi-fi component's box: wide and low, black or silver, in three-quarter
// view like the receivers.
function hfBox(x0, y0, w, h, d, silver) {
  const f = ntId(), s = ntId(), t = ntId();
  return { defs: `${ntV(f, silver ? "#eceff1" : "#3a3f45", silver ? "#bcc2c7" : "#16181b")}${ntV(s, silver ? "#a9b0b6" : "#1d2024", silver ? "#7f878e" : "#0b0c0e")}${ntV(t, silver ? "#f6f7f8" : "#4a5057", silver ? "#d2d6da" : "#24272b")}`,
    body: `${spkBoxShadow(x0, y0 + h, w, d)}${ntRoundBox(x0, y0, w, h, d, 1.6, `url(#${f})`, `url(#${s})`, `url(#${t})`)}<path d="M${x0 + 1.5} ${y0 + h - .6} H${x0 + w - 1.5}" stroke="#000" stroke-opacity=".35" stroke-width=".8"/>
<rect x="${x0 + 6}" y="${y0 + h}" width="7" height="2.2" rx=".6" fill="#0b0c0e"/><rect x="${x0 + w - 13}" y="${y0 + h}" width="7" height="2.2" rx=".6" fill="#0b0c0e"/>` };
}
// A CD player (Denon DCD, Marantz CD, Yamaha CD-S): its tray, its display
// with the track and a turning disc while it plays, its buttons. Stopped,
// the tray is out with a disc on it.
function ntSpkCd(c) {
  const silver = c.color === "silver" || c.color === "white";
  const b = hfBox(6, 62, 100, 30, 12, silver), cd = ntId(), tr = ntId();
  const on = !!c.on, lit = c.st !== "off", open = c.st === "idle";
  const disc = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${cd})"/><ellipse cx="${cx}" cy="${cy}" rx="${cvF(rx * .28)}" ry="${cvF(ry * .28)}" fill="#d6dade"/><ellipse cx="${cx}" cy="${cy}" rx="${cvF(rx * .12)}" ry="${cvF(ry * .12)}" fill="#3a3f44"/>
<path d="M${cvF(cx - rx * .8)} ${cvF(cy - ry * .2)} Q${cx} ${cvF(cy - ry * 1.1)} ${cvF(cx + rx * .7)} ${cvF(cy - ry * .5)}" stroke="#ff80ab" stroke-opacity=".5" stroke-width="1.2" fill="none"/><path d="M${cvF(cx - rx * .6)} ${cvF(cy + ry * .5)} Q${cx} ${cvF(cy + ry * 1.05)} ${cvF(cx + rx * .8)} ${cvF(cy + ry * .1)}" stroke="#80d8ff" stroke-opacity=".5" stroke-width="1.2" fill="none"/>`;
  const track = on || c.st === "paused" ? `${c.st === "paused" ? "II" : "\u25b6"}  01` : open ? "OPEN" : lit ? "-- --" : "";
  return `<defs>${b.defs}<radialGradient id="${cd}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c9d1d8"/><stop offset="1" stop-color="#8d969e"/></radialGradient>${ntV(tr, "#2a2e33", "#0b0c0e")}</defs>
${spkNotes(60, 34)}
${b.body}
<rect x="12" y="68" width="44" height="4.4" rx=".8" fill="#050607" stroke="${silver ? "#8d949b" : "#2c3035"}" stroke-width=".4"/>
${open ? `<path d="M12 71 H56 L50 86 H6 Z" fill="url(#${tr})" stroke="#3a3f45" stroke-width=".5"/>${disc(31, 78.6, 15, 5.2)}` : ""}
${hfDisp(62, 67, 36, 10, track, "#7fe3ff", lit, 5, on ? "nta-glow" : "")}
${on ? ntKeep(`<g transform="translate(93.4 72)"><circle r="2.6" fill="none" stroke="#7fe3ff" stroke-width=".7" stroke-dasharray="4 2.2"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.2s" repeatCount="indefinite"/></circle></g>`) : ""}
${[0, 1, 2, 3, 4].map((i) => `<circle cx="${66 + i * 6}" cy="83.6" r="1.6" fill="${silver ? "#c6ccd1" : "#2a2e33"}" stroke="${silver ? "#7f878e" : "#4a5056"}" stroke-width=".4"/>`).join("")}
<rect x="12" y="80" width="6" height="3" rx="1" fill="${silver ? "#c6ccd1" : "#2a2e33"}" stroke="${silver ? "#7f878e" : "#4a5056"}" stroke-width=".4"/>${ntKeep(`<circle cx="15" cy="87" r=".8" fill="${lit ? "#4fc3f7" : "#e53935"}"/>`)}
${c.muted ? spkMute(96, 40) : ""}`;
}
// A cassette deck (Yamaha K, Teac W, Sony TC): the window of its door on
// the cassette and its two reels, turning while it plays, the level meters
// dancing to the music, the counter and the keys, Play lit.
function ntSpkCassette(c) {
  const silver = c.color === "silver" || c.color === "white";
  const b = hfBox(6, 58, 100, 36, 12, silver), sh = ntId(), win = ntId(), lab = ntId();
  const on = !!c.on, lit = c.st !== "off";
  const reel = (cx, pack) => `<circle cx="${cx}" cy="76" r="${pack}" fill="#4b3a2c"/><g><circle cx="${cx}" cy="76" r="2.6" fill="#f2f2f2"/>${[0, 60, 120, 180, 240, 300].map((a) => `<rect x="${cvF(cx - .35)}" y="73.6" width=".7" height="1.2" fill="#555" transform="rotate(${a} ${cx} 76)"/>`).join("")}<circle cx="${cx}" cy="76" r="1" fill="#9aa1a8"/>${on ? `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} 76" to="-360 ${cx} 76" dur="1.6s" repeatCount="indefinite"/>` : ""}</g>`;
  const bars = (y, seed) => Array.from({ length: 12 }, (_, i) => {
    const col = i < 8 ? "#4caf50" : i < 10 ? "#ffc107" : "#f44336";
    const anim = on ? `<animate attributeName="opacity" values="${[0, 1, 2, 3].map((j) => ((i * 7 + j * 5 + seed) % 12) > i - 2 ? 1 : .12).join(";")}" dur="${cvF(.9 + seed * .07)}s" repeatCount="indefinite" calcMode="discrete"/>` : "";
    return `<rect x="${cvF(63 + i * 2.8)}" y="${y}" width="2.1" height="2.2" rx=".3" fill="${col}" opacity="${on ? 1 : .12}">${anim}</rect>`;
  }).join("");
  const key = (i, x) => `<rect x="${x}" y="84" width="5.4" height="3.6" rx=".6" fill="${silver ? "#d5dade" : "#2a2e33"}" stroke="${silver ? "#7f878e" : "#4a5056"}" stroke-width=".4"/>`;
  return `<defs>${b.defs}${ntV(sh, "#e9e2cf", "#cfc6ad")}${ntV(win, "#1a1d20", "#050607")}${ntV(lab, "#ffffff", "#e8e8e8")}</defs>
${spkNotes(34, 36)}
${b.body}
<rect x="11" y="62" width="46" height="27" rx="1.6" fill="url(#${win})" stroke="${silver ? "#8d949b" : "#2c3035"}" stroke-width=".5"/>
<rect x="14" y="65" width="40" height="21" rx="1.2" fill="url(#${sh})" opacity="${lit ? 1 : .7}"/><rect x="16" y="66.4" width="36" height="4" rx=".4" fill="url(#${lab})"/><rect x="17.4" y="67.4" width="18" height="1" fill="#e53935" opacity=".7"/><rect x="17.4" y="68.8" width="12" height=".6" fill="#7b8288"/>
<rect x="22" y="72" width="24" height="8" rx="3.6" fill="#1b1d20"/>${reel(27.4, 3.6)}${reel(40.6, 2.8)}
<path d="M12 63 L30 63 L22 88 L12 88 Z" fill="#fff" opacity=".07"/>
<text x="63" y="63.6" font-size="2.2" fill="${silver ? "#5d646b" : "#8d949b"}" ${NT_FONT}>L</text><text x="63" y="67.8" font-size="2.2" fill="${silver ? "#5d646b" : "#8d949b"}" ${NT_FONT}>R</text>
${ntKeep(`<g transform="translate(2.4 0)">${bars(61.6, 1)}${bars(65.8, 4)}</g>`)}
${ntKeep(`${hfDisp(63, 71, 16, 7, lit ? (on ? "0 1 2 4" : "0 0 0 0") : "", "#ffb74d", lit, 3.6)}`)}
${[0, 1, 2, 3, 4, 5].map((i) => key(i, 63 + i * 6.4)).join("")}
${ntKeep(`<rect x="76.2" y="84.6" width="5.4" height="1" rx=".4" fill="${on ? "#4caf50" : c.st === "paused" ? "#ffb300" : "#3b4248"}"/>`)}
<circle cx="93" cy="74.6" r="4" fill="#0b0c0e"/><circle cx="93" cy="74.6" r="3.2" fill="${silver ? "#c6ccd1" : "#3a3f45"}"/>
<rect x="12" y="91" width="6" height="1.6" rx=".6" fill="${silver ? "#c6ccd1" : "#2a2e33"}"/>${ntKeep(`<circle cx="22" cy="91.8" r=".7" fill="${lit ? "#4fc3f7" : "#e53935"}"/>`)}
${c.muted ? spkMute(96, 40) : ""}`;
}
// Disc and tape players (HACF #264), under their TV: the front of the box
// in three-quarter view, the app's tile above it while it plays.
// A Blu-ray player (Sony UBP, Panasonic DP-UB): glossy black, the tray on
// the left, the logo in blue, a small display and its light.
function strBluray(c) {
  const f = ntId(), s = ntId(), t = ntId();
  const lit = ["playing", "paused", "home"].includes(c.st);
  const disp = c.st === "playing" ? "PLAY" : c.st === "paused" ? "PAUSE" : c.st === "home" ? "HOME" : "";
  return `<defs>${ntV(f, "#2e3237", "#0c0d0f")}${ntV(s, "#16181b", "#060708")}<linearGradient id="${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a5057"/><stop offset=".45" stop-color="#1b1d21"/><stop offset="1" stop-color="#2e3237"/></linearGradient></defs>
${strTile(c, 60, 40)}
${spkBoxShadow(8, 94, 96, 14)}${ntRoundBox(8, 76, 96, 18, 14, 2, `url(#${f})`, `url(#${s})`, `url(#${t})`)}
<path d="M24 74 L40 64" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>
<rect x="13" y="80" width="42" height="2.6" rx=".6" fill="#050607" stroke="#3a3f45" stroke-width=".3"/>
${ntKeep(`<text x="14" y="90" font-size="3.2" font-weight="700" font-style="italic" fill="#2f7fd8" ${NT_FONT}>Blu-ray</text>`)}
${ntKeep(hfDisp(62, 79, 18, 5.6, disp, "#9fd8ff", lit, 3.4))}
<circle cx="88" cy="85.4" r="1.6" fill="#1b1d21" stroke="#4a5057" stroke-width=".4"/><circle cx="94" cy="85.4" r="1.6" fill="#1b1d21" stroke="#4a5057" stroke-width=".4"/>
${strLed(c, 99.4, 85.4, "#42a5f5", .8)}${strMute(c, 96, 50)}`;
}
// A DVD player (Philips DVP, Sony DVP-SR): slim and silver, its tray in the
// middle, the disc logo and the red display.
function strDvd(c) {
  const f = ntId(), s = ntId(), t = ntId();
  const lit = ["playing", "paused", "home"].includes(c.st);
  const disp = c.st === "playing" ? "PLAY" : c.st === "paused" ? "PAUS" : c.st === "home" ? "dVd" : "";
  return `<defs>${ntV(f, "#f1f3f5", "#b4bac0")}${ntV(s, "#a3aab1", "#7b838a")}${ntV(t, "#f8f9fa", "#d6dade")}</defs>
${strTile(c, 60, 42)}
${spkBoxShadow(8, 94, 96, 12)}${ntRoundBox(8, 78, 96, 16, 12, 2, `url(#${f})`, `url(#${s})`, `url(#${t})`)}
<text x="12" y="84" font-size="2.6" font-weight="700" fill="#5d646b" ${NT_FONT}>DVD</text><rect x="12" y="85.4" width="7" height=".5" fill="#5d646b"/>
<rect x="30" y="81" width="40" height="3" rx=".6" fill="#33383d"/>
<rect x="74" y="80.6" width="20" height="7" rx="1" fill="#1a0606"/>${lit ? ntKeep(`<text x="84" y="86" text-anchor="middle" font-size="4.6" font-weight="700" fill="#ff3b30" ${NT_FONT}>${disp}</text>`) : ""}
<circle cx="97.4" cy="84" r="1.4" fill="#e0e3e6" stroke="#8d949b" stroke-width=".4"/>
${strLed(c, 36, 89.4, "#ff3b30", .7)}<rect x="40" y="88.8" width="22" height="1.2" rx=".6" fill="#9aa1a8"/>
${strMute(c, 96, 52)}`;
}
// A VHS video recorder (Panasonic NV, JVC HR, Funai): the cassette's flap,
// the display blinking 12:00 on standby, the tape counter running and the
// reels turning in the display while it plays.
function strVhs(c) {
  const silver = true;
  const f = ntId(), s = ntId(), t = ntId();
  const lit = ["playing", "paused", "home"].includes(c.st), on = c.st === "playing";
  const green = "#7dffb0", dim = "#0f2a1a";
  const ink = silver ? "#5d646b" : "#9aa1a8";
  const reel = (cx) => `<g><circle cx="${cx}" cy="73.4" r="1.6" fill="none" stroke="${green}" stroke-width=".5"/><path d="M${cx} 71.8 V75 M${cvF(cx - 1.6)} 73.4 H${cvF(cx + 1.6)}" stroke="${green}" stroke-width=".4"/>${on ? `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} 73.4" to="360 ${cx} 73.4" dur="1s" repeatCount="indefinite"/>` : ""}</g>`;
  const disp = c.st === "standby" ? seg7("12:00", 79, 69.6, 6.4, "#ffb300", "#2a1d05", "nta-blinkfast")
    : on ? `${reel(77)}${reel(83)}<text x="96" y="75.2" text-anchor="end" font-size="3.8" font-weight="700" fill="${green}" ${NT_FONT}>PLAY</text>`
    : c.st === "paused" ? `<text x="88" y="75.4" text-anchor="middle" font-size="4.2" font-weight="700" fill="${green}" ${NT_FONT}>PAUSE</text>`
    : lit ? `<text x="88" y="75.4" text-anchor="middle" font-size="4.2" font-weight="700" fill="${green}" ${NT_FONT}>STOP</text>` : "";
  return `<defs>${ntV(f, silver ? "#eef0f2" : "#3a3f45", silver ? "#b9bfc5" : "#16181b")}${ntV(s, silver ? "#a3aab1" : "#1d2024", silver ? "#7b838a" : "#0b0c0e")}${ntV(t, silver ? "#f6f7f8" : "#4a5057", silver ? "#d2d6da" : "#24272b")}</defs>
${strTile(c, 60, 32)}
${spkBoxShadow(8, 94, 96, 12)}${ntRoundBox(8, 64, 96, 30, 12, 2.4, `url(#${f})`, `url(#${s})`, `url(#${t})`)}
<rect x="16" y="68" width="50" height="11" rx="1" fill="${silver ? "#2b2f34" : "#0b0c0e"}"/><rect x="17" y="69" width="48" height="5" rx=".6" fill="${silver ? "#d8dce0" : "#2a2e33"}"/><path d="M17 74 H65" stroke="#000" stroke-opacity=".35" stroke-width=".6"/>
<text x="41" y="72.6" text-anchor="middle" font-size="2.4" letter-spacing=".4" fill="${ink}" ${NT_FONT}>VIDEO CASSETTE RECORDER</text>
<rect x="72" y="68" width="27" height="10" rx="1" fill="#05080a" stroke="#2a2f35" stroke-width=".5"/>${ntKeep(disp)}
${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${16 + i * 7}" y="83" width="5.6" height="3" rx=".6" fill="${silver ? "#d5dade" : "#2a2e33"}" stroke="${silver ? "#7f878e" : "#4a5056"}" stroke-width=".4"/>`).join("")}
${ntKeep(`<rect x="23.6" y="83.6" width="2" height="1.6" fill="${on ? "#4caf50" : "#3b4248"}"/>`)}
<text x="72" y="88" font-size="4" font-weight="800" font-style="italic" fill="${ink}" ${NT_FONT}>VHS</text><text x="82.6" y="88" font-size="2.6" font-weight="700" fill="${ink}" ${NT_FONT}>HQ  HI-FI STEREO</text>
${strLed(c, 98, 91, "#4caf50", .7)}
${strMute(c, 96, 44)}`;
}
// A motorised projector screen (HACF #264; Elite Screens Spectrum, Celexon,
// Lumene): its case under the ceiling, the canvas down to the position, its
// black drop above the white picture area, black borders and its weighted
// bar. A cover's position as a blind's: open is rolled up, closed is down.
function ntCovScreen(c) {
  const wl = ntId(), cs = ntId(), cv = ntId(), cl = ntId(), sh = ntId(), bar = ntId();
  const x0 = 16, x1 = 104, top = 14, bot = 108, dir = cvDir(c), mc = c.color || "#f4f5f6";
  const yb = top + (bot - top) * (1 - c.p / 100), H = bot - top, cy = yb - H;
  const F = (v) => cvF(v);
  return `<defs>${cvH(wl, [[0, "#eceef1"], [.5, "#f6f7f8"], [1, "#e3e6ea"]])}${ntV(cs, cvTone(mc, .3), cvTone(mc, -.22))}
<linearGradient id="${cv}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3f4f5"/><stop offset="1" stop-color="#e2e5e8"/></linearGradient>
${ntV(bar, "#4a5057", "#16181b")}${ntBlur(sh, 1.6)}<clipPath id="${cl}"><rect x="${x0 - 2}" y="${top}" width="${x1 - x0 + 4}" height="${F(Math.max(0, yb - top + 3))}"/></clipPath></defs>
${c.wall === false ? "" : `<rect x="-6" y="-10" width="132" height="135" fill="url(#${wl})"/><path d="M-6 118 H126" stroke="#c9ced3" stroke-width="1.2"/>`}
${yb > top + 1 ? `<rect x="${x0 + 1}" y="${top + 2}" width="${x1 - x0 - 2}" height="${F(yb - top)}" fill="#000" opacity=".12" filter="url(#${sh})"/>` : ""}
<g clip-path="url(#${cl})"><g${dir ? ` class="cv-sway"` : ""}>
<rect x="${x0}" y="${F(cy)}" width="${x1 - x0}" height="${H}" fill="#16181b"/>
<rect x="${x0 + 3}" y="${F(cy + 14)}" width="${x1 - x0 - 6}" height="${H - 18}" fill="url(#${cv})"/>
<path d="M${x0 + 3} ${F(cy + 14)} H${x1 - 3}" stroke="#000" stroke-opacity=".25" stroke-width=".6"/>
<rect x="${x0 - 1}" y="${F(yb - 1)}" width="${x1 - x0 + 2}" height="3.2" rx="1.4" fill="url(#${bar})"/>
<rect x="56" y="${F(yb + 1.6)}" width="8" height="2.6" rx="1.3" fill="#2a2e33"/></g></g>
<rect x="${x0 - 6}" y="${top - 9}" width="${x1 - x0 + 12}" height="9.4" rx="4.6" fill="url(#${cs})" stroke="${cvTone(mc, -.3)}" stroke-width=".4"/>
<path d="M${x0 - 2} ${top - 7} H${x1 + 2}" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>
<rect x="${x0 - 7}" y="${top - 8}" width="3" height="7.4" rx="1" fill="${cvTone(mc, -.35)}"/><rect x="${x1 + 4}" y="${top - 8}" width="3" height="7.4" rx="1" fill="${cvTone(mc, -.35)}"/>
<path d="M${x0 + 2} ${top - .2} H${x1 - 2}" stroke="#2a2e33" stroke-width=".8"/>
${cvArrow(dir)}`;
}
// A TV lift cabinet (HACF #264; Touchstone, Nexus 21, a motorised column in
// a sideboard): the TV rises out of its slot to the position, open at the
// top, hidden when closed.
function ntCovTvLift(c) {
  const wl = ntId(), wf = ntId(), ws = ntId(), wt = ntId(), sc = ntId(), cl = ntId(), fl = ntId();
  const dir = cvDir(c), F = (v) => cvF(v);
  const wood = c.color || "#9c6b43";
  const y0 = 80, d = 12, slot = y0 - d / 2, sx = d / 2;
  const rise = 58 * Math.max(0, Math.min(100, c.p)) / 100;
  const tvB = slot + 52 - rise, tvT = tvB - 46;
  return `<defs>${cvH(wl, [[0, "#eceef1"], [1, "#e1e4e8"]])}${ntV(wf, cvTone(wood, .12), cvTone(wood, -.18))}${ntV(ws, cvTone(wood, -.25), cvTone(wood, -.4))}${ntV(wt, cvTone(wood, .25), cvTone(wood, .02))}
<linearGradient id="${sc}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c3238"/><stop offset=".5" stop-color="#0d0f12"/><stop offset="1" stop-color="#1b1f24"/></linearGradient>
<clipPath id="${cl}"><rect x="0" y="-10" width="120" height="${F(slot + 10)}"/></clipPath>${ntV(fl, "#d9d3ca", "#c7bfb3")}</defs>
${c.wall === false ? "" : `<rect x="-6" y="-10" width="132" height="135" fill="url(#${wl})"/><rect x="-6" y="112" width="132" height="13" fill="url(#${fl})"/>`}
${spkBoxShadow(8, 112, 96, d, .3)}
${ntRoundBox(8, y0, 96, 32, d, 1.2, `url(#${wf})`, `url(#${ws})`, `url(#${wt})`)}
<path d="M${14 + sx} ${slot} H${100 + sx}" stroke="${c.p > 0 ? "#050607" : cvTone(wood, -.35)}" stroke-width="${c.p > 0 ? 2.4 : .7}" stroke-linecap="round"/>
<path d="M40 ${y0 + 2} V${y0 + 30} M72 ${y0 + 2} V${y0 + 30}" stroke="${cvTone(wood, -.4)}" stroke-width=".6"/>
<path d="M10 ${y0 + 16} H38 M42 ${y0 + 16} H70 M74 ${y0 + 16} H102" stroke="${cvTone(wood, -.3)}" stroke-width=".5"/>
${[24, 56, 88].map((x) => `<rect x="${x - 4}" y="${y0 + 7}" width="8" height="1.4" rx=".7" fill="${cvTone(wood, -.5)}"/>`).join("")}
<rect x="12" y="${y0 + 32}" width="4" height="3" fill="${cvTone(wood, -.45)}"/><rect x="96" y="${y0 + 32}" width="4" height="3" fill="${cvTone(wood, -.45)}"/>
<g clip-path="url(#${cl})"><rect x="${56 + sx}" y="${F(tvB)}" width="6" height="${F(Math.max(0, slot - tvB + 2))}" fill="#2a2e33"/>
<rect x="${20 + sx}" y="${F(tvT)}" width="78" height="46" rx="1.4" fill="#0b0c0e"/><rect x="${21.4 + sx}" y="${F(tvT + 1.4)}" width="75.2" height="43.2" rx=".6" fill="url(#${sc})"/>
<path d="M${23 + sx} ${F(tvT + 3)} L${48 + sx} ${F(tvT + 3)} L${36 + sx} ${F(tvT + 42)} L${23 + sx} ${F(tvT + 42)} Z" fill="#fff" opacity=".05"/></g>
${cvArrow(dir)}`;
}
// A racing simulator (HACF #264; Playseat, Next Level Racing, Trak Racer):
// seen from behind its bucket seat, the wheel on its base, three screens
// round it. In a race the road runs on the screens, the wheel turns and its
// shift lights climb; in the menus the screens are lit, off they are black.
function conRacingSim(c) {
  const sky = ntId(), gr = ntId(), seat = ntId(), seatS = ntId(), alu = ntId(), menu = ntId(), cl = ntId(), F = (v) => cvF(v);
  const playing = c.st === "playing", on = c.st === "playing" || c.st === "on";
  // The three screens, the side ones angled towards the driver.
  const scr = [[[4, 22], [34, 16], [34, 50], [4, 46]], [[34, 16], [86, 16], [86, 50], [34, 50]], [[86, 16], [116, 22], [116, 46], [86, 50]]];
  const poly = (p) => p.map((q) => q.join(" ")).join(" ");
  const inner = (p, k) => { const cx = p.reduce((s, q) => s + q[0], 0) / 4, cy = p.reduce((s, q) => s + q[1], 0) / 4; return p.map(([x, y]) => [F(cx + (x - cx) * k), F(cy + (y - cy) * k)]); };
  // The road, one scene across the three: its horizon at 31, its vanishing
  // point in the middle; the centre line runs towards the driver.
  const road = `<rect x="0" y="10" width="120" height="22" fill="url(#${sky})"/><rect x="0" y="31" width="120" height="22" fill="url(#${gr})"/>
<path d="M60 31 L104 53 H16 Z" fill="#5b6066"/><path d="M60 31 L16 53 H22 Z M60 31 L104 53 H98 Z" fill="#e53935"/><path d="M60 31 L19 53 M60 31 L101 53" stroke="#fff" stroke-width=".9" stroke-dasharray="2 2"/>
<path d="M60 31 L60 53" stroke="#fff" stroke-width="1" stroke-dasharray="2.4 3.2">${playing ? `<animate attributeName="stroke-dashoffset" from="0" to="-5.6" dur=".35s" repeatCount="indefinite"/>` : ""}</path>
<g transform="translate(60 44)"><path d="M-6 3 L-5 -1 L-2 -2.6 H2 L5 -1 L6 3 Z" fill="#d32f2f"/><rect x="-5.6" y="2.6" width="2.4" height="1.4" fill="#111"/><rect x="3.2" y="2.6" width="2.4" height="1.4" fill="#111"/><rect x="-2" y="-2.2" width="4" height="1.2" fill="#90caf9"/>${playing ? `<animateTransform attributeName="transform" type="translate" values="58 44;62 44;58 44" dur="2.4s" repeatCount="indefinite"/>` : ""}</g>
<circle cx="96" cy="22" r="3.4" fill="#fff59d" opacity=".9"/>`;
  const menuArt = `<rect x="0" y="10" width="120" height="44" fill="url(#${menu})"/>${[0, 1, 2].map((i) => `<rect x="${44 + i * 11}" y="28" width="9" height="12" rx="1" fill="#fff" opacity="${i === 1 ? .7 : .3}"/>`).join("")}<rect x="44" y="21" width="20" height="2.2" rx="1" fill="#fff" opacity=".6"/>`;
  const screens = scr.map((p) => `<polygon points="${poly(p)}" fill="#0b0c0e" stroke="#2a2e33" stroke-width=".6"/>`).join("");
  const glass = scr.map((p) => `<polygon points="${poly(inner(p, .93))}"/>`).join("");
  const leds = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
    const col = i < 3 ? "#4caf50" : i < 6 ? "#ff3d00" : "#2979ff";
    return `<circle cx="${F(52 + i * 2)}" cy="61.6" r=".75" fill="${playing ? col : "#2a2e33"}">${playing ? `<animate attributeName="opacity" values=".15;.15;1;.15" keyTimes="0;${F(.1 + i * .08)};${F(.12 + i * .08)};1" dur="1.4s" repeatCount="indefinite"/>` : ""}</circle>`;
  }).join("");
  return `<defs>${ntV(sky, "#64b5f6", "#d6ecfa")}${ntV(gr, "#7cb342", "#558b2f")}${ntV(menu, "#1a237e", "#0d47a1")}
${ntV(seat, "#c62828", "#6d1414")}${ntV(seatS, "#2b2f34", "#0b0c0e")}${cvH(alu, [[0, "#6b737a"], [.5, "#c9cfd4"], [1, "#5d646b"]])}
<clipPath id="${cl}">${glass}</clipPath></defs>
${ntShadow(60, 120, 56)}
<rect x="56" y="50" width="8" height="40" fill="url(#${alu})"/><rect x="40" y="52" width="40" height="2.4" fill="url(#${alu})"/>
${screens}
${ntKeep(`<g clip-path="url(#${cl})">${playing ? road : on ? menuArt : `<rect x="0" y="10" width="120" height="44" fill="#121417"/><path d="M8 18 L40 14 L30 50 L8 46 Z" fill="#fff" opacity=".04"/>`}</g>`)}
<path d="M10 104 L40 74 M110 104 L80 74" stroke="url(#${alu})" stroke-width="3.4" stroke-linecap="round"/><path d="M40 74 H80" stroke="#7b838a" stroke-width="2.4"/>
<rect x="50" y="62" width="20" height="10" rx="1.6" fill="#1b1d21"/><rect x="52" y="64" width="16" height="6" rx="1" fill="#2a2e33"/>
<g>${playing ? `<animateTransform attributeName="transform" type="rotate" values="0 60 62;-14 60 62;6 60 62;0 60 62" dur="3.2s" repeatCount="indefinite"/>` : ""}
<path d="M44 58 Q44 54 48 54 H72 Q76 54 76 58 V66 Q76 70 72 70 H67 L64 66 H56 L53 70 H48 Q44 70 44 66 Z" fill="#16181b" stroke="#3a3f45" stroke-width=".6"/>
<rect x="49" y="59.8" width="22" height="3.6" rx="1.2" fill="#0b0c0e"/>${ntKeep(leds)}
<circle cx="48.4" cy="65" r="1.2" fill="#e53935"/><circle cx="71.6" cy="65" r="1.2" fill="#ffc107"/><rect x="56" y="64.4" width="8" height="3.6" rx=".8" fill="#050607"/>
${ntKeep(`<text x="60" y="67.2" text-anchor="middle" font-size="2.8" font-weight="700" fill="${playing ? "#7fe3ff" : "#2a2e33"}" ${NT_FONT}>${playing ? "4" : "N"}</text>`)}</g>
<path d="M36 124 L34 86 Q34 72 46 70 H74 Q86 72 86 86 L84 124 Z" fill="url(#${seatS})"/>
<path d="M40 124 L38.6 88 Q38.6 76 48 75 H72 Q81.4 76 81.4 88 L80 124 Z" fill="url(#${seat})"/>
<rect x="50.4" y="80" width="2.6" height="7" rx="1.3" fill="#0b0c0e"/><rect x="67" y="80" width="2.6" height="7" rx="1.3" fill="#0b0c0e"/>
<path d="M38.8 92 Q60 89 81.2 92" stroke="#000" stroke-opacity=".25" stroke-width=".7" fill="none"/><path d="M46 124 V96 Q60 93 74 96 V124" stroke="#000" stroke-opacity=".18" stroke-width=".7" fill="none"/>
<path d="M44 77 Q52 75 58 75.4" stroke="#fff" stroke-opacity=".3" stroke-width="1.2" fill="none"/>
${conSparks(c, 104, 64)}`;
}
function ntBlanket(c) {
  const col = c.color || BLANKET_COLORS.cream, live = !c.unav;
  const zones = (c.zones && c.zones.length ? c.zones : [{}]).slice(0, c.dual ? 2 : 1);
  const top = ntId(), front = ntId(), wood = ntId();
  const F = (v) => cvF(v);
  const glowOf = (i) => ntId();
  let defs = `${ntV(top, cvTone(col, .2), cvTone(col, -.06))}${ntV(front, cvTone(col, -.1), cvTone(col, -.32))}${ntV(wood, "#9a7458", "#6b4a36")}`;
  // A wire across a band, zigzagging between its two edges.
  const zig = (y0, y1, xl0, xr0, xl1, xr1, n) => {
    let d = "";
    for (let k = 0; k <= n; k++) {
      const f = k / n, y = k % 2 ? y1 - 1.1 : y0 + 1.1, g = (y - y0) / (y1 - y0 || 1);
      const xl = xl0 + (xl1 - xl0) * g, xr = xr0 + (xr1 - xr0) * g;
      d += `${k ? "L" : "M"}${F(xl + 1.5 + (xr - xl - 3) * f)} ${F(y)}`;
    }
    return d;
  };
  let shape, cuff = "", channels = "", wires = [], seamX = 60, ctrl = [], rise, below = "";
  if (c.layout === "throw") {
    // A throw folded in three, its top face quilted.
    shape = `M24 60 H96 L105 74 Q108 88 105 102 H15 Q12 88 15 74 Z`;
    const topFace = `M24 60 H96 L105 74 H15 Z`;
    const xl = (y) => 24 + (15 - 24) * (y - 60) / 14, xr = (y) => 96 + (105 - 96) * (y - 60) / 14;
    below = `${ntShadow(60, 106, 50)}<path d="${shape}" fill="url(#${front})"/><path d="${topFace}" fill="url(#${top})"/>`;
    channels = [64.5, 69].map((y) => `<path d="M${F(xl(y))} ${y} H${F(xr(y))}" stroke="${cvTone(col, -.32)}" stroke-width=".7" opacity=".7"/>`).join("")
      + [83.5, 93].map((y) => `<path d="M14 ${y} Q60 ${y + 3} 106 ${y}" fill="none" stroke="${cvTone(col, -.45)}" stroke-width="1.1"/><path d="M14 ${y + 1} Q60 ${y + 4} 106 ${y + 1}" fill="none" stroke="${cvTone(col, .3)}" stroke-width=".6" opacity=".6"/>`).join("")
      + `<path d="${topFace}" fill="none" stroke="${cvTone(col, -.35)}" stroke-width=".8"/>`;
    wires = [[60, 64.5, xl(60), xr(60), xl(64.5), xr(64.5), 12], [64.5, 69, xl(64.5), xr(64.5), xl(69), xr(69), 14], [69, 74, xl(69), xr(69), xl(74), xr(74), 16], [74, 83.5, 15, 105, 14.5, 105.5, 16], [83.5, 93, 14, 106, 13.5, 106.5, 16], [93, 102, 13.5, 106.5, 15, 105, 16]];
    ctrl = [[103, 94, [107.5, 86], 1]];
    rise = [[40, 56], [60, 56], [80, 56]];
  } else {
    // The bed: its headboard, pillows, the sheet turned over the blanket.
    below = `${ntShadow(60, 113, 54)}
<path d="M24 50 V20 Q24 14 30 14 H90 Q96 14 96 20 V50 Z" fill="url(#${wood})"/><path d="M29 46 V22 Q29 19 32 19 H88 Q91 19 91 22 V46 Z" fill="#7d5a42" opacity=".55"/>
<path d="M8 96 H112 V103 H8 Z" fill="#5d4030"/><rect x="11" y="103" width="4" height="9" fill="#4a3226"/><rect x="105" y="103" width="4" height="9" fill="#4a3226"/>
<path d="M27 44 H93 L110 84 V96 H10 V84 Z" fill="#ece7de"/><path d="M27 44 H93 L110 84 H10 Z" fill="#f6f3ee"/>
<path d="M31 50 Q30 43 37 42 H55 Q61 43 59 50 Q58 54 52 54 H36 Q31 54 31 50 Z" fill="#fbfbfa" stroke="#d9d5cd" stroke-width=".6"/>
<path d="M61 50 Q59 43 65 42 H83 Q90 43 89 50 Q89 54 84 54 H68 Q62 54 61 50 Z" fill="#fbfbfa" stroke="#d9d5cd" stroke-width=".6"/>`;
    shape = `M21.9 56 H98.1 L111.5 85 L112.5 104 Q60 107.5 7.5 104 L8.5 85 Z`;
    const xl = (y) => 21.9 + (8.5 - 21.9) * (y - 56) / 29, xr = (y) => 98.1 + (111.5 - 98.1) * (y - 56) / 29;
    below += `<path d="${shape}" fill="url(#${front})"/><path d="M21.9 56 H98.1 L111.5 85 H8.5 Z" fill="url(#${top})"/>`;
    cuff = `<path d="M21.9 56 H98.1 L100.6 61.5 H19.4 Z" fill="${cvTone(col, .38)}"/><path d="M19.4 61.5 H100.6" stroke="${cvTone(col, -.3)}" stroke-width=".9"/>`;
    channels = [68, 76.5].map((y) => `<path d="M${F(xl(y))} ${y} H${F(xr(y))}" stroke="${cvTone(col, -.3)}" stroke-width=".7" opacity=".75"/>`).join("")
      + `<path d="M8.5 85 H111.5" stroke="${cvTone(col, .36)}" stroke-width="1"/><path d="M8.5 85.8 H111.5" stroke="${cvTone(col, -.4)}" stroke-width=".6"/>`
      + [94, 100].map((y) => `<path d="M8 ${y} Q60 ${y + 1.6} 112 ${y}" fill="none" stroke="${cvTone(col, -.42)}" stroke-width=".7" opacity=".75"/>`).join("");
    wires = [[61.5, 68, xl(61.5), xr(61.5), xl(68), xr(68), 14], [68, 76.5, xl(68), xr(68), xl(76.5), xr(76.5), 16], [76.5, 85, xl(76.5), xr(76.5), xl(85), xr(85), 18], [86, 94, 8.5, 111.5, 8, 112, 18], [94, 100, 8, 112, 8, 112, 18]];
    ctrl = c.dual ? [[1, 99, [8.3, 89], -1], [105, 99, [111.7, 89], 1]] : [[105, 99, [111.7, 89], 1]];
    rise = c.dual ? [[30, 60], [44, 60], [76, 60], [90, 60]] : [[38, 60], [60, 60], [82, 60]];
  }
  // Each side's glow and wires, clipped to its half on a double bed.
  const cl = ntId();
  defs += `<clipPath id="${cl}"><path d="${shape}"/></clipPath>`;
  const halves = zones.length > 1 ? [[0, 0, seamX, 130], [seamX, 0, 120 - seamX, 130]] : [[0, 0, 120, 130]];
  let heat = "";
  zones.forEach((z, i) => {
    const hc = ntId(), gl = glowOf(i), [hx, hy, hw, hh] = halves[i];
    defs += `<clipPath id="${hc}"><rect x="${hx}" y="${hy}" width="${hw}" height="${hh}"/></clipPath>`;
    if (!live || !z.on) return;
    const f = Math.max(.15, Math.min(1, z.frac || .6));
    const pulse = z.heat ? `<animate attributeName="opacity" values="${F(.55 * f + .2)};${F(.9 * f + .1)};${F(.55 * f + .2)}" dur="2.4s" repeatCount="indefinite"/>` : "";
    defs += `<radialGradient id="${gl}" cx=".5" cy=".55" r=".65"><stop offset="0" stop-color="#ff7043" stop-opacity="${F(.55 * f)}"/><stop offset="1" stop-color="#ff7043" stop-opacity="0"/></radialGradient>`;
    heat += `<g clip-path="url(#${hc})"><path d="${shape}" fill="url(#${gl})" opacity="${z.heat ? 1 : .6}"/>`
      + `<g fill="none" stroke="${z.heat ? "#ff6d3a" : "#e8875a"}" stroke-width=".65" stroke-linejoin="round" opacity="${F(z.heat ? .55 * f + .2 : .35 * f + .15)}">${pulse}${wires.map((w) => `<path d="${zig(...w)}"/>`).join("")}</g></g>`;
  });
  const seam = zones.length > 1 ? `<path d="M60 56 V85 L60 106" stroke="${cvTone(col, -.45)}" stroke-width="1" stroke-dasharray="2 1.4"/>` : "";
  // Warm air going up while it heats.
  const hot = live && zones.some((z) => z.on && z.heat);
  const air = hot ? rise.filter((p, i) => {
    if (zones.length < 2) return true;
    return zones[p[0] < seamX ? 0 : 1].heat;
  }).map(([x, y], i) => `<path d="M${x} ${y} q-3 -5 0 -10 t0 -10" fill="none" stroke="#ff8a65" stroke-width="1.5" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.75;0" dur="2.8s" begin="${F(i * .7)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 4;0 -6" dur="2.8s" begin="${F(i * .7)}s" repeatCount="indefinite"/></path>`).join("") : "";
  // The hand controller: white, its screen lit with the level while on.
  const remote = ctrl.map(([x, y, [cx, cy], s], i) => {
    const z = zones[Math.min(i, zones.length - 1)] || {};
    const lit = live && z.on;
    // The cord leaves a plug on the blanket's side edge and hangs outside it.
    const cord = `M${cx} ${cy} C${F(cx + 6.5 * s)} ${cy} ${F(x + 7 + 6.5 * s)} ${F(y - 5)} ${x + 7} ${y}`;
    return `<path d="${cord}" fill="none" stroke="#90a4ae" stroke-width="1.9" stroke-linecap="round"/><path d="${cord}" fill="none" stroke="#eceff1" stroke-width="1.1" stroke-linecap="round"/>
<rect x="${F(cx - 1.6)}" y="${F(cy - 2.2)}" width="3.2" height="4.4" rx=".8" fill="#546e7a"/>
<rect x="${x}" y="${y}" width="14" height="23" rx="3.4" fill="#f5f6f7" stroke="#b0bec5" stroke-width=".6"/>
<rect x="${x + 2}" y="${y + 3}" width="10" height="7.6" rx="1.2" fill="${lit ? "#ffb74d" : "#37474f"}"/>
${lit && z.text ? `<text x="${x + 7}" y="${y + 9.1}" font-size="5.8" font-weight="bold" text-anchor="middle" fill="#3e2723" font-family="sans-serif">${esc(z.text)}</text>` : ""}
<circle cx="${x + 4.2}" cy="${y + 15.2}" r="2.1" fill="#dfe4e7"/><path d="M${x + 3.1} ${y + 15.2} H${x + 5.3}" stroke="#607d8b" stroke-width=".7"/>
<circle cx="${x + 9.8}" cy="${y + 15.2}" r="2.1" fill="#dfe4e7"/><path d="M${x + 8.7} ${y + 15.2} H${x + 10.9} M${x + 9.8} ${y + 14.1} V${y + 16.3}" stroke="#607d8b" stroke-width=".7"/>
<circle cx="${x + 7}" cy="${y + 20}" r=".9" fill="${lit ? (z.heat ? "#ff5722" : "#ffa726") : "#90a4ae"}"/>`;
  }).join("");
  return `<defs>${defs}</defs>${below}<g clip-path="url(#${cl})">${channels}${heat}</g>${cuff}${seam}${air}${remote}`;
}
const NT_DRAW = { spk_turntable: ntSpkTurntable, spk_hifi: ntSpkHifi, spk_dab_radio: ntSpkDab, spk_clock_radio: ntSpkClockRadio, spk_cd_player: ntSpkCd, spk_cassette_deck: ntSpkCassette, str_bluray: strBluray, str_dvd: strDvd, str_vhs: strVhs, cov_projector_screen: ntCovScreen, cov_tv_lift: ntCovTvLift, con_racing_sim: conRacingSim, blanket: ntBlanket, gas: ntGasCylinder, bbq: ntBbq, tool_compressor: ntToolCompressor, tool_drill_press: ntToolDrillPress, tool_table_saw: ntToolTableSaw, tool_miter_saw: ntToolMiterSaw, tool_cnc: ntToolCnc, tool_lathe: ntToolLathe, tool_router_table: ntToolRouterTable, tool_dust_extractor: ntToolDustExtractor, tool_sandblaster: ntToolSandblaster, tool_planer: ntToolPlaner, tool_band_saw: ntToolBandSaw, tool_scroll_saw: ntToolScrollSaw, tool_bench_grinder: ntToolBenchGrinder, tool_belt_grinder: ntToolBeltGrinder, tool_press: ntToolPress, tool_welder: ntToolWelder, tool_plasma_cutter: ntToolPlasma, tool_battery_charger: ntToolBatteryCharger, steamer: ntSteamer, canister: ntCanister, spk_jukebox: (c) => ntJukebox({ on: c.st !== "off" && c.st !== undefined, playing: c.st === "playing" }), wd_under_sink: ntWdUnderSink, wd_column: ntWdColumn, con_pincab: (c) => arcPincab({ ...c, playing: c.st === "playing" }), con_arcade_bartop: (c) => arcBartop({ ...c, playing: c.st === "playing" }), con_arcade_upright: (c) => arcUpright({ ...c, playing: c.st === "playing" }), strip_shelly: ntStripShelly, strip_classic: ntStripClassic, strip_plug: ntStripPlug, gas_fireplace: ntGasFireplace, fp_tm31: ntFoodTm31, fp_tm6: ntFoodTm6, ft_creami: (c) => ftDraw(c, () => ftCreamiClassic(false)), ft_creami_bar: (c) => ftDraw(c, () => ftCreamiClassic(true)), ft_creami_deluxe: (c) => ftDraw(c, ftCreamiDeluxe), ft_creami_xl: (c) => ftDraw(c, ftCreamiXL), ft_creami_swirl: (c) => ftDraw(c, () => ftCreamiSwirl(false)), ft_creami_scoop_swirl: (c) => ftDraw(c, () => ftCreamiSwirl(true)), ft_slushi: (c) => ftDraw(c, ftSlushi), ft_slushi_duo: (c) => ftDraw(c, ftSlushiDuo), rack_box: ntRackBox, rack_accordion: ntRackAccordion, rack_frame: ntRackFrame, vlv_aqara: ntValveAqara, vlv_tuya: ntValveTuya,  fb_plus: ntFingerbot, fb_switchbot: ntFingerbot, fb_classic: ntFingerbot, ths_co2_eink: ntCo2Eink, ths_switchbot_co2: (c) => ntSbPro(c, true), ths_switchbot_pro: (c) => ntSbPro(c, false), ths_switchbot_meter: (c) => ntSbMeter(c, false), ths_switchbot_plus: (c) => ntSbMeter(c, true), ths_switchbot_outdoor: ntSbOutdoor, ths_co2_box: ntCo2Box, ths_co2_netatmo: (c) => ntCo2Netatmo(c, false), ths_co2_netatmo_module: (c) => ntCo2Netatmo(c, true), cov_shutter: ntCovShutter, cov_blind: ntCovBlind, cov_venetian: (c) => ntCovVenetian(c, false), cov_raffstore: (c) => ntCovVenetian(c, true), cov_pergola: ntCovPergola, cov_awning: ntCovAwning, cov_curtain: ntCovCurtain, pellet_grill: ntPelletGrill, ths_disc: ntThsDisc, ths_square: ntThsSquare, ths_cushion: ntThsCushion, ths_stick: ntThsStick, ths_lcd_stand: ntThsLcdStand, ths_lcd_probe: ntThsLcdProbe, ths_lcd_round: ntThsLcdRound, dryer: ntFilamentDryer, humidifier: ntHumidifier, circulator: ntCirculator, irr_sprinkler: ntIrrSprinkler, irr_tap: ntIrrTap, irr_drip: ntIrrDrip, irr_flowers: ntIrrFlowers, lit_globe: ntLitterGlobe, lit_box: ntLitterBox, det_smoke: ntDetSmoke, det_co: ntDetCo, det_leak: ntDetLeak, det_door: ntDetDoor, det_vibration: ntDetVibration, det_glass: ntDetGlass, spk_smart: ntSpkSmart, spk_homepod_mini: ntSpkMini, spk_sonos_one: ntSpkOne, spk_bookshelf: ntSpkShelf, spk_sonos_move: ntSpkMove, spk_soundbar: ntSpkBar, spk_echo_dot: ntSpkDot, spk_echo_dot_max: ntSpkDotMax, spk_nest_mini: ntSpkNest, spk_sonos_era100: ntSpkEra100, spk_sonos_era300: ntSpkEra300, spk_bose_wave: ntSpkWave, spk_bose_500: ntSpkBose500, spk_bose_soundlink: ntSpkFlex, spk_bose_soundbar: ntSpkBoseBar, spk_sonos_five: ntSpkFive, spk_sonos_play: ntSpkPlay, spk_sonos_roam: ntSpkRoam, spk_sonos_ray: ntSpkRay, spk_sonos_amp: ntSpkAmp, spk_sonos_port: ntSpkPort, spk_bose_ultra: ntSpkBoseUltra, spk_bose_portable: ntSpkBosePortable, spk_bose_amp: ntSpkBoseAmp, spk_focal_bird: ntSpkFocalBird, spk_focal_od6: ntSpkFocalOd6, spk_denon_avr: ntSpkDenon, spk_avr: ntSpkAvr, spk_wiim_amp: ntSpkWiim, spk_smart_clock: ntSpkClock, str_apple_tv: (c) => strZoom(strAppleTv(c), 54, 1.45), str_fire_tv_cube: strFireCube, str_fire_tv_stick: (c) => strStick(c, true), str_google_tv_streamer: strGoogleStreamer, str_chromecast: strChromecast, str_shield: strShield, str_shield_pro: strShieldPro, str_roku: strRoku, str_mi_box: strMiBox, str_freebox: strFreebox, str_decoder: strDecoder, str_box: strBox, str_stick: (c) => strStick(c, false), con_ps1: conPs1, con_ps2: conPs2, con_ps3: conPs3, con_ps4: (c) => conPs4(c, false), con_ps4_pro: (c) => conPs4(c, true), con_ps5: conPs5, con_xbox: conXbox, con_xbox_360: conX360, con_xbox_one: conXone, con_xbox_series_x: conXsx, con_xbox_series_s: conXss, con_switch: (c) => conSwitch(c, false), con_switch_2: (c) => conSwitch(c, true), con_switch_lite: conSwitchLite, con_ps_vita: conVita, con_nes: conNes, con_snes: conSnes, con_n64: conN64, con_gamecube: conGamecube, con_wii: conWii, con_megadrive: conMegadrive, tank: ntTank, fws: ntFresh, solth: ntSolarThermal, wood: ntWoodStove, mob_scooter: mobScooter, mob_offroad: mobOffroad, mob_ebike: mobEbike, mob_gyropode: mobGyropode, mob_motorcycle: mobMotorcycle, mob_charger: mobBatCharger, meter_clamp: ntMeterClamp, meter_box: ntMeterBox, meter_dome: ntMeterDome, meter_gas: ntGas, meter_water: ntWater, booster: ntBooster, sump: ntSump, pool: ntPoolRobot, floor: ntFloor, spa: ntSpa, sauna: ntSauna, aquarium: ntAquarium, linky: ntLinky, tree: ntTree };
// The card's colour on a drawing made after a real product: its shell, the
// greys, blacks and whites it is drawn in, takes the colour, lightest to
// darkest as before; what has a colour of its own (a screen's glow, a
// flame, water, a logo) keeps it, and so does a black shadow. A colour
// written in capitals is kept too: a screen's glass, which no shell colour
// should light up.
const NT_TINTS = { white: [.66, 1, 0, 0], grey: [.34, .86, 0, 0], black: [.07, .42, 0, 0], red: [.12, .58, 356, .58] };
function ntHsl(hex) {
  const h = hex.length === 4 ? hex.replace(/[0-9a-f]/g, (x) => x + x) : hex;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  return { l, s: d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1)) };
}
// What a tint leaves alone: a part wrapped by ntKeep (an app's tile, a
// display, a tyre).
const ntKeep = (s) => `<!--k-->${s}<!--/k-->`;
// The drawings a tint applies to: appliances, not the scenes around them
// (a sump's pit, a floor, a garden, a pool, a roof).
const NT_TINTED = /^(strip_|con_(?!arcade|pincab|racing)|str_|spk_(?!jukebox)|lit_|det_|mob_|irr_tap$|dryer$|humidifier$|fws$|wood$|booster$|circulator$|pellet_grill$|wd_column$)/;
function ntTint(svg, tint) {
  const T = NT_TINTS[tint];
  if (!T) return svg;
  if (svg.includes("<!--k-->")) return svg.split(/(<!--k-->[\s\S]*?<!--\/k-->)/).map((part) => (part.startsWith("<!--k-->") ? part : ntTintRaw(part, svg, T))).join("");
  return ntTintRaw(svg, svg, T);
}
function ntTintRaw(part, svg, T) {
  const RE = /#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-zA-Z])/g;
  const shell = (x) => { const c = ntHsl(x); return c.s <= .16 && c.l >= .05 ? c : null; };
  const free = svg.replace(/<!--k-->[\s\S]*?<!--\/k-->/g, "");
  const ls = (free.match(RE) || []).map(shell).filter(Boolean).map((c) => c.l);
  if (!ls.length) return part;
  const lo = Math.min(...ls), hi = Math.max(...ls), span = hi - lo || 1;
  return part.replace(RE, (x) => {
    const c = shell(x);
    if (!c) return x;
    const l = T[0] + (hi === lo ? .5 : (c.l - lo) / span) * (T[1] - T[0]);
    return `hsl(${T[2]} ${Math.round(T[3] * 100)}% ${Math.round(l * 1000) / 10}%)`;
  });
}
// Winter (dosing-tank-card #3): flakes falling slowly over a drawing, snow
// lying on what it covers, a cover over a spa, a pool or a grill.
function ntFlakes(n = 12) {
  // In a group of their own, so winter_snowfall: false can leave them out.
  return `<g class="nt-fl">${ntFlakesOnly(n)}</g>`;
}
function ntFlakesOnly(n) {
  return Array.from({ length: n }, (_, i) => {
    const x = 4 + ((i * 37) % 112), r = (.7 + (i % 3) * .3).toFixed(1), d = (3.6 + (i % 5) * .6).toFixed(1), b = (-((i * .83) % 4)).toFixed(2);
    return `<circle cx="${x}" cy="-8" r="${r}" fill="#e3f1fa" stroke="#8fb8d2" stroke-width=".35"><animateTransform attributeName="transform" type="translate" values="0 0;5 130" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;.2" keyTimes="0;.1;.8;1" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
  }).join("");
}
// A lump of snow along a top edge, from x0 to x1 at y, puffing up by h.
const ntSnowCap = (x0, x1, y, h = 3) => {
  const n = Math.max(2, Math.round((x1 - x0) / 12)), w = (x1 - x0) / n;
  let d = `M${x0} ${y + 1}`;
  for (let i = 0; i < n; i++) d += ` Q${(x0 + w * (i + .5)).toFixed(1)} ${(y - h * (.8 + (i % 2) * .4)).toFixed(1)} ${(x0 + w * (i + 1)).toFixed(1)} ${y + .4}`;
  return `<path d="${d} L${x1} ${y + 1.6} Q${(x0 + x1) / 2} ${y + 3.2} ${x0} ${y + 1.6} Z" fill="#f7fbfd" stroke="#d6e6ef" stroke-width=".4"/>`;
};
// A grill under its cover: the fabric draped down to the ground, its folds,
// its drawstring, the feet or wheels showing, snow on top.
function ntGrillCover(layout) {
  const [W, H] = { timberline: [96, 76], drum: [94, 64], cart: [86, 72], vertical: [56, 94] }[layout] || [90, 70];
  const x0 = 60 - W / 2, x1 = 60 + W / 2, y1 = 102, y0 = y1 - H, g = ntId();
  const top = layout === "drum" ? `Q${x0} ${y0 - 6} 60 ${y0 - 8} Q${x1} ${y0 - 6} ${x1} ${y0 + 10}` : `Q${x0} ${y0} ${x0 + 8} ${y0} H${x1 - 8} Q${x1} ${y0} ${x1} ${y0 + 8}`;
  const folds = [.22, .41, .63, .82].map((k, i) => `<path d="M${(x0 + W * k).toFixed(1)} ${y0 + 6 + (i % 2) * 4} Q${(x0 + W * k + (i % 2 ? 3 : -3)).toFixed(1)} ${y0 + H * .55} ${(x0 + W * k + (i % 2 ? -1 : 1)).toFixed(1)} ${y1 - 3}" stroke="rgba(0,0,0,.28)" stroke-width="1.1" fill="none"/>`).join("");
  return `<defs>${ntV(g, "#4a5158", "#23272b")}</defs>
<ellipse cx="60" cy="${y1 + 4}" rx="${W / 2 + 6}" ry="3.4" fill="#000" opacity=".18"/>
<rect x="${x0 + 6}" y="${y1 - 2}" width="4" height="7" rx="1" fill="#2b3035"/><rect x="${x1 - 10}" y="${y1 - 2}" width="4" height="7" rx="1" fill="#2b3035"/>
<path d="M${x0 + 2} ${y1} L${x0} ${y0 + 10} ${top} L${x1 - 2} ${y1} Q60 ${y1 + 3} ${x0 + 2} ${y1} Z" fill="url(#${g})" stroke="#1b1e21" stroke-width=".8"/>
${folds}
<path d="M${x0 + 2} ${y1 - 3} Q60 ${y1} ${x1 - 2} ${y1 - 3}" stroke="#15181a" stroke-width="1.4" fill="none"/>
<rect x="${60 - 9}" y="${y0 + H * .3}" width="18" height="7" rx="1.4" fill="#5b636b" stroke="#2b3035" stroke-width=".5"/>
${ntSnowCap(x0 + 3, x1 - 3, layout === "drum" ? y0 - 5 : y0 + 1, 3.6)}`;
}
// A spa under its insulated cover, folded down the middle, snow on it.
function ntSpaCover() {
  const P = (u, v) => [30 + 80 * u - 22 * v, 40 + 22 * v], pt = (u, v, dy = 0) => { const [x, y] = P(u, v); return `${x.toFixed(1)} ${(y + dy).toFixed(1)}`; };
  return `<path d="M${pt(-.03, -.04, -4)} L${pt(1.03, -.04, -4)} L${pt(1.03, 1.05, -4)} L${pt(-.03, 1.05, -4)} Z" fill="#6d7680" stroke="#454c53" stroke-width=".7"/>
<path d="M${pt(-.03, 1.05, -4)} L${pt(1.03, 1.05, -4)} L${pt(1.03, 1.05, 1)} L${pt(-.03, 1.05, 1)} Z" fill="#4f575f"/>
<path d="M${pt(.5, -.04, -4)} L${pt(.5, 1.05, -4)}" stroke="#454c53" stroke-width="1"/>
<path d="M${pt(.02, .05, -4.6)} L${pt(.98, .05, -4.6)} L${pt(.98, .95, -4.6)} L${pt(.02, .95, -4.6)} Z" fill="#f7fbfd" stroke="#d6e6ef" stroke-width=".4" opacity=".92"/>
<path d="M${pt(.12, 1.05, 1.2)} L${pt(.12, 1.05, 4)} M${pt(.88, 1.05, 1.2)} L${pt(.88, 1.05, 4)}" stroke="#2b3035" stroke-width="1.2"/>`;
}
function ntWinter(d, body) {
  if (/^pellet_grill/.test(d.kind)) return ntGrillCover(d.layout) + ntFlakes();
  if (d.kind === "spa") return body + ntSpaCover() + ntFlakes();
  const snow = "#f4f9fc", edge = 'stroke="#d6e6ef" stroke-width=".5"';
  // The garden: the timer taken in and the tap drained, snow on the ground,
  // the lawn and the beds.
  if (d.kind === "irr_tap") return body + `<ellipse cx="56" cy="101" rx="46" ry="7" fill="${snow}" ${edge}/><ellipse cx="40" cy="99.4" rx="14" ry="3" fill="#ffffff" opacity=".8"/>` + ntFlakes();
  // Snow over the whole lawn, rim included, in soft drifts.
  const drifts = (cx, cy, rx, ry) => [[-.55, -.15, .22], [-.15, .25, .26], [.3, -.2, .2], [.55, .2, .18]]
    .map(([u, v, k]) => `<ellipse cx="${(cx + u * rx).toFixed(1)}" cy="${(cy + v * ry).toFixed(1)}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k * .9).toFixed(1)}" fill="#ffffff" opacity=".85"/>`).join("");
  if (d.kind === "irr_sprinkler") return body + `<ellipse cx="60" cy="104.6" rx="59.4" ry="18.8" fill="${snow}" ${edge}/><path d="M1 105 V108 A59 18.6 0 0 0 119 108 V105 A59 18.6 0 0 1 1 105 Z" fill="#e3eef5"/>${drifts(60, 103, 58, 18)}<ellipse cx="60" cy="103.4" rx="5" ry="1.5" fill="#37424c" opacity=".7"/>` + ntFlakes(16);
  if (d.kind === "irr_flowers") return body.replace(/<!--wf-->[\s\S]*?<!--\/wf-->/, "") + `<ellipse cx="58" cy="95.4" rx="54.4" ry="18.4" fill="${snow}" ${edge}/>${drifts(58, 95, 54, 18)}` + body.match(/<!--wf-->([\s\S]*?)<!--\/wf-->/)[1] + ntFlakes(16);
  if (d.kind === "irr_drip") return body + `<path d="M9 72.6 L89 72.6 L106 36 L27 36 Z" fill="${snow}" ${edge} opacity=".88"/>${ntSnowCap(6, 92, 73, 2.4)}` + ntFlakes();
  return body + ntFlakes();
}
function ntSvg(d) {
  ntN = 0;
  const draw = NT_DRAW[d && d.kind] || ntLinky;
  if (d && d.photo) return `<svg class="nt-svg" viewBox="0 -10 120 135">${ntPhoto(d)}</svg>`;
  const body = d && d.winter ? ntWinter(d, draw(d)) : draw(d || {});
  // A speaker sold in the colour asked is drawn in it, and not tinted.
  let tint = d && d.tint && NT_TINTED.test(d.kind || "") ? d.tint : "";
  if (tint && /^spk_/.test(d.kind) && d.color) {
    const n = ntN;
    ntN = 0;
    const plain = draw({ ...d, color: "" });
    ntN = 0;
    if (plain !== draw(d)) tint = "";
    ntN = n;
  }
  return `<svg class="nt-svg" viewBox="0 -10 120 135">${tint ? ntTint(body, tint) : body}</svg>`;
}
function ntHtml(cls, d) {
  const flags = ["nt", `nt-k-${(d && d.kind) || "none"}`, d && /^(irr|lit|det|spk)_/.test(d.kind) ? "nt-c7" : "", d && d.on ? "nt-on" : "", d && d.unav ? "nt-unav" : "", d && d.photo ? "nt-photo" : "", d && d.vertical ? "nt-up" : ""].filter(Boolean).join(" ");
  return `
        <div class="machine ${cls} ${flags}">${ntSvg(d)}</div>`;
}

// The new drawings' motion: nothing moves until the machine runs (nt-on),
// except a meter's LED and an alarm's beacon. Each part's stagger is its --d0.
const NT_CSS = `
        .cv-up{animation:cv-up .9s linear infinite}.cv-down{animation:cv-down .9s linear infinite}
        @keyframes cv-up{from{transform:translateY(0)}to{transform:translateY(calc(-1 * var(--cv-step, 4.2px)))}}
        @keyframes cv-down{from{transform:translateY(0)}to{transform:translateY(var(--cv-step, 4.2px))}}
        .cv-arrow{animation:cv-blink 1s ease-in-out infinite}@keyframes cv-blink{0%,100%{opacity:.35}50%{opacity:1}}
        .cv-sway{animation:cv-sway 1.8s ease-in-out infinite;transform-origin:60px 14px}@keyframes cv-sway{0%,100%{transform:skewX(0)}50%{transform:skewX(.6deg)}}
        .co2-pulse{animation:co2-pulse 1.6s ease-in-out infinite}@keyframes co2-pulse{0%,100%{opacity:.45}50%{opacity:1}}
        .fb-tap{animation:fb-tap 1.4s ease-in-out infinite}@keyframes fb-tap{0%,12%,100%{transform:rotate(0deg)}34%,56%{transform:rotate(44deg)}}
        .fb-hit{animation:fb-hit 1.4s ease-in-out infinite}@keyframes fb-hit{0%,30%,62%,100%{opacity:0}36%,54%{opacity:.1}}
        .fb-blink{animation:fb-blink 1s steps(2) infinite}@keyframes fb-blink{50%{opacity:.15}}
        .fb-bolt{animation:fb-bolt 1.6s ease-in-out infinite}@keyframes fb-bolt{0%,100%{opacity:.4}50%{opacity:1}}
        svg.nt-svg{position:absolute;left:0;top:0;width:96px;height:108px;overflow:visible}
        .machine.nt-up,.nt-up svg.nt-svg{width:220px;height:248px}
        .ntfd-h{fill:none;stroke:#ff6d00;stroke-width:1.8;stroke-linecap:round;opacity:0;animation:ntfd-heat 2.4s ease-in-out infinite;animation-delay:calc(var(--d0,0s) + var(--anim-offset,0s))}
        @keyframes ntfd-heat{0%{opacity:0;transform:translateY(4px)}40%{opacity:1}100%{opacity:0;transform:translateY(-7px)}}
        .nt-on .ntfd-roll{animation:ntfd-roll 2.4s linear infinite;animation-delay:var(--anim-offset,0s)}
        @keyframes ntfd-roll{to{transform:translateY(76px)}}
        .nt-on .ntg-smoke{transform-box:fill-box;transform-origin:center bottom;animation:ntg-smoke 4s ease-out infinite;animation-delay:calc(var(--d0,0s) + var(--anim-offset,0s))}
        .nt-on .ntg-dense{animation-duration:2s}
        @keyframes ntg-smoke{0%{transform:translate(0,4px) scale(.7);opacity:0}25%{opacity:.75}100%{transform:translate(4px,-14px) scale(1.6);opacity:0}}
        .machine.nt:not(.nt-on) .nt-run{display:none}
        .nt-on .ntw-travel{animation:ntw-travel 3.6s ease-in-out infinite}@keyframes ntw-travel{0%,100%{transform:translateX(-12px)}50%{transform:translateX(12px)}}
        .nt-on .ntw-roll{animation:ntw-roll .3s linear infinite}@keyframes ntw-roll{to{transform:translateY(5px)}}
        .nt-on .ntw-down{animation:ntw-down 2.6s ease-in-out infinite}@keyframes ntw-down{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}
        .nt-on .ntw-sweep{transform-box:view-box;animation:ntw-sweep 4.8s ease-in-out infinite}@keyframes ntw-sweep{0%{transform:rotate(-120deg)}100%{transform:rotate(90deg)}}
        .machine.nt-unav{opacity:.45;filter:grayscale(1)}
        .ntd1{--d0:.3s}.ntd2{--d0:.7s}.ntd3{--d0:1.1s}.ntd4{--d0:1.5s}.ntd5{--d0:1.9s}.ntd6{--d0:2.3s}
        .nt-on .nta-spin{transform-box:fill-box;transform-origin:center;animation:nt-spin .6s linear infinite}
        .nt-on .nta-spin-slow{transform-box:fill-box;transform-origin:center;animation:nt-spin 4s linear infinite}
        .nt-on .nta-flow{animation:nt-flow .8s linear infinite}
        .nt-on .nta-flow-fast{animation:nt-flow .4s linear infinite}
        .nt-on .nta-rise{transform-box:fill-box;animation:nt-rise 2.4s ease-in infinite}
        .nt-on .nta-steam{transform-box:fill-box;transform-origin:center bottom;animation:nt-steam 2.8s ease-out infinite}
        .nt-on .nta-fall{transform-box:fill-box;animation:nt-fall 2.6s ease-in infinite}
        .nt-k-sump .nta-fall{transform-box:fill-box;animation:nt-fall 2.6s ease-in infinite}
        .nt-on .nta-twinkle{animation:nt-twinkle 1.3s ease-in-out infinite}
        .nt-on .nta-frost{transform-box:fill-box;transform-origin:center;animation:nt-frost 2.4s ease-in-out infinite}
        .nt-on .nta-shimmer{animation:nt-shimmer 3s ease-in-out infinite}
        .nta-glow{animation:nt-glow 1.8s ease-in-out infinite}
        .nt-on .nta-warm{animation:nt-warm 2.6s ease-in-out infinite}
        .nt-on .nta-pop{transform-box:fill-box;transform-origin:center;animation:nt-pop 1.6s ease-out infinite}
        .nt-on .nta-sway{transform-box:fill-box;transform-origin:center bottom;animation:nt-sway 3.2s ease-in-out infinite}
        .nt-on .nta-vib{animation:nt-vib .12s linear infinite}
        .nt-on .nta-heat{transform-box:fill-box;animation:nt-heat 2.2s ease-out infinite}
        .nt-on .nta-bob{animation:nt-bob 1.2s ease-in-out infinite}
        .nt-on .nta-swim{transform-box:fill-box;transform-origin:center;animation:nt-swim 8s ease-in-out infinite}
        .nt-on .nta-swimB{transform-box:fill-box;transform-origin:center;animation:nt-swimB 6.5s ease-in-out infinite}
        .nt-on .nta-rays{animation:nt-rays 4s ease-in-out infinite}
        .nta-caust{opacity:.35}
        .nt-on .nta-caust{opacity:0;animation:nt-shimmer 3s ease-in-out infinite}
        .nta-blink{animation:nt-blink 2.4s linear infinite}
        .nt-on .nta-feed{animation:nt-feed .625s linear infinite}.nt-on .nta-feedslow{animation:nt-feed 1.9s linear infinite}
        .nt-on .nta-led,.nt-on .nta-next{animation:nt-glow 1.25s ease-in-out infinite}
        .nt-on .nta-bar1{animation:nt-bar1 5s steps(1) infinite}.nt-on .nta-bar2{animation:nt-bar2 5s steps(1) infinite}
        .nt-on .nta-bar3{animation:nt-bar3 5s steps(1) infinite}.nt-on .nta-bar4{animation:nt-bar4 5s steps(1) infinite}
        @keyframes nt-feed{to{stroke-dashoffset:12}}
        @keyframes nt-bar1{0%{opacity:.15}12%,100%{opacity:1}}
        @keyframes nt-bar2{0%{opacity:.15}30%,100%{opacity:1}}
        @keyframes nt-bar3{0%{opacity:.15}48%,100%{opacity:1}}
        @keyframes nt-bar4{0%{opacity:.15}66%,100%{opacity:1}}
        .nta-blinkfast{animation:nt-blinkfast .45s linear infinite}
        .vlv-drip{transform-box:fill-box;animation:vlv-drip 1.4s ease-in infinite}.vlv-drip.ntd2{animation-delay:.7s}
        @keyframes vlv-drip{0%{transform:translateY(0) scale(.4);opacity:0}15%{transform:translateY(0) scale(1);opacity:1}85%{transform:translateY(8px);opacity:1}100%{transform:translateY(9px);opacity:0}}
        .vlv-splash{transform-box:fill-box;transform-origin:center;animation:vlv-splash 1.4s ease-out infinite;opacity:0}
        @keyframes vlv-splash{0%,80%{transform:scale(.3);opacity:0}86%{opacity:.9}100%{transform:scale(1.6);opacity:0}}
        .nt-on .vlv-arrows{animation:vlv-arrows 1.2s linear infinite}
        @keyframes vlv-arrows{to{transform:translateX(12px)}}
        .vlv-to-open{animation:vlv-open 2.8s ease-in-out infinite}.vlv-to-close{animation:vlv-close 2.8s ease-in-out infinite}
        @keyframes vlv-open{0%,15%{transform:rotate(90deg)}75%,100%{transform:rotate(0deg)}}
        @keyframes vlv-close{0%,15%{transform:rotate(0deg)}75%,100%{transform:rotate(90deg)}}
        .nta-rain{transform-box:fill-box;animation:nt-fall 1.4s ease-in infinite}
        .nta-rdrop{animation:nt-rdrop .6s linear infinite}.nta-rsplash{transform-box:fill-box;transform-origin:center;opacity:0;animation:nt-rsplash .6s ease-out infinite}
        @keyframes nt-rdrop{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(-16px,80px);opacity:1}}
        @keyframes nt-rsplash{0%,80%{transform:scale(.2);opacity:0}85%{opacity:1}100%{transform:scale(1.3);opacity:0}}
        .nt-on .nta-smoke{transform-box:fill-box;transform-origin:center;animation:nt-smoke 4.2s ease-out infinite}
        .nt-on .nta-spreadL{transform-box:fill-box;transform-origin:center;animation:nt-spreadL 4.2s ease-out infinite}
        .nt-on .nta-spreadR{transform-box:fill-box;transform-origin:center;animation:nt-spreadR 4.2s ease-out infinite}
        .nt-on .nta-drip{animation:nt-drip 1.5s ease-in infinite}
        .nt-on .nta-splash{transform-box:fill-box;transform-origin:center;animation:nt-splash 1.5s ease-out infinite}
        .nt-on .nta-lrcycle{transform-box:view-box;transform-origin:60px 38px;animation:nt-lrcycle 7s ease-in-out infinite}
        /* The watering, litter box, detector and speaker drawings share one 7 s
           cycle, every motion fitting it a whole number of times. */
        .nt-c7 .nta-flow{animation-duration:.875s}.nt-c7 .nta-fall{animation-duration:1.75s}.nt-c7 .nta-spin-slow{animation-duration:3.5s}
        .nt-c7 .nta-smoke,.nt-c7 .nta-spreadL,.nt-c7 .nta-spreadR{animation-duration:3.5s}.nt-c7 .nta-drip,.nt-c7 .nta-splash,.nt-c7 .nta-pop,.nt-c7 .nta-glow{animation-duration:1.75s}
        .nt-c7 .nta-rise,.nt-c7 .nta-blink{animation-duration:2.333s}.nt-c7 .nta-blinkfast{animation-duration:.4375s}.nt-c7 .nta-shimmer{animation-duration:3.5s}
        .nt-on .nta-littilt{transform-box:view-box;animation:nt-littilt 7s ease-in-out infinite}
        .nt-on .nta-clump{animation:nt-clump 7s ease-in-out infinite}
        .nta-smoke,.nta-spreadL,.nta-spreadR,.nta-drip,.nta-splash{opacity:0}
        @keyframes nt-smoke{0%{transform:translateY(0) scale(.4);opacity:0}18%{opacity:.8}100%{transform:translateY(-66px) scale(2.1);opacity:0}}
        @keyframes nt-spreadL{0%{transform:translate(0,0) scale(.6);opacity:0}30%{opacity:.6}100%{transform:translate(-34px,-3px) scale(2.3);opacity:0}}
        @keyframes nt-spreadR{0%{transform:translate(0,0) scale(.6);opacity:0}30%{opacity:.6}100%{transform:translate(34px,-3px) scale(2.3);opacity:0}}
        @keyframes nt-drip{0%{transform:translateY(-52px);opacity:0}12%{opacity:1}84%{transform:translateY(0);opacity:1}86%,100%{transform:translateY(0);opacity:0}}
        @keyframes nt-splash{0%,82%{transform:scale(.2);opacity:0}86%{opacity:.95}100%{transform:scale(1.7);opacity:0}}
        @keyframes nt-lrcycle{0%,6%{transform:rotate(0)}42%,54%{transform:rotate(-240deg)}80%,86%{transform:rotate(20deg)}96%,100%{transform:rotate(0)}}
        @keyframes nt-littilt{0%,6%{transform:rotate(0)}24%{transform:rotate(-14deg)}42%,54%{transform:rotate(-8deg)}68%{transform:rotate(6deg)}80%,84%{transform:rotate(10deg)}92%{transform:rotate(-3deg)}100%{transform:rotate(0)}}
        @keyframes nt-clump{0%,18%{opacity:1;transform:translate(0,0)}34%{opacity:1;transform:translate(-10px,3px)}44%{opacity:0;transform:translate(-14px,6px)}97%{opacity:0;transform:translate(0,0)}100%{opacity:1}}
        .nta-beacon{animation:nt-glow .7s ease-in-out infinite}
        .nt-on .nta-sweepL,.nt-on .nta-sweepR{transform-box:view-box;animation:nt-sweepL 4.6s ease-in-out infinite}.nt-on .nta-sweepR{animation-name:nt-sweepR}
        @keyframes nt-sweepL{0%,100%{transform:rotate(-32deg)}50%{transform:rotate(0deg)}}
        @keyframes nt-sweepR{0%,100%{transform:rotate(32deg)}50%{transform:rotate(0deg)}}
        .nt-on .nta-flick{transform-box:fill-box;transform-origin:center bottom;animation:nt-flick .7s ease-in-out infinite alternate}
        .nt-on .nta-flick.ntd3{animation-duration:.5s}
        @keyframes nt-flick{0%{transform:scale(1,1) skewX(0)}50%{transform:scale(.94,1.08) skewX(3deg)}100%{transform:scale(1.04,.95) skewX(-3deg)}}
        @keyframes nt-spin{to{transform:rotate(360deg)}}
        @keyframes nt-flow{to{stroke-dashoffset:-24}}
        @keyframes nt-rise{0%{transform:translateY(0);opacity:0}15%{opacity:.95}100%{transform:translateY(-30px);opacity:0}}
        @keyframes nt-steam{0%{transform:translateY(0) scaleX(1);opacity:0}30%{opacity:.6}100%{transform:translateY(-20px) scaleX(1.7);opacity:0}}
        @keyframes nt-fall{0%{transform:translateY(-2px);opacity:0}35%{opacity:.85}100%{transform:translateY(12px);opacity:0}}
        @keyframes nt-twinkle{0%,100%{opacity:1}50%{opacity:.25}}
        @keyframes nt-blink{0%,70%,100%{opacity:.15}78%,92%{opacity:1}}
        .nt-on .nta-roll{animation:nt-roll 4s linear infinite}
        @keyframes nt-roll{to{transform:translateY(var(--roll,-90px))}}
        @keyframes nt-blinkfast{0%,100%{opacity:.15}45%,55%{opacity:1}}
        @keyframes nt-frost{0%,100%{opacity:0;transform:scale(.5)}50%{opacity:1;transform:scale(1)}}
        @keyframes nt-shimmer{0%,100%{opacity:0}50%{opacity:.5}}
        @keyframes nt-glow{0%,100%{opacity:.45}50%{opacity:1}}
        @keyframes nt-warm{0%,100%{opacity:.1}50%{opacity:.26}}
        @keyframes nt-pop{0%{transform:scale(.2);opacity:0}40%{opacity:.95}100%{transform:scale(1.4);opacity:0}}
        @keyframes nt-sway{0%,100%{transform:skewX(-7deg)}50%{transform:skewX(7deg)}}
        @keyframes nt-vib{0%,100%{transform:translate(0,0)}25%{transform:translate(.35px,-.2px)}75%{transform:translate(-.35px,.2px)}}
        @keyframes nt-heat{0%{transform:translateY(0);opacity:0}30%{opacity:.8}100%{transform:translateY(-14px);opacity:0}}
        @keyframes nt-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.6px)}}
        @keyframes nt-swim{0%{transform:translateX(0) scaleX(1)}46%{transform:translateX(34px) scaleX(1)}50%{transform:translateX(34px) scaleX(-1)}96%{transform:translateX(0) scaleX(-1)}100%{transform:translateX(0) scaleX(1)}}
        @keyframes nt-swimB{0%{transform:translateX(0) scaleX(-1)}46%{transform:translateX(-30px) scaleX(-1)}50%{transform:translateX(-30px) scaleX(1)}96%{transform:translateX(0) scaleX(1)}100%{transform:translateX(0) scaleX(-1)}}
        @keyframes nt-rays{0%,100%{opacity:.18}50%{opacity:.38}}
        .hu-puff{opacity:0;transform-box:fill-box;transform-origin:center;animation:hu-rise 3s ease-out infinite}
        @keyframes hu-rise{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx,0),var(--h,-26px)) scale(2)}}
        .hu-bub{opacity:0;animation:hu-up 2.7s ease-in infinite}
        @keyframes hu-up{0%{opacity:0;transform:translateY(0)}15%{opacity:.9}85%{opacity:.8}100%{opacity:0;transform:translateY(var(--h,-20px))}}
        .hu-blink{animation:hu-bl 1s steps(2,jump-none) infinite}
        @keyframes hu-bl{0%{opacity:1}100%{opacity:.25}}
        .machine.nt * { animation-delay: calc(var(--d0, 0s) + var(--anim-offset, 0s)) !important; }
        @media (prefers-reduced-motion: reduce) { .machine.nt * { animation-name: none !important; } }
`;

const NT_COLORS = { off: "var(--disabled-text-color, #9e9e9e)", idle: "var(--secondary-text-color, #727272)", run: "#1e88e5",
  heat: "#f4511e", alarm: "#e53935", lit: "#43a047", high: "#e53935", unav: "var(--disabled-text-color, #9e9e9e)" };
// How a remaining time reads on the robot's power supply: seconds, minutes or
// hours as its unit says, or a finish time.
function ntRemaining(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s) return null;
  const v = numberOrNull(s.state);
  if (v === null) {
    const at = Date.parse(s.state);
    return isFinite(at) ? Math.max(0, (at - Date.now()) / 1000) : null;
  }
  const u = String((s.attributes || {}).unit_of_measurement || "min").toLowerCase();
  return u === "s" ? v : u === "h" ? v * 3600 : v * 60;
}
// What the pellet grill integrations call their states (#101): Traeger's
// sleeping to cool_down, a thermostat's heat and off.
const GRILL_PHASES = { sleeping: "off", sleep: "off", asleep: "off", off: "off", stop: "off", idle: "ready", ready: "ready", standby: "ready", monitor: "ready", paused: "ready", done: "ready", shutdown: "shutdown", shutting_down: "shutdown", igniting: "ignite", ignite: "ignite", startup: "ignite", starting: "ignite", reignite: "ignite", prime: "ignite", preheating: "preheat", preheat: "preheat", cook_manual: "cook", cook_custom: "cook", manual_cook: "cook", custom_cook: "cook", cooking: "cook", cook: "cook", heat: "cook", heating: "cook", at_temperature: "cook", running: "cook", run: "cook", stable: "cook", hold: "cook", feed: "cook", manual: "cook", high: "cook", smoke: "cook", cook_program: "cook", recipe: "cook", cool_down: "cool", cooldown: "cool", cool: "cool", cooling: "cool", fan: "cool", fan_only: "cool", error: "error", fault: "error", offline: "unav" };
// What another integration may call them: the words above decide first.
function grillPhaseOf(word) {
  if (GRILL_PHASES[word]) return GRILL_PHASES[word];
  const rules = [[/error|fault|alarm|overheat|fail|flame.?out|no.?flame/, "error"], [/disconnect|offline|not.?connected/, "unav"], [/shut/, "shutdown"], [/cool/, "cool"],
    [/pre.?heat|heating.?up|warming.?up/, "preheat"], [/ignit|start|prime/, "ignite"], [/sleep|stop|(^|_)off($|_)/, "off"], [/idle|ready|stand.?by|wait|pause|done|finish|complete/, "ready"],
    [/cook|smok|grill|sear|roast|bak|boost|hold|warm|heat|run|burn|^lit$/, "cook"]];
  const rule = rules.find(([re]) => re.test(word));
  return rule ? rule[1] : "";
}
// Above this a grill on a plug is lighting its igniter (300 to 500 W); it
// runs its fan and auger on 30 to 50 W.
const GRILL_IGNITER_W = 150;
// A probe that is not plugged in reads a fixed value on some controllers.
const grillProbeOf = (v) => (v !== null && v > 0 && v <= 572 ? v : null);
// A cook timer's end: a date, a Unix time, a clock, a timer, or the time left.
function grillTimerLeft(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s) return null;
  if (domainOf(id) === "timer") {
    const end = Date.parse((s.attributes || {}).finishes_at);
    return s.state === "active" && isFinite(end) ? Math.max(0, (end - Date.now()) / 1000) : null;
  }
  const v = numberOrNull(s.state);
  if (v !== null && v > 1e9) return Math.max(0, (v > 1e12 ? v / 1000 : v) - Date.now() / 1000);
  if (/^\d+:[0-5]\d(:[0-5]\d)?$/.test(String(s.state).trim())) return remainingSeconds(hass, id, undefined, true);
  return ntRemaining(hass, id);
}
// A heated blanket's level (#157): a number, 1 to 10 most often, or a
// select whose options are its settings; how warm it is, from 0 to 1.
const BLANKET_OFF_RE = /^(off|none|0|aus|arret|apagad[oa]|spent[oa]|uit|av|fra|wylaczon[ya]|vypnut[oa]?|ki|kapali|\u5173|\u95dc|\u0432\u044b\u043a\u043b.*)$/;
function blanketLevelOf(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s || String(s.state) === "" || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase())) return null;
  const dom = domainOf(id), a = s.attributes || {}, raw = String(s.state).trim();
  const isOff = (w) => BLANKET_OFF_RE.test(stripAccents(String(w)).trim().toLowerCase());
  if (["select", "input_select"].includes(dom)) {
    const opts = Array.isArray(a.options) ? a.options.map(String) : [];
    const steps = opts.filter((o) => !isOff(o));
    const off = isOff(raw), i = steps.indexOf(raw), digit = (raw.match(/\d+/) || [])[0];
    const word = raw.replace(/[_-]+/g, " ");
    return { id, dom, off, frac: off ? 0 : i >= 0 && steps.length ? (i + 1) / steps.length : .5, text: off ? "" : digit || word.charAt(0).toUpperCase() + word.slice(1), options: opts, cur: raw };
  }
  const v = numberOrNull(raw);
  if (v === null) return { id, dom, off: isOff(raw), frac: .5, text: raw };
  const max = numberOrNull(a.max), lo = numberOrNull(a.min);
  const top = max !== null && max > 0 ? max : 10;
  const text = new Intl.NumberFormat(lang(hass), { maximumFractionDigits: 1 }).format(v);
  return { id, dom, v, off: v <= 0 || (lo !== null && lo <= 0 && v <= lo), frac: Math.max(0, Math.min(1, v / top)), text, of: max !== null && max <= 20 ? max : null };
}
// One side of a heated blanket: on or off, heating or keeping warm, its level.
function blanketZoneOf(hass, id, levelId, watts, threshold) {
  const s = id ? stateObj(hass, id) : null;
  const dom = id ? domainOf(id) : "";
  const asLevel = ["number", "input_number", "select", "input_select"].includes(dom);
  const level = blanketLevelOf(hass, levelId || (asLevel ? id : null));
  const raw = s ? String(s.state).trim().toLowerCase() : "";
  const dead = !s || raw === "" || HA_OFFLINE_STATES.includes(raw);
  if (dead && !level) return id || levelId ? { known: false, on: false, heating: false, level: null } : null;
  let on, heating = null;
  if (dead || asLevel) on = !!level && !level.off;
  else if (dom === "climate") {
    on = raw !== "off";
    const act = String((s.attributes || {}).hvac_action || "").toLowerCase();
    if (act) heating = act === "heating" || act === "preheating";
  } else on = NT_ON.includes(raw) || numberOrNull(raw) > 0 || /heat|warm|chauff|heiz|calent|riscald/.test(raw);
  if (on && heating === null) heating = watts !== null && isFinite(threshold) ? watts >= threshold : true;
  return { known: true, on, heating: on && !!heating, level, climate: dom === "climate" && !dead ? s : null };
}
// One reading of the new types: the mode, the state line, its colour, the
// lines under it and what the drawing needs.
function ntReadOf(type, hass, cfg, st, watts, threshold) {
  if (HEAT_NT.includes(type)) return heatReadOf(type, hass, cfg, st);
  const lines = [];
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  const dead = !st || ["unavailable", "unknown", "none", ""].includes(raw);
  const running = ntRunning(hass, cfg, st, watts, threshold);
  // A combined smoke and CO alarm's CO sensor, read before the main entity
  // can call the card offline: a CO alarm shows even when the smoke one is out.
  const detCo = type === "detector" && !!cfg.co_entity && detectorLayoutOf(cfg, st) === "smoke" && detAlarmOf(String((stateObj(hass, cfg.co_entity) || {}).state || "").trim().toLowerCase());
  // A detector's none is all clear (Shelly Gas), not a missing value.
  const unav = type === "fingerbot" ? !st || raw === "unavailable"
    : !detCo && running === null && !(type === "meter" && !dead) && !(type === "detector" && st && raw === "none");
  const tmp = ntTemp(hass, cfg, st);
  const out = (mode, labelKey, color, draw) => ({ mode, label: t(hass, labelKey), color, lines, draw: { ...draw, unav } });
  if (type === "power_strip") return stripReadOf(hass, cfg, st, lines);
  // Their own offline state: they may read their probes or their level
  // with no state entity at all.
  const own = (m, k, col, d) => { const o = out(m, k, col, d); o.draw.unav = !!d.unav; return o; };
  if (type === "heated_blanket") {
    // A heated blanket (#157): one side, or two heated apart, each on or
    // off with its level; its temperature, when it switches itself off, and
    // the power it draws, from the card's own power line.
    const layout = blanketLayoutOf(cfg, st), dual = blanketDual(cfg) && layout === "bed";
    const metered = cfg.power_entity && watts !== null ? watts : null;
    const z1 = blanketZoneOf(hass, cfg.state_entity, cfg.heat_level_entity, metered, threshold);
    const z2 = dual ? blanketZoneOf(hass, cfg.zone_2_entity, cfg.heat_level_2_entity, metered, threshold) : null;
    const zones = [z1, z2].filter(Boolean);
    const known = zones.filter((z) => z.known);
    const mode = !known.length ? "unav" : known.some((z) => z.heating) ? "heating" : known.some((z) => z.on) ? "warm" : "off";
    const sides = ["hb_zone_left", "hb_zone_right"];
    const levelIds = [cfg.heat_level_entity, cfg.heat_level_2_entity];
    [z1, z2].forEach((z, i) => {
      if (!z || !z.known) return;
      const label = dual ? t(hass, sides[i]) : t(hass, "hb_level");
      const lv = z.level;
      if (!dual && (!lv || !z.on)) return;
      const slide = cfg.blanket_controls !== false && lv && ["number", "input_number"].includes(lv.dom) ? lv.id : null;
      const value = !z.on ? t(hass, "hb_off") : lv ? (lv.of ? `${lv.text} / ${lv.of}` : lv.text) : t(hass, "hb_on");
      lines.push({ key: `hb_level_${i + 1}`, icon: z.on ? "mdi:heating-coil" : "mdi:power-off", label, entity: (lv && lv.id) || (i ? cfg.zone_2_entity : cfg.state_entity), ...(slide ? { slide } : {}), value: keepTogether(value) });
    });
    // Its temperature, from an entity or its climate; and its target.
    const clim = (z1 && z1.climate) || null;
    const curId = cfg.current_temperature_entity || (clim ? cfg.state_entity : null);
    const cur = cfg.current_temperature_entity ? numericState(hass, cfg.current_temperature_entity) : clim ? numberOrNull(clim.attributes.current_temperature) : null;
    const aim = cfg.target_temperature_entity ? numericState(hass, cfg.target_temperature_entity) : clim ? numberOrNull(clim.attributes.temperature) : null;
    if (cur !== null) lines.push({ key: "hb_temp", icon: "mdi:thermometer", label: t(hass, "temperature"), entity: curId, value: thermoLine(hass, cfg, curId, cur, mode === "off" ? null : aim) });
    // When it switches itself off: a timer, a time left or a date.
    [[cfg.remaining_time_entity, z1], [cfg.remaining_time_2_entity, z2]].forEach(([id, z], i) => {
      const left = id && (!z || z.on) ? grillTimerLeft(hass, id) : null;
      if (left !== null && left > 0) lines.push({ key: `hb_auto_off_${i + 1}`, icon: "mdi:timer-sand", label: dual ? `${t(hass, "hb_auto_off")} (${t(hass, sides[i])})` : t(hass, "hb_auto_off"), entity: id, value: keepTogether(formatDuration(left, hass)) });
    });
    const draw = { kind: "blanket", layout, mode, dual, color: cvColor(cfg.blanket_color, BLANKET_COLORS) || BLANKET_COLORS.cream,
      zones: (dual ? [z1, z2] : [z1]).map((z) => ({ on: !!z && z.on, heat: !!z && z.heating, frac: z && z.level ? z.level.frac : z && z.on ? .6 : 0, text: z && z.on && z.level ? String(z.level.text).slice(0, 3) : "" })), unav: mode === "unav" };
    const open = cfg.__bbq_slide && lines.find((l) => l.slide === cfg.__bbq_slide);
    const withSlider = (r) => open ? { ...r, sliders: [{ entity: open.slide, icon: "mdi:heating-coil", label: open.label }] } : r;
    if (mode === "unav") return own("unav", "ev_offline", NT_COLORS.unav, draw);
    if (mode === "heating") return withSlider(own("heating", "hb_heating", NT_COLORS.heat, draw));
    if (mode === "warm") return withSlider(own("warm", "hb_warm", "#fb8c00", draw));
    return withSlider(own("off", "hb_off", NT_COLORS.off, draw));
  }
  if (type === "gas_cylinder") {
    // A propane cylinder on its level sensor (#154): its level in %, the gas
    // left in kg, either one read and the other worked out from the
    // cylinder's size; low, then almost empty, against two thresholds.
    const layout = gasLayoutOf(cfg, st), cap = gasCapacityOf(cfg, layout);
    const u = st ? String((st.attributes || {}).unit_of_measurement || "").trim().toLowerCase() : "";
    const sv = dead ? null : numberOrNull(st.state);
    const mass = (id) => { const un = String(unitOf(hass, id) || "").trim().toLowerCase(); return /^(kg|g|lbs?|oz)$/.test(un) ? un : ""; };
    const toKg = (v, un) => un === "g" ? v / 1000 : /^lbs?$/.test(un) ? v * .45359 : un === "oz" ? v * .02835 : v;
    const remId = mass(cfg.state_entity) ? cfg.state_entity : cfg.remaining_entity;
    const remV = remId ? numericState(hass, remId) : null;
    let pct = u === "%" ? sv : cfg.level_entity ? numericState(hass, cfg.level_entity) : null;
    let kg = remV !== null ? toKg(remV, mass(remId) || "kg") : null;
    if (pct === null && kg !== null && cap > 0) pct = Math.max(0, Math.min(100, Math.round(1000 * kg / cap) / 10));
    const kgShown = kg !== null ? kg : pct !== null && cap > 0 ? cap * pct / 100 : null;
    const low = heatNum(cfg.gas_low, GAS_LOW), crit = Math.min(low, heatNum(cfg.gas_critical, GAS_CRITICAL));
    const mode = pct === null ? "unav" : pct <= crit ? "critical" : pct <= low ? "low" : "ok";
    const fmt = (v, d) => new Intl.NumberFormat(lang(hass), { maximumFractionDigits: d, minimumFractionDigits: d }).format(v);
    // The gas left read from an entity reads as Home Assistant prints it, its
    // display precision included (2.89 kg); worked out, with one decimal and an approximate sign.
    if (kgShown !== null) lines.push(remV !== null ? { ...ntLine(hass, cfg, "gas_remaining", "mdi:weight-kilogram", "gas_remaining", remId), caution: mode === "critical" }
      : { key: "gas_remaining", icon: "mdi:weight-kilogram", label: t(hass, "gas_remaining"), value: keepTogether(`${kg === null ? "\u2248 " : ""}${fmt(kgShown, 1)} kg`), entity: remId || cfg.state_entity, caution: mode === "critical" });
    if (pct !== null && u !== "%") lines.push({ key: "gas_level", icon: "mdi:gauge", label: t(hass, "gas_level"), value: `${Math.round(pct)} %`, entity: cfg.level_entity || cfg.state_entity, caution: mode === "critical" });
    const hl = ntLine(hass, cfg, "gas_height", "mdi:arrow-expand-vertical", "gas_height", cfg.liquid_height_entity);
    if (hl) lines.push(hl);
    const bv = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : null;
    const bLow = bv !== null && bv <= 20;
    const bl = ntLine(hass, cfg, "gas_battery", bLow ? "mdi:battery-alert-variant-outline" : "mdi:battery", "section_battery", cfg.battery_entity);
    if (bl) lines.push({ ...bl, caution: bLow });
    const sl = ntLine(hass, cfg, "gas_signal", "mdi:bluetooth", "section_signal", cfg.signal_entity);
    if (sl) lines.push(sl);
    const draw = { kind: "gas", layout, pct, mode, color: cvColor(cfg.gas_color, GAS_COLORS) || GAS_COLORS[layout === "33kg" ? "red" : "grey"], sensor: !!(cfg.battery_entity || cfg.signal_entity), unav: mode === "unav" };
    if (mode === "unav") return own("unav", "ev_offline", NT_COLORS.unav, draw);
    const word = mode === "critical" ? "gas_st_critical" : mode === "low" ? "gas_st_low" : "gas_st_ok";
    return { ...own(mode, word, mode === "critical" ? NT_COLORS.alarm : mode === "low" ? "#fb8c00" : NT_COLORS.lit, draw), label: t(hass, word).replace("{pct}", String(Math.round(pct))) };
  }
  if (type === "bbq_thermometer") {
    // A BBQ thermometer (#156): up to four probes, each with its target, an
    // entity's or a number; the grill's own temperature, the time left, the
    // battery and the Bluetooth signal. Cooking once a probe is warm, done
    // when one reaches its target.
    const layout = bbqLayoutOf(cfg, st);
    const read = (id) => {
      const s = id ? stateObj(hass, id) : null;
      if (!s || HA_OFFLINE_STATES.includes(String(s.state).toLowerCase()) || String(s.state) === "") return null;
      return domainOf(id) === "climate" ? numberOrNull((s.attributes || {}).current_temperature) : numberOrNull(s.state);
    };
    const keys = ["probe", "probe_2", "probe_3", "probe_4"];
    const ids = keys.map((k, i) => cfg[`${k}_entity`] || (i === 0 && !cfg.probe_entity ? cfg.state_entity : null));
    const unit = temperatureUnit(hass, ids.find(Boolean) || cfg.state_entity) || "\u00b0C";
    const fahrenheit = /f/i.test(unit);
    const probes = ids.map((id, i) => {
      if (!id) return null;
      const v = read(id);
      const aimE = cfg[`${keys[i]}_target_entity`] ? read(cfg[`${keys[i]}_target_entity`]) : null;
      const aim = aimE !== null ? aimE : heatNum(cfg[`${keys[i]}_target`], null) ?? (domainOf(id) === "climate" ? numberOrNull(((stateObj(hass, id) || {}).attributes || {}).temperature) : null);
      const vc = v === null ? null : fahrenheit ? (v - 32) / 1.8 : v, ac = aim === null ? null : fahrenheit ? (aim - 32) / 1.8 : aim;
      return { id, i, v, aim, color: bbqColor(vc, ac), done: v !== null && aim !== null && aim > 0 && v >= aim, live: v !== null };
    }).filter(Boolean);
    const many = probes.length > 1;
    probes.forEach((p) => {
      const name = many ? `${t(hass, "pg_probe")} ${p.i + 1}` : t(hass, "pg_probe");
      const text = (v) => tempText(hass, cfg, p.id, v, unit);
      // A target in a number or an input_number is set from the card (#156):
      // a tap on the line opens its slider.
      const tid = cfg[`${keys[p.i]}_target_entity`];
      const slide = cfg.bbq_controls !== false && tid && ["number", "input_number"].includes(domainOf(tid)) && stateObj(hass, tid) ? tid : null;
      lines.push({ key: `bbq_probe_${p.i + 1}`, icon: "mdi:thermometer-probe", label: name, entity: p.id, caution: p.done, ...(slide ? { slide } : {}),
        value: p.v === null ? t(hass, "bbq_unplugged") : keepTogether(p.aim !== null && p.aim > 0 ? `${Math.round(p.v)} \u2192 ${text(p.aim)}` : text(p.v)) });
    });
    const amb = ntLine(hass, cfg, "bbq_ambient", "mdi:grill", "pg_grill", cfg.ambient_entity);
    if (amb) lines.push(amb);
    const bv = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : null;
    const bLow = bv !== null && bv <= 20;
    const bl = ntLine(hass, cfg, "bbq_battery", bLow ? "mdi:battery-alert-variant-outline" : "mdi:battery", "section_battery", cfg.battery_entity);
    if (bl) lines.push({ ...bl, caution: bLow });
    const sl = ntLine(hass, cfg, "bbq_signal", "mdi:bluetooth", "section_signal", cfg.signal_entity);
    if (sl) lines.push(sl);
    const live = probes.filter((p) => p.live);
    const warmC = fahrenheit ? 95 : 35;
    const done = live.some((p) => p.done);
    const cooking = live.some((p) => p.v >= warmC) || (cfg.ambient_entity && (read(cfg.ambient_entity) || 0) >= (fahrenheit ? 140 : 60));
    const mode = !live.length && (!st || dead) ? "unav" : done ? "done" : cooking ? "cooking" : live.length ? "ready" : "idle";
    // The light shows the probe nearest its target, else the warmest.
    const lead = live.slice().sort((a, b) => (b.aim ? b.v / b.aim : 0) - (a.aim ? a.v / a.aim : 0) || b.v - a.v)[0];
    const draw = { kind: "bbq", layout, mode, led: lead ? lead.color : "#78909c", probes: probes.map((p) => ({ color: p.live ? p.color : "#607d8b" })),
      screen: lead ? String(Math.round(lead.v)) + (fahrenheit ? "\u00b0F" : "\u00b0") : "", screenAim: lead && lead.aim ? `\u2192 ${Math.round(lead.aim)}\u00b0` : "", unav: mode === "unav" };
    // The slider of the target opened, sent when let go.
    const open = cfg.__bbq_slide && lines.find((l) => l.slide === cfg.__bbq_slide);
    const tk = (i) => i === 0 ? "section_probe_target" : `section_probe_${i + 1}_target`;
    const openIdx = open ? Number(open.key.split("_").pop()) - 1 : 0;
    const withSlider = (r) => open ? { ...r, sliders: [{ entity: open.slide, icon: "mdi:target", label: t(hass, tk(openIdx)) }] } : r;
    if (mode === "unav") return own("unav", "ev_offline", NT_COLORS.unav, draw);
    if (mode === "done") return withSlider(own("done", "bbq_done", NT_COLORS.alarm, draw));
    if (mode === "cooking") return withSlider(own("cooking", "pg_cooking", NT_COLORS.heat, draw));
    return withSlider(own(mode, live.length ? "pg_ready" : "bbq_no_probe", NT_COLORS.idle, draw));
  }
  if (unav) {
    const ml = meterLayoutOf(cfg, st);
    const kinds = { gas_fireplace: "gas_fireplace", pellet_grill: "pellet_grill", filament_dryer: "dryer", humidifier: "humidifier", water_pump: pumpLayoutOf(cfg, st), floor_heating: "floor", spa: "spa", sauna: "sauna", aquarium: "aquarium", meter: ml === "linky" ? "linky" : `meter_${ml}`, christmas_tree: "tree", mobility: `mob_${mobilityLayoutOf(cfg, st)}`,
      irrigation: `irr_${irrigationLayoutOf(cfg, st)}`, litter_box: `lit_${litterLayoutOf(cfg, st)}`, detector: `det_${detectorLayoutOf(cfg, st)}`, fingerbot: `fb_${fingerbotLayoutOf(cfg, st)}`, valve: `vlv_${valveLayoutOf(cfg, st)}`, drying_rack: `rack_${rackLayoutOf(cfg, st)}`, water_dispenser: `wd_${wdLayoutOf(cfg, st)}`, food_processor: `fp_${fpLayoutOf(cfg, st)}`, workshop_tool: `tool_${toolLayoutOf(cfg, st)}`, steamer: "steamer", canister_vacuum: "canister", frozen_treat: `ft_${ftLayoutOf(cfg, st)}`, speaker: `spk_${speakerLayoutOf(cfg, st)}`, console: `con_${consoleLayoutOf(cfg, st)}`, streamer: `str_${streamerLayoutOf(cfg, st)}`, climate_sensor: `ths_${thsLayoutOf(cfg, st)}`, cover: `cov_${coverLayoutOf(cfg, st)}` };
    return out("unav", "ev_offline", NT_COLORS.unav, { kind: kinds[type], on: false, electric: floorLayoutOf(cfg) === "electric", model: type === "water_pump" ? circModelOf(cfg, st) : "",
      palette: cfg.tree_palette, ...(type === "pellet_grill" ? { layout: grillLayoutOf(cfg, st) } : {}), ...(type === "filament_dryer" ? fdLook(cfg) : {}), presents: type === "christmas_tree" && treePresents(cfg), color: type === "speaker" ? speakerColorOf(cfg, st) : type === "cover" ? cvColor(cfg.cover_color, COVER_COLORS) : "",
      ...(type === "cover" ? { p: 100, tilt: 60, fabric: cvColor(cfg.fabric_color, FABRIC_COLORS), stripes: cfg.fabric_stripes !== false } : {}), ...(type === "climate_sensor" ? { co2: null, body: cfg.netatmo_color } : {}), ...(type === "fingerbot" ? { layout: fingerbotLayoutOf(cfg, st), body: cfg.fingerbot_color } : {}), ...(type === "valve" ? { handle: valveHandleOf(cfg, st), fluid: valveFluidOf(cfg, st) } : {}), ...(type === "drying_rack" ? { color: cfg.rack_color } : {}) });
  }
  if (type === "pellet_grill") {
    const dead2 = (s) => !s || ["unavailable", "unknown", "none", ""].includes(String(s.state).trim().toLowerCase());
    const gs = cfg.grill_state_entity ? stateObj(hass, cfg.grill_state_entity) : null;
    const word = (dead2(gs) ? raw : String(gs.state).trim().toLowerCase()).replace(/[\s-]+/g, "_");
    const action = String((st && st.attributes && st.attributes.hvac_action) || "").toLowerCase();
    const onPlug = plugSourceOf(cfg, "pellet_grill") && !cfg.grill_state_entity;
    const phase = onPlug ? (!running ? (raw === "on" ? "ready" : "off") : watts >= GRILL_IGNITER_W ? "ignite" : "cook")
      : (word === "heat" && action === "preheating" ? "preheat" : grillPhaseOf(word)) || (running ? "cook" : "off");
    const active = ["ignite", "preheat", "cook"].includes(phase);
    const unit = (hass && hass.config && hass.config.unit_system && hass.config.unit_system.temperature) || "\u00b0C";
    // The grill's own thermostat, whichever entity the card was given.
    const thermo = domainOf(cfg.state_entity) === "climate" ? st : domainOf(cfg.temperature_entity) === "climate" ? stateObj(hass, cfg.temperature_entity) : null;
    const aim = cfg.target_temperature_entity ? numericState(hass, cfg.target_temperature_entity) : thermo ? numberOrNull((thermo.attributes || {}).temperature) : null;
    const span = (now, to, text) => (to !== null && to > 0 ? keepTogether(`${Math.round(now)} \u2192 ${text(to)}`) : keepTogether(text(now)));
    if (tmp) lines.push({ key: "pg_grill", icon: "mdi:grill", label: t(hass, "pg_grill"), value: active ? span(tmp.v, aim, (v) => tempText(hass, cfg, null, v, unit)) : keepTogether(tmp.text), entity: cfg.temperature_entity || cfg.state_entity });
    // A probe that is not plugged in has no reading at all. A climate entity
    // carries both temperatures; a plain sensor only its own.
    const ps = cfg.probe_entity ? stateObj(hass, cfg.probe_entity) : null;
    const probeClimate = domainOf(cfg.probe_entity) === "climate";
    const pv = dead2(ps) ? null : grillProbeOf(probeClimate ? numberOrNull((ps.attributes || {}).current_temperature) : numberOrNull(ps.state));
    const pAim = pv === null ? null : cfg.probe_target_entity ? numericState(hass, cfg.probe_target_entity) : probeClimate ? numberOrNull((ps.attributes || {}).temperature) : null;
    const pState = cfg.probe_state_entity && !dead2(stateObj(hass, cfg.probe_state_entity)) ? String(stateObj(hass, cfg.probe_state_entity).state).trim().toLowerCase() : "";
    const fellOut = pState === "fell_out";
    if (pv !== null) lines.push({ key: "pg_probe", icon: "mdi:thermometer-probe", label: t(hass, "pg_probe"), value: fellOut ? t(hass, "pg_probe_out") : span(pv, pAim, (v) => tempText(hass, cfg, probeClimate ? null : cfg.probe_entity, v, unit)), entity: cfg.probe_entity, ...(fellOut ? { warn: true } : {}) });
    // A second probe, Pit Boss's and Camp Chef's meats.
    const p2 = cfg.probe_2_entity ? stateObj(hass, cfg.probe_2_entity) : null;
    const p2Climate = domainOf(cfg.probe_2_entity) === "climate";
    const p2v = dead2(p2) ? null : grillProbeOf(p2Climate ? numberOrNull((p2.attributes || {}).current_temperature) : numberOrNull(p2.state));
    const p2Aim = p2v === null ? null : cfg.probe_2_target_entity ? numericState(hass, cfg.probe_2_target_entity) : p2Climate ? numberOrNull((p2.attributes || {}).temperature) : null;
    if (p2v !== null) lines.push({ key: "pg_probe2", icon: "mdi:thermometer-probe", label: `${t(hass, "pg_probe")} 2`, value: span(p2v, p2Aim, (v) => tempText(hass, cfg, p2Climate ? null : cfg.probe_2_entity, v, unit)), entity: cfg.probe_2_entity });
    // A level in %, or a binary sensor that says the hopper is low (Pit Boss, GMG).
    const pelBinary = domainOf(cfg.pellet_level_entity) === "binary_sensor";
    const pelLow = pelBinary && ntOnOff(hass, cfg.pellet_level_entity);
    const pellet = pelBinary ? (pelLow ? 8 : null) : cfg.pellet_level_entity ? numericState(hass, cfg.pellet_level_entity) : null;
    const pelLine = pelBinary ? (pelLow ? { key: "pg_pellets", icon: "mdi:barley", label: t(hass, "section_pellet_level"), value: t(hass, "pg_pellets_low"), entity: cfg.pellet_level_entity, warn: true } : null) : ntLine(hass, cfg, "pg_pellets", "mdi:barley", "section_pellet_level", cfg.pellet_level_entity);
    if (pelLine) lines.push(pellet !== null && pellet <= 15 ? { ...pelLine, warn: true } : pelLine);
    const left = grillTimerLeft(hass, cfg.timer_end_entity);
    if (left !== null && left > 0) lines.push({ key: "pg_time", icon: "mdi:timer-outline", label: t(hass, "section_remaining"), value: keepTogether(formatDuration(left, hass)), entity: cfg.timer_end_entity });
    const smokeLine = ntLine(hass, cfg, "pg_smoke", "mdi:smoke", "pg_super_smoke", cfg.super_smoke_entity);
    if (smokeLine) lines.push(smokeLine);
    const warmLine = ntLine(hass, cfg, "pg_warm", "mdi:heat-wave", "pg_keep_warm", cfg.keep_warm_entity);
    if (warmLine) lines.push(warmLine);
    // An error counts as none when it reads zero or says so.
    const es = cfg.error_entity ? stateObj(hass, cfg.error_entity) : null;
    const eRaw = dead2(es) ? "" : String(es.state).trim().toLowerCase();
    const error = !!eRaw && !["0", "off", "false", "no", "ok", "normal", "no_error", "no error", "clear"].includes(eRaw);
    if (error) lines.push({ key: "pg_error", icon: "mdi:alert-circle-outline", label: t(hass, "error"), value: ["on", "true", "1", "problem"].includes(eRaw) ? "" : keepTogether(String(es.state)), entity: cfg.error_entity, warn: true });
    const asleep = phase === "off" || phase === "ready";
    const probeDone = !asleep && (ntOnOff(hass, cfg.probe_alarm_entity) || pState === "at_temp");
    const timerDone = !asleep && ntOnOff(hass, cfg.timer_complete_entity);
    const draw = { kind: "pellet_grill", layout: grillLayoutOf(cfg, st), on: active || phase === "cool", st: phase, small: cfg.large_temperature === false, lcd: cfg.large_temperature !== false && active && aim > 0 ? `\u2192${Math.round(aim)}\u00b0` : tmp ? `${Math.round(tmp.v)}\u00b0` : "", temp: tmp ? tmp.v : null, aim: active ? aim : null, probeTemp: pv !== null ? pv : p2v, probeAim: pv !== null ? pAim : p2Aim, pellet, smoke: ntOnOff(hass, cfg.super_smoke_entity), warm: ntOnOff(hass, cfg.keep_warm_entity), probe: pv !== null || p2v !== null, probeDone, alert: error || probeDone || timerDone };
    if (phase === "unav") { const r = out("unav", "ev_offline", NT_COLORS.unav, draw); r.draw.unav = true; r.draw.on = false; return r; }
    if (error || phase === "error") return out("error", "error", NT_COLORS.alarm, { ...draw, alert: true, on: false });
    if (probeDone) return out("probe_done", "pg_probe_done", NT_COLORS.alarm, draw);
    if (timerDone) return out("timer_done", "pg_timer_done", NT_COLORS.alarm, draw);
    const [labelKey, color] = { off: ["pg_asleep", NT_COLORS.off], ready: ["pg_ready", NT_COLORS.idle], ignite: ["pg_igniting", NT_COLORS.heat], preheat: ["pg_preheating", NT_COLORS.heat], cook: ["pg_cooking", NT_COLORS.heat], cool: ["pg_cool_down", "#29b6f6"], shutdown: ["pg_shutdown", NT_COLORS.idle] }[phase];
    return out(phase, labelKey, color, draw);
  }
  if (type === "irrigation") {
    // Watering while its valve or switch is on; waiting otherwise, or held
    // by the weather when a rain delay is set.
    const layout = irrigationLayoutOf(cfg, st);
    const kind = `irr_${layout}`;
    const zone = ntLine(hass, cfg, "irr_zone", "mdi:sprinkler-variant", "irr_zone", cfg.zone_entity);
    if (zone) lines.push(zone);
    const secs = cfg.remaining_time_entity ? ntRemaining(hass, cfg.remaining_time_entity) : null;
    const left = secs !== null && secs > 0 ? formatDuration(secs, hass) : "";
    // Netro's watering, OpenSprinkler's running programmes.
    const watering = !!running || (st && ["open", "opening", "watering", "irrigating", "manual", "program", "once_program"].includes(raw));
    const mv = cfg.soil_moisture_entity ? numericState(hass, cfg.soil_moisture_entity) : null;
    const moist = mv === null ? null : Math.max(0, Math.min(1, mv / 100));
    const soil = ntLine(hass, cfg, "irr_soil", "mdi:water-percent", "section_soil_moisture", cfg.soil_moisture_entity);
    if (soil) lines.push({ ...soil, caution: moist !== null && moist < 0.25 });
    const next = ntLine(hass, cfg, "irr_next", "mdi:calendar-clock", "section_next_run", cfg.next_run_entity);
    if (next) lines.push(next);
    const rain = ntOnOff(hass, cfg.rain_delay_entity) || (numberOrNull((stateObj(hass, cfg.rain_delay_entity) || {}).state) > 0);
    // How far the watering is (#85): from a duration entity, or from the time
    // since it started and the time left.
    let progress = null;
    if (watering) {
      const total = cfg.watering_duration_entity ? ntRemaining(hass, cfg.watering_duration_entity) : null;
      const began = st ? Date.parse(st.last_changed) : NaN;
      const ran = isFinite(began) ? Math.max(0, (Date.now() - began) / 1000) : null;
      if (total && total > 0) progress = secs !== null ? 1 - secs / total : ran !== null ? ran / total : null;
      else if (secs !== null && ran !== null && ran + secs > 0) progress = ran / (ran + secs);
      if (progress !== null) progress = Math.max(0, Math.min(100, progress * 100));
    }
    const dur = ntLine(hass, cfg, "irr_duration", "mdi:timer-outline", "irr_duration", cfg.watering_duration_entity);
    if (dur) lines.push(dur);
    const draw = { kind, on: watering, rain, moist, lcd: watering ? left : "", model: tapModelOf(cfg, st), wall: TAP_WALLS.includes(cfg.tap_wall) ? cfg.tap_wall : "brick", progress };
    if (watering) return out("watering", "irr_watering", NT_COLORS.run, draw);
    if (rain) return out("rain", "irr_rain", "#8e24aa", draw);
    return out("idle", "irr_waiting", NT_COLORS.idle, draw);
  }
  if (type === "litter_box") {
    // Its status in words or in Litter-Robot's codes, a waste drawer that
    // fills, and a cat sensor that says when to wait.
    const layout = litterLayoutOf(cfg, st);
    const kind = `lit_${layout}`;
    const dv = cfg.waste_drawer_entity ? numericState(hass, cfg.waste_drawer_entity) : null;
    const drawer = dv === null ? null : Math.max(0, Math.min(1, dv / 100));
    const dl = ntLine(hass, cfg, "lit_drawer", "mdi:delete-variant", "sec_waste_drawer", cfg.waste_drawer_entity);
    // A contact says full (Tuya's bag_full, PetKit's wastebin), not how full.
    const drawerFull = ntOnOff(hass, domainOf(cfg.waste_drawer_entity) === "binary_sensor" ? cfg.waste_drawer_entity : "");
    if (dl) lines.push({ ...dl, caution: drawerFull || (drawer !== null && drawer >= 0.8) });
    const lv = cfg.litter_level_entity ? numericState(hass, cfg.litter_level_entity) : null;
    const ll = ntLine(hass, cfg, "lit_level", "mdi:texture-box", "sec_litter_level", cfg.litter_level_entity);
    if (ll) lines.push({ ...ll, caution: (lv !== null && unitOf(hass, cfg.litter_level_entity) === "%" && lv <= 20) || ntOnOff(hass, domainOf(cfg.litter_level_entity) === "binary_sensor" ? cfg.litter_level_entity : "") });
    for (const [key, icon, label, id] of [["lit_weight", "mdi:scale", "sec_pet_weight", cfg.pet_weight_entity], ["lit_visits", "mdi:paw", "sec_visits", cfg.visits_entity], ["lit_last", "mdi:clock-outline", "sec_last_use", cfg.last_use_entity]]) {
      const l = ntLine(hass, cfg, key, icon, label, id);
      if (l) lines.push(l);
    }
    const code = raw.replace(/\s+/g, "_");
    const cat = ntOnOff(hass, cfg.cat_present_entity) || ["cst", "csi", "cat_detected", "cat_present"].includes(code) || /cat.?(detect|sensor|present|inside|appear)|pet.?using|chat.?(dedans|present)/.test(raw);
    let mode = "ready";
    // A pause is not a cycle: PetKit's cleaning_paused_system_error is a fault,
    // and an error is said before the word it stopped on.
    const litterFault = /fault|error|erreur|defaut|fehler|jam|pinch/.test(raw);
    if (!litterFault && !/pause/.test(code) && /(^|_)(ccp|ec|cd|scf)$|clean|cycl|nettoy|reinig|limpi|puliz|reinigung|empty_cycle|dump|empty|level|restor|rak|reset|calibr|odor|(^|_)uv(_|$)|maint/.test(code) && !/complete|ccc/.test(code)) mode = "cleaning";
    else if (["dfs", "sdf", "df2"].includes(code) || /full|plein|voll|lleno|pieno/.test(raw) || drawerFull || (drawer !== null && drawer >= 1)) mode = "full";
    else if (["csf", "dhf", "dpf", "otf", "pd", "spf", "hpf", "br", "error", "fault"].includes(code) || litterFault) mode = "fault";
    else if (["off", "sleep", "sleeping", "offline", "p", "paused"].includes(code) || /sleep|veille|schlaf|pause/.test(raw)) mode = "off";
    if (domainOf(cfg.state_entity) === "vacuum") mode = raw === "cleaning" ? "cleaning" : raw === "error" ? "fault" : mode;
    if (mode === "ready" && cat) mode = "cat";
    const draw = { kind, on: mode === "cleaning", st: mode, cat: mode === "cat" || (cat && mode !== "cleaning"), drawer };
    const map = { cleaning: ["lit_cleaning", NT_COLORS.run], cat: ["lit_cat", "#fb8c00"], full: ["lit_full", NT_COLORS.alarm], fault: ["lit_fault", NT_COLORS.alarm], off: ["lit_sleep", NT_COLORS.off], ready: ["lit_ready", NT_COLORS.lit] };
    return out(mode, map[mode][0], map[mode][1], draw);
  }
  if (type === "fingerbot") {
    // A finger bot (HACF #163): pressing (its switch flipped on, its button
    // pressed a moment ago), held down in switch mode, charging on its plug,
    // its battery running low, or ready.
    const a = (st && st.attributes) || {};
    const layout = fingerbotLayoutOf(cfg, st);
    const dom = domainOf(cfg.state_entity);
    const ms = cfg.bot_mode_entity ? stateObj(hass, cfg.bot_mode_entity) : null;
    const modeRaw = ms && !HA_OFFLINE_STATES.includes(String(ms.state).toLowerCase()) ? String(ms.state).trim().toLowerCase() : "";
    // SwitchBot says its mode in an attribute, Tuya and Zigbee2MQTT in a select.
    const switchMode = /switch|toggle|interrupt|schalter/.test(modeRaw) || (!modeRaw && a.switch_mode === true);
    const on = NT_ON.includes(raw);
    // A press shows for a moment: a button's state is the time it was last
    // pressed, and a switch in click mode drops back by itself, unless it
    // stays on, when the card settles back after a while.
    const pressedAt = ["button", "input_button"].includes(dom) ? Date.parse(String(st && st.state)) : NaN;
    const pressUntil = switchMode ? 0 : Number.isFinite(pressedAt) ? pressedAt + FB_PRESS_MS : on ? (Date.parse((st && st.last_changed) || "") || Date.now()) + FB_CLICK_MS : 0;
    // A clock a little ahead never makes a press last longer than it can.
    const pressing = Number.isFinite(pressUntil) && pressUntil > Date.now() && pressUntil - Date.now() <= FB_CLICK_MS + 1000;
    const held = switchMode && on;
    const bv = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : numberOrNull(a.battery_level !== undefined ? a.battery_level : a.battery);
    const low = bv !== null && bv <= 20;
    const plugged = !!cfg.plug_entity && ntOnOff(hass, cfg.plug_entity);
    const charging = cfg.charging_entity ? ntOnOff(hass, cfg.charging_entity) || /^charg/.test(String((stateObj(hass, cfg.charging_entity) || {}).state || "").toLowerCase())
      : cfg.power_entity && watts !== null ? watts >= FB_CHARGE_W : plugged && (bv === null || bv < 100);
    const ts = cfg.touch_entity ? stateObj(hass, cfg.touch_entity) : null;
    if (bv !== null) {
      const bl = ntLine(hass, cfg, "fb_battery", low ? "mdi:battery-alert-variant-outline" : charging ? "mdi:battery-charging" : "mdi:battery", "section_battery", cfg.battery_entity);
      lines.push(bl ? { ...bl, caution: low } : { key: "fb_battery", icon: low ? "mdi:battery-alert-variant-outline" : "mdi:battery", label: t(hass, "section_battery"), value: `${Math.round(bv)} %`, entity: cfg.state_entity, caution: low });
    }
    if (modeRaw) {
      const word = /switch|toggle|interrupt|schalter/.test(modeRaw) ? "fb_m_switch" : /prog/.test(modeRaw) ? "fb_m_program" : /click|press|push|appui/.test(modeRaw) ? "fb_m_click" : "";
      const ml = ntLine(hass, cfg, "fb_mode", "mdi:gesture-tap-button", "fb_mode", cfg.bot_mode_entity);
      if (ml) lines.push(word ? { ...ml, value: t(hass, word) } : ml);
    }
    if (Number.isFinite(pressedAt)) lines.push({ key: "fb_last", icon: "mdi:gesture-tap", label: t(hass, "fb_last"), value: keepTogether(feedTime(hass, pressedAt)), entity: cfg.state_entity });
    for (const [key, icon, id] of [["fb_lower", "mdi:arrow-collapse-down", cfg.lower_entity], ["fb_upper", "mdi:arrow-collapse-up", cfg.upper_entity], ["fb_sustain", "mdi:timer-outline", cfg.sustain_entity]]) {
      const l = ntLine(hass, cfg, key, icon, key, id);
      if (l) lines.push(l);
    }
    for (const [key, icon, id] of [["fb_reverse", "mdi:swap-vertical", cfg.reverse_entity], ["fb_touch", "mdi:gesture-tap", cfg.touch_entity]]) {
      const l = ntLine(hass, cfg, key, icon, key, id);
      if (l && ["on", "off"].includes(String(stateObj(hass, id).state).toLowerCase())) lines.push({ ...l, value: t(hass, ntOnOff(hass, id) ? "fb_yes" : "fb_no") });
      else if (l) lines.push(l);
    }
    const draw = { kind: `fb_${layout}`, on: pressing, pressing, pressUntil: pressing ? pressUntil : 0, held, charging, plugged: plugged || charging, low, battery: bv, layout, body: cfg.fingerbot_color === "black" || (!cfg.fingerbot_color && layout === "switchbot" && /black|noir|schwarz/.test(stHay(st).toLowerCase())) ? "black" : "white",
      touch: !!ts && ntOnOff(hass, cfg.touch_entity) };
    if (pressing) return out("run", "fb_pressing", NT_COLORS.run, draw);
    if (held) return out("on", "fb_held", NT_COLORS.run, draw);
    if (charging) return out("on", bv !== null && bv >= 100 ? "fb_charged" : "fb_charging", NT_COLORS.lit, draw);
    if (low) return { ...out("ok", "fb_low", "#ef6c00", draw) };
    return out("ok", switchMode ? "fb_released" : "fb_ready", NT_COLORS.idle, draw);
  }
  if (type === "gas_fireplace") {
    // A gas fireplace (#130): its flame from the flame sensor, else from its
    // switch or thermostat; the fan, the lights and the pilot each on their
    // own, as IntelliFire runs them.
    const onOf = (e) => { const x = e ? stateObj(hass, e) : null; return x ? NT_ON.includes(String(x.state).toLowerCase()) : null; };
    const fs = onOf(cfg.flame_entity);
    const a = (st && st.attributes) || {};
    const flame = fs !== null ? fs : domainOf(cfg.state_entity) === "climate" ? String(a.hvac_action || "").toLowerCase() === "heating" : NT_ON.includes(raw);
    const lvlRaw = cfg.flame_height_entity ? numericState(hass, cfg.flame_height_entity) : null;
    const level = lvlRaw === null ? 3 : Math.min(5, Math.max(1, Math.round(lvlRaw)));
    if (cfg.flame_height_entity && lvlRaw !== null) lines.push({ key: "gf_height", icon: "mdi:fire", label: t(hass, "gf_flame_height"), value: `${level} / 5`, entity: cfg.flame_height_entity, menu: gasFlameMenuOf(hass, cfg) ? "gf_flame" : "" });
    const fanSt = cfg.fan_entity ? stateObj(hass, cfg.fan_entity) : null;
    const fan = !!fanSt && NT_ON.includes(String(fanSt.state).toLowerCase());
    const pct = fanSt ? numberOrNull((fanSt.attributes || {}).percentage) : null;
    if (fanSt) lines.push({ key: "gf_fan", icon: fan ? "mdi:fan" : "mdi:fan-off", label: t(hass, "section_fan"), value: fan ? (pct !== null ? `${Math.round(pct)} %` : t(hass, "gf_on")) : t(hass, "ac_off"), entity: cfg.fan_entity });
    const lightSt = cfg.light_entity ? stateObj(hass, cfg.light_entity) : null;
    const light = !!lightSt && NT_ON.includes(String(lightSt.state).toLowerCase());
    const bri = lightSt ? numberOrNull((lightSt.attributes || {}).brightness) : null;
    if (lightSt) lines.push({ key: "gf_light", icon: light ? "mdi:lightbulb-on" : "mdi:lightbulb-outline", label: t(hass, "section_light"), value: light ? (bri !== null ? `${Math.round(bri / 2.55)} %` : t(hass, "gf_on")) : t(hass, "ac_off"), entity: cfg.light_entity });
    const th = cfg.thermostat_entity ? stateObj(hass, cfg.thermostat_entity) : null;
    if (th) {
      const ta = th.attributes || {}, off = String(th.state).toLowerCase() === "off";
      const unit = ta.temperature_unit || ((hass.config || {}).unit_system || {}).temperature || "\u00b0";
      lines.push({ key: "gf_thermostat", icon: off ? "mdi:thermostat-off" : "mdi:thermostat", label: t(hass, "type_thermostat"), value: off || ta.temperature === undefined ? t(hass, "ac_off") : `${ta.temperature} ${unit}`, entity: cfg.thermostat_entity });
    }
    // A fireplace with no room sensor reads 0 C, 32 F in HA: IntelliFire
    // sends 0 when its remote has no probe, so that line is left out.
    const unitOf = (e) => { const x = stateObj(hass, e); return String(((x || {}).attributes || {}).unit_of_measurement || ((hass.config || {}).unit_system || {}).temperature || ""); };
    const noProbe = (v, u) => v !== null && Number.isFinite(v) && (/f/i.test(u) ? Math.abs(v - 32) < 0.05 : Math.abs(v) < 0.05);
    const tl = noProbe(cfg.temperature_entity ? numericState(hass, cfg.temperature_entity) : null, cfg.temperature_entity ? unitOf(cfg.temperature_entity) : "") ? null
      : ntLine(hass, cfg, "gf_room", "mdi:home-thermometer", "wood_room", cfg.temperature_entity);
    const thCur = th ? numberOrNull((th.attributes || {}).current_temperature) : null;
    if (tl) lines.push(tl);
    else if (th && thCur !== null && !noProbe(thCur, (th.attributes || {}).temperature_unit || ((hass.config || {}).unit_system || {}).temperature || "")) lines.push({ key: "gf_room", icon: "mdi:home-thermometer", label: t(hass, "wood_room"), value: `${th.attributes.current_temperature} ${th.attributes.temperature_unit || ((hass.config || {}).unit_system || {}).temperature || ""}`.trim(), entity: cfg.thermostat_entity });
    const pilot = onOf(cfg.pilot_entity);
    if (pilot !== null) lines.push({ key: "gf_pilot", icon: "mdi:fire-circle", label: t(hass, "gf_pilot"), value: t(hass, pilot ? "gf_on" : "ac_off"), entity: cfg.pilot_entity });
    const error = !!onOf(cfg.error_entity);
    const offline = onOf(cfg.connectivity_entity) === false;
    const draw = { kind: "gas_fireplace", on: flame || fan || light || !!pilot, flame, level, fan, fanPct: pct === null ? null : pct / 100, light, pilot: !!pilot, error };
    if (offline) return out("unav", "ev_offline", NT_COLORS.unav, draw);
    if (error) return out("alarm", "gf_error", NT_COLORS.alarm, draw);
    if (flame) return out("heat", "gf_burning", NT_COLORS.heat, draw);
    if (pilot) return out("on", "gf_pilot_on", NT_COLORS.idle, draw);
    return out("off", "ac_off", NT_COLORS.off, draw);
  }
  if (type === "water_dispenser") {
    // A water dispenser (#140). Its plug says off, standby, cooling (the
    // compressor) and carbonating (the pump on top); dispensing and refilling
    // the tank draw too little to show, so they come from their own sensors.
    const on = (id) => { const e = id ? stateObj(hass, id) : null; if (!e) return false; const v = String(e.state).trim().toLowerCase(); const n = numberOrNull(v); return n !== null ? n > 0 : NT_ON.includes(v) || ["dispensing", "running", "open", "filling", "refilling"].includes(v); };
    const sw = ["switch", "input_boolean"].includes(domainOf(cfg.state_entity)) ? raw : "";
    const coolW = numberOrNull(cfg.cooling_threshold) || WD_COOL_W, carbW = numberOrNull(cfg.carbonation_threshold) || WD_CARB_W;
    const metered = cfg.power_entity && watts !== null;
    const live = sw === "off" ? false : metered ? true : NT_ON.includes(raw) || !!running;
    const mst = cfg.dispense_mode_entity ? stateObj(hass, cfg.dispense_mode_entity) : null;
    const mw = stripAccents(String((mst && mst.state) || "")).toLowerCase();
    const water = /spark|gas|friz|petil|sprud|bubbl|carbon|fizz|kohlens|bruis/.test(mw) ? "sparkling" : /still|natur|ambi|room|tiep|plate|still|amb/.test(mw) ? "still" : "cold";
    const mode = !live ? "off" : on(cfg.dispensing_entity) ? "dispensing" : on(cfg.refill_entity) ? "refilling"
      : metered && watts >= carbW ? "carbonating" : metered && watts >= coolW ? "cooling" : metered ? "standby" : "on";
    if (tmp && live) lines.push({ key: "wd_temp", icon: "mdi:thermometer-water", label: t(hass, "temperature"), value: keepTogether(tmp.text), entity: cfg.temperature_entity || cfg.state_entity });
    const total = ntLine(hass, cfg, "wd_dispensed", "mdi:cup-water", "wd_dispensed", cfg.water_total_entity);
    if (total) lines.push(total);
    // Filter, CO2 and maintenance: a percentage left, or a sensor that says it.
    const low = (id, pct) => { const e = id ? stateObj(hass, id) : null; if (!e) return false; const v = String(e.state).trim().toLowerCase(); const n = numberOrNull(v);
      if (domainOf(id) === "binary_sensor") return v === "on";
      return n !== null ? (unitOf(hass, id) === "%" || n <= 100 ? n <= pct : false) : /low|empty|replace|change|due|needed|vide|bas|faible|remplac|leer|niedrig|wechsel|vuot|scarso|bajo|vacio|leeg|tom|pusty/.test(stripAccents(v)); };
    const alertLine = (key, icon, labelKey, id, pct) => { const l = ntLine(hass, cfg, key, icon, labelKey, id); if (!l) return false; const bad = low(id, pct);
      if (domainOf(id) === "binary_sensor") l.value = t(hass, bad ? (key === "wd_maintenance" ? "wd_due" : "wd_low") : "wd_ok");
      lines.push({ ...l, caution: bad }); return bad; };
    const filterLow = alertLine("wd_filter", "mdi:filter-outline", "filter", cfg.filter_life_entity, 10);
    const co2Low = alertLine("wd_co2", "mdi:gas-cylinder", "wd_co2", cfg.co2_cylinder_entity, 15);
    const service = alertLine("wd_maintenance", "mdi:wrench-outline", "wd_maintenance", cfg.maintenance_entity, 0);
    const draw = { kind: `wd_${wdLayoutOf(cfg, st)}`, on: live, mode, water, co2Low, alert: filterLow || co2Low || service, temp: tmp ? Math.round(tmp.v) : null };
    const labels = { off: "ac_off", on: "screen_on", standby: "wd_standby", cooling: "wd_cooling", carbonating: "wd_carbonating", dispensing: `wd_dispensing_${water}`, refilling: "wd_refilling" };
    const colors = { off: NT_COLORS.off, on: NT_COLORS.lit, standby: NT_COLORS.idle, cooling: "#29b6f6", carbonating: "#26c6da", dispensing: NT_COLORS.run, refilling: NT_COLORS.run };
    return out(mode === "off" ? "off" : ["standby", "on"].includes(mode) ? "on" : "run", labels[mode], colors[mode], draw);
  }
  if (type === "food_processor") {
    // A kitchen robot read from its plug: off, ready on a live plug, mixing
    // while its motor draws, cooking once its heater does.
    const heatW = numberOrNull(cfg.heat_threshold) || FP_COOK_W;
    const heat = !!running && watts !== null && watts >= heatW;
    const ready = !running && !!st && NT_ON.includes(raw);
    const draw = { kind: `fp_${fpLayoutOf(cfg, st)}`, on: !!running, heat, ready, watts };
    if (heat) return out("heat", "fp_cooking", NT_COLORS.heat, draw);
    if (running) return out("run", "fp_mixing", NT_COLORS.run, draw);
    return ready ? out("on", "fp_ready", NT_COLORS.idle, draw) : out("off", "fp_off", NT_COLORS.off, draw);
  }
  if (type === "workshop_tool" || type === "steamer" || type === "canister_vacuum") {
    // A workshop tool, a food steamer or a canister vacuum on its plug (HACF
    // #260): off, ready on a live plug, at work above its threshold. A
    // compressor's tank pressure and a CNC's progress are lines.
    const layout = type === "workshop_tool" ? toolLayoutOf(cfg, st) : type;
    // Its own threshold when the card sets none (HACF #264).
    const ownW = cfg.power_on_threshold === undefined || cfg.power_on_threshold === "" ? TOOL_ON_W[layout] : undefined;
    const run = ownW ? ntRunning(hass, cfg, st, watts, ownW) : running;
    const ready = !run && !!st && NT_ON.includes(raw);
    // A battery charger (HACF #264): charging while it draws, its light
    // blinking and the pack's gauge filling; charged below, the light steady.
    if (layout === "battery_charger") {
      const draw = { kind: "tool_battery_charger", on: !!run, ready, watts };
      if (run) return out("charging", "mob_charging", "#fb8c00", draw);
      return ready ? out("full", "mob_charged", NT_COLORS.lit, draw) : out("off", "fp_off", NT_COLORS.off, draw);
    }
    let pressure = null, progress = null;
    if (layout === "compressor") {
      const pl = ntLine(hass, cfg, "tool_pressure", "mdi:gauge", "section_pressure", cfg.tool_pressure_entity);
      if (pl) { lines.push(pl); pressure = numericState(hass, cfg.tool_pressure_entity); }
    }
    if (layout === "cnc") {
      const gl = ntLine(hass, cfg, "tool_progress", "mdi:progress-clock", "tool_progress", cfg.tool_progress_entity);
      if (gl) { lines.push(gl); progress = numericState(hass, cfg.tool_progress_entity); }
    }
    const kind = type === "workshop_tool" ? `tool_${layout}` : type === "steamer" ? "steamer" : "canister";
    const draw = { kind, on: !!run, ready, pressure, progress, watts };
    if (run) return out(type === "steamer" ? "heat" : "run", TOOL_RUN_LABELS[layout] || "tool_running", type === "steamer" ? NT_COLORS.heat : NT_COLORS.run, draw);
    return ready ? out("on", "fp_ready", NT_COLORS.idle, draw) : out("off", "fp_off", NT_COLORS.off, draw);
  }
  if (type === "frozen_treat") {
    // A CREAMi or a SLUSHi on its plug: off, ready on a few watts, churning
    // (freezing, for a SLUSHi) while the motor or the compressor draws, then
    // done (ready to serve) for a while after it stops. Without a meter the
    // plug only says on or off.
    const layout = ftLayoutOf(cfg, st), slush = /^slushi/.test(layout);
    const metered = !!cfg.power_entity && watts !== null;
    const plugOn = !!st && NT_ON.includes(raw);
    const key = cfg.power_entity || cfg.state_entity;
    const now = Date.now();
    if (running && metered) FT_LAST_RUN.set(key, now);
    const last = FT_LAST_RUN.get(key);
    const ph = !plugOn && !(metered && running) ? "off" : metered && running ? "run" : metered && last && now - last < (slush ? FT_HOLD_MS : FT_DONE_MS) ? "done" : "idle";
    const draw = { kind: `ft_${layout}`, on: ph === "run", ph, flavor: cfg.frozen_flavor };
    if (ph === "run") return out("run", slush ? "ft_freezing" : "ft_churning", NT_COLORS.run, draw);
    if (ph === "done") return out("on", slush ? "ft_ready_serve" : "ft_done", NT_COLORS.lit, draw);
    return ph === "idle" ? out("on", "fp_ready", NT_COLORS.idle, draw) : out("off", "fp_off", NT_COLORS.off, draw);
  }
  if (type === "drying_rack") {
    // A wall drying rack (#124): its contact sensor says unfolded or folded,
    // its battery is a line.
    const open = ["on", "open", "true", "opening"].includes(raw);
    const bv = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : null;
    const bs = cfg.battery_entity ? stateObj(hass, cfg.battery_entity) : null;
    const low = bv !== null ? bv <= 20 : !!bs && domainOf(cfg.battery_entity) === "binary_sensor" && NT_ON.includes(String(bs.state).toLowerCase());
    const bl = ntLine(hass, cfg, "rack_battery", low ? "mdi:battery-alert-variant-outline" : "mdi:battery", "section_battery", cfg.battery_entity);
    if (bl) lines.push({ ...bl, value: domainOf(cfg.battery_entity) === "binary_sensor" ? t(hass, low ? "opt_low" : "opt_ok") : bl.value, caution: low });
    const since = st && st.last_changed ? (Date.now() - Date.parse(st.last_changed)) / 1000 : NaN;
    const trans = since >= 0 && since < RACK_TRANS_S ? Math.max(.001, since) : 0;
    const draw = { kind: `rack_${rackLayoutOf(cfg, st)}`, on: open, open, low, trans, color: cfg.rack_color };
    return open ? out("on", "rack_open", NT_COLORS.lit, draw) : out("off", "rack_closed", NT_COLORS.idle, draw);
  }
  if (type === "valve") {
    // A shut-off valve (#123): open, closed or turning, from a valve, a
    // switch (Zigbee2MQTT's Aqara T1) or a binary sensor. A leak sensor
    // going off is the alarm, whatever the valve says.
    const a = (st && st.attributes) || {};
    const moving = raw === "opening" ? "opening" : raw === "closing" ? "closing" : null;
    const pos = numberOrNull(a.current_position);
    const open = moving ? false : pos !== null && domainOf(cfg.state_entity) === "valve" ? pos > 0 : ["on", "open", "true"].includes(raw);
    const ls = cfg.leak_entity ? stateObj(hass, cfg.leak_entity) : null;
    const leak = !!ls && detAlarmOf(String(ls.state).trim().toLowerCase());
    if (pos !== null && pos > 0 && pos < 100) lines.push({ key: "vlv_position", icon: "mdi:valve", label: t(hass, "cov_position"), value: `${Math.round(pos)} %`, entity: cfg.state_entity });
    if (ls) lines.push({ key: "vlv_leak", icon: leak ? "mdi:water-alert" : "mdi:water-check", label: t(hass, "layout_det_leak"), value: t(hass, leak ? "det_line_detected" : "det_line_clear"), entity: cfg.leak_entity, caution: leak });
    const bv = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : null;
    const bs = cfg.battery_entity ? stateObj(hass, cfg.battery_entity) : null;
    const low = bv !== null ? bv <= 20 : !!bs && domainOf(cfg.battery_entity) === "binary_sensor" && NT_ON.includes(String(bs.state).toLowerCase());
    const bl = ntLine(hass, cfg, "vlv_battery", low ? "mdi:battery-alert-variant-outline" : "mdi:battery", "section_battery", cfg.battery_entity);
    if (bl) lines.push({ ...bl, value: domainOf(cfg.battery_entity) === "binary_sensor" ? t(hass, low ? "opt_low" : "opt_ok") : bl.value, caution: low });
    const since = st && st.last_changed ? Date.now() - Date.parse(st.last_changed) : NaN;
    const swing = !moving && domainOf(cfg.state_entity) !== "valve" && since >= 0 && since < VALVE_SWING_MS ? Math.round(since) || 1 : 0;
    const draw = { kind: `vlv_${valveLayoutOf(cfg, st)}`, on: open || !!moving || leak, open, moving, swing, leak, low, handle: valveHandleOf(cfg, st), fluid: valveFluidOf(cfg, st) };
    if (leak) return out("alarm", "det_leak", NT_COLORS.alarm, draw);
    if (moving) return out("run", moving === "opening" ? "vlv_opening" : "vlv_closing", NT_COLORS.run, draw);
    return open ? out("on", "vlv_open", NT_COLORS.lit, draw) : out("off", "vlv_closed", NT_COLORS.idle, draw);
  }
  if (type === "detector") {
    // On is an alarm: smoke, CO or water, as its device class or its drawing
    // says. A low battery is a line, the light turns amber.
    const layout = detectorLayoutOf(cfg, st);
    const kind = `det_${layout}`;
    // A contact or a vibration is not an alarm: open and shaken are its own
    // words, in orange; a glass break is.
    const alarm = !dead && (detAlarmOf(raw) || /open|vibrat|tilt|shock|break|shatter/.test(raw)) && !/closed|still|calm/.test(raw);
    const bv = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : null;
    const bs = cfg.battery_entity ? stateObj(hass, cfg.battery_entity) : null;
    const low = bv !== null ? bv <= 20 : !!bs && domainOf(cfg.battery_entity) === "binary_sensor" && NT_ON.includes(String(bs.state).toLowerCase());
    const bl = ntLine(hass, cfg, "det_battery", low ? "mdi:battery-alert-variant-outline" : "mdi:battery", "section_battery", cfg.battery_entity);
    if (bl) lines.push({ ...bl, value: domainOf(cfg.battery_entity) === "binary_sensor" ? t(hass, low ? "opt_low" : "opt_ok") : bl.value, caution: low });
    const co = ntLine(hass, cfg, "det_co_level", "mdi:molecule-co", "sec_co_level", cfg.co_level_entity);
    if (co) lines.push(co);
    // A combined smoke and CO alarm (e.g. Nest Protect): its CO sensor is a
    // line, and either one going off is the alarm. Only on the smoke drawing.
    const ca = layout === "smoke" ? ntLine(hass, cfg, "det_co_alarm", "mdi:molecule-co", "sec_co_alarm", cfg.co_entity) : null;
    // A binary sensor reads Detected or Clear in the card's language; any
    // other sensor shows its own value unless it is an alarm.
    if (ca) lines.push({ ...ca, value: detCo ? t(hass, "det_line_detected") : domainOf(cfg.co_entity) === "binary_sensor" ? t(hass, "det_line_clear") : ca.value, caution: detCo });
    const cv = cfg.co_level_entity ? numericState(hass, cfg.co_level_entity) : null;
    const win = layout === "door" && (WINDOW_STYLES.includes(cfg.window_style) || String((st && st.attributes.device_class) || "") === "window"
      || /window|fenetre|fenster|ventana|finestra|janela|(^|[^a-z])raam|okno|fonster|vindu/.test(stripAccents(`${cfg.state_entity || ""} ${cfg.name || ""}`).toLowerCase()));
    // Its tamper switch (a contact pulled off its frame): a line, and the alarm.
    const ts = cfg.tamper_entity ? stateObj(hass, cfg.tamper_entity) : null;
    const tamper = !!ts && NT_ON.includes(String(ts.state).trim().toLowerCase());
    if (ts) lines.push({ key: "det_tamper", icon: tamper ? "mdi:shield-alert" : "mdi:shield-check", label: t(hass, "det_sec_tamper"), value: t(hass, tamper ? "det_line_detected" : "det_line_clear"), entity: cfg.tamper_entity, caution: tamper });
    // A door or window contact may come with a vibration sensor and a glass
    // break sensor (HACF #176): a line each; the leaf trembles, the glass cracks.
    const onOf = (e) => { const x = e ? stateObj(hass, e) : null; return x ? NT_ON.includes(String(x.state).trim().toLowerCase()) : null; };
    const vib = layout === "door" ? onOf(cfg.vibration_entity) : null, gb = layout === "door" ? onOf(cfg.glass_break_entity) : null;
    if (vib !== null) lines.push({ key: "det_vib", icon: "mdi:vibrate", label: t(hass, "layout_det_vibration"), value: t(hass, vib ? "det_line_detected" : "det_line_clear"), entity: cfg.vibration_entity, caution: vib });
    if (gb !== null) lines.push({ key: "det_gb", icon: gb ? "mdi:image-broken-variant" : "mdi:window-closed-variant", label: t(hass, "layout_det_glass"), value: t(hass, gb ? "det_line_detected" : "det_line_clear"), entity: cfg.glass_break_entity, caution: gb });
    const draw = { kind, window: win, style: layout === "door" ? doorStyleOf(cfg) : "", gateLeaves: gateLeavesOf(cfg), gateSide: gateSideOf(cfg), wstyle: win ? windowStyleOf(cfg) : "", frame: layout === "door" ? frameColorOf(cfg, win ? "" : doorStyleOf(cfg)) : "", model: detectorModelOf(cfg, st, layout), trans: layout === "door" ? doorTransOf(st) : 0, vib: !!vib, cracked: !!gb, on: alarm || detCo || tamper || !!vib || !!gb, smoke: alarm, co: detCo, low, tamper, lcd: cv !== null ? `${Math.round(cv)} ppm` : alarm ? "ALARM" : "OK" };
    if (detCo) return out("alarm", alarm ? "det_smoke_co" : "det_co", NT_COLORS.alarm, draw);
    if (tamper) return out("alarm", "det_tampered", NT_COLORS.alarm, draw);
    if (gb) return out("alarm", "det_glass_break", NT_COLORS.alarm, draw);
    if (layout === "door") return alarm ? out("on", "det_open", "#ef6c00", draw) : vib ? out("on", "det_vibrating", "#ef6c00", draw) : out("ok", "det_closed", NT_COLORS.lit, draw);
    if (layout === "vibration") return alarm ? out("on", "det_vibrating", "#ef6c00", draw) : out("ok", "det_still", NT_COLORS.lit, draw);
    if (alarm) return out("alarm", { smoke: "det_smoke", co: "det_co", leak: "det_leak", glass: "det_glass_break" }[layout], NT_COLORS.alarm, draw);
    return out("ok", "det_ok", NT_COLORS.lit, draw);
  }
  if (type === "climate_sensor") {
    // The temperature is its state, the humidity and the battery its lines.
    // A screen shows them on the drawing, a thermometer fills up and changes
    // colour on the models that have none. A CO2 reading (#108), its state or
    // a line of its own, makes it a CO2 monitor: green, orange or red against
    // two thresholds, and the temperature becomes a line.
    const a = (st && st.attributes) || {};
    const co2Main = a.device_class === "carbon_dioxide" || /ppm/i.test(String(a.unit_of_measurement || ""));
    const co2Id = cfg.co2_entity || (co2Main ? cfg.state_entity : null);
    const co2 = co2Id ? numericState(hass, co2Id) : null;
    const tId = co2Main ? cfg.temperature_entity : cfg.state_entity;
    const ts = tId ? stateObj(hass, tId) : null;
    const v = ts ? numberOrNull(ts.state) : null;
    const unit = String((ts && ts.attributes && ts.attributes.unit_of_measurement) || "\u00b0C");
    const celsius = v === null ? null : /f/i.test(unit) ? (v - 32) / 1.8 : v;
    if (co2Id) {
      const cl = ntLine(hass, cfg, "ths_co2", "mdi:molecule-co2", "ths_co2", co2Id);
      if (cl) lines.push(cl);
    }
    if (co2Main && tId) {
      const tl = ntLine(hass, cfg, "ths_temperature", "mdi:thermometer", "temperature", tId);
      if (tl) lines.push(tl);
    }
    const hl = ntLine(hass, cfg, "ths_humidity", "mdi:water-percent", "ac_line_humidity", cfg.humidity_entity);
    if (hl) lines.push(hl);
    const bv = cfg.battery_entity ? numericState(hass, cfg.battery_entity) : null;
    const bs = cfg.battery_entity ? stateObj(hass, cfg.battery_entity) : null;
    const binaryBat = domainOf(cfg.battery_entity) === "binary_sensor";
    const low = bv !== null ? bv <= 20 : !!bs && binaryBat && NT_ON.includes(String(bs.state).toLowerCase());
    const bl = ntLine(hass, cfg, "ths_battery", low ? "mdi:battery-alert-variant-outline" : "mdi:battery", "section_battery", cfg.battery_entity);
    if (bl) lines.push({ ...bl, value: binaryBat ? t(hass, low ? "opt_low" : "opt_ok") : bl.value, caution: low });
    const draw = { kind: `ths_${thsLayoutOf(cfg, st)}`, on: false, t: v, tc: celsius, unit, h: cfg.humidity_entity ? numericState(hass, cfg.humidity_entity) : null,
      b: bv !== null ? Math.max(0, Math.min(1, bv / 100)) : low ? .25 : 1, co2, warn: cfg.co2_warning, alert: cfg.co2_alert, body: cfg.netatmo_color, clock: (() => { const n = new Date(); let dm = null; try { dm = new Intl.DateTimeFormat(lang(hass), { day: "numeric", month: "numeric" }).format(n).replace(/\.$/, ""); } catch (e) { dm = null; } return { h: n.getHours(), m: n.getMinutes(), d: n.getDate(), mo: n.getMonth() + 1, dm }; })() };
    if (co2 !== null) {
      const lv = co2LevelOf(co2, cfg.co2_warning, cfg.co2_alert);
      return out(["ok", "ventilate", "poor"][lv], ["co2_good", "co2_ventilate", "co2_poor"][lv], CO2_COLORS[lv], { ...draw, on: lv === 2 });
    }
    return { ...out("ok", "type_climate_sensor", thsColor(celsius), draw), label: keepTogether(formatInfoValue(ts || st, hass, null, cfg, tId || cfg.state_entity)) };
  }
  if (type === "cover") {
    // A window covering, a pergola or an awning (#109): its position, its
    // slats' tilt, whether it moves. A pergola's louvers are read from the
    // tilt, else from the position its integration gives them.
    const a = (st && st.attributes) || {};
    const raw = String((st && st.state) || "").toLowerCase();
    const layout = coverLayoutOf(cfg, st);
    const pos = numberOrNull(a.current_position), tilt = numberOrNull(a.current_tilt_position);
    const moving = raw === "opening" ? "opening" : raw === "closing" ? "closing" : null;
    // While a finger drags it (#155), the drawing follows the finger.
    const dragged = numberOrNull(cfg.__cover_drag_p);
    const p = dragged !== null ? dragged : pos !== null ? pos : raw === "closed" ? 0 : moving ? 50 : 100;
    const value = layout === "pergola" ? (tilt !== null ? tilt : p) : p;
    const ls = cfg.light_entity ? stateObj(hass, cfg.light_entity) : null;
    const lightOn = !!ls && ["on", "true"].includes(String(ls.state).toLowerCase());
    const rgb = ls && Array.isArray(ls.attributes.rgb_color) ? ls.attributes.rgb_color : null;
    if (pos !== null && !(layout === "pergola" && tilt === null)) lines.push({ key: "cov_position", icon: "mdi:arrow-expand-vertical", label: t(hass, "cov_position"), value: `${Math.round(dragged !== null ? dragged : pos)} %`, entity: cfg.state_entity });
    if (tilt !== null) lines.push({ key: "cov_tilt", icon: "mdi:angle-acute", label: t(hass, "cov_tilt"), value: `${Math.round(tilt)} %`, entity: cfg.state_entity });
    if (layout === "pergola" && tilt === null && pos !== null) lines.push({ key: "cov_tilt", icon: "mdi:angle-acute", label: t(hass, "cov_tilt"), value: `${Math.round(pos)} %`, entity: cfg.state_entity });
    if (ls && !HA_OFFLINE_STATES.includes(String(ls.state).toLowerCase())) lines.push({ key: "cov_light", icon: lightOn ? "mdi:lightbulb-on" : "mdi:lightbulb-outline", label: t(hass, "cov_light"), value: t(hass, lightOn ? "lamp_on" : "lamp_off"), entity: cfg.light_entity });
    const draw = { kind: `cov_${layout}`, on: !!moving, p, tilt: layout === "pergola" ? value : tilt !== null ? tilt : 60, moving,
      color: cvColor(cfg.cover_color, COVER_COLORS), fabric: cvColor(cfg.fabric_color, FABRIC_COLORS), stripes: cfg.fabric_stripes !== false, opening: curtainOpeningOf(cfg), wall: cfg.cover_wall !== false,
      light: lightOn, lightColor: rgb ? "#" + rgb.slice(0, 3).map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("") : "" };
    // A projector screen is down when closed, as a blind is: it unrolls
    // closing, rolls up opening, and says how far it is down. A TV lift is
    // out when open, as an awning is (HACF #264).
    if (layout === "projector_screen") {
      const w = moving ? (moving === "opening" ? "cov_retracting" : "cov_deploying") : value >= 100 ? "cov_retracted" : value <= 0 ? "cov_deployed" : "";
      if (moving) return out("run", w, NT_COLORS.run, draw);
      if (w) return out(value <= 0 ? "on" : "off", w, value <= 0 ? NT_COLORS.lit : NT_COLORS.idle, draw);
      return { ...out("on", "cov_deployed_at", NT_COLORS.lit, draw), label: t(hass, "cov_deployed_at").replace("{pct}", String(Math.round(100 - value))) };
    }
    const words = layout === "pergola" ? ["cov_louvers_opening", "cov_louvers_closing", "cov_louvers_open", "cov_louvers_closed", "cov_louvers_at"]
      : layout === "awning" || layout === "tv_lift" ? ["cov_deploying", "cov_retracting", "cov_deployed", "cov_retracted", "cov_deployed_at"]
      : ["cov_opening", "cov_closing", "cov_open", "cov_closed", "cov_open_at"];
    if (moving) return out("run", words[moving === "opening" ? 0 : 1], NT_COLORS.run, draw);
    if (value <= 0) return out("off", words[3], NT_COLORS.idle, draw);
    if (value >= 100 || (pos === null && !(layout === "pergola" && tilt !== null))) return out("on", words[2], NT_COLORS.lit, draw);
    return { ...out("on", words[4], NT_COLORS.lit, draw), label: t(hass, words[4]).replace("{pct}", String(Math.round(value))) };
  }
  if (type === "console") {
    // A console: a media player from PlayStation Network, Xbox or the PS4
    // integration, PSN's online status, a smart plug, or anything on and off.
    // Playing while a game runs, on in its menus, resting, or off.
    const kind = `con_${consoleLayoutOf(cfg, st)}`;
    const a = (st && st.attributes) || {};
    const gst = cfg.game_entity ? stateObj(hass, cfg.game_entity) : null;
    const gameOk = gst && !["unknown", "unavailable", "", "none", "off", "null"].includes(String(gst.state).trim().toLowerCase());
    // Xbox reports its apps as media too: Netflix is not a game.
    const game = gameOk ? String(gst.state) : a.media_title && a.media_content_type !== "app" ? String(a.media_title) : "";
    const metered = cfg.power_entity && watts !== null && isFinite(threshold);
    const rest = !metered && ["standby", "rest", "rest_mode"].includes(raw);
    const on = metered ? watts >= threshold
      : !dead && ["on", "true", "playing", "idle", "paused", "home", "online", "availabletoplay", "busy", "buffering"].includes(raw);
    // A plug drawing power is a console being played; so is a game running.
    // An arcade cabinet on a plug is in its menu: only a game says it plays.
    const arcade = /^con_(arcade_|pincab$)/.test(kind);
    const playing = on && (raw === "playing" || !!game || (!arcade && metered && domainOf(cfg.state_entity) !== "media_player"));
    if (on && game) lines.push({ key: "con_game", icon: "mdi:gamepad-variant", label: t(hass, "con_game"), value: game, entity: gameOk ? cfg.game_entity : cfg.state_entity, wrap: true });
    const played = ntLine(hass, cfg, "con_playtime", "mdi:timer-outline", "con_playtime", cfg.playtime_entity);
    if (played) lines.push(played);
    const left = ntLine(hass, cfg, "con_playtime_left", "mdi:timer-sand", "con_playtime_left", cfg.playtime_left_entity);
    if (left) lines.push(left);
    // The system emulated (Recalbox's System), and the game's picture for the
    // screen: an image entity, else the game entity's own picture.
    const sys = on ? ntLine(hass, cfg, "con_system", "mdi:controller-classic-outline", "con_system", cfg.system_entity) : null;
    if (sys) lines.push(sys);
    const pic = (id) => { const p = id ? stateObj(hass, id) : null; return p && !["unavailable", "unknown"].includes(String(p.state)) ? String((p.attributes || {}).entity_picture || "") : ""; };
    const draw = { kind, on, st: playing ? "playing" : on ? "on" : rest ? "rest" : "off",
      ...(arcade ? { color: cfg.arcade_color, p1: cfg.arcade_p1_color, p2: cfg.arcade_p2_color, image: playing ? pic(cfg.image_entity) || (gameOk ? pic(cfg.game_entity) : "") : "" } : {}) };
    if (playing) return out("playing", "con_playing", NT_COLORS.run, draw);
    if (on) return out("on", "con_on", NT_COLORS.lit, draw);
    if (rest) return out("rest", "con_rest", "#fb8c00", draw);
    return out("off", "con_off", NT_COLORS.off, draw);
  }
  if (type === "streamer") {
    // A streaming box (#97): a media player (Apple TV, Android TV, Fire TV,
    // Cast, Roku, Kodi, an operator's box), its remote, or a plug. Playing,
    // paused, on its home screen, on standby or off; the app it is in, what
    // it plays and the time left in the lines.
    const kind = `str_${streamerLayoutOf(cfg, st)}`;
    // Its media player when the card reads its remote or its plug (HACF
    // #214): what plays, the app, the volume, and play or pause.
    const sm = cfg.media_entity && cfg.media_entity !== cfg.state_entity && domainOf(cfg.media_entity) === "media_player" ? stateObj(hass, cfg.media_entity) : null;
    const smRaw = sm ? String(sm.state).toLowerCase() : "";
    const smLive = !!sm && !["off", "unavailable", "unknown", "standby"].includes(smRaw);
    const aid = smLive ? cfg.media_entity : cfg.state_entity;
    const a = smLive ? { ...((st && st.attributes) || {}), ...Object.fromEntries(Object.entries(sm.attributes || {}).filter(([, v]) => v !== null && v !== undefined && v !== "")) } : (st && st.attributes) || {};
    const metered = cfg.power_entity && watts !== null && isFinite(threshold);
    const player = ["media_player", "remote"].includes(domainOf(cfg.state_entity));
    let mode = dead ? "off" : ["playing", "buffering"].includes(raw) ? "playing" : raw === "paused" ? "paused" : ["standby", "sleep", "sleeping"].includes(raw) ? "standby"
      : ["off", "false", "0", "no"].includes(raw) ? "off" : "home";
    // A plug says on, standby or off by what it draws, unless a player says more.
    if (metered && !(player && ["playing", "paused", "standby"].includes(mode))) mode = mode === "off" && !player && domainOf(cfg.state_entity) !== "sensor" ? "off" : watts >= threshold ? (mode === "off" ? "home" : mode) : watts > SCREEN_OFF_W ? "standby" : "off";
    if (smRaw === "playing" || smRaw === "buffering") mode = "playing";
    else if (smRaw === "paused") mode = "paused";
    else if (smLive && (mode === "off" || mode === "standby") && !metered) mode = "home";
    const ast = cfg.app_entity ? stateObj(hass, cfg.app_entity) : null;
    const appOk = ast && !["unknown", "unavailable", "", "none", "off", "null", "idle"].includes(String(ast.state).trim().toLowerCase());
    const app = strAppName(appOk ? ast.state : a.app_name || a.app_id || "");
    const live = mode !== "off" && mode !== "standby";
    const same = (x, y) => String(x || "").trim().toLowerCase() === String(y || "").trim().toLowerCase();
    if (live) {
      if (app && !STR_HOME_RE.test(stripAccents(app).toLowerCase())) lines.push({ key: "str_app", icon: "mdi:apps", label: t(hass, "str_app"), value: app, entity: appOk ? cfg.app_entity : cfg.state_entity });
      const title = a.media_title && !same(a.media_title, app) ? String(a.media_title) : "";
      if (title) lines.push({ key: "str_title", icon: "mdi:filmstrip", label: t(hass, "spk_title"), value: title, entity: aid, wrap: true });
      if (a.media_series_title) {
        const se = [a.media_season ? `S${a.media_season}` : "", a.media_episode ? `E${a.media_episode}` : ""].filter(Boolean).join(" ");
        lines.push({ key: "str_series", icon: "mdi:television-classic", label: t(hass, "str_series"), value: se ? `${a.media_series_title} \u00b7 ${se}` : String(a.media_series_title), entity: aid, wrap: true });
      } else if (a.media_artist) lines.push({ key: "str_artist", icon: "mdi:account-music", label: t(hass, "spk_artist"), value: String(a.media_artist), entity: aid, wrap: true });
      if (a.media_channel) lines.push({ key: "str_channel", icon: "mdi:numeric", label: t(hass, "str_channel"), value: String(a.media_channel), entity: aid });
      if (a.source && !same(a.source, app) && !same(a.source, a.media_title) && !same(a.source, a.media_channel)) lines.push({ key: "str_source", icon: "mdi:import", label: t(hass, "spk_source"), value: String(a.source), entity: aid });
      const dur = numberOrNull(a.media_duration), pos = numberOrNull(a.media_position);
      if (dur !== null && dur > 0 && pos !== null && (mode === "playing" || mode === "paused")) {
        const at = Date.parse(a.media_position_updated_at || "");
        const left = dur - pos - (mode === "playing" && isFinite(at) ? Math.max(0, (Date.now() - at) / 1000) : 0);
        if (left > 0) lines.push({ key: "str_left", icon: "mdi:timer-sand", label: t(hass, "str_left"), value: keepTogether(formatDuration(left, hass)), entity: aid });
      }
      const vol = numberOrNull(a.volume_level);
      if (vol !== null) lines.push({ key: "str_volume", icon: a.is_volume_muted ? "mdi:volume-off" : vol < 0.34 ? "mdi:volume-low" : vol < 0.67 ? "mdi:volume-medium" : "mdi:volume-high", label: t(hass, "spk_volume"),
        value: keepTogether(a.is_volume_muted ? t(hass, "spk_muted") : `${Math.round(vol * 100)} %`), entity: aid });
    }
    // A source is often the app (Android TV); a title never is.
    // An app named for itself in a word its package says better: Apple's own
    // is named "TV" (com.apple.TVWatchList), not a T.
    const look = app ? strAppLook(app, true) || (!appOk && a.app_id ? strAppLook(a.app_id, true) : null) || strAppLook(app) : strAppLook(a.source, true);
    const draw = { kind, on: mode === "playing", st: mode, app: look, muted: !!a.is_volume_muted && live, brand: streamerBrandOf(cfg, st), channel: a.media_channel ? String(a.media_channel) : "" };
    if (mode === "playing") return out("playing", "str_playing", NT_COLORS.run, draw);
    if (mode === "paused") return out("paused", "str_paused", NT_COLORS.idle, draw);
    if (mode === "home") return out("home", "str_home", NT_COLORS.lit, draw);
    if (mode === "standby") return out("standby", "str_standby", "#fb8c00", draw);
    return out("off", "str_off", NT_COLORS.off, draw);
  }
  if (type === "speaker") {
    // A media player: what it plays and how loud, in the lines.
    const layout = speakerLayoutOf(cfg, st);
    const kind = `spk_${layout}`;
    // A second media player for the same device (HACF #214): a Denon AVR
    // names its source, sound mode and volume, its HEOS entity what plays.
    // The second gives the play state and the track while it plays or is
    // paused, the first keeps the rest.
    const med = speakerMediaOf(hass, cfg);
    const a = med ? { ...((st && st.attributes) || {}), ...med.track } : (st && st.attributes) || {};
    const mediaId = med ? cfg.media_entity : cfg.state_entity;
    // On a smart plug alone, what it draws says it: playing from its
    // threshold (3 W by default), idle below, off when it draws nothing or
    // its plug is off. A media player says more and keeps the say.
    const metered = !!cfg.power_entity && watts !== null && isFinite(threshold) && domainOf(cfg.state_entity) !== "media_player";
    const plugOff = metered && (dead || ["off", "false", "0", "no"].includes(raw) || watts <= SCREEN_OFF_W);
    const playing = metered ? !plugOff && watts >= threshold : raw === "playing" || raw === "buffering" || (!!med && med.playing);
    const paused = !metered && !playing && (raw === "paused" || (!!med && med.paused));
    const offish = metered ? plugOff : !playing && !paused && (dead || ["off", "standby", "unavailable"].includes(raw));
    if (!offish && !metered) {
      const same = (x, y) => String(x || "").trim().toLowerCase() === String(y || "").trim().toLowerCase();
      const src = a.app_name || a.source;
      const channel = a.media_channel ? String(a.media_channel) : "";
      // A radio without a song names the station as its title, a line input
      // names itself: neither is a track, so neither is called a title (#96).
      const radio = !!channel || a.media_content_type === "channel" || SPK_RADIO_URI_RE.test(String(a.media_content_id || ""));
      const stationTitle = radio && !!a.media_title && !a.media_artist && (!channel || same(channel, a.media_title));
      const inputTitle = !stationTitle && !!src && same(src, a.media_title);
      const station = stationTitle ? String(a.media_title) : channel;
      const stationLine = station ? { key: "spk_station", icon: "mdi:radio", label: t(hass, "spk_station"), value: station, entity: mediaId, wrap: true } : null;
      if (a.media_title && !stationTitle && !inputTitle) lines.push({ key: "spk_title", icon: "mdi:music-note", label: t(hass, "spk_title"), value: String(a.media_title), entity: mediaId, wrap: true });
      if (a.media_artist) lines.push({ key: "spk_artist", icon: "mdi:account-music", label: t(hass, "spk_artist"), value: String(a.media_artist), entity: mediaId, wrap: true });
      if (stationLine) lines.push(stationLine);
      if (src && !same(src, station) && (inputTitle || !same(src, a.media_title))) lines.push({ key: "spk_source", icon: "mdi:import", label: t(hass, "spk_source"), value: String(src), entity: cfg.state_entity });
      const vol = numberOrNull(a.volume_level);
      if (vol !== null) lines.push({ key: "spk_volume", icon: a.is_volume_muted ? "mdi:volume-off" : vol < 0.34 ? "mdi:volume-low" : vol < 0.67 ? "mdi:volume-medium" : "mdi:volume-high", label: t(hass, "spk_volume"),
        value: keepTogether(a.is_volume_muted ? t(hass, "spk_muted") : `${Math.round(vol * 100)} %`), entity: cfg.state_entity });
    }
    // An AV receiver's sound mode (Denon, Marantz, Yamaha): a line and its display.
    if (!offish && a.sound_mode) lines.push({ key: "spk_sound_mode", icon: "mdi:surround-sound", label: t(hass, "spk_sound_mode"), value: String(a.sound_mode), entity: cfg.state_entity });
    // A light with it (HACF #263): a LED strip over a record player, lit in
    // its own colour, with a line and a button.
    const ls = cfg.light_entity ? stateObj(hass, cfg.light_entity) : null;
    const lightOn = !!ls && ["on", "true"].includes(String(ls.state).toLowerCase());
    const lrgb = ls && Array.isArray(ls.attributes.rgb_color) ? ls.attributes.rgb_color : null;
    if (ls && !HA_OFFLINE_STATES.includes(String(ls.state).toLowerCase())) lines.push({ key: "spk_light", icon: lightOn ? "mdi:led-strip-variant" : "mdi:led-strip-variant-off", label: t(hass, "section_light"), value: t(hass, lightOn ? "lamp_on" : "lamp_off"), entity: cfg.light_entity });
    const draw = { kind, on: playing, st: playing ? "playing" : paused ? "paused" : offish ? "off" : "idle", muted: !!a.is_volume_muted && !offish, color: speakerColorOf(cfg, st),
      cabinet: !!ls, light: lightOn, lightColor: ttLightColor(cfg.light_entity, lrgb), lightAgo: ttAgo(ls), armAgo: ttAgo(st),
      src: a.source || a.app_name || "", sound: a.sound_mode || "", vol: numberOrNull(a.volume_level),
      title: a.media_title || "", artist: a.media_artist || "", clock: ["smart_clock", "clock_radio", "dab_radio"].includes(layout) ? clockTime(new Date(), hass) : "",
      station: a.media_channel || (a.media_artist ? "" : a.media_title) || "",
      day: layout === "smart_clock" ? (() => { try { return new Date().toLocaleDateString(timeLocale(hass), { weekday: "long", day: "numeric", month: "long" }); } catch (e) { return ""; } })() : "" };
    // Its Google Home alarms and timers, and the alarm's volume (#136).
    const ga = speakerAlarmsOf(hass, cfg, t);
    lines.push(...ga.lines);
    const res = playing ? out("playing", "spk_playing", NT_COLORS.run, draw) : paused ? out("paused", "spk_paused", NT_COLORS.idle, draw)
      : offish ? out("off", "spk_off", NT_COLORS.off, draw) : out("idle", !metered && raw === "on" ? "screen_on" : "spk_idle", NT_COLORS.idle, draw);
    return ga.sliders.length ? { ...res, sliders: ga.sliders } : res;
  }
  if (type === "mobility") {
    // On its charger (#72): unplugged when the plug is off, charging while
    // it draws its threshold or more (40 W by default, a charger tapering
    // off draws less), charged below it. A battery entity gives the level,
    // and says charged at 100 % whatever the plug says.
    const layout = mobilityLayoutOf(cfg, st), kind = `mob_${layout}`;
    // A battery charger (HACF #209) draws far less than a ride's charger:
    // charging from 15 W by default, maintaining below, with the current
    // still running and its green light on.
    const charger = layout === "charger";
    if (charger && (cfg.power_on_threshold === undefined || cfg.power_on_threshold === "")) threshold = CHARGER_ON_W;
    const extra = charger ? { target: CHARGER_TARGETS.includes(cfg.charger_target) ? cfg.charger_target : "battery", vcolor: VEHICLE_COLOR_NAMES.includes(cfg.vehicle_color) ? cfg.vehicle_color : "",
      modes: (Array.isArray(cfg.charger_modes) ? cfg.charger_modes : typeof cfg.charger_modes === "string" ? cfg.charger_modes.split(/[\s,]+/) : []).filter((m) => CHARGER_MODES.includes(m)) } : {};
    const lvUnit = cfg.battery_entity ? unitOf(hass, cfg.battery_entity) : "";
    const lv = cfg.battery_entity && (!lvUnit || lvUnit === "%") ? numericState(hass, cfg.battery_entity) : null;
    const level = lv === null ? null : Math.max(0, Math.min(100, lv));
    if (level !== null) {
      lines.push({ key: "mob_battery", icon: level >= 95 ? "mdi:battery" : `mdi:battery-${Math.max(10, Math.round(level / 10) * 10)}`, label: t(hass, "section_battery"),
        value: keepTogether(`${Math.round(level)} %`), entity: cfg.battery_entity, caution: level <= 15 });
    }
    const isOff = !dead && ["off", "false", "0", "no", "unplugged"].includes(raw);
    const metered = cfg.power_entity && watts !== null && isFinite(threshold);
    if (isOff) return out("off", "mob_unplugged", NT_COLORS.off, { kind, on: false, st: "off", level, ...extra });
    const done = charger ? out("full", "mob_care", NT_COLORS.lit, { kind, on: true, st: "full", level, ...extra })
      : out("full", "mob_charged", NT_COLORS.lit, { kind, on: false, st: "full", level });
    if (level !== null && level >= 100) return done;
    if (metered) return watts >= threshold ? out("charging", "mob_charging", "#fb8c00", { kind, on: true, st: "charging", level, ...extra }) : done;
    // A level alone says nothing of a charger (Cowboy, MySmartBike): only a
    // plug that is on means it sits on one.
    if (level !== null && ["switch", "input_boolean"].includes(domainOf(cfg.state_entity))) return out("charging", "mob_charging", "#fb8c00", { kind, on: true, st: "charging", level, ...extra });
    return out("idle", "mob_plugged", NT_COLORS.idle, { kind, on: false, st: "plugged", level, ...extra });
  }
  if (type === "humidifier") {
    // A tank humidifier (#89): the humidity it reads and the one it aims at,
    // its mist level, its night light and its screen. A tank lifted off the
    // base wins, then a tank run dry.
    const a = (st && st.attributes) || {};
    const own = domainOf(cfg.state_entity) === "humidifier";
    const cur = cfg.current_humidity_entity ? numericState(hass, cfg.current_humidity_entity) : numberOrNull(a.current_humidity);
    const tgt = cfg.target_humidity_entity ? numericState(hass, cfg.target_humidity_entity) : own ? numberOrNull(a.humidity) : null;
    const off = !dead && ["off", "false"].includes(raw);
    const lifted = humTankOut(hass, cfg.tank_lifted_entity);
    const water = humWaterOf(hass, cfg.water_level_entity);
    const lowRaw = cfg.low_water_entity ? String((stateObj(hass, cfg.low_water_entity) || {}).state || "").trim().toLowerCase() : "";
    const empty = (!!cfg.low_water_entity && !/^(ok|normal|sufficient|full|good)$/.test(lowRaw) && heatActive(hass, cfg.low_water_entity)) || (water !== null && water <= .05);
    if (cur !== null) {
      const aim = tgt !== null && !off && Math.round(tgt) !== Math.round(cur);
      lines.push({ key: "humidity", icon: "mdi:water-percent", label: t(hass, "ac_line_humidity"), value: keepTogether(aim ? `${Math.round(cur)} % \u2192 ${Math.round(tgt)} %` : `${Math.round(cur)} %`), entity: cfg.current_humidity_entity || cfg.state_entity });
    }
    if (own && a.mode !== undefined && a.mode !== null && !["", "none"].includes(String(a.mode).toLowerCase())) {
      lines.push({ key: "mode", icon: "mdi:tune-variant", label: t(hass, "line_mode"), value: attrLabel(hass, st, "mode", a.mode, cfg), entity: cfg.state_entity, menu: humidifierModeMenuOf(hass, cfg) ? "hum_mode" : "" });
    }
    const settable = (id) => !!id && ["number", "input_number"].includes(domainOf(id)) && !!stateObj(hass, id);
    const mist = humMistOf(hass, cfg, a);
    if (!settable(cfg.mist_level_entity)) {
      const l = ntLine(hass, cfg, "hum_mist", "mdi:weather-fog", "hum_mist", cfg.mist_level_entity);
      if (l) lines.push({ ...l, menu: humidifierMistMenuOf(hass, cfg) ? "hum_mist" : "" });
    }
    const wl = ntLine(hass, cfg, "hum_water", "mdi:waves-arrow-up", "section_water_level", cfg.water_level_entity);
    if (wl) lines.push(wl);
    const nl = ntLine(hass, cfg, "hum_night", "mdi:weather-night", "hum_night", cfg.night_light_entity);
    if (nl) lines.push(nl);
    // What the card can set, while it is on and has its tank.
    const sliders = [];
    if (!off && !lifted) {
      if (settable(cfg.target_humidity_entity)) sliders.push({ entity: cfg.target_humidity_entity, icon: "mdi:water-percent", label: t(hass, "section_target_humidity") });
      else if (own && !cfg.target_humidity_entity && tgt !== null) {
        sliders.push({ entity: cfg.state_entity, icon: "mdi:water-percent", label: t(hass, "section_target_humidity"), unit: "%", value: tgt,
          min: numberOrNull(a.min_humidity) ?? 30, max: numberOrNull(a.max_humidity) ?? 80, step: numberOrNull(a.target_humidity_step) ?? 1 });
      }
      if (settable(cfg.mist_level_entity)) sliders.push({ entity: cfg.mist_level_entity, icon: "mdi:weather-fog", label: t(hass, "hum_mist") });
    }
    const action = String(a.action || "").toLowerCase();
    // SwitchBot dries its filter (drying), LG and ecobee rest (off, idle).
    const going = !!running && !off && (!action || action === "humidifying") && mist.frac !== 0;
    const draw = { kind: "humidifier", powered: !off, on: going, mist: mist.frac, level: mist.level, hum: cur,
      night: humidifierNightOf(hass, cfg), display: humDisplayOn(hass, cfg.display_entity), water, empty, lifted };
    const done = (r) => ({ ...r, sliders });
    if (lifted) return done(out("lifted", "hum_lifted", NT_COLORS.alarm, draw));
    if (empty) return done(out("empty", "hum_empty", NT_COLORS.alarm, draw));
    if (off) return done(out("off", "ac_off", NT_COLORS.off, draw));
    return done(going ? out("run", "hum_running", "#29a3e0", draw) : out("idle", "ac_idle", NT_COLORS.idle, draw));
  }
  if (type === "water_pump") {
    const layout = pumpLayoutOf(cfg, st);
    if (layout === "circulator") {
      // A heating circulator (#88): its power on the display, the impeller
      // turning at the speed it reports, its head, flow and control mode on
      // lines. Switched on while every value it reports has gone means the
      // link to it is down (Bluetooth, Modbus): no data, not off.
      const add = (key, icon, labelKey, id) => { const l = ntLine(hass, cfg, key, icon, labelKey, id); if (l) lines.push(l); };
      add("circ_speed", "mdi:speedometer", "circ_speed", cfg.speed_entity);
      add("circ_head", "mdi:arrow-collapse-up", "circ_head", cfg.head_entity);
      add("circ_flow", "mdi:waves-arrow-right", "section_water_flow", cfg.flow_entity);
      add("circ_voltage", "mdi:sine-wave", "circ_voltage", cfg.voltage_entity);
      const ms = cfg.control_mode_entity ? stateObj(hass, cfg.control_mode_entity) : null;
      const mode = ms && !HA_OFFLINE_STATES.includes(String(ms.state).toLowerCase()) && String(ms.state) !== "" ? String(ms.state) : "";
      add("circ_mode", "mdi:tune-variant", "circ_mode", mode ? cfg.control_mode_entity : null);
      const model = circModelOf(cfg, st);
      // A circulator draws a few watts at its lowest speed: running from 2 W
      // unless a threshold is set.
      const own = parseFloat(cfg.power_on_threshold);
      const turning = ntRunning(hass, cfg, st, watts, Number.isFinite(own) ? own : 2);
      const rpm = cfg.speed_entity ? numericState(hass, cfg.speed_entity) : null;
      const max = parseFloat(cfg.max_speed);
      const speed = rpm === null ? null : rpm / (Number.isFinite(max) && max > 0 ? max : 4500);
      const fault = !!cfg.fault_entity && heatActive(hass, cfg.fault_entity);
      const values = [cfg.power_entity, cfg.speed_entity, cfg.head_entity, cfg.flow_entity].filter(Boolean);
      const nodata = !dead && NT_ON.includes(raw) && values.length > 0 && values.every((id) => numericState(hass, id) === null);
      const lcd = cfg.power_entity && watts !== null ? `${Math.round(watts)} W` : "";
      const draw = { kind: "circulator", model, speed, lcd, mode: mode.length > 12 ? mode.slice(0, 11) + "\u2026" : mode };
      if (fault) {
        add("heat_fault", "mdi:alert-circle-outline", "heat_fault", cfg.fault_entity);
        return out("fault", "heat_fault", NT_COLORS.alarm, { ...draw, on: false, fault: true });
      }
      if (nodata) return out("nodata", "circ_nodata", "#fb8c00", { ...draw, on: false, nodata: true });
      if (!dead && ["off", "false"].includes(raw)) return out("off", "ac_off", NT_COLORS.off, { ...draw, on: false });
      return turning ? out("run", "circ_running", NT_COLORS.run, { ...draw, on: true }) : out("idle", "ac_idle", NT_COLORS.idle, { ...draw, on: false });
    }
    const pressure = ntValueText(hass, cfg, cfg.pressure_entity);
    if (pressure) lines.push({ key: "pump_pressure", icon: "mdi:gauge", label: t(hass, "section_pressure"), value: keepTogether(pressure), entity: cfg.pressure_entity });
    let level = null;
    let levelText = null;
    if (cfg.level_entity) {
      const v = numericState(hass, cfg.level_entity);
      if (v !== null) {
        const max = parseFloat(cfg.level_max);
        const pct = unitOf(hass, cfg.level_entity) === "%";
        level = pct ? v / 100 : Number.isFinite(max) && max > 0 ? v / max : null;
        levelText = ntValueText(hass, cfg, cfg.level_entity);
        lines.push({ key: "pump_level", icon: "mdi:waves-arrow-up", label: t(hass, "section_water_level"), value: keepTogether(levelText), entity: cfg.level_entity });
      }
    }
    const alarm = layout === "sump" && (ntOnOff(hass, cfg.high_level_entity) || (level !== null && level >= 0.9));
    const on = !!running || alarm;
    // A pump on a metered plug left on pumps when it draws power, so
    // the plug cut means it cannot pump at all: off, in red on a sump pump,
    // the water rising with nothing to take it away. Without a power meter
    // the switch is the pump's own and off is only waiting.
    const cut = !dead && !!cfg.power_entity && ["off", "false"].includes(raw) && !alarm;
    if (cut) return out("off", "wp_off", layout === "sump" ? NT_COLORS.alarm : NT_COLORS.off, { kind: layout, on: false, alarm: false, level, lcd: "OFF" });
    const lcd = layout === "sump" ? levelText || "" : pressure || (cfg.power_entity && watts !== null ? `${Math.round(watts)} W` : "");
    if (alarm) return out("alarm", "wp_high", NT_COLORS.alarm, { kind: "sump", on, alarm, level, lcd });
    return out(on ? "run" : "idle", on ? "wp_pumping" : "ac_idle", on ? NT_COLORS.run : NT_COLORS.idle, { kind: layout, on, alarm: false, level, lcd });
  }
  if (type === "filament_dryer") {
    const isOff = !dead && raw === "off" && !(cfg.power_entity && watts !== null && watts >= threshold);
    if (tmp) lines.push({ key: "nt_temp", icon: "mdi:thermometer", label: t(hass, "temperature"), value: keepTogether(tmp.text), entity: cfg.temperature_entity || cfg.state_entity });
    const hum = ntLine(hass, cfg, "nt_humidity", "mdi:water-percent", "ac_line_humidity", cfg.humidity_entity);
    if (hum) lines.push(hum);
    const drying = !isOff && (!!running || /dry|heat|sech|trock/.test(raw));
    const hv = cfg.humidity_entity ? numericState(hass, cfg.humidity_entity) : null;
    const draw = { kind: "dryer", on: drying, ...fdLook(cfg), lcd: tmp ? tmp.text : "", hum: hv === null ? "" : `${Math.round(hv)}%` };
    if (isOff) return out("off", "ac_off", NT_COLORS.off, draw);
    return drying ? out("drying", "fd_drying", NT_COLORS.heat, draw) : out("idle", "ac_idle", NT_COLORS.idle, draw);
  }
  if (type === "floor_heating" || type === "sauna") {
    const isOff = !dead && raw === "off" && !(cfg.power_entity && watts !== null && watts >= threshold);
    if (tmp) lines.push({ key: "nt_temp", icon: "mdi:thermometer", label: t(hass, "temperature"), value: keepTogether(tmp.text), entity: cfg.temperature_entity || cfg.state_entity });
    const target = ntTarget(hass, cfg, st);
    // Heating or cooling (#151): a switch of its own, or the climate entity's
    // modes, changed from the line.
    if (type === "floor_heating") {
      const cs = cfg.cooling_entity ? stateObj(hass, cfg.cooling_entity) : null;
      const fm = floorHvacMenuOf(hass, cfg);
      if (cs && !HA_OFFLINE_STATES.includes(String(cs.state).toLowerCase())) {
        const c = NT_ON.includes(String(cs.state).toLowerCase()) || /cool|froid|kuehl|kuhl|frio|fredd/.test(stripAccents(String(cs.state)).toLowerCase());
        lines.push({ key: "floor_mode", icon: c ? "mdi:snowflake" : "mdi:fire", label: t(hass, "line_mode"), value: t(hass, c ? "ac_cooling" : "ac_heating"), entity: cfg.cooling_entity,
          toggle: ["switch", "input_boolean"].includes(domainOf(cfg.cooling_entity)) && entityUsable(hass, cfg.cooling_entity) ? cfg.cooling_entity : "" });
      } else if (fm) {
        lines.push({ key: "floor_mode", icon: fm.current === "cool" ? "mdi:snowflake" : "mdi:fire", label: t(hass, "line_mode"), value: hvacLabel(hass, fm.current), entity: cfg.state_entity, menu: "floor_hvac" });
      }
    }
    const draw = type === "sauna"
      ? { kind: "sauna", on: !!running && !isOff, temp: tmp ? tmp.v : null, lcd: tmp ? tmp.text : "" }
      : { kind: "floor", on: !!running && !isOff, electric: floorLayoutOf(cfg) === "electric", lcd: tmp ? tmp.text : "" };
    if (isOff) return out("off", "ac_off", NT_COLORS.off, { ...draw, on: false });
    if (type === "sauna" && tmp && target !== null && tmp.v >= target - 3) return out("ready", "sauna_ready", NT_COLORS.lit, { ...draw, on: true });
    // A floor that cools (myVAILLANT, MELCloud), or a heat pump switched to
    // cooling (#151): cold water runs in its loop.
    const coolSt = cfg.cooling_entity ? stateObj(hass, cfg.cooling_entity) : null;
    const coolMode = coolSt && !HA_OFFLINE_STATES.includes(String(coolSt.state).toLowerCase()) ? NT_ON.includes(String(coolSt.state).toLowerCase()) || /cool|froid|kuehl|kuhl|frio|fredd/.test(stripAccents(String(coolSt.state)).toLowerCase()) : null;
    const cooling = !!running && (coolMode === true || String((st && st.attributes && st.attributes.hvac_action) || "").toLowerCase() === "cooling" || raw === "cool");
    if (cooling) return out("cool", "ac_cooling", "#29b6f6", { ...draw, on: !draw.electric, cool: true });
    return running ? out("heat", "ac_heating", NT_COLORS.heat, draw) : out("idle", "ac_idle", NT_COLORS.idle, draw);
  }
  if (type === "spa") {
    const isOff = !dead && raw === "off";
    const bubbles = ntOnOff(hass, cfg.bubbles_entity);
    const lit = ntOnOff(hass, cfg.light_entity);
    if (tmp) lines.push({ key: "nt_temp", icon: "mdi:thermometer", label: t(hass, "temperature"), value: keepTogether(tmp.text), entity: cfg.temperature_entity || cfg.state_entity });
    const heating = !!running && !isOff && String((st && st.attributes && st.attributes.hvac_action) || "").toLowerCase() !== "cooling" && raw !== "cooling";
    const draw = { kind: "spa", on: heating || bubbles, heating, bubbles, lit, steam: heating || bubbles, lcd: tmp ? tmp.text : "" };
    if (bubbles) return out("bubbles", "spa_bubbles", NT_COLORS.run, draw);
    if (isOff) return out("off", "ac_off", NT_COLORS.off, draw);
    return heating ? out("heat", "ac_heating", NT_COLORS.heat, draw) : out("idle", "ac_idle", NT_COLORS.idle, draw);
  }
  if (type === "aquarium") {
    if (tmp) lines.push({ key: "nt_temp", icon: "mdi:thermometer", label: t(hass, "temperature"), value: keepTogether(tmp.text), entity: cfg.temperature_entity || cfg.state_entity });
    const draw = { kind: "aquarium", on: !!running, lcd: tmp ? tmp.text : "", heater: cfg.power_entity && watts !== null ? watts >= threshold : false };
    return running ? out("lit", "aq_lit", NT_COLORS.lit, draw) : out("off", "aq_dark", NT_COLORS.off, draw);
  }
  if (type === "meter") {
    const layout = meterLayoutOf(cfg, st);
    const v = numberOrNull(st && st.state);
    // Today's use and the index, on lines and on the meter (#68).
    const today = ntValueText(hass, cfg, cfg.today_entity);
    if (today) lines.push({ key: "meter_today", icon: "mdi:calendar-today", label: t(hass, "today_line"), value: keepTogether(today), entity: cfg.today_entity });
    const indexV = cfg.total_entity ? numericState(hass, cfg.total_entity) : null;
    const tariffSt = cfg.tariff_entity ? stateObj(hass, cfg.tariff_entity) : null;
    const tariff = tariffSt && !["unknown", "unavailable"].includes(String(tariffSt.state)) ? String(tariffSt.state) : "";
    if (tariff) lines.push({ key: "meter_tariff", icon: "mdi:clock-time-four-outline", label: t(hass, "section_tariff"), value: tariff, entity: cfg.tariff_entity });
    // Which way the power flows (#77): below zero it feeds in, as most smart
    // meter readers report it, unless the meter is set to one direction; at
    // zero nothing is used.
    const direction = ["import", "export", "inverted"].includes(cfg.meter_direction) ? cfg.meter_direction : "auto";
    // GoodWe's active_power counts what goes out as positive.
    const flowOf = (w) => direction === "inverted" ? (Math.abs(w) < 1 ? "none" : w > 0 ? "export" : "import")
      : direction === "export" ? (Math.abs(w) < 1 ? "none" : "export")
      : direction === "import" ? (w < 1 ? "none" : "import")
      : Math.abs(w) < 1 ? "none" : w < 0 ? "export" : "import";
    const high = parseFloat(cfg.high_power);
    const highW = Number.isFinite(high) ? high : 3000;
    const exportIdx = cfg.export_total_entity ? numericState(hass, cfg.export_total_entity) : null;
    const exportLine = () => {
      if (exportIdx === null) return;
      const u = unitOf(hass, cfg.export_total_entity);
      lines.push({ key: "meter_export_index", icon: "mdi:transmission-tower-export", label: t(hass, "meter_export_index"),
        value: keepTogether(`${netNumber(hass, exportIdx, 3)}${u ? ` ${u}` : ""}`), entity: cfg.export_total_entity });
    };
    if (layout === "clamp") {
      // Two clamps in the panel (HACF #249): each its power, its name, its
      // line; the state from what both draw.
      const chOf = (id, nameCfg) => {
        const cs = id ? stateObj(hass, id) : null;
        if (!id || !cs) return null;
        const cv = numberOrNull(cs.state);
        const u = unitOf(hass, id) || "W";
        const w = cv === null ? null : /^k(w|va)$/i.test(u) ? cv * 1000 : cv;
        const name = nameCfg || (cs.attributes || {}).friendly_name || id;
        const text = cv === null ? t(hass, "ev_offline") : `${Math.abs(cv) < 10 && cv % 1 ? netNumber(hass, Math.abs(cv), 1) : Math.round(Math.abs(cv))} ${u}`;
        return { w, name, text, unav: cv === null, flow: w === null ? "none" : flowOf(w), heavy: w !== null && Math.abs(w) >= highW, entity: id };
      };
      // One to three clamps: a Shelly EM has two, a Pro 3EM three; more
      // take a second card.
      const chs = [chOf(cfg.state_entity, cfg.clamp_1_name), chOf(cfg.clamp_2_entity, cfg.clamp_2_name), chOf(cfg.clamp_3_entity, cfg.clamp_3_name)];
      const a = chs[0];
      for (const [ch, key] of chs.map((x, i) => [x, `clamp_${i + 1}`])) if (ch) lines.push({ key, icon: ch.flow === "export" ? "mdi:transmission-tower-export" : "mdi:current-ac", label: ch.name, value: keepTogether(ch.text), entity: ch.entity, caution: ch.heavy });
      const draw = { kind: "meter_clamp", on: chs.some((ch) => ch && ch.flow !== "none"), chs: chs.filter(Boolean) };
      if (!a || a.unav) return out("unav", "ev_offline", NT_COLORS.unav, { ...draw, unav: true });
      const total = chs.reduce((sum, ch) => sum + (ch && ch.w !== null ? ch.w : 0), 0);
      const flow = flowOf(total);
      if (flow === "none") return out("idle", "meter_idle", NT_COLORS.idle, draw);
      if (flow === "export") return out("export", "meter_export", NT_COLORS.lit, draw);
      const heavy = Math.abs(total) >= highW;
      return out(heavy ? "high" : "low", heavy ? "meter_high" : "meter_low", heavy ? NT_COLORS.high : NT_COLORS.idle, draw);
    }
    if (layout === "linky") {
      exportLine();
      if (v === null) return out("unav", "ev_offline", NT_COLORS.unav, { kind: "linky", on: false, unav: true, lcd: "", label: "" });
      const unit = unitOf(hass, cfg.state_entity) || "VA";
      // An index (linkytic's BASE) is no power; DSMR reports kW.
      const isIndex = /wh$/i.test(unit);
      const kilo = /^k(w|va)$/i.test(unit);
      const w = isIndex ? 0 : kilo ? v * 1000 : v;
      const flow = flowOf(w);
      const heavy = Math.abs(w) >= highW;
      const value = `${isIndex || kilo ? netNumber(hass, Math.abs(v), isIndex ? 0 : 2) : Math.round(Math.abs(v))} ${unit}`;
      const draw = { kind: "linky", on: true, heavy, still: flow === "none", exp: flow === "export", lcd: value, label: unit.toUpperCase() === "VA" ? "PAPP" : "SINSTS", tariff: tariff.toUpperCase().slice(0, 6) };
      if (flow === "none") return out("idle", "meter_idle", NT_COLORS.idle, draw);
      if (flow === "export") return out("export", "meter_export", NT_COLORS.lit, draw);
      return out(heavy ? "high" : "low", heavy ? "meter_high" : "meter_low", heavy ? NT_COLORS.high : NT_COLORS.idle, draw);
    }
    const kind = `meter_${layout}`;
    if (v === null) return out("unav", "ev_offline", NT_COLORS.unav, { kind, on: false, unav: true, lcd: "", counter: indexV !== null ? String(indexV) : "", today });
    // The state is either a rate (W, kW, m3/h, L/min), drawn on the display,
    // or an index (kWh, m3, L), drawn on the drums and running while it
    // moved in the last two minutes.
    const unit = unitOf(hass, cfg.state_entity) || "";
    const rate = /^(m?w|kw|va|kva|.*\/(h|min|s))$/i.test(unit.replace(/\s/g, "")) || ["power", "volume_flow_rate", "apparent_power"].includes(String((st.attributes || {}).device_class || ""));
    const moved = st.last_changed ? Date.now() - Date.parse(st.last_changed) < 120000 : false;
    const electric = layout === "box" || layout === "dome";
    const on = rate ? v > 0 : moved;
    // A rate below zero on an electric meter is power fed in: the display
    // shows its size, the state says which way it goes.
    const shown = rate && electric ? Math.abs(v) : v;
    const text = `${netNumber(hass, shown, Math.abs(shown) < 10 && shown % 1 ? 2 : Math.abs(shown) < 100 && shown % 1 ? 1 : 0)}${unit ? ` ${unit}` : ""}`;
    const counter = indexV !== null ? String(indexV) : !rate ? String(v) : "";
    // The live reading on a line of its own, first: the power, or the flow.
    const feeding = rate && electric && flowOf(v) === "export";
    if (rate) {
      lines.unshift({ key: "meter_live", icon: feeding ? "mdi:transmission-tower-export" : electric ? "mdi:flash" : layout === "gas" ? "mdi:fire" : "mdi:water",
        label: t(hass, feeding ? "meter_export" : electric ? "power" : "meter_flow"), value: keepTogether(text), entity: cfg.state_entity });
    }
    if (indexV !== null) {
      lines.push({ key: "meter_index", icon: "mdi:counter", label: t(hass, "meter_index"),
        value: keepTogether(`${netNumber(hass, indexV, 3)}${unitOf(hass, cfg.total_entity) ? ` ${unitOf(hass, cfg.total_entity)}` : ""}`), entity: cfg.total_entity });
    }
    if (electric) exportLine();
    // An electric meter read from its index takes its live power from the
    // power entity when there is one: the display shows it, and high use
    // is worked out from it (#68).
    let live = rate ? { v, unit } : null;
    if (!live && electric && cfg.power_entity) {
      const p = numericState(hass, cfg.power_entity);
      if (p !== null) live = { v: p, unit: unitOf(hass, cfg.power_entity) || "W" };
    }
    const watts = live && electric ? (/^k(w|va)$/i.test(live.unit.replace(/\s/g, "")) ? live.v * 1000 : live.v) : null;
    const flow = watts !== null ? flowOf(watts) : null;
    const heavy = watts !== null && Math.abs(watts) >= highW;
    const liveText = live && !rate ? `${netNumber(hass, Math.abs(live.v), Math.abs(live.v) < 10 && live.v % 1 ? 2 : 0)} ${live.unit}` : text;
    const lcd = rate || electric ? liveText : "";
    // Today's use under the display, unless the display already says it.
    const draw = { kind, on: on || (!!live && live.v !== 0), heavy, still: flow === "none", exp: flow === "export", lcd, counter, today: today && today !== lcd ? today : "" };
    if (electric) {
      if (flow === "none") return out("idle", "meter_idle", NT_COLORS.idle, draw);
      if (flow === "export") return out("export", "meter_export", NT_COLORS.lit, draw);
      return out(heavy ? "high" : "low", heavy ? "meter_high" : "meter_low", heavy ? NT_COLORS.high : NT_COLORS.idle, draw);
    }
    return on ? out("low", "meter_flowing", NT_COLORS.run, draw) : out("idle", "meter_idle", NT_COLORS.idle, draw);
  }
  // A Christmas tree.
  const draw = { kind: "tree", on: !!running, palette: TREE_PALETTES[cfg.tree_palette] ? cfg.tree_palette : "multicolor", presents: treePresents(cfg) };
  return running ? out("lit", "tree_on", NT_COLORS.lit, draw) : out("off", "tree_off", NT_COLORS.off, draw);
}
// Each new type's switch, unless the card has a power switch of its own; the
// spa's bubbles have theirs.
// A BBQ probe's target, a step down and a step up (#156): the one whose
// slider is open, else the first one set in a number or an input_number.
function bbqTargetControls(hass, cfg) {
  if (cfg.bbq_controls === false) return [];
  const ids = ["probe", "probe_2", "probe_3", "probe_4"].map((k) => cfg[`${k}_target_entity`]).filter((id) => id && ["number", "input_number"].includes(domainOf(id)));
  const id = ids.includes(cfg.__bbq_slide) ? cfg.__bbq_slide : ids.find((x) => numericState(hass, x) !== null);
  if (!id) return [];
  const st = stateObj(hass, id), a = (st && st.attributes) || {}, cur = numericState(hass, id);
  if (cur === null) return [];
  const step = numberOrNull(a.step) || 1, lo = numberOrNull(a.min), hi = numberOrNull(a.max);
  const dec = String(step).includes(".") ? String(step).split(".")[1].length : 0;
  const at = (x) => String(Number((Math.round(Math.min(hi ?? Infinity, Math.max(lo ?? -Infinity, x)) / step) * step).toFixed(dec)));
  return [{ key: "th_down", entity: id, icon: "mdi:minus", label: t(hass, "th_down"), value: at(cur - step) },
    { key: "th_up", entity: id, icon: "mdi:plus", label: t(hass, "th_up"), value: at(cur + step) }];
}
// A heated blanket's buttons (#157): each side on and off, and its level a
// step down and a step up, the side whose slider is open, else the first;
// a climate without a level steps its target.
function blanketControls(hass, cfg) {
  const out = [];
  const dual = blanketDual(cfg) && blanketLayoutOf(cfg, stateObj(hass, cfg.state_entity)) === "bed";
  const power = (id, key, label) => {
    const s = id ? stateObj(hass, id) : null;
    if (!s || !["switch", "input_boolean", "light", "climate", "fan"].includes(domainOf(id))) return;
    const raw = String(s.state).toLowerCase();
    out.push({ key, entity: id, icon: "mdi:power", label, on: domainOf(id) === "climate" ? raw !== "off" && !HA_OFFLINE_STATES.includes(raw) : NT_ON.includes(raw) });
  };
  power(cfg.state_entity, "toggle", t(hass, dual ? "hb_zone_left" : "toggle"));
  if (dual) power(cfg.zone_2_entity, "hb_toggle_2", t(hass, "hb_zone_right"));
  if (cfg.blanket_controls === false) return out;
  const asLevel = (id) => id && ["number", "input_number", "select", "input_select"].includes(domainOf(id)) ? id : null;
  const ids = [cfg.heat_level_entity || asLevel(cfg.state_entity), dual ? cfg.heat_level_2_entity || asLevel(cfg.zone_2_entity) : null].filter(Boolean);
  const id = ids.includes(cfg.__bbq_slide) ? cfg.__bbq_slide : ids.find((x) => blanketLevelOf(hass, x));
  const lv = id ? blanketLevelOf(hass, id) : null;
  if (lv && ["select", "input_select"].includes(lv.dom)) {
    const i = lv.options.indexOf(lv.cur);
    if (i < 0) return out;
    out.push({ key: "th_down", entity: id, icon: "mdi:minus", label: t(hass, "th_down"), option: lv.options[Math.max(0, i - 1)] },
      { key: "th_up", entity: id, icon: "mdi:plus", label: t(hass, "th_up"), option: lv.options[Math.min(lv.options.length - 1, i + 1)] });
    return out;
  }
  let target = lv && lv.v !== undefined ? id : null;
  if (!target && !ids.length && domainOf(cfg.state_entity) === "climate" && numberOrNull(((stateObj(hass, cfg.state_entity) || {}).attributes || {}).temperature) !== null) target = cfg.state_entity;
  if (!target) return out;
  const st = stateObj(hass, target), a = (st && st.attributes) || {};
  const clim = domainOf(target) === "climate";
  const cur = clim ? numberOrNull(a.temperature) : numericState(hass, target);
  if (cur === null) return out;
  const step = numberOrNull(clim ? a.target_temp_step : a.step) || (clim ? .5 : 1), lo = numberOrNull(clim ? a.min_temp : a.min), hi = numberOrNull(clim ? a.max_temp : a.max);
  const dec = String(step).includes(".") ? String(step).split(".")[1].length : 0;
  const at = (x) => String(Number((Math.round(Math.min(hi ?? Infinity, Math.max(lo ?? -Infinity, x)) / step) * step).toFixed(dec)));
  out.push({ key: "th_down", entity: target, icon: "mdi:minus", label: t(hass, "th_down"), value: at(cur - step) },
    { key: "th_up", entity: target, icon: "mdi:plus", label: t(hass, "th_up"), value: at(cur + step) });
  return out;
}
function ntControls(hass, cfg, type) {
  const out = [];
  if (type === "heated_blanket") return blanketControls(hass, cfg);
  if (type === "bbq_thermometer") return bbqTargetControls(hass, cfg);
  const st = stateObj(hass, cfg.state_entity);
  if (st && !cfg.toggle_entity && type !== "meter" && type !== "fingerbot" && type !== "power_strip" && (["light", "switch", "input_boolean", "valve"].includes(domainOf(cfg.state_entity)) || (type === "humidifier" && domainOf(cfg.state_entity) === "humidifier"))) {
    out.push({ key: "toggle", entity: cfg.state_entity, icon: type === "valve" ? (["on", "open", "opening"].includes(String(st.state).toLowerCase()) ? "mdi:valve-open" : "mdi:valve-closed") : type === "christmas_tree" ? "mdi:pine-tree" : type === "aquarium" ? "mdi:lightbulb" : type === "mobility" ? "mdi:power-plug" : "mdi:power", label: t(hass, "toggle"),
      on: ["on", "open", "opening"].includes(String(st.state).toLowerCase()) });
  }
  if (type === "gas_fireplace") {
    if (cfg.fan_entity && stateObj(hass, cfg.fan_entity) && ["fan", "switch", "input_boolean"].includes(domainOf(cfg.fan_entity))) out.push({ key: "gf_fan", entity: cfg.fan_entity, icon: "mdi:fan", label: t(hass, "section_fan"), on: ntOnOff(hass, cfg.fan_entity) });
    if (cfg.light_entity && stateObj(hass, cfg.light_entity) && ["light", "switch", "input_boolean"].includes(domainOf(cfg.light_entity))) out.push({ key: "gf_light", entity: cfg.light_entity, icon: "mdi:lightbulb", label: t(hass, "section_light"), on: ntOnOff(hass, cfg.light_entity) });
  }
  if (type === "speaker" && st && ["playing", "paused", "buffering", "idle", "on"].includes(String(st.state).toLowerCase())) {
    // Play and pause go to the second media player while it plays (#214).
    const med = speakerMediaOf(hass, cfg);
    const playing = ["playing", "buffering"].includes(String(st.state).toLowerCase()) || (!!med && med.playing);
    out.push({ key: "play_pause", entity: med && (med.playing || med.paused) ? cfg.media_entity : cfg.state_entity, icon: playing ? "mdi:pause" : "mdi:play", label: t(hass, "play_pause"), on: playing, service: "media_play_pause" });
  }
  // The LED strip over a record player (HACF #263).
  if (type === "speaker" && cfg.light_entity && stateObj(hass, cfg.light_entity) && ["light", "switch", "input_boolean"].includes(domainOf(cfg.light_entity))) out.push({ key: "spk_light", entity: cfg.light_entity, icon: "mdi:led-strip-variant", label: t(hass, "section_light"), on: ntOnOff(hass, cfg.light_entity) });
  // A finger bot's press (HACF #163): a press on a button, on in click mode
  // (it lifts its arm by itself), on and off in switch mode. And the plug
  // that charges it, when it has one.
  if (type === "fingerbot" && st) {
    const dom = domainOf(cfg.state_entity), raw = String(st.state).toLowerCase();
    const ms = cfg.bot_mode_entity ? String((stateObj(hass, cfg.bot_mode_entity) || {}).state || "").toLowerCase() : "";
    const switchMode = /switch|toggle|interrupt|schalter/.test(ms) || (!ms && (st.attributes || {}).switch_mode === true);
    if (["button", "input_button", "script"].includes(dom)) out.push({ key: "fb_press", entity: cfg.state_entity, icon: "mdi:gesture-tap-button", label: t(hass, "fb_press") });
    else if (["switch", "input_boolean"].includes(dom)) out.push({ key: "fb_press", entity: cfg.state_entity, icon: switchMode ? "mdi:power" : "mdi:gesture-tap-button", label: t(hass, switchMode ? "toggle" : "fb_press"),
      on: switchMode && NT_ON.includes(raw), ...(switchMode ? {} : { service: "turn_on" }) });
    if (cfg.plug_entity && stateObj(hass, cfg.plug_entity) && ["switch", "input_boolean"].includes(domainOf(cfg.plug_entity))) {
      out.push({ key: "fb_plug", entity: cfg.plug_entity, icon: "mdi:power-plug-battery", label: t(hass, "fb_charge"), on: ntOnOff(hass, cfg.plug_entity) });
    }
  }
  // A cover's three buttons (#109): its own services, the tilt ones for a
  // pergola that only turns its louvers, only those its features list. An
  // awning opens down and closes up; a pergola opens and closes its louvers.
  if (type === "cover" && st) {
    const a = st.attributes || {}, f = Number(a.supported_features), layout = coverLayoutOf(cfg, st);
    const has = (bit) => !Number.isFinite(f) || f <= 0 || (f & bit) > 0;
    const tiltOnly = layout === "pergola" && a.current_tilt_position !== undefined && a.current_position === undefined;
    const sv = tiltOnly ? ["open_cover_tilt", "stop_cover_tilt", "close_cover_tilt"] : ["open_cover", "stop_cover", "close_cover"];
    const bits = tiltOnly ? [16, 64, 32] : [1, 8, 2];
    const icons = layout === "pergola" ? ["mdi:blinds-open", "mdi:stop", "mdi:blinds"] : layout === "curtain" ? ["mdi:curtains", "mdi:stop", "mdi:curtains-closed"] : layout === "awning" ? ["mdi:arrow-down", "mdi:stop", "mdi:arrow-up"] : ["mdi:arrow-up", "mdi:stop", "mdi:arrow-down"];
    const btn = [{ key: "cov_open", label: t(hass, "cov_open_btn") }, { key: "cov_stop", label: t(hass, "stop") }, { key: "cov_close", label: t(hass, "cov_close_btn") }]
      .map((b, i) => ({ ...b, entity: cfg.state_entity, icon: icons[i], service: sv[i], bit: bits[i] })).filter((b) => has(b.bit));
    // Retracting first on an awning, so its buttons read up, stop, down.
    out.push(...(layout === "awning" ? btn.slice().reverse() : btn).map(({ bit, ...b }) => b));
    if (cfg.light_entity && stateObj(hass, cfg.light_entity)) out.push({ key: "cov_light", entity: cfg.light_entity, icon: "mdi:lightbulb", label: t(hass, "cov_light"), on: ntOnOff(hass, cfg.light_entity) });
  }
  if (type === "detector" && cfg.test_entity) out.push({ key: "det_test", entity: cfg.test_entity, icon: "mdi:bell-ring-outline", label: t(hass, "sec_test") });
  if (type === "spa" && cfg.bubbles_entity && ["switch", "input_boolean", "fan"].includes(domainOf(cfg.bubbles_entity))) {
    out.push({ key: "bubbles", entity: cfg.bubbles_entity, icon: "mdi:chart-bubble", label: t(hass, "section_bubbles"), on: ntOnOff(hass, cfg.bubbles_entity) });
  }
  return out;
}

// The heating parts of #81 to #84: a buffer tank, a fresh water station,
// solar thermal collectors and a log stove. They read temperatures more than
// a state, so they are read here, apart from the other new types.
const HEAT_NT = ["storage_tank", "fresh_water_station", "solar_thermal", "wood_stove"];
const COLLECTOR_STYLES = ["flat", "tubes"];
// A source or a consumer of a tank is idle on these, and on a number at 0.
const HEAT_IDLE = ["off", "false", "0", "no", "idle", "standby", "none", "unknown", "unavailable", "", "aus", "inactive", "closed", "stopped", "paused", "nein",
  "ok", "normal", "no_fault", "no_error", "clear", "good"];
function heatActive(hass, id) {
  const s = id ? stateObj(hass, id) : null;
  if (!s) return false;
  const raw = String(s.state).trim().toLowerCase();
  const n = numberOrNull(s.state);
  if (n !== null) return n > 0;
  return !HEAT_IDLE.includes(raw);
}
// A temperature in degrees Celsius for the colours, whatever its unit.
function heatCelsius(hass, id, v) {
  return /f/i.test(unitOf(hass, id)) ? (v - 32) * 5 / 9 : v;
}
function heatNum(v, def) {
  const n = numberOrNull(v);
  return n === null ? def : n;
}
// A temperature line, as Home Assistant prints it.
function heatTempLine(hass, cfg, key, icon, labelKey, id) {
  const v = id ? numericState(hass, id) : null;
  if (v === null) return null;
  return { key, icon, label: t(hass, labelKey), value: keepTogether(tempText(hass, cfg, id, v, temperatureUnit(hass, id))), entity: id };
}
// The difference between two temperatures, as a line.
function heatDeltaLine(hass, cfg, key, a, b) {
  const va = a ? numericState(hass, a) : null, vb = b ? numericState(hass, b) : null;
  if (va === null || vb === null) return null;
  const unit = /f/i.test(temperatureUnit(hass, a)) ? "\u00b0F" : "K";
  return { key, icon: "mdi:delta", label: t(hass, "heat_delta"), value: keepTogether(`${fixedTemp(hass, va - vb, 1)} ${unit}`), entity: a };
}
function collectorStyleOf(cfg, st) {
  if (COLLECTOR_STYLES.includes(cfg.collector_style)) return cfg.collector_style;
  const hay = stripAccents(`${cfg.state_entity || ""} ${cfg.collector_temperature_entity || ""} ${cfg.name || ""} ${stHay(st)}`).toLowerCase();
  return /tube|vacuum|vakuum|rohre|roehre|evacuated|sous.?vide/.test(hay) ? "tubes" : "flat";
}
function heatReadOf(type, hass, cfg, st) {
  const lines = [];
  const raw = st ? String(st.state).trim().toLowerCase() : "";
  const dead = !st || ["unavailable", "unknown", "none", ""].includes(raw);
  const out = (mode, labelKey, color, draw) => ({ mode, label: t(hass, labelKey), color, lines, draw: { ...draw, unav: mode === "unav" } });
  const fault = cfg.fault_entity && heatActive(hass, cfg.fault_entity);
  const faultLine = () => {
    const f = ntLine(hass, cfg, "heat_fault", "mdi:alert-circle-outline", "heat_fault", cfg.fault_entity);
    if (f) lines.push({ ...f, caution: fault });
  };

  if (type === "storage_tank") {
    // One to five temperatures, top to bottom; the state entity alone is a
    // tank with one probe.
    const ids = entityEntries(cfg.temperature_entities, 5).map((e) => e.entity);
    // A water_heater or a climate entity carries its reading in an attribute.
    const probes = (ids.length ? ids : [cfg.state_entity]).map((id) => ({ id, v: id ? numericState(hass, id) ?? numberOrNull(((stateObj(hass, id) || {}).attributes || {}).current_temperature) : null })).filter((p) => p.v !== null);
    if (!probes.length) return out("unav", "ev_offline", NT_COLORS.unav, { kind: "tank", temps: [] });
    const cs = probes.map((p) => heatCelsius(hass, p.id, p.v));
    const fahrenheit = /f/i.test(temperatureUnit(hass, probes[0].id));
    const lo = heatNum(cfg.charge_min_temp, fahrenheit ? 86 : 30), hi = Math.max(lo + 1, heatNum(cfg.charge_max_temp, fahrenheit ? 140 : 60));
    const loC = heatCelsius(hass, probes[0].id, lo), hiC = heatCelsius(hass, probes[0].id, hi);
    const own = cfg.charge_entity ? numericState(hass, cfg.charge_entity) : null;
    const charge = own !== null ? Math.max(0, Math.min(100, own))
      : 100 * cs.reduce((a, c) => a + Math.max(0, Math.min(1, (c - loC) / (hiC - loC))), 0) / cs.length;
    const srcs = entityEntries(cfg.sources, 6), cons = entityEntries(cfg.consumers, 6);
    const name = (e) => e.name || (stateObj(hass, e.entity) && stateObj(hass, e.entity).attributes.friendly_name) || humanizeEntityId(e.entity);
    const onSrc = srcs.filter((e) => heatActive(hass, e.entity)), onCon = cons.filter((e) => heatActive(hass, e.entity));
    lines.push({ key: "tank_charge", icon: "mdi:battery-heart-variant", label: t(hass, "tank_charge"), value: keepTogether(`${Math.round(charge)} %`), entity: cfg.charge_entity || probes[0].id });
    const vol = heatNum(cfg.tank_volume, null);
    if (vol && vol > 0) {
      // The heat above the cold temperature: litres x 4.186 kJ per kelvin.
      const meanC = cs.reduce((a, c) => a + c, 0) / cs.length;
      const kwh = Math.max(0, vol * 4.186 * (meanC - loC) / 3600);
      lines.push({ key: "tank_energy", icon: "mdi:lightning-bolt", label: t(hass, "tank_energy"), value: keepTogether(`${netNumber(hass, kwh, kwh < 10 ? 1 : 0)} kWh`), entity: probes[0].id });
    }
    if (srcs.length) lines.push({ key: "tank_sources", icon: "mdi:fire", label: t(hass, "tank_sources"), value: onSrc.length ? onSrc.map(name).join(", ") : t(hass, "tank_none"), entity: (onSrc[0] || srcs[0]).entity, wrap: true });
    if (cons.length) lines.push({ key: "tank_consumers", icon: "mdi:radiator", label: t(hass, "tank_consumers"), value: onCon.length ? onCon.map(name).join(", ") : t(hass, "tank_none"), entity: (onCon[0] || cons[0]).entity, wrap: true });
    const loading = onSrc.length > 0;
    const draw = { kind: "tank", on: loading || onCon.length > 0, temps: cs, labels: probes.map((p) => screenTemp(hass, cfg, p.id, p.v)), charge, loading, drawing: onCon.length > 0 };
    if (loading) return out("loading", "tank_loading", NT_COLORS.heat, draw);
    if (charge >= 80) return out("charged", "tank_charged", "#e53935", draw);
    if (charge >= 20) return out("partly", "tank_partly", "#fb8c00", draw);
    return out("discharged", "tank_discharged", NT_COLORS.run, draw);
  }

  if (type === "fresh_water_station") {
    // Drawing water while the flow is above zero or the tank pump runs; the
    // flow rate big on its screen, the outlet temperature otherwise.
    const flowNum = st ? numberOrNull(st.state) : null;
    const pumpOn = cfg.pump_entity ? heatActive(hass, cfg.pump_entity) : false;
    if (dead && !cfg.pump_entity) return out("unav", "ev_offline", NT_COLORS.unav, { kind: "fws", lcd: "" });
    const drawing = (flowNum !== null ? flowNum > 0 : !dead && NT_ON.includes(raw)) || pumpOn;
    const circ = cfg.circulation_entity ? heatActive(hass, cfg.circulation_entity) : false;
    const outV = cfg.temperature_entity ? numericState(hass, cfg.temperature_entity) : null;
    const setV = cfg.target_temperature_entity ? numericState(hass, cfg.target_temperature_entity) : null;
    const supV = cfg.primary_temperature_entity ? numericState(hass, cfg.primary_temperature_entity) : null;
    if (flowNum !== null && st) lines.push({ key: "fws_flow", icon: "mdi:water-pump", label: t(hass, "fws_flow"), value: keepTogether(formatInfoValue(st, hass, null, cfg, cfg.state_entity)), entity: cfg.state_entity });
    for (const [key, icon, label, id] of [["fws_out", "mdi:thermometer-water", "fws_outlet", cfg.temperature_entity], ["fws_set", "mdi:thermometer-check", "section_target_temperature", cfg.target_temperature_entity],
      ["fws_supply", "mdi:thermometer-chevron-up", "fws_supply", cfg.primary_temperature_entity], ["fws_cold", "mdi:snowflake-thermometer", "fws_cold", cfg.cold_water_temperature_entity]]) {
      const l = heatTempLine(hass, cfg, key, icon, label, id);
      if (l) lines.push(l);
    }
    const mod = ntLine(hass, cfg, "fws_mod", "mdi:speedometer", "heat_pump_mod", cfg.pump_modulation_entity);
    if (mod) lines.push(mod);
    const cm = ntLine(hass, cfg, "fws_circ_mode", "mdi:sync", "fws_circ_mode", cfg.circulation_mode_entity);
    if (cm) lines.push(cm);
    faultLine();
    // The supply is too cold under the setpoint plus a margin, 5 by default:
    // some stations hold their setpoint with less (#86).
    const cold = setV !== null && supV !== null && supV < setV + Math.max(0, heatNum(cfg.supply_margin, 5));
    const lcd = drawing && flowNum !== null && st ? formatInfoValue(st, hass, null, cfg, cfg.state_entity) : outV !== null ? screenTemp(hass, cfg, cfg.temperature_entity, outV).replace("\u00b0", `\u00b0${/f/i.test(temperatureUnit(hass, cfg.temperature_entity)) ? "F" : "C"}`) : "";
    const draw = { kind: "fws", on: drawing || circ, drawing, circulating: circ, lcd: String(lcd) };
    if (fault) return out("fault", "heat_fault_state", NT_COLORS.alarm, draw);
    if (drawing) return out("drawing", "fws_drawing", NT_COLORS.run, draw);
    if (cold) return out("cold", "fws_too_cold", "#fb8c00", draw);
    if (circ) return out("circulating", "fws_circulating", NT_COLORS.lit, draw);
    return out("standby", "fws_standby", NT_COLORS.idle, draw);
  }

  if (type === "solar_thermal") {
    // The solar pump runs while the collectors load the tank; a shutdown
    // entity or a collector above the stagnation limit is stagnation, a
    // collector at or below freezing is frost.
    const style = collectorStyleOf(cfg, st);
    const colV = cfg.collector_temperature_entity ? numericState(hass, cfg.collector_temperature_entity) : null;
    const colC = colV === null ? null : heatCelsius(hass, cfg.collector_temperature_entity, colV);
    if (dead && colV === null) return out("unav", "ev_offline", NT_COLORS.unav, { kind: "solth", style, lcd: "" });
    const modV = cfg.pump_modulation_entity ? numericState(hass, cfg.pump_modulation_entity) : null;
    const pump = (!dead && (NT_ON.includes(raw) || numberOrNull(st.state) > 0)) || (modV !== null && modV > 0);
    const stag = (cfg.collector_shutdown_entity && heatActive(hass, cfg.collector_shutdown_entity)) || (colV !== null && colV >= heatNum(cfg.stagnation_temp, /f/i.test(unitOf(hass, cfg.collector_temperature_entity)) ? 248 : 120));
    const full = cfg.tank_full_entity && heatActive(hass, cfg.tank_full_entity);
    const frost = colC !== null && colC <= 0;
    for (const [key, icon, label, id] of [["sth_col", "mdi:solar-panel-large", "sth_collector", cfg.collector_temperature_entity], ["sth_tank", "mdi:storage-tank-outline", "sth_tank", cfg.tank_temperature_entity]]) {
      const l = heatTempLine(hass, cfg, key, icon, label, id);
      if (l) lines.push(l);
    }
    const dl = heatDeltaLine(hass, cfg, "sth_delta", cfg.collector_temperature_entity, cfg.tank_temperature_entity);
    if (dl) lines.push(dl);
    for (const [key, icon, label, id] of [["sth_power", "mdi:fire", "sth_power", cfg.heat_power_entity], ["sth_today", "mdi:solar-power-variant", "sth_today", cfg.today_entity], ["sth_mod", "mdi:speedometer", "heat_pump_mod", cfg.pump_modulation_entity]]) {
      const l = ntLine(hass, cfg, key, icon, label, id);
      if (l) lines.push(l);
    }
    faultLine();
    const lcd = colV !== null ? screenTemp(hass, cfg, cfg.collector_temperature_entity, colV).replace("\u00b0", `\u00b0${/f/i.test(temperatureUnit(hass, cfg.collector_temperature_entity)) ? "F" : "C"}`) : "";
    const draw = { kind: "solth", style, on: pump || stag, lcd, fast: modV === null || modV >= 60, frost: frost && !pump, stagnation: stag };
    if (fault) return out("fault", "heat_fault_state", NT_COLORS.alarm, draw);
    if (stag) return out("stagnation", "sth_stagnation", NT_COLORS.alarm, draw);
    if (pump) return out("loading", "sth_loading", NT_COLORS.heat, draw);
    if (full) return out("full", "sth_full", NT_COLORS.lit, draw);
    if (frost) return out("frost", "sth_frost", NT_COLORS.run, draw);
    return out("standby", "sth_standby", NT_COLORS.idle, draw);
  }

  // A log stove: burning, embers or cold from its temperature and two
  // thresholds; a status entity that is simply on is a fire.
  const scale = heatNum(cfg.temperature_scale, 1) || 1;
  const stoveDomain = ["climate", "water_heater"].includes(domainOf(cfg.state_entity));
  const stoveAction = stoveDomain && st ? String((st.attributes || {}).hvac_action || "").toLowerCase() : "";
  const vRaw = st ? (stoveDomain ? numberOrNull((st.attributes || {}).current_temperature) : numberOrNull(st.state)) : null;
  const v = vRaw === null ? null : vRaw * scale;
  if (dead) return out("unav", "ev_offline", NT_COLORS.unav, { kind: "wood", st: "cold", water: !!cfg.water_jacket });
  const unit = temperatureUnit(hass, cfg.state_entity);
  const inF = /f/i.test(unit);
  const burnT = heatNum(cfg.burning_temp, inF ? 248 : 120), embT = Math.min(burnT, heatNum(cfg.embers_temp, inF ? 122 : 50));
  const fire = stoveAction ? (["heating", "preheating"].includes(stoveAction) ? "burning" : "cold") : v !== null ? (v >= burnT ? "burning" : v >= embT ? "embers" : "cold") : NT_ON.includes(raw) || /burn|fire|feu|brenn|heiz/.test(raw) ? "burning" : "cold";
  if (v !== null) lines.push({ key: "wood_temp", icon: "mdi:thermometer-high", label: t(hass, "wood_temp"), value: keepTogether(tempText(hass, { ...cfg, temperature_decimals: scale !== 1 ? "1" : cfg.temperature_decimals }, scale !== 1 ? null : cfg.state_entity, v, unit)), entity: cfg.state_entity });
  for (const [key, icon, label, id] of [["wood_flow", "mdi:thermometer-chevron-up", "wood_flow", cfg.flow_temperature_entity], ["wood_return", "mdi:thermometer-chevron-down", "wood_return", cfg.return_temperature_entity]]) {
    const l = heatTempLine(hass, cfg, key, icon, label, id);
    if (l) lines.push(l);
  }
  const dl = heatDeltaLine(hass, cfg, "wood_delta", cfg.flow_temperature_entity, cfg.return_temperature_entity);
  if (dl) lines.push(dl);
  const pumpOn = cfg.pump_entity ? heatActive(hass, cfg.pump_entity) : false;
  const waterId = cfg.flow_temperature_entity || cfg.state_entity;
  const waterV = cfg.flow_temperature_entity ? numericState(hass, cfg.flow_temperature_entity) : v;
  const overT = heatNum(cfg.overheat_temp, inF ? 194 : 90);
  const over = !!cfg.water_jacket && waterV !== null && waterV >= overT;
  if (cfg.pump_entity) {
    // A pump left off while the water is hot is worth a glance.
    const hot = !!cfg.water_jacket && waterV !== null && waterV >= Math.min(overT, inF ? 140 : 60) && waterId;
    lines.push({ key: "wood_pump", icon: "mdi:pump", label: t(hass, "wood_pump"), value: t(hass, pumpOn ? "opt_running" : "opt_stopped"), entity: cfg.pump_entity, caution: !pumpOn && !!hot });
  }
  const vs = cfg.valve_entity ? stateObj(hass, cfg.valve_entity) : null;
  if (vs && !HA_OFFLINE_STATES.includes(String(vs.state).toLowerCase())) {
    const pos = numberOrNull(vs.attributes.current_position);
    const n = numberOrNull(vs.state);
    const val = pos !== null ? `${Math.round(pos)} %` : n !== null ? formatInfoValue(vs, hass, null, cfg, cfg.valve_entity) : t(hass, ["open", "opening", "on"].includes(String(vs.state).toLowerCase()) ? "mb_open" : "mb_closed");
    lines.push({ key: "wood_valve", icon: "mdi:valve", label: t(hass, "wood_valve"), value: keepTogether(String(val)), entity: cfg.valve_entity });
  }
  const room = heatTempLine(hass, cfg, "wood_room", "mdi:home-thermometer-outline", "wood_room", cfg.temperature_entity);
  if (room) lines.push(room);
  const last = ntLine(hass, cfg, "wood_last", "mdi:history", "wood_last_fire", cfg.last_fire_entity);
  if (last) lines.push(last);
  // The dial reads to 400 degrees on a flue, to 100 on water.
  const max = burnT >= 100 ? (/f/i.test(unit) ? 800 : 400) : (/f/i.test(unit) ? 212 : 100);
  const draw = { kind: "wood", on: fire !== "cold", st: fire, flue: v, max, low: embT, water: !!cfg.water_jacket, pump: pumpOn, lcd: "" };
  if (over) return out("overheat", "wood_overheat", NT_COLORS.alarm, draw);
  if (fire === "burning") return out("burning", "wood_burning", NT_COLORS.heat, draw);
  if (fire === "embers") return out("embers", "wood_embers", "#fb8c00", draw);
  return out("cold", "wood_cold", NT_COLORS.off, draw);
}
