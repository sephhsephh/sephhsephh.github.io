/* Joseph Elton P. Estilo — title screen, katana-cut transitions, ink reveals */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  root.classList.add('js');

  /* ---------------- preferences ---------------- */
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('je-prefs') || '{}'); } catch (e) { /* ignore */ }
  const prefs = {
    mono: !!saved.mono,
    weather: saved.weather !== false,
    motion: typeof saved.motion === 'boolean' ? saved.motion : !mqReduce.matches,
  };
  const prefListeners = [];
  function applyPrefs() {
    root.classList.toggle('mono', prefs.mono);
    root.classList.toggle('still', !prefs.motion);
    root.classList.toggle('no-weather', !prefs.weather);
    prefListeners.forEach((fn) => fn());
  }
  function setPref(key, value) {
    prefs[key] = value;
    try { localStorage.setItem('je-prefs', JSON.stringify(prefs)); } catch (e) { /* ignore */ }
    applyPrefs();
  }
  applyPrefs();

  const app = $('#app');
  const title = $('#title');

  /* ---------------- katana-cut transition ---------------- */
  const slash = $('#slash');
  let cutting = false;

  function jumpTo(hash) {
    if (hash === '#title' || hash === '#top') {
      window.scrollTo(0, 0);
      const first = $('.menu [data-item]');
      if (first) first.focus({ preventScroll: true });
    } else {
      const el = $(hash);
      if (!el) return;
      el.scrollIntoView();
      const h = el.querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    history.replaceState(null, '', hash === '#top' ? '#title' : hash);
  }

  const cutFrames = (ang) => [
    { transform: `translate(-50%,-50%) rotate(${ang}deg) scaleX(0)`, opacity: 1 },
    { transform: `translate(-50%,-50%) rotate(${ang}deg) scaleX(1)`, opacity: 1, offset: 0.5 },
    { transform: `translate(-50%,-50%) rotate(${ang}deg) scaleX(1.05)`, opacity: 0 },
  ];

  function cutTo(hash) {
    if (cutting) return;
    if (!prefs.motion || !slash || !slash.animate) { jumpTo(hash); return; }
    cutting = true;
    const A = $('.a', slash), B = $('.b', slash), cut = $('.cut', slash);
    const ang = Math.atan2(-0.16 * innerHeight, innerWidth) * 180 / Math.PI;
    slash.classList.add('on');
    const close = { duration: 430, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' };
    A.animate([{ transform: 'translate(-18%,-110%)' }, { transform: 'translate(0,0)' }], close);
    B.animate([{ transform: 'translate(18%,110%)' }, { transform: 'translate(0,0)' }], close).finished.then(() => {
      jumpTo(hash);
      cut.animate(cutFrames(ang), { duration: 560, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
      const open = { duration: 820, delay: 220, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' };
      A.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-34%,-90%)' }], open);
      B.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(34%,90%)' }], open).finished.then(() => {
        slash.classList.remove('on');
        [A, B, cut].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
        cutting = false;
      });
    });
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('skip')) return;
    const hash = a.getAttribute('href');
    if (hash.length < 2) return;
    e.preventDefault();
    cutTo(hash);
  });

  /* ---------------- intro: press any key ---------------- */
  const intro = $('#intro');
  let introOn = false;
  function ready() { root.classList.add('ready'); }

  if (intro) {
    let seen = false;
    try { seen = sessionStorage.getItem('je-intro') === '1'; } catch (e) { /* ignore */ }
    const deepLink = location.hash && location.hash !== '#title';
    if (!seen && prefs.motion && !deepLink && intro.animate) {
      introOn = true;
      intro.hidden = false;
      root.classList.add('intro-on');
      if (app) app.inert = true;
      const leave = (ev) => {
        if (!introOn) return;
        if (ev && ev.type === 'keydown') {
          if (['Tab', 'Shift', 'Alt', 'Control', 'Meta'].includes(ev.key)) return;
          ev.preventDefault();
          ev.stopImmediatePropagation();
        }
        introOn = false;
        try { sessionStorage.setItem('je-intro', '1'); } catch (e) { /* ignore */ }
        window.removeEventListener('keydown', leave, true);
        intro.classList.add('leaving');
        const A = $('.a', intro), B = $('.b', intro), cut = $('.cut', intro);
        const ang = Math.atan2(-0.06 * innerHeight, innerWidth) * 180 / Math.PI;
        cut.animate(cutFrames(ang), { duration: 640, delay: 140, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
        const open = { duration: 1250, delay: 560, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' };
        A.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-5%,-104%)' }], open);
        setTimeout(() => {
          root.classList.remove('intro-on');
          if (app) app.inert = false;
          ready();
        }, 900);
        B.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(5%,104%)' }], open).finished.then(() => {
          intro.remove();
          const first = $('.menu [data-item]');
          if (first) first.focus({ preventScroll: true });
        });
      };
      window.addEventListener('keydown', leave, true);
      intro.addEventListener('pointerdown', leave);
    } else {
      intro.remove();
      ready();
    }
  } else {
    ready();
  }

  /* ---------------- title menu ---------------- */
  const items = $$('.menu [data-item]');
  const brush = $('.menu .brush');
  let active = -1;

  function placeBrush(paint) {
    const el = items[active];
    if (!el || !brush) return;
    const li = el.parentElement;
    const bh = brush.getBoundingClientRect().height || 50;
    const y = li.offsetTop + (li.offsetHeight - bh) / 2;
    brush.style.transform = `translateY(${y}px)`;
    brush.style.width = `${el.scrollWidth + 70}px`;
    if (paint && prefs.motion) {
      brush.classList.remove('paint');
      void brush.getBoundingClientRect();
      brush.classList.add('paint');
    }
  }
  function setActive(i, paint = true) {
    i = (i + items.length) % items.length;
    if (i === active) return;
    active = i;
    items.forEach((el, k) => el.classList.toggle('active', k === active));
    placeBrush(paint);
  }
  items.forEach((el, k) => {
    el.addEventListener('pointerenter', () => setActive(k));
    el.addEventListener('focus', () => setActive(k));
  });
  setActive(0, false);
  window.addEventListener('resize', () => placeBrush(false));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => placeBrush(false));

  let titleInView = true;
  if (title) {
    new IntersectionObserver(([en]) => { titleInView = en.intersectionRatio > 0.55; }, { threshold: [0, 0.55, 1] }).observe(title);
  }
  window.addEventListener('keydown', (e) => {
    if (introOn || !titleInView || $('dialog[open]')) return;
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); items[active].focus({ preventScroll: true }); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); items[active].focus({ preventScroll: true }); }
    else if (e.key === 'Enter' && !e.target.closest('.menu, a, button')) { e.preventDefault(); items[active].click(); }
  });

  /* ---------------- options ---------------- */
  const dlg = $('#options');
  const optMono = $('#optMono'), optWeather = $('#optWeather'), optMotion = $('#optMotion');
  function syncOptions() { optMono.checked = prefs.mono; optWeather.checked = prefs.weather; optMotion.checked = prefs.motion; }
  const openBtn = $('#openOptions');
  if (dlg && openBtn && dlg.showModal) {
    openBtn.addEventListener('click', () => { syncOptions(); dlg.showModal(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    optMono.addEventListener('change', () => setPref('mono', optMono.checked));
    optWeather.addEventListener('change', () => setPref('weather', optWeather.checked));
    optMotion.addEventListener('change', () => setPref('motion', optMotion.checked));
  } else if (openBtn) {
    openBtn.parentElement.hidden = true;
  }

  /* ---------------- reveals ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .ink, .ch-head, .legend').forEach((el) => io.observe(el));

  /* ---------------- scroll: topbar, parallax, path ---------------- */
  const topbar = $('.topbar');
  const ui = $('.title-ui');
  const scene = $('.scene');
  const pathBox = $('.path');
  const pathProg = $('.path-progress');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY;
      const H = title ? title.offsetHeight : innerHeight;
      if (topbar) topbar.classList.toggle('show', y > H * 0.72);
      const p = Math.min(1, Math.max(0, y / H));
      if (ui && scene) {
        if (prefs.motion) {
          ui.style.opacity = String(Math.max(0, 1 - p * 1.7));
          ui.style.transform = `translateY(${-p * 90}px)`;
          scene.style.transform = `translateY(${p * H * 0.38}px) scale(${1 + p * 0.07})`;
        } else {
          ui.style.opacity = ''; ui.style.transform = ''; scene.style.transform = '';
        }
      }
      if (pathBox && pathProg) {
        const r = pathBox.getBoundingClientRect();
        const prog = prefs.motion ? Math.min(1, Math.max(0, (innerHeight * 0.72 - r.top) / r.height)) : 1;
        pathProg.style.strokeDashoffset = String(1 - prog);
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  prefListeners.push(onScroll);
  onScroll();

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* =====================================================
     TITLE SCENE: sky, clouds, crimson sun, grass, weather
     ===================================================== */
  if (!title) return;
  const cSky = $('#sky'), cBack = $('#grassBack'), cFront = $('#grassFront'), cWx = $('#weather');
  const flashEl = $('#flash');
  const katana = $('#katana');
  const ribbon = $('#ribbon'), ribbon2 = $('#ribbon2');
  const canvases = [cSky, cBack, cFront, cWx];
  const ctx = canvases.map((c) => c.getContext('2d'));
  const [gSky, gBack, gFront, gWx] = ctx;

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  let W = 0, H = 0, mobile = false;
  let back = [], front = [], parts = [];
  let katanaBaseX = 0;

  /* tileable fBm cloud textures, made once */
  function cloudTexture(w, h, seed, base, octaves, cover) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    const img = g.createImageData(w, h);
    const d = img.data;
    let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const grids = [];
    for (let o = 0; o < octaves; o++) {
      const gx = base << o;
      const gy = Math.max(2, Math.round(gx * h / w));
      const arr = new Float32Array(gx * (gy + 1));
      for (let i = 0; i < arr.length; i++) arr[i] = rnd();
      grids.push({ gx, gy, arr });
    }
    const sm = (t) => t * t * (3 - 2 * t);
    for (let y = 0; y < h; y++) {
      const fall = Math.sin(Math.PI * y / h);
      for (let x = 0; x < w; x++) {
        let v = 0, amp = 1, tot = 0;
        for (const G of grids) {
          const fx = x / w * G.gx, fy = y / h * G.gy;
          const x0 = Math.floor(fx), y0 = Math.floor(fy);
          const tx = sm(fx - x0), ty = sm(fy - y0);
          const x1 = (x0 + 1) % G.gx, y1 = Math.min(y0 + 1, G.gy);
          const a = G.arr[y0 * G.gx + x0], b = G.arr[y0 * G.gx + x1];
          const cc = G.arr[y1 * G.gx + x0], dd = G.arr[y1 * G.gx + x1];
          const top = a + (b - a) * tx, bot = cc + (dd - cc) * tx;
          v += amp * (top + (bot - top) * ty);
          tot += amp; amp *= 0.5;
        }
        v /= tot;
        const al = Math.min(1, Math.max(0, (v - cover) / (1 - cover)) * fall * 1.9);
        const lum = 22 + v * 78;
        const i = (y * w + x) * 4;
        d[i] = lum * 0.83; d[i + 1] = lum * 0.95; d[i + 2] = lum; d[i + 3] = al * 255;
      }
    }
    g.putImageData(img, 0, 0);
    return c;
  }
  const clouds = [
    { tex: cloudTexture(420, 180, 7, 4, 5, 0.36), y: -0.06, h: 0.62, speed: 7, alpha: 0.95 },
    { tex: cloudTexture(420, 150, 21, 6, 5, 0.44), y: 0.06, h: 0.5, speed: 16, alpha: 0.8 },
    { tex: cloudTexture(420, 110, 3, 5, 4, 0.5), y: 0.42, h: 0.3, speed: 26, alpha: 0.45 },
  ];

  function build() {
    mobile = W < 700;
    katanaBaseX = katana ? katana.offsetLeft + katana.offsetWidth / 2 : W * 0.65;

    back = [];
    const nb = Math.round(W / (mobile ? 6 : 4.5));
    for (let i = 0; i < nb; i++) {
      const h = H * rand(0.05, 0.15);
      back.push({
        x: rand(-30, W + 30), y: H * rand(0.8, 1.02), h, w: rand(0.8, 1.7),
        c: pick(['#1d2a2c', '#243235', '#2b3b3b', '#33433f']),
        flex: rand(0.22, 0.45), lean: rand(-0.05, 0.12),
        p: Math.random() < 0.45, pl: h * rand(0.3, 0.45), ps: 10,
        pc: pick(['#55635f', '#64716c', '#4b5855']),
      });
    }
    back.sort((a, b) => a.y - b.y);

    front = [];
    const nf = Math.round(W / (mobile ? 7.5 : 5.5));
    const tall = mobile ? [0.13, 0.33] : [0.17, 0.43];
    const addFront = (x, hMul) => {
      const leafy = Math.random() < 0.38; // long arching leaves, no plume
      // keep grass low under the menu on wide screens, tall toward the blade
      const sm = (e0, e1, v) => { const t = Math.min(1, Math.max(0, (v - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
      const zone = mobile ? 1 : 0.42 + 0.58 * sm(W * 0.22, W * 0.55, x);
      const h = H * rand(tall[0], tall[1]) * hMul * zone * (leafy ? 0.8 : 1);
      front.push({
        x, y: H + rand(5, 40), h, w: leafy ? rand(2.2, 3.6) : rand(1.1, 2.4),
        c: leafy ? pick(['#5f6b68', '#6f7b77', '#7f8a86']) : pick(['#8a9692', '#9ea9a5', '#b4bdb8', '#c9d0ca']),
        flex: leafy ? rand(0.6, 1.05) : rand(0.25, 0.5), lean: leafy ? rand(0.15, 0.45) : rand(-0.06, 0.16),
        p: !leafy, pl: h * rand(0.3, 0.42), ps: mobile ? 12 : 18,
        pc: pick(['#eef1ec', '#dfe5de', '#f7f8f4', '#d3dad3']),
      });
    };
    for (let i = 0; i < nf; i++) addFront(rand(-50, W + 50), 1);
    // thicket around the blade so it disappears into the grass
    for (let i = 0; i < (mobile ? 26 : 44); i++) addFront(katanaBaseX + rand(-W * 0.09, W * 0.11), 1.12);
    front.sort((a, b) => a.h - b.h);

    parts = [];
    const np = Math.min(170, Math.round(W / 8));
    for (let i = 0; i < np; i++) parts.push(newPart(true));
  }
  function newPart(anywhere) {
    const leaf = Math.random() < 0.07;
    return {
      x: rand(-40, W + 40), y: anywhere ? rand(-20, H) : rand(-60, -10),
      r: leaf ? rand(3.2, 5.5) : rand(0.6, 2.3),
      vy: leaf ? rand(22, 42) : rand(12, 42), vx: rand(-8, 8),
      a: rand(0.25, 0.9), leaf, rot: rand(0, 6.3), vr: rand(-3, 3),
    };
  }

  function resize() {
    const r = title.getBoundingClientRect();
    W = r.width; H = r.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvases.forEach((c, i) => {
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      ctx[i].setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    build();
    if (!running) drawFrame(0);
  }

  /* wind */
  let mouseX = -9999, mouseV = 0, lastMX = null, lastMT = 0;
  window.addEventListener('pointermove', (e) => {
    const now = performance.now();
    if (lastMX !== null) {
      const dt = Math.max(8, now - lastMT);
      const v = (e.clientX - lastMX) / dt; // px per ms
      mouseV = mouseV * 0.6 + v * 0.4;
    }
    lastMX = e.clientX; lastMT = now; mouseX = e.clientX;
  }, { passive: true });

  let T = 0, gust = 0;
  function wind(x) {
    const m = mouseV * 1.4 * Math.exp(-((x - mouseX) ** 2) / (2 * 170 * 170));
    return 0.32 + 0.36 * Math.sin(T * 0.8 + x * 0.0032) + 0.17 * Math.sin(T * 1.9 + x * 0.011 + 1.3) + gust + Math.max(-1.4, Math.min(1.4, m));
  }

  /* sky */
  let nextFlash = 6 + Math.random() * 6, cloudBoost = 0;
  function drawSky(dt) {
    const g = gSky;
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, '#060a0c');
    grd.addColorStop(0.42, '#16242a');
    grd.addColorStop(0.7, '#2b3b3d');
    grd.addColorStop(1, '#394847');
    g.fillStyle = grd;
    g.fillRect(0, 0, W, H);

    // crimson sun
    const sx = W * (mobile ? 0.8 : 0.77), sy = H * (mobile ? 0.3 : 0.29), sr = Math.min(W, H) * (mobile ? 0.14 : 0.115);
    const glow = g.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 3.4);
    glow.addColorStop(0, 'rgba(195,18,30,.33)');
    glow.addColorStop(1, 'rgba(195,18,30,0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);
    const disc = g.createRadialGradient(sx - sr * 0.3, sy - sr * 0.3, sr * 0.1, sx, sy, sr);
    disc.addColorStop(0, '#d8222c');
    disc.addColorStop(1, '#8f0d16');
    g.fillStyle = disc;
    g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill();

    // clouds
    const DW = Math.max(W * 1.6, 1000);
    clouds.forEach((L, i) => {
      const off = ((T * L.speed) % DW + DW) % DW;
      const y = H * L.y, h = H * L.h;
      g.globalAlpha = L.alpha;
      g.drawImage(L.tex, -off, y, DW, h);
      g.drawImage(L.tex, -off + DW, y, DW, h);
      if (cloudBoost > 0.01 && i < 2) {
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = cloudBoost * 0.55;
        g.drawImage(L.tex, -off, y, DW, h);
        g.drawImage(L.tex, -off + DW, y, DW, h);
        g.globalCompositeOperation = 'source-over';
      }
    });
    g.globalAlpha = 1;
    cloudBoost *= Math.pow(0.02, dt);

    // lightning
    if (prefs.weather && T > nextFlash) {
      nextFlash = T + rand(10, 20);
      cloudBoost = 1;
      if (flashEl && flashEl.animate) {
        flashEl.animate([{ opacity: 0 }, { opacity: 0.85 }, { opacity: 0.1 }, { opacity: 0.6 }, { opacity: 0 }], { duration: 750, easing: 'ease-out' });
      }
      setTimeout(() => { cloudBoost = 0.7; }, 260);
    }
  }

  /* grass */
  function drawGrass(g, blades, isFront) {
    g.clearRect(0, 0, W, H);
    if (!isFront) {
      const gr = g.createLinearGradient(0, H * 0.82, 0, H);
      gr.addColorStop(0, 'rgba(14,20,21,0)');
      gr.addColorStop(1, 'rgba(10,15,16,.95)');
      g.fillStyle = gr;
      g.fillRect(0, H * 0.82, W, H * 0.18);
    }
    g.lineCap = 'round';
    for (const b of blades) {
      const wv = wind(b.x);
      const bend = (b.lean + wv * b.flex) * b.h;
      const tipx = b.x + bend;
      const tipy = b.y - b.h + Math.abs(bend) * 0.3;
      const cx = b.x + bend * 0.2;
      const cy = b.y - b.h * 0.55;
      g.strokeStyle = b.c;
      g.lineWidth = b.w;
      g.beginPath();
      g.moveTo(b.x, b.y);
      g.quadraticCurveTo(cx, cy, tipx, tipy);
      g.stroke();
      if (b.p) plume(g, b, tipx, tipy, cx, cy, wv, isFront);
    }
  }
  function plume(g, b, tipx, tipy, cx, cy, wv, isFront) {
    // stalk direction at the tip, bent further downwind so the plume droops
    let dx = tipx - cx, dy = tipy - cy;
    const len = Math.hypot(dx, dy) || 1;
    dx = dx / len + wv * 0.55; dy = dy / len + 0.25;
    const dl = Math.hypot(dx, dy) || 1;
    dx /= dl; dy /= dl;
    const L = b.pl;
    const n = b.ps;
    g.strokeStyle = b.pc;
    // soft core
    g.lineWidth = isFront ? 2.4 : 1.6;
    g.globalAlpha = isFront ? 0.35 : 0.25;
    g.beginPath();
    g.moveTo(tipx - dx * L * 0.15, tipy - dy * L * 0.15);
    g.quadraticCurveTo(tipx + dx * L * 0.4, tipy + dy * L * 0.4 - 2, tipx + dx * L * 0.85 + wv * 4, tipy + dy * L * 0.85 + 4);
    g.stroke();
    // feathery strands, mostly trailing downwind
    g.lineWidth = isFront ? 1 : 0.8;
    g.globalAlpha = isFront ? 0.55 : 0.4;
    g.beginPath();
    for (let k = 0; k < n; k++) {
      const s = k / (n - 1);
      const ax = tipx + dx * L * (s * 0.85 - 0.1);
      const ay = tipy + dy * L * (s * 0.85 - 0.1) + s * s * 4;
      const side = k % 3 === 0 ? -1 : 1;
      const ang = side * (0.18 + 0.32 * Math.sin(s * Math.PI)) + Math.sin(T * 5 + b.x * 0.07 + k) * 0.08;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const rx = dx * ca - dy * sa, ry = dx * sa + dy * ca;
      const sl = L * (0.14 + 0.26 * Math.sin(s * Math.PI * 0.9 + 0.2));
      g.moveTo(ax, ay);
      g.quadraticCurveTo(ax + rx * sl * 0.6, ay + ry * sl * 0.6, ax + rx * sl + wv * 3, ay + ry * sl + 2.5);
    }
    g.stroke();
    g.globalAlpha = 1;
  }

  /* weather */
  function drawWeather(dt) {
    const g = gWx;
    g.clearRect(0, 0, W, H);
    if (!prefs.weather) return;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const wv = wind(p.x);
      p.x += (wv * 70 + p.vx) * dt;
      p.y += p.vy * dt;
      if (p.leaf) p.rot += p.vr * dt;
      if (p.y > H + 12) parts[i] = newPart(false);
      if (p.x > W + 30) p.x = -30;
      else if (p.x < -40) p.x = W + 30;
      g.globalAlpha = p.a;
      if (p.leaf) {
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.rot);
        g.scale(1, Math.sin(p.rot * 1.7) * 0.8 + 0.2);
        g.fillStyle = '#b3121f';
        g.beginPath(); g.ellipse(0, 0, p.r, p.r * 0.45, 0, 0, Math.PI * 2); g.fill();
        g.restore();
      } else {
        g.fillStyle = '#e8ece8';
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill();
      }
    }
    g.globalAlpha = 1;
  }

  /* katana sway + ribbon */
  function ribbonPath(ax, ay, L, wv, phase, width) {
    const n = 12, top = [], bot = [];
    const ws = Math.max(-0.2, Math.min(1.5, wv));
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      const x = ax + s * L * (0.3 + 0.55 * ws) + Math.sin(T * 5.5 + phase - s * 5) * s * 7;
      const y = ay + s * L * (0.95 - 0.55 * ws) + Math.sin(T * 7.3 + phase - s * 6.5) * s * 11;
      const w = width * (1 - s * 0.5) / 2;
      top.push(`${x.toFixed(1)} ${(y - w).toFixed(1)}`);
      bot.push(`${x.toFixed(1)} ${(y + w).toFixed(1)}`);
    }
    return `M${top.join(' L')} L${bot.reverse().join(' L')}Z`;
  }
  function drawKatana() {
    if (!katana) return;
    const wv = wind(katanaBaseX);
    katana.style.setProperty('--sway', `${Math.max(-0.6, Math.min(0.9, (wv - 0.35) * 0.5)).toFixed(3)}deg`);
    if (ribbon) ribbon.setAttribute('d', ribbonPath(55, 198, 150, wv, 0, 8));
    if (ribbon2) ribbon2.setAttribute('d', ribbonPath(55, 202, 115, wv, 1.7, 5.5));
  }

  function drawFrame(dt) {
    gust = 0.42 * Math.pow(Math.max(0, Math.sin(T * 0.21)), 4);
    mouseV *= Math.pow(0.08, dt || 0.016);
    drawSky(dt || 0.016);
    drawGrass(gBack, back, false);
    drawGrass(gFront, front, true);
    drawWeather(dt || 0);
    drawKatana();
  }

  let running = false, last = 0, visible = true;
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    T += dt;
    drawFrame(dt);
    requestAnimationFrame(loop);
  }
  function start() {
    if (running || !prefs.motion || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(loop);
  }
  function stop() { running = false; }
  function refresh() {
    if (prefs.motion) start();
    else { stop(); T = 2.2; drawFrame(0); }
  }

  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) start(); else stop();
  }).observe(title);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  prefListeners.push(refresh);

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 120); });
  resize();
  refresh();
})();

