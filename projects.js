/* Project details. How to edit this file: README.md. Check your changes with: node tools/check.mjs */
(() => {
  'use strict';
  const PROJECTS = [
    {
      id: 'panglaw', glyph: '哀', title: 'Panglaw', meta: 'Featured at PGDX 2026',
      facts: [['Role', 'Programmer'], ['Team', 'Alt+F4, 5 people: 2 developers, 3 creatives'], ['Built with', 'Unity, C#'], ['Genre', '2D psychological platformer']],
      about: ['Panglaw is a 2D story-driven psychological platformer made in Unity by Alt+F4, a team of five. It was featured at the Philippine GameDev Expo (PGDX) 2026, at booth 152 in Indie Game Stars.',
        'I was one of the two developers and handled the game\'s programming in C#, working alongside three creatives.'],
      lists: [],
      tags: ['Unity', 'C#', '2D Platformer', 'Narrative'], links: [],
      media: [
        { src: 'assets/img/panglaw-title-screen.jpg', alt: 'The Panglaw title screen on a TV and a laptop at the PGDX booth', caption: 'The game on show at our PGDX 2026 booth' },
        { video: 'assets/video/panglaw-pgdx-gameplay.mp4', poster: 'assets/img/panglaw-pgdx-gameplay.jpg', alt: 'Panglaw running on the booth TV and laptop', caption: 'In the game, on the booth TV' },
        { src: 'assets/img/panglaw-poster.jpg', alt: 'Panglaw poster: a young man held by shadowy hands, with eyes all around him and a red door behind', caption: 'Official poster' },
        { src: 'assets/img/panglaw-team-booth.jpg', alt: 'Six people smiling in front of the Panglaw booth', caption: 'At the Panglaw booth, PGDX 2026' },
        { src: 'assets/img/panglaw-pgdx-group.jpg', alt: 'A group photo in front of the Panglaw booth', caption: 'Group photo at PGDX 2026' },
        { src: 'assets/img/panglaw-pgdx-booth.jpg', alt: 'The Panglaw banner above the booth table', caption: 'Booth 152, Indie Game Stars' },
        { video: 'assets/video/panglaw-pgdx-title.mp4', poster: 'assets/img/panglaw-pgdx-title.jpg', alt: 'The Panglaw title screen on the booth TV', caption: 'The title screen at the booth' },
        { src: 'assets/img/panglaw-pgdx-banner.jpg', alt: 'PGDX 2026 Indie Game Stars banner for Panglaw, developed by Alt+F4', caption: 'Our official PGDX banner' },
      ],
    },
    {
      id: 'nine-worlds-below', glyph: '門', title: 'Nine Worlds Below', meta: 'Coming soon to Roblox',
      facts: [['Platform', 'Roblox'], ['Built with', 'Luau, Blender, Python'], ['Genre', 'Action RPG'], ['Status', 'In development']],
      about: ['A dark fantasy action RPG inspired by Dante\'s Divine Comedy. Someone cut your name from the ledger. You cross the Gate into Limbo, the first of nine worlds, and look for the missing page before you fade.',
        'It is a full rebuild of a Roblox RPG I started in 2023. I began again in December 2026 with new combat, characters, world and interface.'],
      highlights: [['3', 'playable classes'], ['24', 'class skills'], ['7', 'main quests so far'], ['3', 'heads on the first boss']],
      lists: [
        ['In the game', ['Warrior, Mage and Assassin, each with their own combos, skills and way of moving', 'Real-time combat with dodges, parries and skills that set each other up', 'Mining, herbs and soulfire to gather, then crafting and gear upgrades', 'Flight, a burning horse and a map with fast travel', 'Auto battle and auto quest for the routine parts', 'Player versus player fights in the hunting grounds from level 20']],
        ['Under the hood', ['The server decides hits, damage and rewards. The client only asks', '23 server services and 62 client controllers in Luau', 'Characters, enemies and animations made in Blender', 'Computer fighters that play any class under the same cooldowns as a player, used to test and film PvP', 'Trailer music arranged and videos edited with Python scripts']],
      ],
      timeline: [
        { date: '2026-12-30', title: 'Assassin and PvP', text: 'The third class joined with twelve skills, and players can now fight each other. I also released the trailer, a gameplay video and a PvP showcase.' },
        { date: '2026-12-29', title: 'The three-headed boss', text: 'The first boss fight. Each head can be broken, and everyone in the den fights the same beast.' },
        { date: '2026-12-26', title: 'Limbo opens', text: 'The first world, with story quests, films, a map and fast travel.' },
        { date: '2026-12-25', title: 'The Mage and character creation', text: 'A second class, and a choice of class, looks and name for every new character.' },
        { date: '2026-12-23', title: 'The rebuild begins', text: 'I backed up the 2023 game and started again from an empty stage.' },
      ],
      tags: ['Roblox Studio', 'Luau', 'Blender', 'Python', 'Action RPG'],
      links: [['Watch the trailer', 'https://youtu.be/Ei4gF6Etk1c']],
      media: [
        { youtube: 'Ei4gF6Etk1c', poster: 'assets/img/nine-worlds-below-title.jpg', alt: 'Nine Worlds Below cinematic trailer', caption: 'Cinematic trailer, made with the game\'s characters and places. Not gameplay' },
        { youtube: '8KuflLLD80Q', poster: 'assets/img/nine-worlds-below-pvp.jpg', alt: 'Assassin against Warrior PvP showcase', caption: 'PvP showcase: one real fight between two AI fighters, replayed for the cameras' },
        { youtube: 'l6IEF_5UKVY', poster: 'assets/img/nine-worlds-below-warrior.jpg', alt: 'Gameplay of all three classes', caption: 'Gameplay: all three classes, gathering and flight' },
        { src: 'assets/img/nine-worlds-below-assassin-fang.jpg', alt: 'A huge red wolf head with glowing eyes bites at a hooded grey enemy', caption: 'The Ninth Fang, the Assassin\'s finisher' },
        { src: 'assets/img/nine-worlds-below-ninefold.jpg', alt: 'The Warrior spins inside stacked green rings of light', caption: 'Ninefold: nine cuts all around the Warrior' },
        { src: 'assets/img/nine-worlds-below-mage-ice.jpg', alt: 'A cluster of tall blue ice crystals bursts out of a dark field, with a castle behind', caption: 'The Mage\'s ice, on the Grey Field in Limbo' },
        { src: 'assets/img/nine-worlds-below-four-corners.jpg', alt: 'The Assassin stands on a red flower pattern while orange blades close in from four sides', caption: 'Four Corners closing on a group of enemies' },
        { src: 'assets/img/nine-worlds-below-flight.jpg', alt: 'A character flies past a burning sky with a castle far below', caption: 'Flying over Limbo' },
        { src: 'assets/img/nine-worlds-below-steed.jpg', alt: 'A rider gallops on a black horse with a burning mane, leaving flames behind', caption: 'The Cinder Steed' },
        { src: 'assets/img/nine-worlds-below-beast.jpg', alt: 'The Warrior leaps with a sword raised at a chained three-headed beast', caption: 'The Warrior and the three-headed beast, from the trailer' },
      ],
    },
    {
      id: 'alamat-defense', glyph: '神', title: 'Alamat Defense', meta: 'Capstone project',
      facts: [['Platform', 'Roblox'], ['Built with', 'Roblox Studio, Luau, Blender'], ['Genre', 'Tower defense'], ['Type', 'Capstone project']],
      about: ['A tower defense game where the units, enemies and stages come from Philippine mythology. Players summon units, build a team in the lobby, then defend stages such as Apolaki\'s Sun Terraces and Bakunawa Cove.'],
      lists: [
        ['In the game', ['48 collectible units, 12 of them evolved forms, across nine rarity tiers', 'Ground and hill placement, flying enemies and boss waves, with three lives per act', 'Upgrades, targeting priorities, adjustable game speed and auto play', 'Co-op through parties and a matchmaking queue', 'Summoning, evolution, crafting, quests and a collection index between matches']],
        ['Under the hood', ['Two connected Roblox places, a lobby and a match, sharing one set of modules', 'Versioned save data and teleport data, so both places always agree on a player\'s progress', 'Unit models built in Blender and brought into Roblox Studio']],
      ],
      tags: ['Roblox Studio', 'Luau', 'Blender', 'Tower Defense'], links: [],
      media: [
        { video: 'assets/video/alamat-trailer.mp4', poster: 'assets/img/alamat-trailer-poster.jpg', alt: 'Alamat Defense trailer', caption: 'Official trailer' },
        { src: 'assets/img/alamat-hero-eclipse.jpg', alt: 'Mayari, Apolaki and Aman Sinaya standing before the giant serpent Bakunawa, whose head covers the sun', caption: 'Bakunawa, the moon-eating serpent, rises behind Mayari, Apolaki and Aman Sinaya' },
        { src: 'assets/img/alamat-sun-terraces.jpg', alt: 'A jungle island floating above red clouds at sunset', caption: 'Stage 1: Apolaki\'s Sun Terraces' },
        { src: 'assets/img/alamat-bakunawa-cove.jpg', alt: 'A pirate cove at sunset with docks, ships, a village and a skull-shaped mountain', caption: 'Stage 2: Bakunawa Cove' },
        { src: 'assets/img/alamat-lobby-night.jpg', alt: 'The lobby city at night, with a domed temple, waterfalls and a long bridge over the sea', caption: 'The lobby after dark' },
        { src: 'assets/img/alamat-bakunawa.jpg', alt: 'Bakunawa looking down, its head ringed by the sun', caption: 'Bakunawa, eclipsed' },
        { src: 'assets/img/alamat-lobby-day.jpg', alt: 'The lobby city by day, with cherry trees, a domed temple and cliffs', caption: 'The lobby by day' },
        { src: 'assets/img/alamat-plaza-night.jpg', alt: 'The temple plaza at night with floating crystals', caption: 'Temple plaza' },
        { src: 'assets/img/alamat-lobby-gate.jpg', alt: 'A golden sun gate above a patterned spawn plaza', caption: 'The sun gate, where players arrive' },
        { src: 'assets/img/alamat-sun-terraces-2.jpg', alt: 'The Sun Terraces island from the side, with a glowing red enemy rift', caption: 'The enemy rift on the Sun Terraces' },
        { src: 'assets/img/alamat-defense.jpg', alt: 'Bakunawa unit selected, showing its stats and upgrade panel during a match', caption: 'Upgrading Bakunawa on Apolaki\'s Sun Terraces' },
        { src: 'assets/img/alamat-defense-2.jpg', alt: 'Placing a unit, with its range ring drawn on the ground', caption: 'Placing a unit, with its range shown on the ground' },
        { src: 'assets/img/alamat-defense-3.jpg', alt: 'Bulalakaw unit selected, with a gold frame around its stats panel', caption: 'Panel frames change with a unit\'s rarity' },
      ],
    },
    {
      id: 'pets-have-jobs', glyph: '職', title: 'Pets Have Jobs?!', meta: 'Multiplayer office tycoon',
      facts: [['Platform', 'Roblox'], ['Built with', 'Luau, Blender, Python'], ['Genre', 'Tycoon'], ['Players', 'Up to 8 per server']],
      about: ['An office tycoon where the employees are pets. Players roll for candidates at HR, hire them, put them to work at desks and grow a home studio into a full office building.'],
      lists: [
        ['In the game', ['Over 200 pets to hire, with 30 rarity tiers and mutations', 'Eight player plots, with offices that grow through ten building tiers', 'Career tree, upgrades, rebirths and offline income', 'Timed server events, contracts and leaderboards']],
        ['Under the hood', ['35 server services and 43 client controllers, each with one job', 'Income and HR maths in shared modules, with a test runner in Studio', 'Pets, desks and props generated by Blender Python scripts', 'Far-away plots are hidden to keep the game light']],
      ],
      tags: ['Roblox Studio', 'Luau', 'Blender', 'Python'],
      links: [['Play on Roblox', 'https://www.roblox.com/games/95588776488361/Pets-Have-Jobs']],
      media: [
        { youtube: 'SffeyT6IuEU', poster: 'assets/img/pets-have-jobs.jpg', alt: 'Pets Have Jobs?! trailer', caption: 'Official trailer' },
      ],
    },
    {
      id: 'pluriox', glyph: '多', title: 'Pluriox', meta: 'Windows desktop app',
      facts: [['Platform', 'Windows'], ['Built with', 'C#, WPF, .NET 10'], ['Type', 'Desktop tool'], ['Source', 'Public on GitHub']],
      about: ['Pluriox runs several Roblox clients on one PC, each signed in to its own account. Every account lives in its own browser profile, so the app never sees or stores passwords or cookies.'],
      lists: [
        ['What it does', ['Launches all accounts in order, main account first', 'Quick Launch: one account joins a game and the others follow it', 'Arranges the game windows in a grid, side by side, stacked or main plus sidebar', 'Reconnects accounts that drop out', 'Suggests how many clients the PC can run, from free RAM, CPU threads and VRAM']],
        ['Under the hood', ['Nothing is injected into Roblox and no Roblox program files are changed', 'Uses standard Windows APIs for process priority, efficiency mode, CPU affinity and muting', 'Live CPU and RAM readings for each running client']],
      ],
      tags: ['C#', 'WPF', '.NET 10', 'Windows API'],
      links: [['View on GitHub', 'https://github.com/sephhsephh/pluriox']], media: [
        { src: 'assets/img/pluriox-home.jpg', alt: 'The Pluriox home screen with running clients and memory use', caption: 'Home: launch every account and see what each client uses' },
        { src: 'assets/img/pluriox-performance.jpg', alt: 'The Performance screen with PC details and optimization modes', caption: 'Performance: suggests how many clients the PC can handle' },
        { src: 'assets/img/pluriox-options.jpg', alt: 'Advanced options for frame rate, graphics, CPU and memory', caption: 'Advanced options for lighter background clients' },
        { src: 'assets/img/pluriox-accounts.jpg', alt: 'The Accounts screen with a Play button for each account', caption: 'Accounts: each one has its own browser profile' },
      ],
    },
    {
      id: 'luminaai', glyph: '光', title: 'LuminaAI', meta: 'HCI final project',
      facts: [['Platform', 'Web'], ['Built with', 'HTML, CSS, JavaScript'], ['Type', 'Human-Computer Interaction final'], ['Source', 'Public on GitHub']],
      about: ['An AI chat web app made as a Human-Computer Interaction final project. It has two parts: a landing site that presents the product, and a chat page where you talk to Lumina.'],
      lists: [
        ['What I built', ['Landing site with features, pricing, reviews and contact sections', 'Navigation that hides as you scroll down, and a sidebar menu for small screens', 'Chat page that sends each prompt to an API endpoint on Vercel', 'Loading dots while waiting, then replies that type themselves out']],
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'UI Design'],
      links: [['Landing site code', 'https://github.com/sephhsephh/LuminaAI'], ['Chat page code', 'https://github.com/sephhsephh/LuminaAI_CHAT']], media: [
        { src: 'assets/img/luminaai-home.jpg', alt: 'The LuminaAI home page, with a white robot beside the headline', caption: 'The landing page' },
      ],
    },
  ];

  const dlg = document.getElementById('project');
  if (!dlg || !dlg.showModal) return;
  const root = document.documentElement;
  root.classList.add('has-details');
  const $ = (s) => dlg.querySelector(s);
  const stage = $('.pj-stage'), thumbs = $('.pj-thumbs'), cap = $('.pj-cap'), body = $('.pj-body'), scroller = $('.pj-scroll');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const find = (id) => PROJECTS.findIndex((p) => p.id === id);
  const fromHash = () => find((location.hash.match(/^#project-(.+)$/) || [])[1]);
  let current = -1, shot = 0, opener = null;

  /* ---------- sound: off until the visitor turns it on, then remembered ---------- */
  let soundOn = false;
  try { soundOn = localStorage.getItem('je-sound') === '1'; } catch (e) { /* ignore */ }
  const soundUI = [];
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="off" d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function paintSound() {
    soundUI.forEach(({ btn, video }) => {
      if (video.muted === soundOn) video.muted = !soundOn;
      btn.classList.toggle('is-on', soundOn);
      btn.lastChild.textContent = soundOn ? 'Mute' : 'Turn on sound';
    });
  }
  function setSound(on) {
    soundOn = on;
    try { localStorage.setItem('je-sound', on ? '1' : '0'); } catch (e) { /* ignore */ }
    paintSound();
  }
  function soundButton(video, inStage) {
    const btn = el('button', 'snd');
    btn.type = 'button';
    btn.innerHTML = `${ICON}<span></span>`;
    btn.addEventListener('click', (e) => { e.stopPropagation(); setSound(!soundOn); if (video.paused) play(video); });
    video.volume = 0.8;
    soundUI.push({ btn, video, inStage });
    paintSound();
    return btn;
  }
  // Browsers refuse to start a video with sound until the visitor has clicked the page: fall back to muted.
  function play(video) {
    video.muted = !soundOn;
    return video.play().catch((err) => {
      if (err.name !== 'NotAllowedError' || video.muted) return;
      video.muted = true;
      const ui = soundUI.find((u) => u.video === video);
      if (ui) { ui.btn.classList.remove('is-on'); ui.btn.lastChild.textContent = 'Turn on sound'; soundOn = false; }
      video.play().catch(() => {});
    });
  }
  const calm = () => root.classList.contains('still');
  function clearStage() {
    const v = stage.querySelector('video');
    if (v) v.pause();
    const k = soundUI.findIndex((u) => u.inStage);
    if (k >= 0) { soundUI[k].btn.remove(); soundUI.splice(k, 1); }
    stage.replaceChildren();
  }

  /* ---------- YouTube: loaded only when a project is opened; our sound button talks to its player ---------- */
  const YT = 'https://www.youtube-nocookie.com';
  function youtube(m, title) {
    const f = el('iframe');
    // a page opened straight from a link may only autoplay without sound
    const clicked = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    let muted = !(soundOn && clicked);
    if (muted) soundOn = false;
    const q = new URLSearchParams({ autoplay: calm() ? 0 : 1, mute: muted ? 1 : 0, playsinline: 1, rel: 0, enablejsapi: 1, origin: location.origin });
    f.src = `${YT}/embed/${encodeURIComponent(m.youtube)}?${q}`;
    f.title = m.alt || `${title} video`;
    f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    const send = (msg) => f.contentWindow && f.contentWindow.postMessage(JSON.stringify(msg), YT);
    f.addEventListener('load', () => send({ event: 'listening', id: 1, channel: 'widget' }));
    f.player = {
      paused: false,
      get muted() { return muted; },
      set muted(v) { muted = v; send({ event: 'command', func: v ? 'mute' : 'unMute', args: [] }); },
      heard(v) { if (v !== muted) { muted = v; setSound(!v); } },
    };
    return f;
  }
  window.addEventListener('message', (e) => {
    const f = stage.querySelector('iframe');
    if (e.origin !== YT || !f || !f.player || e.source !== f.contentWindow) return;
    try {
      const d = JSON.parse(e.data);
      if (d.event === 'infoDelivery' && d.info && typeof d.info.muted === 'boolean') f.player.heard(d.info.muted);
    } catch (err) { /* not a player message */ }
  });

  /* ---------- gallery ---------- */
  function showMedia(i) {
    const p = PROJECTS[current], list = p.media;
    clearStage();
    stage.classList.toggle('empty', !list.length);
    if (!list.length) {
      const ph = el('div', 'ph');
      ph.dataset.glyph = p.glyph;
      ph.setAttribute('role', 'img');
      ph.setAttribute('aria-label', `${p.title}: photos and videos coming soon`);
      stage.append(ph);
      cap.textContent = '';
      return;
    }
    shot = (i + list.length) % list.length;
    const m = list[shot];
    let node;
    if (m.youtube) {
      node = youtube(m, p.title);
    } else if (m.video) {
      node = el('video');
      node.controls = true; node.playsInline = true; node.preload = 'metadata';
      if (m.poster) node.poster = m.poster;
      node.setAttribute('aria-label', m.alt || `${p.title} video`);
      node.src = m.video;
      // the player's own mute button and ours stay in step
      node.addEventListener('volumechange', () => { if (node.isConnected && node.muted === soundOn) setSound(!node.muted); });
    } else {
      node = el('img');
      node.alt = m.alt || ''; node.src = m.src;
    }
    stage.append(node);
    if (m.video) { stage.append(soundButton(node, true)); if (!calm()) play(node); }
    if (m.youtube) stage.after(soundButton(node.player, true)); // below the player: YouTube doesn't allow covering it
    if (list.length > 1) {
      [['prev', '‹', 'Previous', -1], ['next', '›', 'Next', 1]].forEach(([c, s, label, d]) => {
        const b = el('button', `pj-arrow ${c}`, s);
        b.type = 'button';
        b.setAttribute('aria-label', `${label} photo or video`);
        b.addEventListener('click', () => { showMedia(shot + d); $(`.pj-arrow.${c}`).focus(); });
        stage.append(b);
      });
    }
    cap.textContent = [list.length > 1 ? `${shot + 1} / ${list.length}` : '', m.caption || ''].filter(Boolean).join('  ·  ');
    [...thumbs.children].forEach((t, k) => t.setAttribute('aria-current', String(k === shot)));
  }

  /* ---------- updates: newest first, the older ones folded away ---------- */
  const RECENT = 4;
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function niceDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return [m && MONTHS[m - 1], d && `${d},`, y].filter(Boolean).join(' ');
  }
  function timeline(entries) {
    const list = (rows) => {
      const ol = el('ol', 'pj-time');
      rows.forEach((u) => {
        const li = el('li');
        const t = el('time', '', niceDate(u.date));
        t.dateTime = u.date;
        li.append(t, el('h4', '', u.title));
        if (u.text) li.append(el('p', '', u.text));
        if (u.image) { const im = el('img'); im.loading = 'lazy'; im.alt = u.alt || ''; im.src = u.image; li.append(im); }
        ol.append(li);
      });
      return ol;
    };
    const rows = [...entries].sort((a, b) => b.date.localeCompare(a.date));
    const out = [list(rows.slice(0, RECENT))];
    if (rows.length > RECENT) {
      const more = el('details', 'pj-older');
      more.append(el('summary', '', `Show ${rows.length - RECENT} older`), list(rows.slice(RECENT)));
      out.push(more);
    }
    return out;
  }

  /* ---------- content ---------- */
  function render(i) {
    current = i;
    const p = PROJECTS[i];
    $('#pjTitle').textContent = p.title;
    $('.pj-meta').textContent = p.meta;
    $('.pj-kanji').textContent = p.glyph;

    thumbs.replaceChildren();
    thumbs.hidden = p.media.length < 2;
    if (!thumbs.hidden) p.media.forEach((m, k) => {
      const b = el('button', 'pj-thumb');
      b.type = 'button';
      b.setAttribute('aria-label', `Show ${m.alt || `item ${k + 1}`}`);
      const src = m.src || m.poster || (m.youtube && `https://i.ytimg.com/vi/${m.youtube}/mqdefault.jpg`);
      if (src) { const im = el('img'); im.src = src; im.alt = ''; b.append(im); }
      if (!m.src) b.append(el('span', 'pj-play', '▶'));
      b.addEventListener('click', () => showMedia(k));
      thumbs.append(b);
    });
    showMedia(0);

    body.replaceChildren();
    const main = el('div', 'pj-main');
    p.about.forEach((t) => main.append(el('p', 'pj-about', t)));
    if (p.highlights && p.highlights.length) {
      const hl = el('dl', 'pj-stats');
      p.highlights.forEach(([value, label]) => { const d = el('div'); d.append(el('dt', '', label), el('dd', '', value)); hl.append(d); });
      main.append(hl);
    }
    p.lists.forEach(([h, rows]) => {
      main.append(el('h3', '', h));
      const ul = el('ul');
      rows.forEach((r) => ul.append(el('li', '', r)));
      main.append(ul);
    });
    if (p.timeline && p.timeline.length) main.append(el('h3', '', 'Updates'), ...timeline(p.timeline));
    const side = el('aside', 'pj-side');
    const dl = el('dl');
    p.facts.forEach(([k, v]) => { const d = el('div'); d.append(el('dt', '', k), el('dd', '', v)); dl.append(d); });
    const tags = el('ul', 'tags');
    p.tags.forEach((t) => tags.append(el('li', '', t)));
    side.append(dl, tags);
    p.links.forEach(([t, href]) => {
      const a = el('a', 'btn', t);
      a.href = href; a.target = '_blank'; a.rel = 'noopener';
      side.append(a);
    });
    body.append(main, side);

    const n = PROJECTS.length;
    $('.pj-prev b').textContent = PROJECTS[(i + n - 1) % n].title;
    $('.pj-next b').textContent = PROJECTS[(i + 1) % n].title;
    scroller.scrollTop = 0;
  }

  /* ---------- open, close, address bar ---------- */
  function open(i) {
    document.dispatchEvent(new Event('pj-open'));
    render(i);
    if (!dlg.open) { root.classList.add('pj-on'); dlg.showModal(); }
    $('#pjTitle').focus({ preventScroll: true });
  }
  function step(d) {
    const i = (current + d + PROJECTS.length) % PROJECTS.length;
    history.replaceState(history.state, '', `#project-${PROJECTS[i].id}`);
    open(i);
  }
  document.querySelectorAll('[data-project]').forEach((b) => b.addEventListener('click', () => {
    opener = b;
    history.pushState({ pj: true }, '', `#project-${b.dataset.project}`);
    open(find(b.dataset.project));
  }));
  $('.pj-prev').addEventListener('click', () => step(-1));
  $('.pj-next').addEventListener('click', () => step(1));
  $('.pj-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.target.closest('video') || PROJECTS[current].media.length < 2) return;
    if (e.key === 'ArrowRight') showMedia(shot + 1);
    else if (e.key === 'ArrowLeft') showMedia(shot - 1);
  });
  dlg.addEventListener('close', () => {
    root.classList.remove('pj-on');
    clearStage(); // stops any playing video
    if (fromHash() >= 0) {
      if (history.state && history.state.pj) history.back();
      else history.replaceState(null, '', '#projects');
    }
    const back = opener || document.querySelector(`[data-project="${PROJECTS[current].id}"]`);
    if (back) back.focus({ preventScroll: !!opener });
    opener = null;
  });
  window.addEventListener('popstate', () => {
    const i = fromHash();
    if (i >= 0) open(i);
    else if (dlg.open) dlg.close();
  });

  /* ---------- card trailers: play on hover or keyboard focus, or when on screen on touch devices ---------- */
  const hoverable = window.matchMedia('(hover: hover) and (pointer: fine)');
  const saver = navigator.connection && navigator.connection.saveData;
  document.querySelectorAll('.card-art[data-clip]').forEach((art) => {
    const card = art.closest('.card');
    const v = el('video', 'card-clip');
    v.loop = true; v.playsInline = true; v.preload = 'none'; v.muted = true;
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    const btn = soundButton(v);
    art.append(v);
    card.append(btn);
    let timer = 0, wanted = false;
    const start = () => {
      if (calm() || dlg.open) return;
      wanted = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!v.src) v.src = art.dataset.clip;
        play(v).then(() => { if (wanted && !v.paused) card.classList.add('playing'); });
      }, 120);
    };
    const stop = () => {
      wanted = false;
      clearTimeout(timer);
      card.classList.remove('playing');
      v.pause();
      if (v.readyState) v.currentTime = 0;
    };
    card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') start(); });
    card.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') stop(); });
    card.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) start(); });
    card.addEventListener('focusout', (e) => { if (!card.contains(e.relatedTarget) && !card.matches(':hover')) stop(); });
    if (!hoverable.matches && !saver) {
      new IntersectionObserver(([en]) => (en.intersectionRatio > 0.7 ? start() : stop()), { threshold: [0, 0.7] }).observe(art);
    }
    document.addEventListener('pj-open', stop);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  });

  if (fromHash() >= 0) open(fromHash());
})();
