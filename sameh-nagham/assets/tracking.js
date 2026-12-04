// Live numbers for the couple's dashboard (dashboard.html).
// When invitation-config.js sets `tracking_url` (the web app address of the Google Sheet script in
// dashboard/google-sheet-script.gs), this reports four things there: a visit, the wax seal tapped
// (envelope opened), an RSVP, and the "Send on WhatsApp" button pressed. Each phone gets a random
// id so visitors can be counted once; nothing else about the guest is collected, and the RSVP
// carries only what the guest typed. Opening the dashboard on a phone stops that phone from being
// counted, so the couple's own visits do not inflate the numbers.
(function () {
  var config = window.invitationConfig || {};
  var url = String(config.tracking_url || '');
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url) &&
      !/^http:\/\/(127\.0\.0\.1|localhost):\d+\/exec$/.test(url)) return; // local address: testing only

  function stored(key, make) {
    try {
      var v = localStorage.getItem(key);
      if (!v && make) { v = make(); localStorage.setItem(key, v); }
      return v;
    } catch (e) { return make ? make() : null; }
  }
  if (stored('oudoo_notrack') === '1') return;

  var id = stored('oudoo_visitor', function () {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  });
  var device = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
  var params = new URLSearchParams(location.search);
  var source = params.get('from') || (document.referrer ? (function () {
    try { return new URL(document.referrer).hostname; } catch (e) { return ''; }
  })() : '') || 'direct';

  function send(type, extra) {
    var data = {
      type: type,
      visitor: id,
      lang: window.__inviteLang || document.documentElement.lang || '',
      device: device,
      source: source
    };
    for (var k in extra || {}) data[k] = extra[k];
    var body = JSON.stringify(data);
    function beacon() { try { navigator.sendBeacon(url, body); } catch (e) {} }
    try {
      // text/plain keeps this a simple request (no preflight); the script reads the raw body.
      var sent = fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body });
      if (sent && sent.catch) sent.catch(beacon); // blocked or offline: one quiet retry, never an error
    } catch (e) {
      beacon();
    }
  }

  send('visit');
  var opened = false;
  window.addEventListener('oudoo:envelope-open', function () {
    if (opened) return; // the replay button opens it again: count each page view once
    opened = true;
    send('open');
  });
  window.addEventListener('oudoo:rsvp', function (e) {
    var r = (e && e.detail) || {};
    // The form fills unnamed extra guests in as "Guest 2", "ضيف 3", ...: keep only real names.
    var name = String(r.guest_name || '').split(/\s*,\s*/).filter(function (part, i) {
      return part && (i === 0 || !/^(guest|ضيف)\s*\d+$/i.test(part));
    }).join(', ');
    send('rsvp', { rsvp: { name: name, attending: r.attending === true, guests: r.guests_count || 0, message: r.message || '' } });
  });
  window.addEventListener('oudoo:whatsapp-sent', function () { send('whatsapp'); });
})();
