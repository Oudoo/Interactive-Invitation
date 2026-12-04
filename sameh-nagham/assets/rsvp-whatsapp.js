// Sends RSVP replies to the couple on WhatsApp.
// This site has no server, so the RSVP form can only keep a reply on the guest's own phone. When
// invitation-config.js sets `rsvp_whatsapp` (the couple's WhatsApp number in international form,
// digits only, e.g. "201001234567"), a guest who sends the form sees one more step: a button that
// opens WhatsApp with their reply already written, addressed to that number.
// The app announces each saved reply with an "oudoo:rsvp" event.
(function () {
  var TEXT = {
    en: {
      title: 'One last step',
      body: 'Send your reply on WhatsApp so {names} receive it.',
      button: 'Send on WhatsApp',
      close: 'Close',
      heading: 'Wedding RSVP: {names}',
      name: 'Name', attending: 'Attending', yes: 'Yes, I will attend', no: 'Sorry, I cannot attend',
      guests: 'Guests', message: 'Message'
    },
    ar: {
      title: 'خطوة أخيرة',
      body: 'أرسل ردّك عبر واتساب ليصل إلى {names}.',
      button: 'إرسال عبر واتساب',
      close: 'إغلاق',
      heading: 'تأكيد الحضور: زفاف {names}',
      name: 'الاسم', attending: 'الحضور', yes: 'نعم، سأحضر', no: 'للأسف لن أتمكن من الحضور',
      guests: 'عدد الضيوف', message: 'رسالة'
    }
  };

  function words() {
    var config = window.invitationConfig || {};
    var lang = window.__inviteLang || 'en';
    var t = {}, k, base = TEXT[lang] || TEXT.en, own = (config.rsvp_whatsapp_text || {});
    for (k in base) t[k] = base[k];
    for (k in own) t[k] = own[k];
    t.names = config.headline || '';
    t.rtl = document.documentElement.dir === 'rtl';
    return t;
  }
  function fill(text, t) { return String(text).replace(/\{names\}/g, t.names); }

  function messageFor(reply, t) {
    var lines = [fill(t.heading, t), '', t.name + ': ' + (reply.guest_name || '')];
    lines.push(t.attending + ': ' + (reply.attending ? t.yes : t.no));
    if (reply.attending && reply.guests_count) lines.push(t.guests + ': ' + reply.guests_count);
    if (reply.message) lines.push(t.message + ': ' + reply.message);
    return lines.join('\n');
  }

  var STYLE = '' +
    '.rsvp-wa{position:fixed;inset:0;z-index:10003;display:flex;align-items:flex-end;justify-content:center;' +
    'background:rgba(30,18,12,.38);animation:rsvpWaFade .25s ease}' +
    '.rsvp-wa-card{width:min(100vw,430px);background:#fffaf2;color:#3f3128;border-radius:22px 22px 0 0;' +
    'padding:26px 24px calc(env(safe-area-inset-bottom,0px) + 22px);text-align:center;box-shadow:0 -10px 30px rgba(0,0,0,.18);' +
    'animation:rsvpWaUp .35s cubic-bezier(.2,.8,.3,1)}' +
    '.rsvp-wa-card h3{margin:0 0 6px;font:600 1.35rem "Cormorant Garamond",serif}' +
    '.rsvp-wa-card p{margin:0 0 18px;font:400 1.02rem/1.5 "Cormorant Garamond",serif;opacity:.85}' +
    '.rsvp-wa-send{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:52px;border-radius:999px;' +
    'background:#1fa855;color:#fff;font:600 1.1rem "Cormorant Garamond",serif;text-decoration:none}' +
    '.rsvp-wa-send svg{width:22px;height:22px}' +
    '.rsvp-wa-close{margin-top:10px;width:100%;height:44px;border:0;background:none;color:#7a6658;font:500 1.02rem "Cormorant Garamond",serif;cursor:pointer}' +
    '@keyframes rsvpWaFade{from{opacity:0}}@keyframes rsvpWaUp{from{transform:translateY(40px);opacity:0}}';
  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm0 18.1c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.2-.1-1-.4-2-1.2-.7-.7-1.2-1.5-1.3-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z"/></svg>';

  function show(reply) {
    var config = window.invitationConfig || {};
    var number = String(config.rsvp_whatsapp || '').replace(/\D/g, '');
    if (!number) return;
    if (!document.getElementById('rsvp-wa-style')) {
      var style = document.createElement('style');
      style.id = 'rsvp-wa-style';
      style.textContent = STYLE;
      document.head.appendChild(style);
    }
    var t = words();
    var old = document.querySelector('.rsvp-wa');
    if (old) old.remove();
    var sheet = document.createElement('div');
    sheet.className = 'rsvp-wa';
    sheet.dir = t.rtl ? 'rtl' : 'ltr';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    var card = document.createElement('div');
    card.className = 'rsvp-wa-card';
    var h = document.createElement('h3'); h.textContent = t.title;
    var p = document.createElement('p'); p.textContent = fill(t.body, t);
    var a = document.createElement('a');
    a.className = 'rsvp-wa-send';
    a.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(messageFor(reply, t));
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.innerHTML = ICON;
    a.appendChild(document.createTextNode(t.button));
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'rsvp-wa-close';
    close.textContent = t.close;
    var dismiss = function () { sheet.remove(); };
    close.addEventListener('click', dismiss);
    a.addEventListener('click', function () {
      try { window.dispatchEvent(new CustomEvent('oudoo:whatsapp-sent')); } catch (e) {} // counted by tracking.js
      setTimeout(dismiss, 400);
    });
    sheet.addEventListener('click', function (e) { if (e.target === sheet) dismiss(); });
    card.appendChild(h); card.appendChild(p); card.appendChild(a); card.appendChild(close);
    sheet.appendChild(card);
    document.body.appendChild(sheet);
    a.focus();
  }

  window.addEventListener('oudoo:rsvp', function (e) { show(e.detail || {}); });
})();
