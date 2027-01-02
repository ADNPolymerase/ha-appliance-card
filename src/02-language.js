function canonicalLanguage(code) {
  const full = String(code || "en").toLowerCase();
  const base = full.split("-")[0];
  // Home Assistant uses nb/nb-NO for Norwegian Bokmal. The card's existing
  // translation is kept under no for backwards compatibility, so treat both
  // identifiers as the same language instead of falling back to English.
  if (base === "nb") return "no";
  // Home Assistant writes Chinese as zh-Hans and zh-Hant. Traditional Chinese
  // (zh-Hant, and the zh-TW, zh-HK and zh-MO locales) has a block of its own;
  // every other zh stays on the Simplified block.
  if (base === "zh" && /^zh-(hant|tw|hk|mo)(-|$)/.test(full)) return "zh-Hant";
  return base;
}
function lang(hass) {
  const l = canonicalLanguage(hass && ((hass.locale && hass.locale.language) || hass.language));
  return LANGUAGE_NAMES[l] ? l : "en";
}
function t(hass, key) {
  const d = langDict(lang(hass));
  return (d && d[key]) || T.en[key] || key;
}

// A release carries English inside the card and every other language in a
// file of its own beside it, ha-appliance-card-<lang>.json, so a dashboard
// reads one language and not fourteen. The source keeps them all, which is
// what the tests run on; tools/build.mjs splits them out.
//
// A language is fetched the first time it is asked for, and kept in local
// storage under the card's version, so every later visit finds it before the
// first render and never shows English for a moment. A new version starts a
// new key and drops the old ones. Until the file arrives the card speaks
// English, then every card on the page draws itself again.
const LANG_CACHE = "ha-appliance-card-i18n:";
// Cards and editors on the page, to draw again once a language has arrived.
const langListeners = new Set();
function onLanguageLoaded(fn, on) {
  if (on) langListeners.add(fn);
  else langListeners.delete(fn);
}
// The cards and the editors on the page, drawn again.
function redrawAll() {
  for (const fn of Array.from(langListeners)) {
    try { fn(); } catch (e) { /* one card failing must not stop the others */ }
  }
}
// A file that did not come, a Wi-Fi dropping out as the dashboard opens, is
// asked for again a few times, less and less often: the cards draw themselves
// again, and whoever still misses it asks.
const RETRY_MS = [5000, 30000, 120000, 600000];
const retries = {};
function retryLater(state, key, file) {
  const n = retries[file] || 0;
  if (n >= RETRY_MS.length || typeof setTimeout !== "function") return;
  retries[file] = n + 1;
  const timer = setTimeout(() => {
    if (state[key] !== "failed") return;
    delete state[key];
    redrawAll();
  }, RETRY_MS[n]);
  if (timer && timer.unref) timer.unref();
}
const langState = {};
function langDict(l) {
  if (T[l]) return T[l];
  if (!langState[l]) requestLanguage(l);
  return T[l] || null;
}
function requestLanguage(l) {
  langState[l] = "loading";
  const key = `${LANG_CACHE}${CARD_VERSION}:${l}`;
  try {
    const store = window.localStorage;
    for (let i = store.length - 1; i >= 0; i--) {
      const k = store.key(i);
      if (k && k.startsWith(LANG_CACHE) && !k.startsWith(`${LANG_CACHE}${CARD_VERSION}:`)) store.removeItem(k);
    }
    const kept = JSON.parse(store.getItem(key) || "null");
    if (kept && typeof kept === "object") {
      T[l] = kept;
      langState[l] = "ready";
      return;
    }
  } catch (e) {
    /* no storage: fetch it */
  }
  if (typeof fetch !== "function") return;
  fetch(assetUrl(`ha-appliance-card-${l}.json`))
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((dict) => {
      T[l] = dict;
      langState[l] = "ready";
      try { window.localStorage.setItem(key, JSON.stringify(dict)); } catch (e) { /* full or blocked */ }
      redrawAll();
    })
    .catch((err) => {
      // Said once per page, and English shown until a later try brings it.
      langState[l] = "failed";
      if (!retries[l]) console.warn(`HA-APPLIANCE-CARD: no ${l} translation, English it is (${err && err.message})`);
      retryLater(langState, l, l);
    });
}

// Where the card's own files are served. A classic script knows its own
// address while it runs; Home Assistant adds a resource as a module, which
// does not, so the page is asked for the card's <script> next, and HACS's
// folder is the last resort. The version in the query keeps the browser from
// serving a previous release's file from its cache.
// Loaded as a module (how Home Assistant loads its resources), there is no
// current script: the address is then read from where this code runs, which
// a stack trace names.
const SCRIPT_URL = (() => {
  try {
    if (document.currentScript && document.currentScript.src) return document.currentScript.src;
  } catch (e) { /* no document */ }
  try {
    const m = String(new Error().stack || "").match(/(https?:\/\/[^\s()]*?\/ha-appliance-card\.js[^\s():]*)/);
    return m ? m[1] : null;
  } catch (e) {
    return null;
  }
})();
function assetUrl(name) {
  let src = SCRIPT_URL;
  if (!src) {
    try {
      const tag = Array.from(document.querySelectorAll("script[src]")).find((el) => /\/ha-appliance-card\.js(\?|#|$)/.test(el.src));
      src = tag && tag.src;
    } catch (e) {
      src = null;
    }
  }
  const base = src ? new URL(".", src).href : "/hacsfiles/ha-appliance-card/";
  return `${base}${name}?v=${CARD_VERSION}`;
}

// Each language names itself, so the list needs no translating.
const LANGUAGE_NAMES = {
  en: "English", fr: "Fran\u00e7ais", de: "Deutsch", es: "Espa\u00f1ol",
  it: "Italiano", nl: "Nederlands", pt: "Portugu\u00eas", sv: "Svenska",
  no: "Norsk", da: "Dansk", pl: "Polski", ru: "\u0420\u0443\u0441\u0441\u043a\u0438\u0439",
  zh: "\u4e2d\u6587", cs: "\u010ce\u0161tina",
  hu: "Magyar", "zh-Hant": "\u7e41\u9ad4\u4e2d\u6587", tr: "T\u00fcrk\u00e7e",
};

// A card can be pinned to one language whatever Home Assistant is set to.
// Someone running HA in English so error messages match what they find online
// may still want the card in their own language. Overriding the locale on a
// copy of hass leaves every t() call downstream working unchanged, and carries
// the choice to the dates as well, which share the same resolution.
function localizedHass(hass, cfg) {
  const want = cfg && cfg.language;
  const resolved = canonicalLanguage(want);
  if (!hass || !want || want === "auto" || !LANGUAGE_NAMES[resolved]) return hass;
  return { ...hass, language: resolved, locale: { ...(hass.locale || {}), language: resolved } };
}

// ---------------------------------------------------------------------------
// State normalization, working across brands and integrations
// ---------------------------------------------------------------------------

