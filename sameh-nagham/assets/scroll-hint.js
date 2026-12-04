// "Scroll down" hint at the bottom of the first screen, once the envelope has opened.
// Tapping it scrolls down; it fades away as soon as the guest scrolls, and comes back at the top.
// Wording: config `scroll_hint` (translations.ar.scroll_hint for Arabic); `scroll_hint: false` turns it off.
(function () {
  var root = document.documentElement;
  var config = function () { return window.invitationConfig || {}; };
  if (config().scroll_hint === false) return;

  var hint = document.createElement('button');
  hint.type = 'button';
  hint.className = 'scroll-hint';
  hint.innerHTML = '<span class="scroll-hint-text"></span>' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l6 6 6-6"/><path d="M6 12l6 6 6-6"/></svg>';
  var label = hint.firstChild;
  function setText() {
    var t = config().scroll_hint;
    label.textContent = typeof t === 'string' && t ? t : (root.lang === 'ar' ? 'انزل لتحت' : 'Scroll down');
  }
  setText();
  document.body.appendChild(hint);

  var scroller = null; // the element the page scrolls in (the window unless the app uses an inner one)
  function top() { return scroller && scroller !== document ? scroller.scrollTop : (window.scrollY || root.scrollTop || 0); }
  var timer = null;
  function update() {
    var show = !root.classList.contains('envelope-active') && top() < 40;
    if (!show) { clearTimeout(timer); timer = null; hint.classList.remove('is-visible'); return; }
    if (!hint.classList.contains('is-visible') && !timer) {
      timer = setTimeout(function () { timer = null; if (!root.classList.contains('envelope-active') && top() < 40) hint.classList.add('is-visible'); }, 1800);
    }
  }
  document.addEventListener('scroll', function (e) { scroller = e.target; update(); }, { capture: true, passive: true });
  new MutationObserver(function () { setText(); update(); }).observe(root, { attributes: true, attributeFilter: ['class', 'lang'] });

  hint.addEventListener('click', function () {
    var by = Math.round(window.innerHeight * 0.85);
    if (scroller && scroller !== document && scroller.scrollBy) scroller.scrollBy({ top: by, behavior: 'smooth' });
    else window.scrollBy({ top: by, behavior: 'smooth' });
  });
  update();
})();
