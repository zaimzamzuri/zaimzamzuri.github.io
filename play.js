// The front page: a visitor names an idea, and it becomes a small site that goes through every tool.
// Nothing here leaves the page. The figures in the examples are examples, and the page says so.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms));
  if (/^#(index|features)$/.test(location.hash)) location.replace('features/');

  /* ------------------------------------------------ the visitor's own site */
  const S = { name: 'My Shop', color: '#c2412d', parts: { store: true }, place: 'cloud', pc: true, ran: false };
  const slug = () => S.name.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-shop';
  const bar = (addr) => `<div class="w-bar"><i></i><i></i><i></i><span class="w-addr">${addr}</span></div>`;
  const nav = (signIn) => `<div class="w-nav"><span class="w-logo" aria-hidden="true">${esc([...S.name][0].toUpperCase())}</span><span>${esc(S.name)}</span>${signIn ? '<span class="w-in">Sign in</span>' : ''}</div>`;
  const hero = (small) => `<div class="w-hero"><p>Welcome to ${esc(S.name)}</p>${small ? `<small>${small}</small>` : ''}</div>`;
  const PARTS = {
    plans: ['Pro plan', '$9 a month'], store: ['Store', '3 new things'],
    affiliates: ['Share and earn', '20% for you'], push: ['Notifications', 'Allowed on this phone'],
  };
  const cards = () => `<div class="w-cards">${Object.keys(PARTS).filter((k) => S.parts[k]).map((k) => `<div class="w-card"><b>${PARTS[k][0]}</b><span>${PARTS[k][1]}</span></div>`).join('')}</div>`;
  const win = (el, addr, body) => { el.style.setProperty('--b', S.color); el.innerHTML = bar(addr) + `<div class="w-body">${body}</div>`; };

  const draw = {
    hero() { win($('#w0'), 'Not online yet', nav() + hero('Your idea, a minute from now.')); },
    kit() {
      $('#folder-name').textContent = slug();
      if (S.ran === true) win($('#w1'), `https://<b>${slug()}</b>.localhost`, nav() + hero('Running on your own PC.'));
      else if (!S.ran) win($('#w1'), 'OWN DevKit', '<div class="drop">Drop the folder here</div>');
      $('#zone').classList.toggle('empty', !S.ran);
      $('#folder').classList.toggle('used', S.ran === true);
    },
    parts() {
      win($('#w2'), `https://<b>${slug()}</b>.localhost`, nav(true) + hero() + cards());
      $$('#sws .tog').forEach((b) => b.setAttribute('aria-checked', String(!!S.parts[b.dataset.p])));
      const n = Object.values(S.parts).filter(Boolean).length;
      $('#h2').textContent = n === 4 ? 'All of it, and you wrote no code.' : 'Switch the parts on and off, like in its admin panel.';
    },
    place() {
      const up = S.place !== 'pc' || S.pc;
      win($('#w3'), S.place === 'pc' ? `https://<b>${slug()}</b>.localhost` : `https://<b>${slug()}</b>.com`,
        up ? nav(true) + hero(S.place === 'pc' ? 'Only you can see this.' : 'Open to the whole world.') : '<div class="w-gone"><div><b>This site can\'t be reached</b>It lived on the PC that is off.</div></div>');
      $$('#seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === S.place)));
      $('#pc').classList.toggle('off', !S.pc); $('#pc').setAttribute('aria-pressed', String(!S.pc));
      $('#pc-t').textContent = S.pc ? 'Turn the PC off' : 'Turn it on again';
      $('#at').innerHTML = { pc: '<span>Your PC <small>nobody else can visit</small></span>',
        own: '<span>Your server <small>website, database, email and backups</small></span>',
        cloud: '<span>Google Cloud Run <small>app</small></span><span>TiDB Cloud <small>database</small></span><span>Cloudflare R2 <small>files</small></span>' }[S.place];
      $('#h3').innerHTML = S.pc ? 'Now turn the PC off, and see what happens.' : up ? '<b>The PC is off. The site is still online.</b>' : 'On your own PC, it sleeps when you do. Pick another home.';
    },
    shop() {
      const w = $('#w4'), on = $('#bump')?.checked;
      win(w, `https://<b>${slug()}</b>.com/first`, nav() + `<div class="prod"><div class="w-hero"><p>The first thing you sell</p></div><div class="price">$29</div><label class="bump"><input type="checkbox" id="bump"${on ? ' checked' : ''}><span><b>Add gift wrapping for $6</b></span></label><button class="buy" type="button" id="buy">Buy now</button></div>`);
    },
  };
  const all = () => { Object.values(draw).forEach((f) => f()); $$('[data-name]').forEach((e) => { e.textContent = S.name; }); chips(); };

  $('#idea').addEventListener('input', (e) => { S.name = e.target.value.trim().slice(0, 22) || 'My Shop'; all(); });
  $$('.sw input').forEach((r) => r.addEventListener('change', () => { S.color = r.value; all(); }));
  // Until somebody touches it, the title shows by itself what can be done here: a few names, once, and back.
  (async () => {
    const box = $('#idea'), dots = $$('.sw input'); if (calm.matches || scrollY > 200) return;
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
  $('#make').addEventListener('submit', (e) => { e.preventDefault(); $('#own-devkit').scrollIntoView(); });

  /* ------------------------------------------------ 1: drop the folder */
  const folder = $('#folder'), zone = $('#zone'); let drag = null;
  async function run() {
    if (S.ran) return;
    S.ran = 'busy'; zone.classList.remove('empty', 'over'); folder.classList.add('used');
    win($('#w1'), 'OWN DevKit', '<ul class="steps"></ul>');
    for (const t of ['PHP is ready', 'The database is ready', 'HTTPS is on']) { await wait(420); $('#w1 .steps').insertAdjacentHTML('beforeend', `<li>${t}</li>`); }
    await wait(650); S.ran = true; draw.kit(); $('#h1').innerHTML = `<b>It runs.</b> Nothing to set up. <button class="link" type="button" id="again">Again</button>`;
  }
  $('#h1').addEventListener('click', (e) => { if (e.target.id !== 'again') return; S.ran = false; draw.kit(); $('#h1').textContent = 'Drag the folder into the window, or press it.'; folder.focus({ preventScroll: true }); });
  const inside = (e) => { const r = zone.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; };
  folder.addEventListener('pointerdown', (e) => { if (S.ran || e.button) return; drag = { x: e.clientX, y: e.clientY, far: false }; folder.setPointerCapture(e.pointerId); });
  folder.addEventListener('pointermove', (e) => {
    if (!drag) return; const x = e.clientX - drag.x, y = e.clientY - drag.y; if (Math.hypot(x, y) > 6) drag.far = true;
    folder.style.transform = `translate(${x}px,${y}px)`; zone.classList.toggle('over', inside(e));
  });
  const let_go = (e) => { if (!drag) return; const far = drag.far, hit = e.type === 'pointerup' && inside(e); drag = null; folder.style.transform = ''; zone.classList.remove('over'); folder.dataset.far = far ? '1' : ''; if (far && hit) run(); };
  folder.addEventListener('pointerup', let_go); folder.addEventListener('pointercancel', let_go);
  folder.addEventListener('click', () => { if (folder.dataset.far) { folder.dataset.far = ''; return; } run(); });

  /* ------------------------------------------------ 2 and 3 */
  $$('#sws .tog').forEach((b) => b.addEventListener('click', () => { S.parts[b.dataset.p] = !S.parts[b.dataset.p]; draw.parts(); }));
  $$('#seg button').forEach((b) => b.addEventListener('click', () => { S.place = b.dataset.v; draw.place(); }));
  $('#pc').addEventListener('click', () => { S.pc = !S.pc; draw.place(); });

  /* ------------------------------------------------ 4: a sale */
  let orders = 0, sales = 0;
  $('#w4').addEventListener('click', (e) => {
    if (e.target.id !== 'buy') return;
    const extra = $('#bump').checked, sum = extra ? 35 : 29; orders++; sales += sum;
    $('#n-orders').textContent = orders; $('#n-sales').textContent = '$' + sales.toLocaleString('en');
    $('#feed').innerHTML = `<li><b>New order, $${sum}</b>${extra ? '<br>with gift wrapping' : ''}</li><li>Receipt emailed to the buyer</li><li>Sale sent to Meta and TikTok from your server</li>`;
    e.target.textContent = 'Sold! Buy another';
  });

  /* ------------------------------------------------ 5: questions, and a service that is used up */
  const WHO = ['Google AI Studio', 'Groq', 'OpenRouter', 'Your own PC']; let at = 0, asked = 0, busy = false;
  const QA = [
    [() => `Write a welcome for ${S.name}`, () => `Welcome to ${S.name}. Small, careful and open today. Come in and have a look around.`],
    [() => 'What should I charge?', () => 'Add up what one piece costs you, your time included. Double it, then ask three buyers whether they would pay that.'],
    [() => 'Answer an angry customer', () => 'Sorry, that is on us. A new one goes out today, and you can keep the first. You will get the tracking number tonight.'],
  ];
  const lane = () => { $('#lane').innerHTML = WHO.map((w, i) => `<li class="${i === at ? 'on' : i < at ? 'out' : ''}">${w}</li>`).join(''); const b = $('#used'); b.textContent = at < 3 ? `Use up ${WHO[at]}` : 'Start over'; };
  function chips() { $('#chips').innerHTML = QA.map((q, i) => `<button type="button" data-q="${i}">${esc(q[0]())}</button>`).join(''); }
  $('#chips').addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b || busy) return; busy = true; asked++;
    const [q, a] = QA[+b.dataset.q].map((f) => f()), who = WHO[at];
    $('#talk').innerHTML = `<div class="me">${esc(q)}</div><div class="it"><span></span><small>${who} answered. It cost 0.00.</small></div>`;
    const out = $('#talk span'); if (calm.matches) out.textContent = a; else for (const w of a.split(' ')) { out.textContent += w + ' '; await wait(34); }
    $('#bill').textContent = `${asked} ${asked === 1 ? 'question' : 'questions'}, 0.00 to pay`; busy = false;
  });
  $('#used').addEventListener('click', () => {
    if (busy) return; const old = WHO[at]; at = at < 3 ? at + 1 : 0; lane();
    $('#talk').innerHTML = at ? `<div class="it">${old} is used up for today. <b>${WHO[at]}</b> takes over, and you just keep asking.</div>` : '<div class="it">All services are fresh again. Pick a question.</div>';
  });

  /* ------------------------------------------------ 6: three small tools */
  const rift = $('#riftline .play'); let ms = 92, timer;
  $('#relay').addEventListener('click', (e) => {
    const fast = rift.classList.toggle('fast'); rift.classList.toggle('slow', !fast); e.target.textContent = fast ? 'Back to the detour' : 'Use my relay';
    clearInterval(timer); const to = fast ? 14 : 92; if (calm.matches) { ms = to; $('#ms').textContent = ms; return; }
    timer = setInterval(() => { ms += Math.sign(to - ms) * Math.min(3, Math.abs(to - ms)); $('#ms').textContent = ms; if (ms === to) clearInterval(timer); }, 22);
  });
  $$('.desk button').forEach((b) => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); $('#oled-h').textContent = $('.desk [aria-pressed=true]') ? 'Only the ones you picked go dark.' : 'Press a screen to protect it.'; }));
  const DNS = [['Control D', 25], ['Cloudflare', 25], ['Quad9', 33], ['Google', 40], ['Your router', 217]];
  const race = $('#race'); const lay = (done) => { race.innerHTML = DNS.map(([n, v]) => `<li class="${v > 200 ? 'slowest' : ''}" style="--w:${Math.max(5, v / 2.17)}%;--t:${v * 9}ms">${n}<i></i><span>${done ? v + ' ms' : ''}</span></li>`).join(''); };
  $('#test').addEventListener('click', async (e) => {
    e.target.disabled = true; race.classList.remove('go'); lay(false); void race.offsetWidth; race.classList.add('go');
    let past = 0; for (const [i, [, v]] of DNS.entries()) { await wait((v - past) * 9); past = v; race.children[i].lastChild.textContent = v + ' ms'; }
    e.target.disabled = false; e.target.textContent = 'Test again';
  });

  /* ------------------------------------------------ install: one tool at a time, and copy */
  const tabs = $$('.tab'); const pick = (k) => { tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.k === k))); $$('.set').forEach((s) => { s.hidden = s.dataset.k !== k; }); };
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

  all(); lane(); lay(false); pick('devkit'); look();
})();
