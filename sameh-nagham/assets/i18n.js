// Language switch for the invitation (for example English / Arabic).
// The wording in invitation-config.js is the main language; `translations` holds the other languages
// as partial copies of the same settings (only what changes). This script picks the language, merges
// it into window.invitationConfig before the app reads it, turns the page right-to-left for Arabic,
// and shows a small EN | عربي switch at the top of the screen.
// Load it right after invitation-config.js. With no `translations`, it changes nothing.
(function () {
  var base = window.invitationConfig || {};
  var translations = base.translations || {};
  var baseLang = base.language || 'en';
  var langs = [baseLang].concat(Object.keys(translations).filter(function (l) { return l !== baseLang; }));
  var RTL = ['ar', 'he', 'fa', 'ur'];
  var LABELS = { en: 'EN', ar: 'عربي', fr: 'FR', de: 'DE', es: 'ES', it: 'IT', nl: 'NL', tr: 'TR' };
  var STORE = 'oudoo_invite_lang';
  var current = null;
  var buttons = [];

  function isPlainObject(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  // Objects merge key by key; anything else (text, lists such as FAQ or schedule items) is replaced.
  function merge(a, b) {
    var out = {}, k;
    for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) out[k] = a[k];
    for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) {
      out[k] = isPlainObject(a[k]) && isPlainObject(b[k]) ? merge(a[k], b[k]) : b[k];
    }
    return out;
  }
  function known(lang) { return !!lang && langs.indexOf(lang) >= 0; }
  function saved() { try { return localStorage.getItem(STORE); } catch (e) { return null; } }
  function remember(lang) { try { localStorage.setItem(STORE, lang); } catch (e) { /* storage blocked */ } }

  // ?lang=ar in the link wins, then an "-ar" ending on the invite address, then the guest's last
  // choice, then `default_language`, then the phone's own language.
  function detect() {
    var fromQuery = null;
    try { fromQuery = new URLSearchParams(window.location.search).get('lang'); } catch (e) { /* old browser */ }
    if (known(fromQuery)) return fromQuery;
    var slug = window.location.pathname.match(/-([a-z]{2})\/?$/);
    if (slug && known(slug[1])) return slug[1];
    if (known(saved())) return saved();
    if (known(base.default_language)) return base.default_language;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var short = String(list[i]).slice(0, 2).toLowerCase();
      if (known(short)) return short;
    }
    return baseLang;
  }

  function apply(lang) {
    current = lang;
    var config = lang === baseLang ? base : merge(base, translations[lang] || {});
    window.invitationConfig = config;
    window.__inviteLang = lang; // read by the app when it builds the invitation
    var html = document.documentElement;
    html.lang = lang;
    html.dir = RTL.indexOf(lang) >= 0 ? 'rtl' : 'ltr';
    if (config.page_title) document.title = config.page_title;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.lang === lang)); });
  }

  function switchTo(lang) {
    if (lang === current || !known(lang)) return;
    var html = document.documentElement;
    if (html.classList.contains('envelope-opening')) return; // mid-animation: ignore
    var opened = !html.classList.contains('envelope-active'); // the envelope has already been opened
    remember(lang);
    apply(lang);
    if (window.__envelopeRefresh) window.__envelopeRefresh();
    // Rebuild the invitation in the new language; if the guest was already reading it, it reopens
    // straight away instead of going back to the envelope.
    if (window.__remountInvitation) window.__remountInvitation({ opened: opened });
  }

  function build() {
    if (langs.length < 2) return;
    var labels = base.language_labels || {};
    var wrap = document.createElement('div');
    wrap.className = 'lang-toggle';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language / اللغة');
    langs.forEach(function (lang) {
      var b = document.createElement('button');
      b.type = 'button';
      b.lang = lang;
      b.textContent = labels[lang] || LABELS[lang] || lang.toUpperCase();
      b.setAttribute('aria-pressed', String(lang === current));
      b.addEventListener('click', function (e) { e.stopPropagation(); switchTo(lang); });
      buttons.push(b);
      wrap.appendChild(b);
    });
    document.body.appendChild(wrap);
  }

  apply(detect());
  window.__setInviteLanguage = switchTo;
  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
