// The front page: a visitor names an idea, and it goes through every tool.
// Nothing here leaves the page. The small demos use examples, and the page says so.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms));
  if (/^#(index|features)$/.test(location.hash)) location.replace('features/');

  /* ------------------------------------------------ the visitor's own site */
  const S = { name: 'My Shop', color: '#c2412d', kind: 'launchx', ran: false, parts: { plans: true, store: true }, panel: 'none', apps: [], fresh: '', level: 3, pc: true, step: 'page', bump: false };
  const slug = () => S.name.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-shop';
  const bar = (addr) => `<div class="w-bar"><i></i><i></i><i></i><span class="w-addr">${addr}</span></div>`;
  const nav = (signIn) => `<div class="w-nav"><span class="w-logo" aria-hidden="true">${esc([...S.name][0].toUpperCase())}</span><span>${esc(S.name)}</span>${signIn ? '<span class="w-in">Sign in</span>' : ''}</div>`;
  const hero = (small) => `<div class="w-hero"><p>Welcome to ${esc(S.name)}</p>${small ? `<small>${small}</small>` : ''}</div>`;
  const win = (el, addr, body) => { el.style.setProperty('--b', S.color); el.innerHTML = bar(addr) + `<div class="w-body">${body}</div>`; };
  // Every tool that was tried gets a dot in the dock, and the end of the page keeps count.
  const tried = new Set();
  const mark = (k) => { if (tried.has(k)) return; tried.add(k); $(`.dock a[href="#${k}"]`).classList.add('done'); $('#score').textContent = tried.size === 10 ? 'You tried all ten. Now pick one, copy the line, paste it.' : `You tried ${tried.size} of 10. Pick one, copy the line, paste it.`; };

  const KINDS = {
    launchx: ['LaunchX', ['It is a PHP app', 'PHP is ready', 'HTTPS is on']],
    laravel: ['Laravel', ['It is a Laravel app', 'PHP is ready', 'The database is ready', 'HTTPS is on']], wordpress: ['WordPress', ['It is WordPress', 'PHP is ready', 'The database is ready', 'HTTPS is on']],
    next: ['Next.js', ['It is a Next.js app', 'Node.js is ready', 'Its packages are installed', 'HTTPS is on']], django: ['Django', ['It is a Django app', 'Python is ready', 'The database is ready', 'HTTPS is on']],
  };
  const PARTS = { plans: ['Pro plan', '$9 a month'], store: ['Store', '3 new things'], affiliates: ['Share and earn', '20% for you'], push: ['Notifications', '2 unread'], tickets: ['Support', 'No open tickets'], twostep: ['Two-step sign-in', 'On'] };
  const APPS = [['Photos', 'Immich', 'photos', '#4a3f78'], ['Films', 'Jellyfin', 'films', '#7a4fb0'], ['Passwords', 'Vaultwarden', 'vault', '#175ddc'], ['Uptime', 'Uptime Kuma', 'status', '#2f8f57']];
  const LV = [null,
    { t: 'A static site', g: 'Easy', n: [['Cloudflare', 'Website']], m: 'One account, and no payment method.' },
    { t: 'An app', g: 'Easy', n: [['Google Cloud Run', 'App']], m: 'Google wants a billing account, even for its free amount.' },
    { t: 'An app with a database', g: 'Medium', n: [['Google Cloud Run', 'App'], ['TiDB Cloud', 'Database'], ['Cloudflare R2', 'Files']], m: 'The database stops at its free limit and needs no card. Google and the place for files want a payment method.' },
    { t: 'With offsite backup', g: 'Advanced', n: [['Google Cloud Run', 'App'], ['TiDB Cloud', 'Database'], ['Cloudflare R2', 'Files'], ['Backblaze B2', 'Encrypted copies']], m: 'You keep a recovery key. Without it nobody can open the copies.' },
    { t: 'A complete system', g: 'Expert', n: [['Cloudflare', 'Balancer'], ['Google Cloud Run', 'App'], ['Google Cloud Run', 'Second copy'], ['TiDB Cloud', 'Database'], ['Cloudflare R2', 'Files'], ['Backblaze B2', 'Encrypted copies']], m: 'The free balancer passes 100,000 requests a day.' }];
  let orders = 0, sales = 0; const feed = [];

  const parts = () => { const n = Object.values(S.parts).filter(Boolean).length; return n === 1 ? 'one part' : `${n || 'no'} parts`; };

  // A small building, floor by floor: [name, colour]. The top floor is the visitor's own.
  const built = {};
  const tower = (id, floors, sign) => {
    const u = 17, W = 8.2, D = 4.6, H = 1.62, ox = 92, base = 402 - (W + D) * u * .5, P = (x, y, z) => `${(ox + (x - y) * .866 * u).toFixed(1)},${(base + ((x + y) * .5 - z) * u).toFixed(1)}`;
    const poly = (pts, c, o) => `<path d="M${pts.map((q) => P(...q)).join(' ')}z" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`, old = built[id] || [];
    const box = (z, h, c, x = 0, y = 0, w = W, d = D) => { const L = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], R = [[x + w, y + d, z], [x + w, y, z], [x + w, y, z + h], [x + w, y + d, z + h]]; return poly(L, c) + poly(R, c) + poly(R, '#0b1020', .3) + poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], c) + poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], '#fff', .16); };
    let z = 0, out = poly([[-.8, .6, 0], [W + .6, .6, 0], [W + .6, D + 1.2, 0], [-.8, D + 1.2, 0]], '#0b1020', .14) + box(0, .45, '#8c96a5', -.4, -.4, W + .8, D + .8); z = .45;
    floors.forEach(([n, c], i) => { const [a, b] = P(.5, D, z + .5).split(','); out += `<g class="${old.length && !old.includes(n) ? 'drop' : ''}">${box(z, H, c)}${[0, 1, 2].map((k) => poly([[W, D - .5 - k * 1.35, z + .4], [W, D - 1.4 - k * 1.35, z + .4], [W, D - 1.4 - k * 1.35, z + 1.2], [W, D - .5 - k * 1.35, z + 1.2]], '#ffe9a8', .85)).join('')}<text transform="matrix(.866 .5 0 1 ${a} ${b})" font-size="${n.length > 13 ? 14.6 : 15.5}" fill="#fff" font-weight="650">${esc(n)}</text></g>`; z += H + .06; });
    if (sign) out += `<g class="sign">${box(z, 2.1, '#12161d', 1.2, D - .9, 2.4, .3)}<image href="https://zaimzamzuri.my/project-own/own-mark.svg" width="34" height="34" transform="matrix(.866 .5 0 1 ${P(1.4, D - .6, z + 2.05).replace(',', ' ')})"/></g>`;
    built[id] = floors.map((f) => f[0]); const top = Math.max(0, Math.floor(base - (z + (sign ? 2.4 : 0)) * u - 12)); $(id).innerHTML = `<svg viewBox="0 ${top} 244 ${412 - top}" width="244" height="${412 - top}">${out}</svg>`;
  };
  const short = () => (S.name.length > 14 ? S.name.slice(0, 13) + '…' : S.name);

  const draw = {
    world() { $('#stage').style.setProperty('--b', S.color); },
    hero() { win($('#w0'), 'Not online yet', nav() + hero('Your idea, a minute from now.')); },
    kit() {
      $('#folder-name').textContent = slug(); $$('#kinds .tab').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === S.kind)));
      if (S.ran === true) win($('#w1'), `https://<b>${slug()}</b>.localhost`, nav(S.kind === 'launchx') + hero(S.kind === 'launchx' ? `Your app from step 1, with ${parts()} switched on. It runs on your own PC.` : `${KINDS[S.kind][0]}, running on your own PC.`));
      else if (!S.ran) win($('#w1'), 'OWN DevKit', '<div class="drop">Drop the folder here</div>');
      $('#zone').classList.toggle('empty', !S.ran); $('#folder').classList.toggle('used', S.ran === true); if (S.ran) $('#folder').removeAttribute('data-tip'); else $('#folder').dataset.tip = 'Drag me';
    },
    parts() {
      const C = { plans: '#2f6ea5', store: '#0f7a55', affiliates: '#a8500a', push: '#7a4fb0', tickets: '#0b7285', twostep: '#59657a' };
      tower('#stack', [['Sign-in', '#39424f'], ['Admin', '#2b3442'], ...Object.keys(PARTS).filter((k) => S.parts[k]).map((k) => [k === 'twostep' ? 'Two-step' : k === 'affiliates' ? 'Affiliates' : PARTS[k][0], C[k]]), [short(), S.color]]);
      win($('#w2'), 'Not online yet', nav(true) + hero() + `<div class="w-cards">${Object.keys(PARTS).filter((k) => S.parts[k]).map((k) => `<div class="w-card"><b>${PARTS[k][0]}</b><span>${PARTS[k][1]}</span></div>`).join('')}</div>`);
      $$('#sws .tog').forEach((b) => b.setAttribute('aria-checked', String(!!S.parts[b.dataset.p])));
    },
    own() {
      const el = $('#srv'), d = slug() + '.com', up = S.panel === 'on' || S.panel === 'gone';
      if (S.panel !== 'busy') tower('#house', up ? [['Email', '#7a5a2b'], ['Backups', '#2f6b57'], ...S.apps.map((a) => [a[0], a[3]]), [short(), S.color]] : [], S.panel === 'on');
      if (S.panel === 'busy') return;
      if (S.panel === 'none') { el.innerHTML = '<div class="term"><code>$ curl -fsSL https://zaimzamzuri.my/project-own/install | sudo bash</code><p>A fresh Debian or Ubuntu server. Nothing is on it yet.</p><button class="do" type="button" id="own-run">Run this line</button></div>'; $('#h3').textContent = 'Run it, and watch the server fill up.'; return; }
      const gone = S.panel === 'gone', rows = [[d, 'Website, with HTTPS', gone ? 'Still online' : 'Online'], ['hello@' + d, 'Email at your own domain', 'Ready'], ['Backups', 'Encrypted, each site with its own key', 'On'], ...S.apps.map((a) => [`${a[2]}.${d}`, `${a[0]}, with ${a[1]}`, 'Running'])];
      const left = APPS.filter((a) => !S.apps.includes(a));
      el.innerHTML = `<div class="panel"><div class="p-head${gone ? ' gone' : ''}"><span>Project OWN</span><button class="plain" type="button" id="own-rm">${gone ? 'Put the panel back' : 'Remove the panel'}</button></div><ul class="rows">${rows.map((r) => `<li${r[0].startsWith(S.fresh + '.') ? ' class="new"' : ''}><b>${esc(r[0])}</b><small>${r[1]}</small><em>${r[2]}</em></li>`).join('')}</ul>${gone || !left.length ? '' : `<div class="add"><span>One click:</span>${left.map((a) => `<button class="plain" type="button" data-app="${a[2]}">${a[0]}</button>`).join('')}</div>`}</div>`;
      S.fresh = ''; $('#h3').innerHTML = gone ? `<b>The panel is gone. ${esc(S.name)} is still online.</b> Underneath is plain Debian or Ubuntu.` : S.apps.length ? 'Each app gets its own address with HTTPS. Now remove the panel.' : 'Add an app with one click. Or remove the panel, and see what happens.';
    },
    sky() {
      const L = LV[S.level]; $('#lv').value = S.level; $('#lv').setAttribute('aria-valuetext', `${S.level}. ${L.t}`); $('#lvb').style.setProperty('--i', S.level); $('#lv-k').textContent = S.level; $$('.nums span').forEach((n, i) => n.classList.toggle('past', i < S.level)); $$('#ticks span').forEach((t, i) => t.classList.toggle('on', i + 1 === S.level));
      $('#lv-t').textContent = `${S.level}. ${L.t}`; $('#lv-g').textContent = L.g; $('#rig').dataset.l = S.level;
      $('#beam').innerHTML = L.n.map(([a, b]) => `<span>${a}<small>${b}</small></span>`).join(''); $('#rig').style.setProperty('--b', S.color);
      $('#pc').classList.toggle('off', !S.pc); $('#pc').setAttribute('aria-pressed', String(!S.pc)); $('#pc-t').textContent = S.pc ? 'Turn your PC off' : 'Turn it on again';
      $('#h4').innerHTML = S.pc ? esc(L.m) : `<b>Your PC is off. ${esc(S.name)} is still online.</b>`;
    },
    shop() {
      $$('#trail li').forEach((li, i) => li.classList.toggle('on', i === ['page', 'offer', 'thanks'].indexOf(S.step)));
      win($('#w4'), `https://<b>${slug()}</b>.com/${S.step === 'page' ? 'first' : S.step}`, nav() + (S.step === 'page' ? `<div class="prod"><div class="w-hero"><p>The first thing you sell</p></div><div class="price">$29</div><label class="bump"><input type="checkbox" id="bump"${S.bump ? ' checked' : ''}><span><b>Add gift wrapping for $6</b></span></label><button class="buy" type="button" data-do="buy">Buy now</button></div>`
        : S.step === 'offer' ? '<div class="offer"><p class="soft">Paid. One more thing:</p><h3>A second one, for $15?</h3><p class="soft">One click. With a saved card there is nothing to type again.</p><button class="buy" type="button" data-do="yes">Yes, add it</button><button class="no" type="button" data-do="no">No, thank you</button></div>'
        : `<div class="offer"><h3>Thank you!</h3><p class="soft">Order ${1000 + orders} is confirmed.</p><button class="buy" type="button" data-do="more">Buy another</button></div>`));
      $('#n-orders').textContent = orders; $('#n-sales').textContent = '$' + sales.toLocaleString('en');
      if (feed.length) $('#feed').innerHTML = feed.slice(0, 4).map((f) => `<li>${f}</li>`).join('');
    },
  };
  const all = () => { Object.values(draw).forEach((f) => f()); $$('[data-name]').forEach((e) => { e.textContent = S.name; }); chips(); };

  $('#idea').addEventListener('input', (e) => { S.name = e.target.value.trim().slice(0, 22) || 'My Shop'; all(); });
  $$('.sw input').forEach((r) => r.addEventListener('change', () => { S.color = r.value; all(); }));
  // Until somebody touches it, the title shows by itself what can be done here: a few names, once, and back.
  (async () => {
    const box = $('#idea'), dots = $$('.sw input'); if (calm.matches || scrollY > 200 || location.hash) return;
    let own = false, typed = false; ['pointerdown', 'keydown'].forEach((t) => $('#make').addEventListener(t, () => { own = true; }, { once: true })); box.addEventListener('input', () => { typed = true; }, { once: true });
    const over = () => own || typed || document.activeElement === box || scrollY > innerHeight * .5;
    const show = (name, color) => { S.name = name; if (color) { S.color = color; dots.forEach((d) => { d.checked = d.value === color; }); } draw.hero(); };
    let last = 'My Shop', full = last; await wait(1600);
    for (const [name, color] of [['Luna Bakery', '#7a3fd0'], ['Pixel Club', '#1f66d6'], ['Green Yoga', '#0f7a55'], ['My Shop', '#c2412d']]) {
      for (let i = last.length - 1; i > 0 && !over(); i--) { box.value = last.slice(0, i); show(box.value); await wait(38); }
      for (let i = 1; i <= name.length && !over(); i++) { full = name; box.value = name.slice(0, i); show(box.value, i === 1 ? color : ''); await wait(70); }
      if (over()) { if (!typed) { box.value = full; S.name = full; if (document.activeElement === box) box.select(); } break; }
      last = name; await wait(1500);
    }
    all();
  })();
  $('#make').addEventListener('submit', (e) => { e.preventDefault(); $('#launch-x').scrollIntoView(); });

  /* ------------------------------------------------ the world: press a tool, and see how it fits. Until then it shows the way from 1 to 4 by itself. */
  const stage = $('#stage'), nodes = $$('.node'), wait4 = 4600; let tour = 0, step = 0;
  const show = (k) => {
    const n = $(`.node[data-t="${k}"]`), own = n.dataset.with.split(' '), roads = n.dataset.r.split(' '), isles = n.dataset.i.split(' ');
    nodes.forEach((e) => { e.setAttribute('aria-pressed', String(e === n)); e.classList.toggle('linked', own.includes(e.dataset.t)); });
    $$('.road', stage).forEach((r) => r.classList.toggle('on', roads.some((x) => r.classList.contains('r-' + x)))); $$('.isl', stage).forEach((g) => g.classList.toggle('on', isles.some((x) => g.classList.contains('i-' + x))));
    $$('#fit p').forEach((p) => { p.hidden = p.dataset.t !== k; });
  };
  nodes.forEach((n) => n.addEventListener('click', () => { clearInterval(tour); stage.classList.add('held'); show(n.dataset.t); }));
  const WAY = ['launch-x', 'own-devkit', 'project-own', 'venturi']; show(WAY[0]);
  if (!calm.matches) tour = setInterval(() => { const r = stage.getBoundingClientRect(); if (document.hidden || r.bottom < 0 || r.top > innerHeight) return; step = (step + 1) % WAY.length; show(WAY[step]); }, wait4);

  /* ------------------------------------------------ OWN DevKit: drop the folder */
  const folder = $('#folder'), zone = $('#zone'); let drag = null, turn = 0;
  async function run() {
    if (S.ran) return; const my = ++turn;
    S.ran = 'busy'; zone.classList.remove('empty', 'over'); folder.classList.add('used'); folder.removeAttribute('data-tip');
    win($('#w1'), 'OWN DevKit', '<ul class="steps"></ul>');
    for (const t of KINDS[S.kind][1]) { await wait(400); if (my !== turn) return; $('#w1 .steps').insertAdjacentHTML('beforeend', `<li>${t}</li>`); }
    await wait(650); if (my !== turn) return; S.ran = true; draw.kit(); mark('own-devkit'); $('#h1').innerHTML = S.kind === 'launchx' ? '<b>It runs.</b> Three commands of LaunchX make its tables. Now put it online, or try another kind of project.' : '<b>It runs.</b> You set up nothing. Try another kind of project.';
  }
  $$('#kinds .tab').forEach((b) => b.addEventListener('click', () => { turn++; S.kind = b.dataset.k; S.ran = false; draw.kit(); $('#h1').textContent = `${S.kind === 'launchx' ? 'This is your app from step 1.' : `A ${KINDS[S.kind][0]} project.`} Drag the folder into the window, or press it.`; }));
  const inside = (e) => { const r = zone.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; };
  folder.addEventListener('pointerdown', (e) => { if (S.ran || e.button) return; drag = { x: e.clientX, y: e.clientY, far: false }; folder.setPointerCapture(e.pointerId); });
  folder.addEventListener('pointermove', (e) => {
    if (!drag) return; const x = e.clientX - drag.x, y = e.clientY - drag.y; if (Math.hypot(x, y) > 6) drag.far = true;
    folder.style.transform = `translate(${x}px,${y}px)`; zone.classList.toggle('over', inside(e));
  });
  const letGo = (e) => { if (!drag) return; const far = drag.far, hit = e.type === 'pointerup' && inside(e); drag = null; folder.style.transform = ''; zone.classList.remove('over'); folder.dataset.far = far ? '1' : ''; if (far && hit) run(); };
  folder.addEventListener('pointerup', letGo); folder.addEventListener('pointercancel', letGo);
  folder.addEventListener('click', () => { if (folder.dataset.far) { folder.dataset.far = ''; return; } run(); });

  /* ------------------------------------------------ an invitation to press something ends with the first press */
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-tip]'); if (t && t.id !== 'folder' && e.target.closest('button')) t.removeAttribute('data-tip'); e.target.closest('.do,.chips,#used,.sws')?.classList.add('used'); }, true);

  /* ------------------------------------------------ LaunchX: every part has a switch, and the zeros stay */
  $$('#sws .tog').forEach((b) => b.addEventListener('click', () => {
    S.parts[b.dataset.p] = !S.parts[b.dataset.p]; draw.parts(); if (S.ran === true) draw.kit(); mark('launch-x');
  }));

  /* ------------------------------------------------ Project OWN: one line, a panel, and a way out */
  $('#srv').addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'own-run') {
      S.panel = 'busy'; b.remove(); $('#srv .term p').remove(); $('#srv .term').insertAdjacentHTML('beforeend', '<ul class="steps"></ul>');
      for (const t of ['The panel is installed', 'It prints a one-time setup link', 'A wizard asks four things']) { await wait(520); $('#srv .steps').insertAdjacentHTML('beforeend', `<li>${t}</li>`); }
      await wait(800); S.panel = 'on'; mark('project-own');
    } else if (b.id === 'own-rm') S.panel = S.panel === 'gone' ? 'on' : 'gone';
    else if (b.dataset.app) { S.apps.push(APPS.find((a) => a[2] === b.dataset.app)); S.fresh = b.dataset.app; }
    draw.own();
  });

  /* ------------------------------------------------ Skyrig: five levels, and a PC that may be off */
  const level = (n) => { S.level = Math.min(5, Math.max(1, +n)); $('#lvb').classList.add('used'); draw.sky(); mark('skyrig'); };
  $('#lv').addEventListener('input', (e) => level(e.target.value));
  $$('#ticks span').forEach((t, i) => t.addEventListener('click', () => level(i + 1)));
  $('#pc').addEventListener('click', () => { S.pc = !S.pc; draw.sky(); mark('skyrig'); });

  /* ------------------------------------------------ Venturi: a sale in three steps */
  $('#w4').addEventListener('change', (e) => { if (e.target.id === 'bump') S.bump = e.target.checked; });
  $('#w4').addEventListener('click', (e) => {
    const act = e.target.dataset.do; if (!act) return;
    if (act === 'buy') { const sum = S.bump ? 35 : 29; orders++; sales += sum; feed.unshift(`<b>New order, $${sum}</b>${S.bump ? '<br>with gift wrapping' : ''}`, 'An invoice is made for the buyer', 'The sale goes to Meta and TikTok from your server'); feed.length = 3; S.step = 'offer'; mark('venturi'); }
    else if (act === 'yes') { sales += 15; feed.unshift('<b>The offer was taken, $15</b>'); S.step = 'thanks'; }
    else if (act === 'no') S.step = 'thanks';
    else { S.step = 'page'; S.bump = false; }
    draw.shop();
  });

  /* ------------------------------------------------ Savonius: questions, and a service that is used up */
  const WHO = ['Google AI Studio', 'Groq', 'OpenRouter', 'Your own PC']; let at = 0, asked = 0, busy = false;
  const QA = [
    [() => `Write a welcome for ${S.name}`, () => `Welcome to ${S.name}. Small, careful and open today. Come in and have a look around.`],
    [() => 'What should I charge?', () => 'Add up what one piece costs you, your time included. Double it, then ask three buyers whether they would pay that.'],
    [() => 'Answer an angry customer', () => 'Sorry, that is on us. A new one goes out today, and you can keep the first. You will get the tracking number tonight.'],
  ];
  const lane = () => { $('#lane').innerHTML = WHO.map((w, i) => `<li class="${i === at ? 'on' : i < at ? 'out' : ''}">${w}</li>`).join(''); $('#used').textContent = at < 3 ? `Use up ${WHO[at]}` : 'Start over'; };
  function chips() { $('#chips').innerHTML = QA.map((q, i) => `<button type="button" data-q="${i}">${esc(q[0]())}</button>`).join(''); }
  $('#chips').addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b || busy) return; busy = true; asked++;
    const [q, a] = QA[+b.dataset.q].map((f) => f()), who = WHO[at];
    $('#talk').innerHTML = `<div class="me">${esc(q)}</div><div class="it"><span></span><small>${who} answered. It cost 0.00. <button class="link" type="button" id="why">Why this one?</button></small></div>`;
    const out = $('#talk span'); if (calm.matches) out.textContent = a; else for (const w of a.split(' ')) { out.textContent += w + ' '; await wait(34); }
    $('#bill').textContent = `${asked} ${asked === 1 ? 'question' : 'questions'}, 0.00 to pay`; busy = false; mark('savonius');
  });
  $('#talk').addEventListener('click', (e) => { if (e.target.id === 'why') e.target.outerHTML = at === 3 ? 'Every free service is used up for today, so a model on your own PC answers.' : 'It is free, it has enough left for today, and it is quick enough for this question.'; });
  $('#used').addEventListener('click', () => {
    if (busy) return; const old = WHO[at]; at = at < 3 ? at + 1 : 0; lane(); mark('savonius');
    $('#talk').innerHTML = at ? `<div class="it">${old} is used up for today. <b>${WHO[at]}</b> takes over, and you just keep asking.</div>` : '<div class="it">All services are fresh again. Pick a question.</div>';
  });

  /* ------------------------------------------------ three small tools */
  const rift = $('#riftline .play'); let ms = 92, timer;
  $('#relay').addEventListener('click', (e) => {
    const fast = rift.classList.toggle('fast'); rift.classList.toggle('slow', !fast); e.target.textContent = fast ? 'Back to the detour' : 'Use my relay'; mark('riftline');
    clearInterval(timer); const to = fast ? 14 : 92; if (calm.matches) { ms = to; $('#ms').textContent = ms; return; }
    timer = setInterval(() => { ms += Math.sign(to - ms) * Math.min(3, Math.abs(to - ms)); $('#ms').textContent = ms; if (ms === to) clearInterval(timer); }, 22);
  });
  $$('.desk button').forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); $('#oled-h').textContent = $('.desk [aria-pressed=true]') ? 'Only the ones you picked go dark.' : 'Press a screen to protect it.'; mark('oled-saver'); }));
  const DNS = [['Control D', 25], ['Cloudflare', 25], ['Quad9', 33], ['Google', 40], ['Your router', 217]];
  const race = $('#race'), lay = () => { race.innerHTML = DNS.map(([n, v]) => `<li class="${v > 200 ? 'slowest' : ''}" style="--w:${Math.max(5, v / 2.17)}%;--t:${v * 9}ms">${n}<i></i><span></span></li>`).join(''); };
  $('#test').addEventListener('click', async (e) => {
    e.target.disabled = true; race.classList.remove('go'); lay(); void race.offsetWidth; race.classList.add('go');
    let past = 0; for (const [i, [, v]] of DNS.entries()) { await wait((v - past) * 9); past = v; race.children[i].lastChild.textContent = v + ' ms'; }
    e.target.disabled = false; e.target.textContent = 'Test again'; mark('dns-picker');
  });

  /* ------------------------------------------------ pictures made of dots: every dot is one of the thing it counts */
  const off = new Set(), FUEL = [['Google AI Studio', 1080, '#3b82f6'], ['Groq', 300, '#f0603a'], ['OpenRouter', 50, '#8b5cf6'], ['Kenari', 50, '#f2b632'], ['NovAI', 10, '#14a37f']];
  const paint = (cv, t) => {
    const w = cv.clientWidth, h = +cv.dataset.h || (cv.dataset.h = cv.height), r = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d'), css = getComputedStyle(root), ink = css.getPropertyValue('--ink'), dim = root.dataset.theme === 'dark' ? '#363c46' : '#dfe3e8'; if (!w) return;
    cv.width = w * r; cv.height = h * r; cv.style.height = h + 'px'; g.scale(r, r);
    const grid = (n, x, y, W, H, col, round = true) => { const s = Math.sqrt(W * H / n); let c = Math.max(1, Math.floor(W / s)); while (Math.ceil(n / c) * (W / c) > H) c++; const q = W / c; for (let i = 0; i < n; i++) { const f = col(i); g.fillStyle = f; g.beginPath(); const X = x + (i % c) * q, Y = y + Math.floor(i / c) * q; if (round) g.arc(X + q / 2, Y + q / 2, q * .36, 0, 7); else g.roundRect(X + q * .1, Y + q * .1, q * .8, q * .8, q * .18); g.fill(); } };
    const k = cv.dataset.dots;
    if (k === 'tests') grid(959, 0, 0, w, h, (i) => (i / 959 < t ? '#22a559' : dim));
    if (k === 'mem') grid(819, 0, 0, w, h, (i) => (i === 400 && t > .5 ? '#e0452f' : dim), false);
    if (k === 'piece') grid(961, 0, 0, w, h, (i) => (i === 512 && t > .5 ? '#2aa950' : dim), false);
    if (k === 'apps') grid(140, 0, 0, w, h, (i) => (i / 140 < t ? (i < 14 ? '#e0452f' : '#3b82f6') : dim), false);
    if (k === 'backups') { const q = Math.min((w - 34) / 25, (h - 30) / 6), H = h - 30, put = (n, x, c, col, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i / n < t ? col : dim; g.beginPath(); g.roundRect(x + (i % c) * q + q * .08, H - (Math.floor(i / c) + 1) * q + q * .08, q * .84, q * .84, q * .2); g.fill(); } g.fillStyle = ink; g.font = '600 16px Figtree'; g.fillText(a, x, h - 6); }; put(18, 0, 6, '#22a559', 'OWN DevKit'); put(114, 6 * q + 34, 19, root.dataset.theme === 'dark' ? '#8a94a3' : '#8d96a3', 'Full copies'); }
    if (k === 'fuel') { const own = FUEL.flatMap(([n, c, f]) => Array(c).fill(off.has(n) ? dim : f)); grid(1490, 0, 0, w, h, (i) => (i / 1490 < t ? own[i] : dim)); }
    if (k === 'buyers') { const a = w * .7, H = h - 34; grid(6170, 0, 0, a, H, (i) => (i / 6170 < t ? '#e0452f' : dim)); const q = Math.sqrt(a * H / 6170); for (let i = 0; i < 44; i++) { g.fillStyle = i / 44 < t ? '#7f54b3' : dim; g.beginPath(); g.arc(a + 28 + (i % 8) * q + q / 2, H - Math.floor(i / 8) * q - q / 2, q * .36, 0, 7); g.fill(); } g.fillStyle = ink; g.font = '600 16px Figtree'; g.fillText('Venturi', 0, h - 6); g.fillText('WooCommerce', a + 14, h - 6, w * .3 - 14); }
  };
  const cvs = $$('canvas.dots'), full = new Set(), run1 = (cv) => { if (calm.matches) { full.add(cv); paint(cv, 1); return; } const t0 = performance.now(), go = (t) => { const k = Math.min(1, (t - t0) / 1700); paint(cv, k); if (k < 1) requestAnimationFrame(go); else full.add(cv); }; requestAnimationFrame(go); };
  const again = () => cvs.forEach((cv) => paint(cv, full.has(cv) ? 1 : 0));
  document.fonts.ready.then(() => { again(); if ('IntersectionObserver' in window && !calm.matches) { const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { o.unobserve(e.target); run1(e.target); } }), { threshold: .4 }); cvs.forEach((c) => o.observe(c)); } else cvs.forEach(run1); }); addEventListener('resize', again);
  { const box = $('#chipset'), CHIP = { rtx: ['RTX 30', 'Betelgeuse', 'for this series', '#c2410c'], gpu: ['GPU', 'Strata', 'for big models', '#7a4fb0'], intel: ['Intel', 'OpenVINO', "Intel's own", '#2563c9'], apple: ['Apple', 'MLX', "Apple's own", '#4a5568'], none: ['CPU', '', '', ''] }; let turn;
    $$('button', box).forEach((b) => b.addEventListener('click', () => { const k = b.dataset.c, [chip, two, own, colour] = CHIP[k]; $$('button', box).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); box.classList.add('swap'); clearTimeout(turn);
      turn = setTimeout(() => { $('.cpu .c').textContent = chip; $('.cpu .c').setAttribute('font-size', chip.length > 5 ? 21 : 25); if (two) { const n = $('.e2 .n'); n.textContent = two; n.setAttribute('font-size', two.length > 8 ? 19 : 23); $('.e2 .o').textContent = own; $('.e2').style.setProperty('--e', colour); } box.dataset.c = k; box.classList.remove('swap'); }, 190); })); }
  { const box = $('#bigger'), P = Object.fromEntries(box.dataset.p.split(';').map((r) => { const [k, v] = r.split(':'); return [k, v.split(' ').map((q) => q.split(','))]; })), bk = $$('.bk', box);
    $$('button', box).forEach((b) => b.addEventListener('click', () => { const k = b.dataset.g, on = k - 2; $$('button', box).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); box.dataset.g = k;
      bk.forEach((e, n) => { e.style.transitionDelay = `${n * 14}ms`; e.style.translate = `${P[k][n][0]}px ${P[k][n][1]}px`; e.classList.toggle('on', n < on); }); $('#big-n').textContent = `37 GB of model: ${on} GB on the card, ${37 - on} GB in RAM.`; })); }
  $$('#keys button').forEach((b) => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); if (on) off.delete(b.dataset.n); else off.add(b.dataset.n); const left = FUEL.reduce((n, [k, c]) => n + (off.has(k) ? 0 : c), 0); $('#fuel-n').textContent = left.toLocaleString('en'); paint($('[data-dots=fuel]'), 1); }));

  /* ------------------------------------------------ more to press */
  $$('.sh').forEach((sh) => $$('button', sh).forEach((b) => b.addEventListener('click', () => $$('button', sh).forEach((o) => o.setAttribute('aria-pressed', String(o === b))))));
  $('#stop').addEventListener('click', (e) => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); $('#skyrig').classList.toggle('halt', on); });
  $('#coin').addEventListener('click', (e) => { const c = e.currentTarget; c.classList.remove('thrown'); void c.offsetWidth; c.classList.add('thrown'); });
  let racing = 0; $('#race-go').addEventListener('click', (e) => {
    const box = $('#race2'), b = e.currentTarget, ps = $$('.rp', box), end = [1160, 10430], t0 = performance.now(); cancelAnimationFrame(racing); box.classList.remove('off'); ps.forEach((p) => p.classList.remove('in')); b.textContent = 'Start again';
    const go = (t) => { const ms = t - t0; ps.forEach((p, i) => { const d = Math.min(ms, end[i]); $('output', p).textContent = (d / 1000).toFixed(2) + ' s'; p.style.setProperty('--p', d / end[i]); p.classList.toggle('in', ms >= end[i]); }); if (ms < end[1]) racing = requestAnimationFrame(go); }; racing = requestAnimationFrame(go);
  });

  /* ------------------------------------------------ what makes each one different */
  const used = (el) => el.classList.add('used');
  { const box = $('#u-pay'), b = $('.do', box); let turn = 0;
    b.addEventListener('click', async () => { const my = ++turn, li = $$('li', box); used(b); li.forEach((l) => l.classList.remove('on', 'pop')); b.textContent = 'Paid. Pay again'; mark('launch-x');
      for (const l of li) { await wait(260); if (my !== turn) return; l.classList.add('on', 'pop'); setTimeout(() => l.classList.remove('pop'), 180); } }); }
  { const box = $('#u-lock'), b = $('.do', box), out = $('output', box);
    b.addEventListener('click', () => { used(b); b.disabled = true; box.dataset.s = 'cut'; mark('project-own'); const t0 = performance.now(), long = calm.matches ? 1 : 3600;
      const go = (t) => { const k = Math.min(1, Math.max(0, t - t0) / long); out.textContent = Math.ceil(90 * (1 - k)); out.style.setProperty('--q', 1 - k); if (k < 1) return requestAnimationFrame(go); box.dataset.s = 'ok'; out.textContent = 'You are in again'; b.disabled = false; b.textContent = 'Do it again'; }; requestAnimationFrame(go); }); }
  $('#u-peel .do').addEventListener('click', (e) => { used(e.target); e.target.textContent = $('#u-peel').classList.toggle('off') ? 'Put it back' : 'Take the panel away'; mark('project-own'); });
  { const box = $('#u-ask'), p = $('p', box), yes = $('[data-y="1"]', box), no = $('[data-y="0"]', box); let step = 0;
    draw.ask = () => { p.innerHTML = [`I made a plan for <b>${esc(S.name)}</b>: a website and a database, for 0.00. May I build it?`, `<b>${esc(S.name)}</b> is online.<em>You said yes to exactly this plan.</em>`, 'Nothing was built.<em>I cannot say yes for you.</em>'][step]; yes.textContent = step ? 'Ask me again' : 'Yes'; no.hidden = step > 0; };
    box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; used(yes); step = step ? 0 : b.dataset.y === '1' ? 1 : 2; draw.ask(); if (step) yes.focus({ preventScroll: true }); mark('skyrig'); }); }
  { const box = $('#u-chat'), log = $('.u-log', box), chips2 = $('.chips', box), CHAT = [['how mcuh??', 'It is $29, and delivery is free.'], ['cn i pay cod', 'Yes. You pay the courier when it arrives.'], ['berapa lama smpai', 'Sampai dalam 2 hingga 4 hari.']];
    log.innerHTML = '<p>Hi. Ask me anything about the tea set.</p>'; chips2.innerHTML = CHAT.map(([q], i) => `<button type="button" data-i="${i}">${q}</button>`).join('');
    chips2.addEventListener('click', async (e) => { const b = e.target.closest('button'); if (!b) return; used(chips2); const [q, a] = CHAT[+b.dataset.i]; mark('venturi'); while (log.children.length > 2) log.firstChild.remove(); log.insertAdjacentHTML('beforeend', `<p class="q">${q}</p>`); await wait(420); log.insertAdjacentHTML('beforeend', `<p>${a}</p>`); }); }
  // the Brain, drawn with light by brain.js (made from readme-art/brain, by the processor): a note flies in, lights up and comes out for the next model
  { const box = $('#u-brain'), chips3 = $('.chips', box), dome = $('.u-dome', box), NOTE = [['Free delivery from $50', 'Delivery is free from $50.', [-.4, .3, .5]], ['Closed on Mondays', 'We are closed on Mondays.', [.42, .3, .5]]], WHOM = ['DeepSeek answers', 'Gemma answers', 'your own PC answers'], calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let told = [], L = null, turn = 0;
    const buttons = () => { chips3.innerHTML = NOTE.map((_, i) => i).filter((i) => !told.includes(i)).map((i) => `<button type="button" data-i="${i}">${NOTE[i][0]}</button>`).join('') || '<button type="button" data-i="x">Forget it all</button>'; };
    const thursday = () => { $('.u-thu span', box).textContent = WHOM[told.length]; $('.u-thu p', box).innerHTML = 'Thank you for your order. ' + told.map((i) => `<mark>${NOTE[i][1]}</mark>`).join(' '); };
    const notes = () => { $('.u-notes', box).innerHTML = told.map((i) => `<li class="n${i}">${NOTE[i][0]}</li>`).join(''); };
    chips3.addEventListener('click', async (e) => { const b = e.target.closest('button'); if (!b) return; used(chips3); mark('savonius'); const me = ++turn, i = b.dataset.i === 'x' ? -1 : +b.dataset.i;
      if (i < 0) { told = []; L?.drop(0); L?.drop(1); } else told.push(i); buttons(); $('button', chips3).focus({ preventScroll: true });
      if (L && !calm && i >= 0) { await L.comet([-.02, .5], L.place(...NOTE[i][2]), 'mint', 800); if (me !== turn) { for (const k of told) L.note(k, L.place(...NOTE[k][2]), 'mint'); return; } }
      if (i >= 0 && L) { const at = L.place(...NOTE[i][2]); L.note(i, at, 'mint'); L.fire(i); L.wave(at, 'mint', 1600, 1.4); } notes(); if (L && !calm && i >= 0) { await wait(420); if (me === turn) await L.comet(L.place(...NOTE[i][2]), [1.02, .5], 'mint', 650); } thursday(); });
    buttons(); thursday(); const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); import('./brain.js').then(async (m) => { L = await m.light($('canvas', box), { still: calm, back: [6, 40, 30], size: .43, lift: -.07, points: 9000, most: 170000 }); L.wave([0, .1, 0], 'mint', 2000, 1.2); }); }, { rootMargin: '400px' }); o.observe(dome); }
  { const box = $('#u-carry'), tabs5 = $('.tabs', box), b = $('.do', box), near = $('.u-in', box), far = $('.u-far', box), SITE = ['ChatGPT', 'Qwen', 'DeepSeek', 'Kimi', 'GLM'], TALK = [['A line for our window', 'Come in. The kettle is on.'], ['The same in Malay', 'Masuklah. Air teh dah siap.'], ['A sign: open 9 to 6', 'Open 9 to 6. After that, dream of tea.']]; let site = 0, turn = 0, last = '';
    const show = () => { const on = box.dataset.s === '1', [q, a] = TALK[turn % 3], n = SITE[site]; tabs5.innerHTML = SITE.map((s, i) => `<button type="button" class="tab" data-i="${i}" aria-pressed="${i === site}"${on ? ' disabled' : ''}>${s}</button>`).join('');
      near.innerHTML = `${last}<p class="q">${q}</p>`; $('b', far).textContent = n; $('.u-in', far).innerHTML = on ? `<p class="q">${q}</p><p>${a}</p>` : '<p><small>Waiting for you</small></p>'; b.textContent = on ? 'Bring the answer back' : `Carry it to ${n}`; };
    tabs5.addEventListener('click', (e) => { const t = e.target.closest('button'); if (!t) return; site = +t.dataset.i; show(); $(`[data-i="${site}"]`, tabs5).focus({ preventScroll: true }); });
    b.addEventListener('click', () => { used(b); if (box.dataset.s === '1') { last = `<p>${TALK[turn % 3][1]}<small>${SITE[site]}, by hand. 0.00</small></p>`; turn++; box.dataset.s = '0'; site = (site + 3) % 5; } else box.dataset.s = '1'; show(); mark('savonius'); }); show(); }

  /* ------------------------------------------------ Kaeru: the plug is pulled in the middle of the way, and only one of the two goes on */
  { const pond = $('#pond-k'), frog = $('#k-frog'), box = $('#k-box'), b = $('#plug'), rows = $$('#duel p'), say = $('#h6'), at = (e) => [e.dataset.a, e.dataset.b].map((t) => t.split(',').map(Number)), F = at(frog), B = at(box), N = 6, LONG = 11;
    let k = 0, o = 0, on = true, pulled = false, seen = false, last = 0, told = '';
    const put = (e, P, t, hop) => { const s = Math.min(t * N, N), i = Math.min(Math.floor(s), N - 1), f = Math.max(0, Math.min(1, (s - i - .28) / .72)), q = (i + (hop ? f : s - i)) / N; e.setAttribute('transform', `translate(${(P[0][0] + (P[1][0] - P[0][0]) * q).toFixed(1)} ${(P[0][1] + (P[1][1] - P[0][1]) * q).toFixed(1)})`); if (hop) $('.bd', e).setAttribute('transform', `translate(0 ${(-Math.sin(f * Math.PI) * 34).toFixed(1)})`); };
    const tell = () => { const s = !on ? 'off' : k >= 1 ? 'done' : pulled && o < k ? 'back' : 'on'; if (pond.dataset.s !== s) pond.dataset.s = s;
      const t = { on: `<b>${slug()}</b> is on its way to the drive.`, off: '<b>The drive is out.</b> Kaeru waits. The other one has to begin again.', back: '<b>It goes on where it was.</b>', done: pulled ? `<b>${slug()} is safe.</b> Nothing was copied twice.` : `<b>${slug()} is safe.</b> Now pull the plug in the middle.` }[s]; if (t !== told) { told = t; say.innerHTML = t; b.textContent = { on: 'Pull the plug', back: 'Pull the plug', off: 'Plug it back in', done: 'Copy it again' }[s]; } };
    const show = () => { put(frog, F, k, true); put(box, B, o, false); [k, o].forEach((v, i) => { rows[i].style.setProperty('--p', v); $('output', rows[i]).textContent = Math.floor(v * 100) + ' %'; }); $$('.lamps', pond).forEach((g, n) => [...g.children].forEach((l, i) => l.classList.toggle('lit4', (n ? o : k) * 4 > i + .5))); tell(); };
    draw.pond = () => { pond.style.setProperty('--b', S.color); show(); };
    const go = (t) => { const d = Math.min(.05, (t - last) / 1000); last = t; if (on) { k = Math.min(1, k + d / LONG); o = Math.min(1, o + d / LONG); } else o = Math.max(0, o - d * 1.6); show(); if (seen && !(on ? k >= 1 && o >= 1 : o <= 0)) requestAnimationFrame(go); else last = 0; };
    const run2 = () => { if (!last && seen) { last = performance.now(); requestAnimationFrame(go); } };
    b.addEventListener('click', () => { used(b); mark('kaeru'); if (!on) { on = true; if (calm.matches) { o = .35; k = 1; } } else if (k >= 1) { k = o = 0; pulled = false; if (calm.matches) k = o = .5; } else { on = false; pulled = true; if (calm.matches) o = 0; } show(); if (!calm.matches) run2(); });
    if (calm.matches) k = o = .5; else new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run2(); }, { threshold: .25 }).observe(pond); }
  { const box = $('#u-days'), pads = $$('.u-cal i', box), pick = { gb: 500, line: 10 }, out = $('#days-n');
    const words = (h) => { if (h < 1) return `${Math.max(1, Math.round(h * 60))} minutes`; if (h < 24) { const a = Math.floor(h), m = Math.floor((h - a) * 60); return `${a} ${a === 1 ? 'hour' : 'hours'}${m ? ` ${m} minutes` : ''}`; } const d = Math.floor(h / 24), r = Math.floor(h % 24); return `${d} ${d === 1 ? 'day' : 'days'}${r ? ` ${r} ${r === 1 ? 'hour' : 'hours'}` : ''}`; };
    const show = () => { const h = pick.gb * 8000 / pick.line / 3600, d = h / 24; out.textContent = words(h); pads.forEach((p, i) => { p.style.setProperty('--f', Math.max(0, Math.min(1, d - i))); p.classList.toggle('at', i === Math.min(20, Math.ceil(d) - 1)); }); $$('.tab', box).forEach((t) => t.setAttribute('aria-pressed', String(+(t.dataset.gb ?? t.dataset.line) === pick[t.dataset.gb ? 'gb' : 'line']))); };
    box.addEventListener('click', (e) => { const t = e.target.closest('.tab'); if (!t) return; if (t.dataset.gb) pick.gb = +t.dataset.gb; else pick.line = +t.dataset.line; mark('kaeru'); show(); }); show(); }
  { const box = $('#u-dates'), tabs4 = $('.tabs', box), list = $('ul', box), DAY = ['Monday', 'Tuesday', 'Today']; let day = 2, back = false;
    const show = () => { tabs4.innerHTML = DAY.map((d, i) => `<button type="button" class="tab" data-i="${i}" aria-pressed="${i === day}">${d}</button>`).join('');
      const F = [['logo.png'], ['plan.txt', day === 2 && !back ? 'gone' : day === 2 ? 'back' : 'there'], ...(day ? [['prices.txt']] : [])]; list.innerHTML = F.map(([n, s]) => `<li class="${s ?? ''}"><i aria-hidden="true"></i><span>${n}</span>${s === 'gone' ? '<small>gone</small>' : s === 'back' ? '<small>back again</small>' : s === 'there' && !back ? '<button class="do" type="button">Take it back</button>' : ''}</li>`).join(''); };
    box.addEventListener('click', (e) => { const t = e.target.closest('button'); if (!t) return; mark('kaeru'); if (t.classList.contains('do')) { back = true; day = 2; } else { day = +t.dataset.i; if (day < 2 && back) back = false; } show(); $(`[data-i="${day}"]`, tabs4).focus({ preventScroll: true }); }); show(); }
  { const box = $('#u-vault'), b = $('.do', box), [near, far] = $$('.u-in', box), SEE = ['Passport.jpg', 'Tax 2026.pdf', 'Diary.txt'], LIE = ['b7QxVd0fZk2n.c9r', 'Rm5-uYt91LsA.c9r', 'x0JwHq_e8PbC.c9r']; far.innerHTML = LIE.map((n) => `<p>${n}</p>`).join('');
    const show = () => { const s = box.dataset.s === '1'; near.innerHTML = s ? '<p><b>Locked</b><small>Not even you see a name now.</small></p>' : SEE.map((n) => `<p>${n}</p>`).join(''); b.textContent = s ? 'Open it again' : 'Lock it'; };
    b.addEventListener('click', () => { used(b); mark('kaeru'); box.dataset.s = box.dataset.s === '1' ? '0' : '1'; show(); }); show(); }

  /* ------------------------------------------------ real pictures, and a bigger look */
  const shot = (box, tab) => { $$('.tab', box).forEach((t) => t.setAttribute('aria-pressed', String(t === tab))); const img = $('.frame img', box), src = (root.dataset.theme === 'dark' && tab.dataset.d) || tab.dataset.l; if (img.getAttribute('src') !== src) img.src = src; img.alt = tab.dataset.c; $('.cap', box).textContent = tab.dataset.c; };
  const zoom = $('#zoom');
  $$('.shots').forEach((box) => {
    $$('.tab', box).forEach((t) => t.addEventListener('click', () => shot(box, t)));
    $('.frame', box).addEventListener('click', () => { const i = $('.frame img', box), z = $('img', zoom); z.src = i.src; z.alt = i.alt; zoom.showModal(); });
  });
  zoom.addEventListener('click', () => zoom.close());
  const themed = () => { $$('.shots').forEach((box) => shot(box, $('.tab[aria-pressed=true]', box))); again(); };
  new MutationObserver(themed).observe(root, { attributes: true, attributeFilter: ['data-theme'] }); if (root.dataset.theme === 'dark') themed();

  /* ------------------------------------------------ install: one tool at a time, and copy */
  const tabs = $$('#start .tab'), pick = (k) => { tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.k === k))); $$('.set').forEach((s) => { s.hidden = s.dataset.k !== k; }); };
  tabs.forEach((t) => t.addEventListener('click', () => pick(t.dataset.k))); $$('[data-get]').forEach((a) => a.addEventListener('click', () => pick(a.dataset.get)));
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('.copy'); if (!b) return; const code = $('code', b.parentElement).textContent;
    try { await navigator.clipboard.writeText(code); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('code', b.parentElement)); b.textContent = 'Press Ctrl+C'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1800);
  });

  /* ------------------------------------------------ the page takes the colour of the tool in view */
  const dock = $$('.dock a'), scenes = $$('[data-s]'), spots = dock.map((a) => $(a.hash));
  const look = () => {
    const mid = innerHeight * .5; let s = ''; for (const e of scenes) { const r = e.getBoundingClientRect(); if (r.top < mid && r.bottom > mid) s = e.dataset.s; }
    if (root.dataset.scene !== s) root.dataset.scene = s;
    let cur = null; spots.forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.top < mid && r.bottom > mid && !cur) cur = dock[i]; });
    dock.forEach((a) => { if (a === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  let tick = false; addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; look(); }); } }, { passive: true }); addEventListener('resize', look);

  all(); lane(); lay(); pick('launchx'); look();
})();
