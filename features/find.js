// Reads each tool's own feature list, live from its page, and searches all ten at once.
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var BASE = location.hostname === 'zaimzamzuri.my' ? '' : 'https://zaimzamzuri.my';
  var txt = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var after = function (el, b) { var s = txt(el), h = txt(b); return s.indexOf(h) === 0 ? s.slice(h.length).replace(/^[\s.:,]+/, '') : s; };
  // Every item of a tool's own list, nested ones too, so the counts match its page.
  function readList(doc, t) {
    var sec = doc.getElementById('features'); if (!sec) return [];
    return $$('li', sec).map(function (li) {
      var c = li.cloneNode(true);
      $$('ul, ol, table, .ix-tw', c).forEach(function (n) { n.remove(); });
      var lead = c.firstElementChild, title = '', d = '';
      if (lead && lead.classList.contains('ix-x')) lead = lead.firstElementChild && lead.firstChild === lead.firstElementChild ? lead.firstElementChild : null;
      else if (lead && c.firstChild !== lead) lead = null;
      var all = txt(c);
      if (lead && lead.tagName === 'B') { title = txt(lead); d = after(c, lead); }
      else {
        var colon = all.search(/[:;] /), dot = all.search(/[.!?](\s|$)/);
        if (colon > 0 && colon < 90 && (dot < 0 || colon < dot)) { title = all.slice(0, colon); d = all.slice(colon + 2); }
        else if (dot > 0 && dot < 110) { title = all.slice(0, dot + 1); d = all.slice(dot + 1).trim(); }
        else { title = all.slice(0, 90).replace(/\s+\S*$/, ''); d = '…' + all.slice(title.length).trim(); title += '…'; }
      }
      title = title.replace(/\s*[:;,.]\s*$/, '');
      title = title.charAt(0).toUpperCase() + title.slice(1);
      var m = li.closest(t.mod), sub = t.sub ? li.closest(t.sub) : null, up = li.parentElement && li.parentElement.closest('li');
      var subName = sub ? txt(sub.querySelector('summary > span')) : '';
      if (up) { var ub = up.querySelector('b'); subName = ub ? txt(ub) : subName; }
      var anchor = li.id || (up && up.id) || (sub && sub.id) || (m && m.id) || 'features';
      return { t: title, d: d, g: m ? txt(m.querySelector(t.gsel)) : '', s: subName, a: anchor };
    }).filter(function (x) { return x.t; });
  }
  var OLED = [
    ['Black screen when you\'re away', 'After a time you choose (10 minutes by default) with no mouse or keyboard activity, the screens you picked turn fully black, and the mouse pointer is hidden on them.'],
    ['Pick any screens', 'Click them on the little map (or Tab to it and use the arrow keys and Space). Other screens are never touched.'],
    ['Per-screen away', 'A screen can count as away whenever you\'re not using it, even while you work on your other monitors.'],
    ['Pixel pattern', 'Every other pixel switched off in a fine checkerboard, the halves swapping every 30 seconds by default, so each pixel is on half the time. Only when you\'re away, or 24/7; click-through, and hidden from screenshots and screen sharing.'],
    ['Ignore bumps', 'Only a click, the scroll wheel or a key press brings a black screen back, so bumping the desk won\'t wake it.'],
    ['Watching a video counts as activity', 'Even in a normal browser window: while a video plays you\'re not counted as away.'],
    ['Fullscreen video and games are left alone', 'Your game or film is never blanked (this can be turned off).'],
    ['Start with Windows', 'One switch, and it lives quietly in the tray: left-click for settings, right-click for Blank now, Pixel pattern 24/7, Pause and Exit.'],
    ['Blank now, from a shortcut', 'OledSaver.exe --blank blanks the picked screens at once: handy on a desktop shortcut with a keyboard shortcut.'],
    ['Tiny and private', 'A single file of about 140 KB, no installer, about 0% CPU, and it never connects to the internet.']
  ];
  var DNS = [
    ['The services that make sense where you are', 'Worldwide services (Cloudflare, Google, Quad9, OpenDNS, CleanBrowsing, Control D, AdGuard) plus your region\'s, picked from the country set in Windows. Choose another region, or test them all.'],
    ['Timed the way Windows will use them', 'If your connection has IPv6, Windows asks the IPv6 DNS first, so that\'s what gets timed.'],
    ['What\'s really answering your lookups', 'Tells you when your router\'s IPv6 DNS is answering instead of the service you set by hand.'],
    ['One click to switch, one to restore', 'IPv4 and IPv6 together. Your original settings are saved first, and Restore puts exactly those back.'],
    ['Your router\'s own DNS, tested too', 'So you can see whether switching is worth it at all.'],
    ['A fair test', 'Every service gets the same names at the same time: popular sites, and made-up new ones so nothing is cached, 40 lookups each.'],
    ['Flags services that redirect typos', 'A service that sends mistyped addresses to its own pages is flagged.'],
    ['Family-safe and ad-blocking services', 'Included in the test with one switch, and never picked for you.'],
    ['A single file of about 140 KB', 'No installer, and nothing running in the background.']
  ];
  var IX = [
    { k: 'launchx', name: 'LaunchX', path: '/launch-x/', unit: 'modules', mod: 'details.fx-mod', gsel: '.fx-title', sub: 'details.fx-sub' },
    { k: 'devkit', name: 'OWN DevKit', path: '/own-devkit/', unit: 'folders', mod: 'details.dk-dir', gsel: '.dk-dn > b' },
    { k: 'own', name: 'Project OWN', path: '/project-own/', unit: 'parts', mod: 'details.ix-mod', gsel: '.ix-t' },
    { k: 'skyrig', name: 'Skyrig', path: '/skyrig/', unit: 'groups', mod: 'details.sk-grp', gsel: '.sk-gt' },
    { k: 'venturi', name: 'Venturi', path: '/venturi/', unit: 'groups', mod: 'details.vx-grp', gsel: '.vx-gt' },
    { k: 'savonius', name: 'Savonius', path: '/savonius/', unit: 'groups', mod: 'details.sv-grp', gsel: '.sv-gt' },
    { k: 'kaeru', name: 'Kaeru', path: '/kaeru/', unit: 'groups', mod: '.groups details', gsel: '.gt' },
    { k: 'riftline', name: 'Riftline', path: '/riftline/', unit: 'lines', mod: 'details.tl', gsel: '.tl-n > b' },
    { k: 'oled', name: 'OLED Saver', path: '/oled-saver/', unit: 'parts', list: OLED, group: 'What it does' },
    { k: 'dns', name: 'DNS Picker', path: '/dns-picker/', unit: 'parts', list: DNS, group: 'What it does' }
  ];
  var byK = {}; IX.forEach(function (t) { byK[t.k] = t; t.items = []; t.ok = false; });
  var all = [], state = 'idle', filter = 'all', query = '';
  var st = $('#ix-st'), out = $('#ix-out'), q = $('#ixq');
  var fmt = function (n) { return n.toLocaleString('en'); };
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };

  function siteUrl(t) { return 'https://zaimzamzuri.my' + t.path; }
  function finish(t, list) {
    t.items = list.filter(Boolean).filter(function (x) { return x.t; }).map(function (x, i) {
      x.k = t.k; x.i = i; x.href = siteUrl(t) + (x.a ? '#' + x.a : ''); x.h = norm(x.t + ' ' + (x.s || '') + ' ' + x.g + ' ' + x.d); x.ht = norm(x.t); return x;
    });
    t.ok = t.items.length > 0;
    t.groups = [];
    var seenG = {};
    t.items.forEach(function (x) { if (!seenG[x.g]) { seenG[x.g] = { name: x.g, items: [] }; t.groups.push(seenG[x.g]); } seenG[x.g].items.push(x); });
  }
  function load() {
    if (state !== 'idle') return;
    state = 'loading';
    st.textContent = 'Reading each tool\'s own page…';
    var jobs = IX.map(function (t) {
      if (t.list) { finish(t, t.list.map(function (r) { return { t: r[0], d: r[1], g: t.group, a: '' }; })); return Promise.resolve(); }
      return fetch(BASE + t.path).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (h) {
        finish(t, readList(new DOMParser().parseFromString(h, 'text/html'), t));
      }).catch(function () { t.ok = false; t.items = []; t.groups = []; });
    });
    Promise.all(jobs).then(function () {
      state = 'ready';
      all = [];
      IX.forEach(function (t) { all = all.concat(t.items); var c = $('#ixc-' + t.k); if (c) c.textContent = t.ok ? fmt(t.items.length) : '–'; });
      $('#ixc-all').textContent = fmt(all.length);
      render();
    });
  }
  function shown() { return IX.filter(function (t) { return filter === 'all' || t.k === filter; }); }
  function terms() { return norm(query).split(/\s+/).filter(Boolean); }
  function hi(s, ts) {
    if (!ts.length) return esc(s);
    var re = new RegExp('(' + ts.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'ig');
    var n = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (n.length !== s.length) return esc(s);
    var outS = '', last = 0, m;
    while ((m = re.exec(n))) { if (!m[0].length) { re.lastIndex++; continue; } outS += esc(s.slice(last, m.index)) + '<mark>' + esc(s.slice(m.index, m.index + m[0].length)) + '</mark>'; last = m.index + m[0].length; }
    return outS + esc(s.slice(last));
  }
  function snip(d, ts) {
    if (d.length <= 230) return d;
    var low = norm(d), at = -1;
    ts.forEach(function (t) { var i = low.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; });
    if (at < 0 || at < 150) return d.slice(0, 220).replace(/\s+\S*$/, '') + '…';
    var a = Math.max(0, at - 70); return '…' + d.slice(a, a + 220).replace(/^\S*\s+/, '').replace(/\s+\S*$/, '') + '…';
  }
  function itemHTML(x, ts) {
    var g = x.g + (x.s && x.s !== x.g ? ' · ' + x.s : '');
    return '<li><a href="' + esc(x.href) + '"><span class="ix-t">' + hi(x.t, ts) + '</span><span class="ix-g">' + esc(byK[x.k].name) + (g ? ' · ' + hi(g, ts) : '') + '</span><span class="ix-s">' + hi(snip(x.d, ts), ts) + '</span></a></li>';
  }
  function failNote(t) { return '<section class="ix-tool"><h3>' + esc(t.name) + '</h3><p class="ix-none">Its page couldn\'t be read just now. <a href="' + siteUrl(t) + '">' + esc(t.name) + '\'s own page</a> lists every feature.</p></section>'; }
  function render() {
    if (state !== 'ready') return;
    var ts = terms(), tools = shown(), html = '';
    $('.ix-tog').hidden = !!ts.length;
    if (!ts.length) {
      var total = 0, okN = 0;
      tools.forEach(function (t) {
        if (!t.ok) { html += failNote(t); return; }
        total += t.items.length; okN++;
        html += '<section class="ix-tool"><h3>' + esc(t.name) + '<small>' + fmt(t.items.length) + ' features' + (t.groups.length > 1 ? ' in ' + t.groups.length + ' ' + t.unit : '') + '</small><a href="' + siteUrl(t) + '">Its own page</a></h3><div class="ix-groups">' +
          t.groups.map(function (g, gi) { return '<details class="ix-grp" data-k="' + t.k + '" data-g="' + gi + '"><summary>' + esc(g.name) + '<small>' + g.items.length + '</small></summary><ul class="ix-list"></ul></details>'; }).join('') + '</div></section>';
      });
      out.innerHTML = html;
      $$('.ix-grp', out).forEach(function (d) { d.addEventListener('toggle', function () { fill(d); }); });
      st.textContent = fmt(total) + ' features from ' + (okN === 10 ? 'all ten tools' : okN === 1 ? (tools.length === 1 ? tools[0].name : 'one tool') : okN + ' tools') + (okN === 1 ? ', read live from its own page.' : ', read live from their own pages.') + ' Search them, or open a part.';
      return;
    }
    var hits = 0, toolsHit = 0;
    tools.forEach(function (t) {
      if (!t.ok) { html += failNote(t); return; }
      var res = t.items.filter(function (x) { return ts.every(function (w) { return x.h.indexOf(w) >= 0; }); });
      if (!res.length) return;
      res.sort(function (a, b) { var sa = 0, sb = 0; ts.forEach(function (w) { if (a.ht.indexOf(w) >= 0) sa++; if (b.ht.indexOf(w) >= 0) sb++; }); return sb - sa || a.i - b.i; });
      hits += res.length; toolsHit++;
      var cap = 30;
      html += '<section class="ix-tool"><h3>' + esc(t.name) + '<small>' + res.length + (res.length === 1 ? ' match' : ' matches') + '</small><a href="' + siteUrl(t) + '">Its own page</a></h3><ul class="ix-list">' + res.slice(0, cap).map(function (x) { return itemHTML(x, ts); }).join('') + '</ul>' +
        (res.length > cap ? '<p class="ix-more"><button class="link" type="button" data-more="' + t.k + '">Show all ' + res.length + '</button></p>' : '') + '</section>';
    });
    if (!hits) html += '<p class="ix-none">Nothing matches “' + esc(query) + '”' + (filter === 'all' ? '' : ' in ' + esc(byK[filter].name)) + '. Try a shorter word, or <button class="link" type="button" id="ix-clear">clear the search</button></p>';
    out.innerHTML = html;
    st.textContent = hits ? fmt(hits) + (hits === 1 ? ' feature matches' : ' features match') + ' “' + query.trim() + '”' + (toolsHit > 1 ? ', in ' + toolsHit + ' tools.' : ', in ' + (filter === 'all' ? 'one tool.' : byK[filter].name + '.')) : 'No matches yet.';
    $$('[data-more]', out).forEach(function (b) { b.addEventListener('click', function () {
      var t = byK[b.dataset.more], res = t.items.filter(function (x) { return ts.every(function (w) { return x.h.indexOf(w) >= 0; }); });
      res.sort(function (a, c) { var sa = 0, sc = 0; ts.forEach(function (w) { if (a.ht.indexOf(w) >= 0) sa++; if (c.ht.indexOf(w) >= 0) sc++; }); return sc - sa || a.i - c.i; });
      var ul = b.closest('section').querySelector('.ix-list'); ul.innerHTML = res.map(function (x) { return itemHTML(x, ts); }).join(''); b.parentNode.remove();
    }); });
    var clr = $('#ix-clear'); if (clr) clr.addEventListener('click', function () { q.value = ''; query = ''; render(); q.focus(); });
  }
  function fill(d) {
    var ul = d.querySelector('.ix-list'); if (!d.open || ul.childElementCount) return;
    ul.innerHTML = byK[d.dataset.k].groups[+d.dataset.g].items.map(function (x) { return itemHTML(x, []); }).join('');
  }
  var tmr;
  q.addEventListener('input', function () { load(); clearTimeout(tmr); tmr = setTimeout(function () { query = q.value; render(); }, 110); });
  q.addEventListener('focus', load);
  $$('#ix-f .tab').forEach(function (c) { c.addEventListener('click', function () { setFilter(c.dataset.t); }); });
  function setFilter(k) {
    filter = k;
    $$('#ix-f .tab').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.t === k)); });
    load(); render();
  }
  $('#ix-open').addEventListener('click', function () { $$('.ix-grp', out).forEach(function (d) { d.open = true; fill(d); }); });
  $('#ix-close').addEventListener('click', function () { $$('.ix-grp', out).forEach(function (d) { d.open = false; }); });
  $$('[data-ix]').forEach(function (a) { a.addEventListener('click', function () { q.value = ''; query = ''; setFilter(a.dataset.ix); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    e.preventDefault(); q.focus(); scrollTo({ top: 0, behavior: 'smooth' });
  });
  load();
})();