/* ---------------- certificates: open in place; without script the link opens the picture ---------------- */
(() => {
  const view = document.querySelector('.cert-view');
  if (!view || !view.showModal) return;
  const img = view.querySelector('img');
  document.querySelectorAll('.cert').forEach((a) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    img.src = a.href;
    img.alt = a.querySelector('img').alt;
    view.querySelector('p').textContent = `${a.dataset.title} · ${a.querySelector('.cert-d').textContent}`;
    view.showModal();
  }));
  view.addEventListener('click', (e) => { if (e.target === view || e.target.closest('button')) view.close(); });
})();

/* ---------------- certificates: first two of each group, the rest behind a button ---------------- */
document.querySelectorAll('.certs').forEach((list) => {
  const extra = [...list.querySelectorAll('.cert')].slice(2).map((a) => a.parentElement);
  if (!extra.length) return;
  const li = document.createElement('li');
  const btn = document.createElement('button');
  li.className = 'certs-more';
  btn.type = 'button';
  const show = (open) => {
    extra.forEach((el) => { el.hidden = !open; });
    btn.textContent = open ? 'See less' : `See more (${extra.length})`;
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => {
    const open = extra[0].hidden;
    show(open);
    if (open) extra[0].querySelector('a').focus({ preventScroll: true });
    else btn.scrollIntoView({ block: 'nearest' });
  });
  show(false);
  li.append(btn);
  list.append(li);
});
