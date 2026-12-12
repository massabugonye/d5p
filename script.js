(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const noise = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";
  document.documentElement.style.setProperty('--noise', noise);

  let returning = false;
  try { returning = localStorage.getItem('d5p-visited') === '1'; } catch(e) {}

  /* ---------- decay state ---------- */
  const t0 = performance.now();
  let level = 0, clicks = 0, stage = -1, crashed = false;
  const SECONDS_PER_STAGE = 54;   // ~4.5 minutes from clean to gone

  // fill every [data-t] element from texts.js
  const T = window.TEXTS || {}, M = T.messages || {};
  $$('[data-t]').forEach(el => {
    const v = T[el.dataset.t]; if (v == null) return;
    if (typeof v === 'object') { el.innerHTML = v[0] ?? ''; for (let k = 1; k <= 4; k++) if (v[k] != null) el.dataset['s' + k] = v[k]; }
    else el.innerHTML = v;
  });
  // a team member whose texts were removed from texts.js disappears from the page
  $$('.person').forEach(p => { if ([...p.querySelectorAll('[data-t]')].every(el => T[el.dataset.t] == null)) p.remove(); });
  $('#newsEmail').placeholder = M.placeholders.newsletter;
  $('#chatInput').placeholder = M.placeholders.chat;

  // store originals for text swapping
  $$('[data-s1],[data-s2],[data-s3],[data-s4]').forEach(el => { el.dataset.s0 = el.innerHTML; });

  const GLYPHS = '▓▒░█<>/\\|#%&@$*+=?!¦§ΔΣ5';
  function scrambleTo(el, html) {
    if (el.innerHTML === html) return;
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    const target = tmp.textContent;
    if (reduce || el.children.length) { el.innerHTML = html; return; }
    let f = 0; const frames = 10;
    const tick = () => {
      f++;
      const keep = Math.floor(target.length * f / frames);
      let out = target.slice(0, keep);
      for (let i = keep; i < target.length; i++) out += target[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = out;
      if (f < frames) setTimeout(tick, 35); else el.innerHTML = html;
    };
    tick();
  }
  const pending = new Map();
  const inView = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; };
  function applyText(s) {
    $$('[data-s0]').forEach(el => {
      let html = el.dataset.s0;
      for (let k = 1; k <= Math.min(s, 4); k++) if (el.dataset['s' + k] != null) html = el.dataset['s' + k];
      if (el.innerHTML !== html) pending.set(el, html);
    });
  }
  // swaps land while you're not looking; from stage 3 an occasional one happens in view
  function flushText() {
    for (const [el, html] of pending) {
      if (!inView(el)) { el.innerHTML = html; pending.delete(el); }
      else if (stage >= 3 && Math.random() < .004) { scrambleTo(el, html); pending.delete(el); }
    }
  }

  function computeLevel() {
    const t = (performance.now() - t0) / 1000 / SECONDS_PER_STAGE;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - innerHeight);
    const sc = (scrollY / max) * 3.4;  // scrolling alone only gets you to stage 3
    return Math.max(level, Math.min(5, Math.max(t, sc) + clicks * 0.08));
  }

  /* ---------- drift: two or three things quietly slip out of line ----------
     At load, a few sibling groups are picked at random (the release cards, the
     ticket boxes, the stats, the team circles, the menu links, the logos). In each
     chosen group exactly ONE member slips, so it sits wrong next to its identical
     neighbours. Each slipper has its own kind of fault: a tilt, a dropped baseline
     or a nudge into the gap. One slips at stage 2, two at stage 3, three at stage 4,
     and they only ever get worse. */
  const GROUPS = ['.cards > .card', '.tiers > .tier', '.stats > .stat', '.team .avatar', '.nav ul a', '.logos .set span', '.mock .chips .chip'];
  const FAULTS = [
    // kind of fault, then [shift x px, shift y px, tilt deg] for stages 2, 3, 4
    { name: 'tilt',  at: { 2: [0, 0, .25], 3: [0, 0, .45], 4: [1, 0, .8] } },
    { name: 'drop',  at: { 2: [0, 1, 0],   3: [0, 2, 0],   4: [0, 3, .15] } },
    { name: 'nudge', at: { 2: [1, 0, 0],   3: [2, 0, 0],   4: [3.5, 1, 0] } },
  ];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const k = Math.random() * (i + 1) | 0; [a[i], a[k]] = [a[k], a[i]]; } return a; };
  const faults = shuffle(FAULTS.slice());
  const slippers = shuffle(GROUPS.slice())
    .map(sel => $$(sel)).filter(g => g.length > 1).slice(0, 3)
    .map((g, n) => ({ el: g[Math.random() * g.length | 0], fault: faults[n], dir: Math.random() < .5 ? -1 : 1, from: n + 2 }));
  // slipper n starts at stage n+2 (first at 2, second at 3, third at 4) and is one step behind the one before
  function applyDrift(s) {
    for (const k of slippers) {
      if (s < k.from) continue;
      const step = Math.min(4, 2 + (Math.min(s, 4) - k.from));
      const [x, y, r] = k.fault.at[step];
      if (!k.timed) {
        const own = getComputedStyle(k.el).transition;
        k.el.style.transition = (own && !own.startsWith('all 0s') ? own + ', ' : '') + 'translate 18s ease, rotate 18s ease';
        k.timed = true;
      }
      k.el.style.translate = `${x * k.dir}px ${y}px`;
      k.el.style.rotate = `${r * k.dir}deg`;
    }
  }

  /* ---------- stage changes ---------- */
  function setStage(s) {
    if (s === stage) return;
    const prev = stage; stage = s;
    body.dataset.stage = Math.min(s, 4);
    applyText(s);
    applyDrift(s);
    if (s === 2) chatPeek();
    if (s === 3) chatHaunt();
    if (s === 4) chatTakeover();
    if (s >= 5) dissolve();
  }

  /* ---------- dead pixels ---------- */
  const cv = $('#pixels'), cx = cv.getContext('2d');
  let pix = [], tears = [];
  function resize() { cv.width = innerWidth; cv.height = innerHeight; }
  addEventListener('resize', resize); resize();
  const PCOL = ['#ff0033', '#00ff66', '#2255ff', '#000000', '#ffffff', '#ff00cc', '#00e5ff'];
  function addPixel(big) {
    const sz = big ? 3 + (Math.random() * 3 | 0) : 1 + (Math.random() * 2 | 0);
    pix.push({ x: Math.random(), y: Math.random(), s: sz, c: PCOL[Math.random() * PCOL.length | 0], fl: Math.random() < .25 });
  }
  if (returning) pix.push({ x: .5, y: .5, s: 2, c: '#00FF41', fl: false });
  function drawPixels() {
    cx.clearRect(0, 0, cv.width, cv.height);
    const target = Math.floor(Math.pow(level, 2) * 1.4);   // stage 1: 1, stage 3: ~13, stage 4: ~22
    while (pix.length < target) addPixel(level > 4 && Math.random() < .15);
    for (const p of pix) {
      if (p.fl && Math.random() < .08) continue;
      cx.fillStyle = p.c; cx.fillRect((p.x * cv.width) | 0, (p.y * cv.height) | 0, p.s, p.s);
    }
    // horizontal tears from stage 3
    if (level >= 3.5 && !reduce && Math.random() < (level - 3.4) * .015) {
      const y = Math.random() * cv.height, h = 1 + Math.random() * 3;
      cx.fillStyle = Math.random() < .5 ? 'rgba(0,255,65,.14)' : 'rgba(0,229,255,.1)';
      cx.fillRect(0, y, cv.width, h);
    }
  }

  /* ---------- hero waveform ---------- */
  const wv = $('#wave'), wx = wv.getContext('2d');
  let phase = 0;
  function drawWave() {
    const w = wv.clientWidth, h = wv.clientHeight; if (!w) return;
    if (wv.width !== w * 2) { wv.width = w * 2; wv.height = h * 2; }
    wx.setTransform(2, 0, 0, 2, 0, 0); wx.clearRect(0, 0, w, h);
    const css = getComputedStyle(body);
    const col = css.getPropertyValue('--accent').trim(), line = css.getPropertyValue('--line').trim();
    wx.strokeStyle = line; wx.lineWidth = 1;
    for (let i = 1; i < 4; i++) { wx.beginPath(); wx.moveTo(0, h * i / 4); wx.lineTo(w, h * i / 4); wx.stroke(); }
    const chaos = Math.max(0, level - 2) * .7;
    wx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const base = h * .62 - (x / w) * h * .32 + Math.sin(x / 28 + phase) * 8;
      const n = (Math.random() - .5) * chaos * chaos * 5 + (chaos > 1.2 && Math.random() < .01 ? (Math.random() - .5) * h * .5 : 0);
      const y = Math.max(2, Math.min(h - 2, base + n));
      x ? wx.lineTo(x, y) : wx.moveTo(x, y);
    }
    wx.strokeStyle = col; wx.lineWidth = 2 + chaos * .4; wx.stroke();
    phase += .03 + chaos * .05;
    const num = $('#mockNum');
    if (level < 3) num.textContent = '+' + (12.4 + level * 3.1 + Math.sin(phase) * .2).toFixed(1) + '%';
    else if (level < 4) num.textContent = '+' + (12.4 + level * 3.1 + (Math.random() < .05 ? 40 : 0)).toFixed(1) + '%';
    else num.textContent = Math.random() < .03 ? '5.5.5' : '+5.0%';
  }

  /* ---------- glitch bursts ---------- */
  const gEls = () => $$('.g');
  function burst() {
    if (crashed || reduce || level < 1) return;
    const n = level < 4 ? 1 : 2;
    const pool = gEls().filter(el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    for (let i = 0; i < n && pool.length; i++) {
      const el = pool.splice(Math.random() * pool.length | 0, 1)[0];
      el.classList.add('glitch');
      setTimeout(() => el.classList.remove('glitch'), 200);
    }
  }
  (function loopBurst() { burst(); setTimeout(loopBurst, Math.max(2500, 14000 - level * 2600) * (0.6 + Math.random() * .8)); })();

  /* ---------- dodging buttons ---------- */
  $$('.dodge').forEach(b => b.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse' || stage < 2 || stage >= 4) return;
    if (Math.random() < (stage === 2 ? .12 : .3)) {
      b.style.transform = `translate(${(Math.random() < .5 ? -1 : 1) * (8 + Math.random() * 14)}px, ${(Math.random() - .5) * 6}px)`;
      setTimeout(() => b.style.transform = '', 900);
    }
  }));

  /* ---------- ghost cursor ---------- */
  const ghost = $('#ghost'); let gx = 0, gy = 0, mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });

  /* ---------- modal ---------- */
  const COPY = M.modals;
  function modal(key) {
    const i = Math.min(3, Math.max(0, stage - 1 < 0 ? 0 : stage - 1));
    const [t, b] = COPY[key][i];
    $('#mTitle').textContent = t; $('#mBody').textContent = b;
    $('#mOk').textContent = M.modalButton[stage >= 4 ? 2 : stage >= 3 ? 1 : 0];
    $('#modal').hidden = false; $('#mOk').focus();
  }
  $('#mOk').onclick = () => { $('#modal').hidden = true; };
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') $('#modal').hidden = true; });
  $$('[data-act]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); modal(el.dataset.act); }));
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); modal('news'); });

  // every click pushes the decay a little
  addEventListener('click', () => { clicks++; }, true);

  /* ---------- chat ---------- */
  const msgs = $('#msgs');
  function say(text, cls = '', delay = 0) {
    return new Promise(r => setTimeout(() => {
      const m = document.createElement('div'); m.className = 'msg ' + cls; m.textContent = text;
      msgs.appendChild(m); msgs.scrollTop = msgs.scrollHeight; r();
    }, delay));
  }
  let chatOpen = false;
  function openChat() { $('#chat').hidden = false; chatOpen = true; }
  $('#chatBtn').onclick = () => { $('#chat').hidden ? openChat() : ($('#chat').hidden = true); };
  $('#chatClose').onclick = () => { $('#chat').hidden = true; };
  say(M.chat.greeting);
  async function chatPeek() { openChat(); for (const t of M.chat.stage2) await say(t, '', 600); }
  async function chatHaunt() {
    let d = 4000;
    for (const t of M.chat.stage3) { await say(t, '', d); d = 9000; }
    await say(M.chat.stage3Leaves, 'sys', 12000);
    $('#chatName').textContent = M.chat.stage3Name; $('#chatRole').textContent = M.chat.stage3Role;
  }
  async function chatTakeover() {
    $('#chatName').textContent = M.chat.stage4Name; $('#chatRole').textContent = M.chat.stage4Role;
    let d = 6000;
    for (const t of M.chat.stage4) { await say(t, 'it', d); d = 14000; }
  }
  /* ---------- Lena: a small ELIZA (script lives in texts.js → messages.eliza) ---------- */
  const E = M.eliza;
  const norm = t => ' ' + t.toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9äöüß'\s*]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const rules = E.rules.map(r => ({ ...r, i: Math.random() * r.answers.length | 0,
    res: r.match.map(p => new RegExp(' ' + norm(p).trim().split('*').map(x => x.replace(/[.?+^$()[\]{}|\\]/g, '\\$&')).join('(.*?)').replace(/\(\.\*\?\)(?!.*\(\.\*\?\))/, '(.*)') + ' ')) }));  // last * takes the rest
  const OBJ = /^(about|to|with|for|at|of|like|from|by|on|into|without|than|love|hate|see|hear|know|need|want|miss|tell|help|ask|trust)$/;
  // "you" becomes "me" after verbs/prepositions or at the end ("about you" → "about me"), otherwise "I"
  const reflect = frag => frag.trim().split(' ').map((w, i, ws) => (w === 'you' && (i === ws.length - 1 || OBJ.test(ws[i - 1] || ''))) ? 'me' : (E.reflections[w] ?? w)).join(' ');
  const fill = (a, caps) => a.replace(/\{(\d)\}/g, (_, n) => reflect(caps[n - 1] || 'that'));
  const memory = []; let firstDone = false, fbi = 0, mi = 0;
  function eliza(input) {
    if (!firstDone) { firstDone = true; return E.first; }
    const text = norm(input);
    for (const r of rules) for (const re of r.res) {
      const m = text.match(re); if (!m) continue;
      const caps = m.slice(1).map(c => c.trim());
      if (r.remember && caps[0]) memory.push(caps[0]);
      const a = r.answers[r.i++ % r.answers.length];
      return fill(a, caps);
    }
    if (memory.length && Math.random() < .4) return fill(E.memory[mi++ % E.memory.length], [memory.shift()]);
    return E.fallback[fbi++ % E.fallback.length];
  }
  let lenaBusy = false;
  $('#chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#chatInput').value.trim(); if (!v || lenaBusy) return;
    say(v, 'me'); $('#chatInput').value = '';
    let reply = eliza(v);
    const s4 = stage >= 4;
    if (s4) reply = reply.toUpperCase();
    // absent-minded timing: usually a beat, sometimes a long drift
    const wait = 700 + reply.length * 28 + (Math.random() < .2 ? 2500 + Math.random() * 3000 : 0);
    lenaBusy = true;
    say(reply, s4 ? 'it' : '', wait).then(() => {
      lenaBusy = false;
      if (stage === 3 && Math.random() < .3) say(E.stage3Asides[Math.random() * E.stage3Asides.length | 0], 'sys', 1800);
    });
  });

  /* ---------- the end: everything fades, the rehearsal-room recordings stay ---------- */
  function dissolve() {
    if (crashed) return; crashed = true;
    $('#modal').hidden = true;
    try { localStorage.setItem('d5p-visited', '1'); } catch(e) {}
    const els = $$('#startup *').filter(el => !el.children.length || el.matches('.card,.tier,.mock,.avatar,.cover,.chat,.chatbtn,.blob'));
    for (let i = els.length - 1; i > 0; i--) { const k = Math.random() * (i + 1) | 0; [els[i], els[k]] = [els[k], els[i]]; }
    const span = reduce ? 1500 : 20000;
    els.forEach((el, i) => setTimeout(() => el.classList.add('gone'), (i / els.length) * span));
    // dead pixels go out one by one too
    const fadePix = setInterval(() => { pix.pop(); if (!pix.length) clearInterval(fadePix); }, span / Math.max(1, pix.length + 1));
    setTimeout(() => {
      $('#startup').hidden = true; body.dataset.stage = 5;
      const end = $('#end'); end.hidden = false; requestAnimationFrame(() => end.classList.add('on'));
    }, span + 2500);
  }
  // the two recordings on the end screen: play/pause + seek bar, only one plays at a time
  const fmt = s => isFinite(s) ? `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}` : '0:00';
  const tracks = $$('#end .track');
  tracks.forEach(tr => {
    const a = tr.querySelector('audio'), pp = tr.querySelector('.pp'), seek = tr.querySelector('.seek'), time = tr.querySelector('.time');
    let dragging = false;
    const show = () => {
      const p = a.duration ? a.currentTime / a.duration : 0;
      if (!dragging) seek.value = p * 1000;
      seek.style.setProperty('--p', (seek.value / 10) + '%');
      time.textContent = a.currentTime > 0 ? `${fmt(a.currentTime)} / ${fmt(a.duration)}` : fmt(a.duration);
    };
    const mark = on => { tr.classList.toggle('on', on); pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
    pp.onclick = () => {
      if (a.paused) { tracks.forEach(o => { if (o !== tr) o.querySelector('audio').pause(); }); a.play(); }
      else a.pause();
    };
    a.addEventListener('play', () => mark(true));
    a.addEventListener('pause', () => mark(false));
    a.addEventListener('ended', () => { mark(false); a.currentTime = 0; });
    a.addEventListener('timeupdate', show);
    a.addEventListener('loadedmetadata', show);
    seek.addEventListener('input', () => { dragging = true; seek.style.setProperty('--p', (seek.value / 10) + '%'); if (a.duration) time.textContent = `${fmt(seek.value / 1000 * a.duration)} / ${fmt(a.duration)}`; });
    seek.addEventListener('change', () => { dragging = false; if (a.duration) a.currentTime = seek.value / 1000 * a.duration; });
  });

  /* ---------- hash jump (#decay-0 … #decay-5) for reviewing ---------- */
  function readHash() {
    const m = location.hash.match(/^#decay-([0-5])$/);
    if (m) level = +m[1] + .01;
  }
  // only the #decay-N review links restart the page; normal in-page links (#product, #top …) keep the current stage
  addEventListener('hashchange', () => { if (/^#decay-[0-5]$/.test(location.hash)) location.reload(); }); readHash();


  /* ---------- main loop ---------- */
  let last = 0;
  function frame(now) {
    if (!crashed) {
      level = computeLevel();
      setStage(Math.floor(level));
    }
    if (now - last > 90) { drawPixels(); if (!crashed) { drawWave(); flushText(); } last = now; }
    if (stage >= 4) { gx += (mx - gx) * .06; gy += (my - gy) * .06; ghost.style.transform = `translate(${gx + 14}px, ${gy + 14}px)`; }
    requestAnimationFrame(frame);
  }
  body.dataset.stage = 0;
  requestAnimationFrame(frame);
})();
