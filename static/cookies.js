/* Cookie popup, shared by all blogs. mode "notice": no optional cookies. mode "choice": ads wait for a yes.
   Settings come from the script tag: data-mode, data-policy, data-bg, data-ink, data-line. */
(function () {
  var me = document.currentScript, d = me.dataset, KEY = 'cookie-choice', choice = d.mode === 'choice', DAYS = 180;
  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (!c || c.mode !== d.mode || Date.now() - c.at > DAYS * 864e5) return null;
      return c.value;
    } catch (e) { return null; }
  }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify({ value: v, mode: d.mode, at: Date.now() })); } catch (e) {} }
  function ads(on) { if (choice) (window.adsbygoogle = window.adsbygoogle || []).pauseAdRequests = on ? 0 : 1; }
  function clearAdCookies() {
    var host = location.hostname, root = host.replace(/^www\./, '');
    ['__gads', '__gpi', '__gpi_optout', '__eoi'].forEach(function (n) {
      ['', ';domain=' + host, ';domain=.' + root].forEach(function (dom) {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + dom;
      });
    });
  }
  var box, opener;
  function close() { if (box) { box.remove(); box = null; } if (opener) { opener.focus(); opener = null; } }
  function pick(v) {
    var before = read();
    save(v); close();
    if (v === 'yes') ads(true);
    if (v === 'no') { ads(false); clearAdCookies(); if (before === 'yes') location.reload(); }
  }
  function button(label, v) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    b.addEventListener('click', function () { pick(v); });
    return b;
  }
  function show(focus) {
    if (box) return;
    box = document.createElement('section');
    box.className = 'ckbox'; box.setAttribute('aria-label', 'Cookies');
    var p = document.createElement('p'), a = document.createElement('a'), row = document.createElement('div');
    p.textContent = choice
      ? 'Can we use ad cookies? Google uses them to show and measure the ads that help keep this site free. Everything works the same if you say no. '
      : "We don't use ad or tracking cookies. We only save your own settings, on your device. ";
    a.href = d.policy; a.textContent = 'Cookie policy'; p.appendChild(a);
    if (choice) { row.appendChild(button('Reject', 'no')); row.appendChild(button('Accept', 'yes')); }
    else row.appendChild(button('OK', 'ok'));
    box.appendChild(p); box.appendChild(row); document.body.appendChild(box);
    if (focus) row.firstChild.focus();
  }
  var css = document.createElement('style');
  css.textContent = '.ckbox{position:fixed;z-index:9990;left:16px;bottom:16px;width:min(400px,calc(100vw - 32px));box-sizing:border-box;padding:16px 18px;background:' + d.bg + ';color:' + d.ink + ';border:1px solid ' + d.line + ';border-radius:12px;box-shadow:0 12px 40px -12px rgba(0,0,0,.45);font-size:15px;line-height:1.5}'
    + '.ckbox p{margin:0 0 12px;font-size:15px;line-height:1.5;color:inherit;max-width:none}.ckbox a{color:inherit;text-decoration:underline}'
    + '.ckbox div{display:flex;gap:10px}.ckbox button{flex:1;min-height:44px;margin:0;padding:8px 14px;border:0;border-radius:8px;background:' + d.ink + ';color:' + d.bg + ';font-family:inherit;font-weight:600;font-size:15px;line-height:1.2;cursor:pointer}'
    + '.ckbox button:hover{opacity:.88}.ckbox button:focus-visible,.ckbox a:focus-visible{outline:3px solid ' + d.ink + ';outline-offset:2px}'
    + '@media(max-width:480px){.ckbox{left:10px;bottom:10px;width:calc(100vw - 20px)}}@media print{.ckbox{display:none}}';
  document.head.appendChild(css);
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); opener = t; show(true); }
  });
  var now = read();
  if (now === 'yes') ads(true);
  if (!now) show(false);
})();
