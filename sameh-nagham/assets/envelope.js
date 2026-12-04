// Envelope opening: a sealed envelope shown in front of the invitation. Tapping it lifts the wax seal,
// opens the flap and raises the card, then hands over to the app's own reveal.
// Settings: invitation-config.js -> envelope. Styles: assets/envelope.css.
(function () {
  var config = window.invitationConfig || {};
  var settings = config.envelope || {};
  if (settings.enabled === false) return;

  var paper = settings.paper_color || '#f3ecdf';
  var liner = settings.liner_color || '#5e1220';
  var seal = settings.seal_color || '#7d1626';
  var ink = settings.ink_color || '#5a4636';
  var initials = settings.seal_initials || config.initials || '';

  // ---- colour helpers -------------------------------------------------------------------------
  function shade(hex, amount) { // amount > 0 mixes toward white, < 0 toward black
    var n = parseInt(hex.replace('#', ''), 16);
    var rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (c) {
      var target = amount > 0 ? 255 : 0;
      return Math.round(c + (target - c) * Math.abs(amount));
    });
    return '#' + rgb.map(function (c) { return ('0' + c.toString(16)).slice(-2); }).join('');
  }
  function escapeText(text) {
    return String(text).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function formatDate(value, lang) {
    if (!value) return '';
    var date = new Date(value);
    if (isNaN(date)) return '';
    var locale = lang === 'ar' ? 'ar-EG' : lang && lang !== 'en' ? lang : 'en-US';
    try {
      return date.toLocaleDateString(locale, { month: 'long', day: 'numeric', year: 'numeric' });
    } catch (e) {
      return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }
  }

  // ---- wax seal (drawn, so the initials come from the settings) --------------------------------
  function sealMarkup(letters, base) {
    var light = shade(base, 0.3), dark = shade(base, -0.45), face = shade(base, -0.06), rim = shade(base, 0.12);
    var d = '';
    for (var i = 0; i <= 240; i++) { // wavy wax edge: eight soft lobes with a little irregularity
      var t = (i / 240) * Math.PI * 2;
      var r = 89 + 5.5 * Math.cos(8 * t + 0.35) + 1.3 * Math.sin(3 * t + 0.7) + 0.8 * Math.cos(5 * t + 2.1);
      d += (i ? 'L' : 'M') + (100 + r * Math.cos(t)).toFixed(2) + ',' + (100 + r * Math.sin(t)).toFixed(2);
    }
    var parts = letters.replace(/\s+/g, '').split('&').filter(Boolean);
    if (parts.length === 1 && parts[0].length === 2) parts = [parts[0][0], parts[0][1]];
    var text;
    if (parts.length >= 2) {
      text = '<tspan>' + escapeText(parts[0]) + '</tspan>' +
        '<tspan font-size="30" dx="0" dy="-5">&amp;</tspan>' +
        '<tspan dx="0" dy="5">' + escapeText(parts[1]) + '</tspan>';
    } else {
      text = escapeText(parts[0] || '');
    }
    return '' +
      '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
      '<radialGradient id="envWax" cx="38%" cy="32%" r="78%">' +
      '<stop offset="0" stop-color="' + light + '"/><stop offset=".5" stop-color="' + base + '"/>' +
      '<stop offset="1" stop-color="' + dark + '"/></radialGradient>' +
      '<radialGradient id="envFace" cx="42%" cy="36%" r="70%">' +
      '<stop offset="0" stop-color="' + shade(base, 0.08) + '"/><stop offset="1" stop-color="' + shade(base, -0.22) + '"/></radialGradient>' +
      '<filter id="envBevel" x="-10%" y="-10%" width="120%" height="120%">' +
      '<feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/>' +
      '<feSpecularLighting in="b" surfaceScale="6" specularConstant=".8" specularExponent="22" lighting-color="#ffe4e8" result="s">' +
      '<feDistantLight azimuth="225" elevation="40"/></feSpecularLighting>' +
      '<feComposite in="s" in2="SourceAlpha" operator="in" result="si"/>' +
      '<feComposite in="SourceGraphic" in2="si" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0"/></filter>' +
      '<filter id="envPress" x="-10%" y="-10%" width="120%" height="120%">' +
      '<feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b"/>' +
      '<feOffset in="b" dx="-2" dy="-2.5" result="o"/>' +
      '<feComposite in="SourceAlpha" in2="o" operator="out" result="inner"/>' +
      '<feFlood flood-color="#1e0207" flood-opacity=".55"/><feComposite in2="inner" operator="in" result="shadow"/>' +
      '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shadow"/></feMerge></filter>' +
      '<filter id="envEmboss" x="-25%" y="-25%" width="150%" height="150%">' +
      '<feOffset in="SourceAlpha" dx="1.5" dy="2.1" result="o"/><feGaussianBlur in="o" stdDeviation="1.2" result="ob"/>' +
      '<feFlood flood-color="#22030a" flood-opacity=".75"/><feComposite in2="ob" operator="in" result="sh"/>' +
      '<feGaussianBlur in="SourceAlpha" stdDeviation="1.15" result="b"/>' +
      '<feSpecularLighting in="b" surfaceScale="3.2" specularConstant=".95" specularExponent="15" lighting-color="#ffe0e5" result="s">' +
      '<feDistantLight azimuth="225" elevation="45"/></feSpecularLighting>' +
      '<feComposite in="s" in2="SourceAlpha" operator="in" result="si"/>' +
      '<feComposite in="SourceGraphic" in2="si" operator="arithmetic" k1="0" k2="1" k3=".95" k4="0" result="lit"/>' +
      '<feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge></filter>' +
      '</defs>' +
      '<path d="' + d + 'Z" fill="url(#envWax)" filter="url(#envBevel)"/>' +
      '<circle cx="100" cy="100" r="66" fill="url(#envFace)" filter="url(#envPress)"/>' +
      '<circle cx="100" cy="100" r="61" fill="none" stroke="' + rim + '" stroke-width="2.2" filter="url(#envEmboss)"/>' +
      '<text x="100" y="119" text-anchor="middle" font-family="\'Great Vibes\', cursive" font-size="52" fill="' + shade(base, 0.04) + '" stroke="' + shade(base, 0.04) + '" stroke-width="1.3" stroke-linejoin="round" paint-order="stroke" filter="url(#envEmboss)">' + text + '</text>' +
      '</svg>';
  }

  // ---- envelope paper (flaps drawn in a 100 x 100 box stretched to the screen) ------------------
  function pocketMarkup() {
    var mid = shade(paper, -0.07), deep = shade(paper, -0.13), lightPaper = shade(paper, 0.25);
    return '' +
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>' +
      '<linearGradient id="envSideL" x1="0" x2="1"><stop offset="0" stop-color="' + paper + '"/><stop offset="1" stop-color="' + mid + '"/></linearGradient>' +
      '<linearGradient id="envSideR" x1="1" x2="0"><stop offset="0" stop-color="' + paper + '"/><stop offset="1" stop-color="' + mid + '"/></linearGradient>' +
      '<linearGradient id="envBottom" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + lightPaper + '"/><stop offset=".7" stop-color="' + paper + '"/><stop offset="1" stop-color="' + mid + '"/></linearGradient>' +
      '</defs>' +
      '<polygon points="0,0 50,50 100,0 100,100 0,100" fill="' + paper + '"/>' +
      '<polygon points="0,0 50,50 0,100" fill="url(#envSideL)"/>' +
      '<polygon points="100,0 50,50 100,100" fill="url(#envSideR)"/>' +
      '<path d="M0,100 L45.5,61.5 Q50,58 54.5,61.5 L100,100 Z" fill="url(#envBottom)"/>' +
      '<path d="M0,100 L45.5,61.5 Q50,58 54.5,61.5 L100,100" fill="none" stroke="' + deep + '" stroke-width="1.6" stroke-opacity=".35" vector-effect="non-scaling-stroke"/>' +
      '<path d="M0,0 L50,50 L100,0" fill="none" stroke="' + deep + '" stroke-width="1" stroke-opacity=".3" vector-effect="non-scaling-stroke"/>' +
      '</svg>';
  }
  function flapMarkup() {
    var mid = shade(paper, -0.05), edge = shade(paper, 0.35);
    return '' +
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>' +
      '<linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(paper, 0.12) + '"/><stop offset=".9" stop-color="' + mid + '"/></linearGradient>' +
      '</defs>' +
      '<path d="M0,0 L100,0 L54,53 Q50,57 46,53 Z" fill="url(#envFlap)"/>' +
      '<path d="M0,0 L46,53 Q50,57 54,53 L100,0" fill="none" stroke="' + edge + '" stroke-width="1.2" stroke-opacity=".9" vector-effect="non-scaling-stroke"/>' +
      '</svg>';
  }

  // ---- build ------------------------------------------------------------------------------------
  var intro = document.createElement('div');
  intro.id = 'envelope-intro';
  intro.innerHTML = '' +
    '<div class="env-card" role="button" tabindex="0">' +
    '<div class="env-layer env-inside"></div>' +
    '<div class="env-letter">' +
    '<div class="l-sub"></div><div class="l-names"></div><div class="l-rule"></div><div class="l-date"></div>' +
    '</div>' +
    '<div class="env-layer env-pocket">' + pocketMarkup() + '</div>' +
    '<div class="env-layer env-flap">' + flapMarkup() + '</div>' +
    '<div class="env-layer env-grain"></div>' +
    '<div class="env-front-text"><div class="t-invited"></div><div class="t-names"></div></div>' +
    '<div class="env-seal">' + (settings.seal_image
      ? '<img src="' + escapeText(settings.seal_image) + '" alt="" draggable="false">' // a photo of a real seal
      : sealMarkup(initials, seal)) + '</div>' +
    '<div class="env-tap"></div>' +
    '</div>';
  var card = intro.firstChild;

  // The wording is filled in (and refilled when the guest switches language, see i18n.js) from the
  // current window.invitationConfig.
  function fillText() {
    var current = window.invitationConfig || config;
    var words = current.envelope || {};
    var lang = window.__inviteLang || 'en';
    var names = words.names || current.headline || '';
    var put = function (selector, text) {
      card.querySelectorAll(selector).forEach(function (el) { el.textContent = text; });
    };
    put('.l-sub', words.letter_text || 'Together with their families');
    put('.l-names, .t-names', names);
    put('.l-date', words.date_text || formatDate(current.event_date, lang));
    put('.t-invited', words.invited_text || 'You are invited');
    put('.env-tap', words.tap_text || 'Tap to open');
    card.setAttribute('aria-label', words.open_label || words.tap_text || 'Open the invitation');
  }
  fillText();
  window.__envelopeRefresh = fillText;
  card.style.setProperty('--env-liner', liner);
  card.style.setProperty('--env-liner-dark', shade(liner, -0.35));
  card.style.setProperty('--env-seal', seal);
  card.style.setProperty('--env-ink', ink);
  if (settings.font) { // one font for all the envelope's wording, e.g. "Cairo"
    card.style.setProperty('--env-font', "'" + String(settings.font).replace(/['\\]/g, '') + "', sans-serif");
    card.classList.add('has-font');
  }
  document.body.appendChild(intro);
  // While the envelope is up, the app's own plain cover underneath stays invisible, so the fade
  // goes straight from the envelope to the invitation.
  var root = document.documentElement;
  root.classList.add('envelope-active');

  // ---- opening sequence ---------------------------------------------------------------------------
  var timers = [];
  var busy = false;
  var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
  var quick = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hand over to the app's own reveal (exposed by the app as window.__openInvitation once it has loaded).
  function openApp(done) {
    var waited = 0;
    (function attempt() {
      if (typeof window.__openInvitation === 'function') { window.__openInvitation(); done(); return; }
      waited += 100;
      if (waited > 3000) { // fallback: tap the app's own cover if the hook is not there
        var cover = document.querySelector('#root .cursor-pointer');
        if (cover) { cover.click(); done(); return; }
      }
      later(attempt, 100);
    })();
  }

  // Background sound (config.music_url, e.g. birdsong). It has to start inside the tap itself:
  // iPhones refuse sound that starts later. The app's sound button then mutes and unmutes this
  // same player (window.__inviteMusic), and it keeps playing through a language switch.
  function startMusic() {
    if (!config.music_url || window.__inviteMusicMuted) return;
    try {
      var audio = window.__inviteMusic;
      if (!audio) {
        audio = new Audio(config.music_url);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = 0;
        window.__inviteMusic = audio;
      }
      if (!audio.paused) return;
      var played = audio.play();
      if (played && played.catch) played.catch(function () {});
      var level = 0; // fade in over about two seconds (phones that fix the volume just start)
      var fade = setInterval(function () {
        level = Math.min(0.4, level + 0.02);
        try { audio.volume = level; } catch (e) {}
        if (level >= 0.4) clearInterval(fade);
      }, 100);
    } catch (e) {}
  }

  function open() {
    if (busy) return;
    busy = true;
    startMusic();
    root.classList.add('envelope-opening');
    try { window.dispatchEvent(new CustomEvent('oudoo:envelope-open')); } catch (e) {} // counted by tracking.js
    var t = quick ? [0, 0, 0, 200] : [0, 450, 1350, 3000];
    later(function () { card.classList.add('is-opening'); }, t[0]);
    later(function () { card.classList.add('is-open'); }, t[1]);
    later(function () { card.classList.add('is-rising'); }, t[2]);
    later(function () {
      openApp(function () {
        later(function () { intro.classList.add('is-leaving'); }, quick ? 0 : 250);
        later(function () {
          intro.hidden = true;
          root.classList.remove('envelope-active', 'envelope-opening');
        }, quick ? 1200 : 1500);
      });
    }, t[3]);
  }

  card.addEventListener('click', open);
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });

  // Called by the app's replay button: show the closed envelope again.
  window.__envelopeReset = function () {
    timers.forEach(clearTimeout);
    timers = [];
    card.classList.add('is-resetting');
    card.classList.remove('is-opening', 'is-open', 'is-rising');
    intro.classList.remove('is-leaving');
    intro.hidden = false;
    root.classList.add('envelope-active');
    root.classList.remove('envelope-opening');
    void card.offsetWidth; // apply the closed state before animations come back
    card.classList.remove('is-resetting');
    busy = false;
  };
})();
