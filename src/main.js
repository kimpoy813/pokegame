import './style.css';

const classes = [
  { id: 'vanguard', icon: '⚔', name: 'Vanguard', title: 'THE IRON OATH', color: '#f1a866', accent: '#ef7f4c', desc: 'A steadfast frontliner. Close the gap and break the pack with a sweeping blade.', skill: 'Whirlwind', stat: 'MELEE · TOUGH', hp: 150, damage: 25, speed: 2.8 },
  { id: 'shade', icon: '◈', name: 'Shade', title: 'THE QUIET KNIFE', color: '#c38ef2', accent: '#ae68e9', desc: 'Quick feet, quicker strikes. Slip behind danger and leave a shadow in your wake.', skill: 'Shadowstep', stat: 'BURST · AGILE', hp: 105, damage: 34, speed: 3.7 },
  { id: 'arcanist', icon: '✦', name: 'Arcanist', title: 'THE STARCALLER', color: '#73d8e4', accent: '#39b8d0', desc: 'Shape wild magic into seeking sparks. Keep your distance and control the field.', skill: 'Nova Burst', stat: 'RANGED · MAGIC', hp: 110, damage: 23, speed: 3.0 },
  { id: 'warden', icon: '❋', name: 'Warden', title: 'THE GREENWARD', color: '#94d18a', accent: '#57b978', desc: 'A patient protector. Root nearby foes and mend yourself with living light.', skill: 'Bramble Bloom', stat: 'SUPPORT · CONTROL', hp: 125, damage: 20, speed: 3.1 },
];

const app = document.querySelector('#app');
app.innerHTML = `
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Wildbound home"><span class="brand-mark">W</span><span>WILDBOUND<small>THE WAYFARER'S TALE</small></span></a>
      <div class="top-actions"><span class="live-dot"></span><span class="save-label">FIELD JOURNAL SAVED</span><button class="sound-toggle" aria-label="Toggle sound" title="Toggle sound">♫</button></div>
    </header>
    <section class="game-layout">
      <aside class="intro-rail">
        <div class="chapter-label"><span>✳</span> CHAPTER 01 <i></i> THE MOSSGLEN</div>
        <h1>Choose your<br><em>calling.</em></h1>
        <p class="intro-copy">The wilds are waking. Pick a path, master your craft, and find your own way through.</p>
        <div class="class-list" id="class-list"></div>
        <div class="rail-note"><span class="note-icon">✧</span><span><b>YOUR JOURNEY, YOUR WAY</b><small>Every class has a different rhythm.<br>There is no wrong path.</small></span></div>
      </aside>
      <section class="stage-column">
        <div class="stage-heading"><div><span class="eyebrow">A LITTLE ADVENTURE AWAITS</span><h2 id="stage-title">Into the Mossglen</h2></div><div class="stage-tools"><span class="wave-pill"><span class="wave-dot"></span> WAVE <b id="wave-number">01</b></span><button class="restart-btn" id="restart" title="Restart run" aria-label="Restart run">↻</button></div></div>
        <div class="game-frame" id="game-frame">
          <canvas id="game" aria-label="Wildbound action RPG arena"></canvas>
          <div class="canvas-vignette"></div>
          <div class="start-screen" id="start-screen"><div class="start-box"><span class="start-crest">✳</span><span class="eyebrow">YOUR STORY STARTS HERE</span><h3>Step into the wilds</h3><p>Choose a class, then take on the glen.</p><button class="primary-btn" id="start-btn">Begin adventure <span>→</span></button></div></div>
          <div class="game-hud">
            <div class="hero-hud"><div class="hero-portrait" id="portrait">✦</div><div class="hero-meters"><div class="hero-name-row"><b id="hero-name">Vanguard</b><span>LV <b id="level">01</b></span></div><div class="meter hp"><i id="hp-fill"></i></div><div class="meter xp"><i id="xp-fill"></i></div></div></div>
            <div class="run-info"><span>✧ <b id="shards">00</b></span><small>WAVE <b id="hud-wave">01</b></small></div>
          </div>
          <div class="wave-toast" id="toast"><b>THE WILDS ARE WATCHING</b><span>Move with WASD or the touch pad</span></div>
          <div class="pause-overlay hidden" id="pause-overlay"><div class="pause-card"><span class="eyebrow">TAKE A BREATH</span><h3>Paused</h3><p>Your adventure is waiting.</p><button class="primary-btn" id="resume">Back to the wilds <span>→</span></button></div></div>
          <div class="mobile-controls" id="mobile-controls">
            <div class="joystick" id="joystick"><div class="joy-ring"></div><div class="joy-knob" id="joy-knob"></div></div>
            <div class="action-controls"><button class="action-btn skill-action" id="skill-btn"><span class="action-glyph" id="skill-glyph">✦</span><small id="skill-label">SKILL</small><i class="cooldown-mask" id="skill-mask"></i></button><button class="action-btn attack-action" id="attack-btn"><span class="action-glyph">⚔</span><small>ATTACK</small></button></div>
          </div>
          <div class="ko-overlay hidden" id="ko-overlay"><span class="eyebrow">THE WOODS KEEP THEIR SECRETS</span><h3>Not this time.</h3><p>You made it to wave <b id="final-wave">1</b>. Every great story starts again.</p><button class="primary-btn" id="retry">Rise again <span>→</span></button></div>
        </div>
        <div class="stage-footer"><span><i class="keycap">W</i><i class="keycap">A</i><i class="keycap">S</i><i class="keycap">D</i> MOVE <b class="footer-sep">·</b> <i class="keycap wide">SPACE</i> ATTACK <b class="footer-sep">·</b> <i class="keycap">Q</i> CLASS SKILL</span><button id="pause-btn" class="pause-btn"><span>Ⅱ</span> PAUSE</button></div>
      </section>
    </section>
    <footer class="page-footer"><span>AN ORIGINAL CLASS-BASED ACTION RPG</span><span>MADE FOR CURIOUS ADVENTURERS <b>✳</b></span></footer>
  </main>
  <div class="level-modal hidden" id="level-modal"><div class="level-card"><span class="eyebrow">A NEW TRICK OF THE TRADE</span><h3>Choose an upgrade</h3><p>Your journey is making you stronger.</p><div class="upgrade-options" id="upgrade-options"></div></div></div>
`;

const list = document.querySelector('#class-list');
list.innerHTML = classes.map((c, i) => `<button class="class-card ${i === 0 ? 'selected' : ''}" data-class="${c.id}" style="--class-color:${c.color};--class-accent:${c.accent}"><span class="class-icon">${c.icon}</span><span class="class-meta"><b>${c.name}</b><small>${c.stat}</small></span><span class="class-arrow">↗</span></button>`).join('');

const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
let W = 900, H = 560, dpr = 1, lastTime = 0, selected = classes[0], gameStarted = false, isPaused = false, gameOver = false, soundOn = false;
let player, enemies = [], projectiles = [], particles = [], floating = [], pickups = [], keys = {}, joystickInput = { x: 0, y: 0 }, attackHeld = false;
let wave = 1, score = 0, xp = 0, level = 1, cooldown = 0, attackTimer = 0, spawnTimer = 0, shake = 0, waveBanner = 0, soundCtx, waveHadEnemies = false;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function resize() {
  const rect = canvas.getBoundingClientRect();
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = Math.max(320, rect.width); H = Math.max(320, rect.height);
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
new ResizeObserver(resize).observe(canvas);

function freshPlayer() { return { x: W * .5, y: H * .54, r: 18, hp: selected.hp, maxHp: selected.hp, damage: selected.damage, speed: selected.speed, facing: 0, flash: 0, invuln: 0, trail: [], power: 1, reach: 62 }; }
function startRun() {
  player = freshPlayer(); enemies = []; projectiles = []; particles = []; floating = []; pickups = []; wave = 1; score = 0; xp = 0; level = 1; cooldown = 0; attackTimer = 0; spawnTimer = .35; shake = 0; waveHadEnemies = false; gameOver = false; isPaused = false; gameStarted = true;
  document.querySelector('#ko-overlay').classList.add('hidden'); document.querySelector('#pause-overlay').classList.add('hidden'); document.querySelector('#start-screen').classList.add('hidden');
  document.querySelector('#level-modal').classList.add('hidden'); updateHud(); waveBanner = 2.5; toast('THE WILDS ARE WATCHING', 'Find your footing. The first pack is near.');
}
function switchClass(id) {
  selected = classes.find(c => c.id === id) || classes[0];
  document.querySelectorAll('.class-card').forEach(b => b.classList.toggle('selected', b.dataset.class === id));
  document.querySelector('#hero-name').textContent = selected.name; document.querySelector('#portrait').textContent = selected.icon;
  document.querySelector('#portrait').style.color = selected.color; document.querySelector('#portrait').style.borderColor = selected.color + '99';
  document.querySelector('#skill-label').textContent = selected.skill.toUpperCase(); document.querySelector('#skill-glyph').textContent = selected.icon;
  if (gameStarted && !gameOver) { player = freshPlayer(); }
  else { player = freshPlayer(); }
  updateHud();
}
document.querySelectorAll('.class-card').forEach(b => b.addEventListener('click', () => switchClass(b.dataset.class)));

function updateHud() {
  if (!player) return;
  document.querySelector('#hp-fill').style.width = `${Math.max(0, player.hp / player.maxHp * 100)}%`;
  document.querySelector('#xp-fill').style.width = `${Math.min(100, xp / (level * 70) * 100)}%`;
  document.querySelector('#level').textContent = String(level).padStart(2, '0');
  document.querySelector('#shards').textContent = String(score).padStart(2, '0');
  document.querySelector('#wave-number').textContent = String(wave).padStart(2, '0'); document.querySelector('#hud-wave').textContent = String(wave).padStart(2, '0');
}
function toast(title, subtitle) { const el = document.querySelector('#toast'); el.innerHTML = `<b>${title}</b><span>${subtitle}</span>`; el.classList.remove('fade'); el.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.add('fade'), 2600); }
function tone(freq = 260, duration = .07, type = 'sine') {
  if (!soundOn) return;
  try { soundCtx ||= new (window.AudioContext || window.webkitAudioContext)(); const o = soundCtx.createOscillator(), g = soundCtx.createGain(); o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(.045, soundCtx.currentTime); g.gain.exponentialRampToValueAtTime(.001, soundCtx.currentTime + duration); o.connect(g); g.connect(soundCtx.destination); o.start(); o.stop(soundCtx.currentTime + duration); } catch {}
}
function spawnEnemy() {
  const edge = Math.floor(Math.random() * 4), pad = 32;
  const p = edge === 0 ? { x: rand(0, W), y: -pad } : edge === 1 ? { x: W + pad, y: rand(0, H) } : edge === 2 ? { x: rand(0, W), y: H + pad } : { x: -pad, y: rand(0, H) };
  const kind = Math.random() < .23 ? 'mossback' : Math.random() < .49 ? 'wisp' : 'muck';
  const scale = 1 + (wave - 1) * .15;
  const config = { muck: { r: 15, hp: 38, speed: 1.02, damage: 10, color: '#b1d47e', xp: 12 }, wisp: { r: 12, hp: 26, speed: 1.4, damage: 8, color: '#d391ce', xp: 15 }, mossback: { r: 22, hp: 105, speed: .6, damage: 18, color: '#c78c68', xp: 26 } }[kind];
  enemies.push({ ...p, ...config, kind, maxHp: config.hp * scale, hp: config.hp * scale, speed: config.speed + wave * .025, damage: config.damage + wave * .6, phase: rand(0, 6.28), hit: 0, attack: rand(.1, .9), xp: config.xp }); waveHadEnemies = true;
}
function burst(x, y, color, count = 10, power = 1) { for (let i = 0; i < count; i++) { const a = rand(0, Math.PI * 2), s = rand(.6, 3.3) * power; particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(.25, .65), max: .65, size: rand(2, 5), color }); } }
function textPop(x, y, text, color = '#f3e5be') { floating.push({ x, y, text, color, life: .75 }); }
function hurtEnemy(e, amount) { if (e.hp <= 0) return; e.hp -= amount; e.hit = .14; textPop(e.x, e.y - e.r, Math.round(amount), '#fff2d4'); burst(e.x, e.y, selected.color, 4, .7); tone(170, .05, 'triangle'); if (e.hp <= 0) { e.dead = true; score += e.kind === 'mossback' ? 3 : 1; xp += e.xp; burst(e.x, e.y, e.color, 14, 1.3); pickups.push({ x: e.x, y: e.y, type: Math.random() < .16 ? 'heart' : 'xp', life: 12, bob: rand(0, 6) }); if (xp >= level * 70) levelUp(); updateHud(); } }
function levelUp() {
  xp -= level * 70; level++; player.hp = Math.min(player.maxHp, player.hp + 24); player.damage += 3; player.power += .12; updateHud();
  isPaused = true; const upgrades = [ ['KEEN EDGE', 'Your strikes deal 20% more damage.', () => player.damage *= 1.2], ['QUICKSTEP', 'Move 12% faster through the wilds.', () => player.speed *= 1.12], ['WARMTH', 'Restore 35 health and gain 15 max health.', () => { player.maxHp += 15; player.hp = Math.min(player.maxHp, player.hp + 35); }]];
  document.querySelector('#upgrade-options').innerHTML = upgrades.map((u, i) => `<button class="upgrade-card" data-upgrade="${i}"><span class="upgrade-num">0${i + 1}</span><b>${u[0]}</b><small>${u[1]}</small><span class="upgrade-pick">CHOOSE <i>→</i></span></button>`).join('');
  document.querySelectorAll('.upgrade-card').forEach(b => b.addEventListener('click', () => { upgrades[+b.dataset.upgrade][2](); isPaused = false; document.querySelector('#level-modal').classList.add('hidden'); updateHud(); toast('LEVEL UP · ' + String(level).padStart(2, '0'), 'A new edge for the road ahead.'); }, { once: true }));
  document.querySelector('#level-modal').classList.remove('hidden'); tone(520, .23); setTimeout(() => tone(740, .3), 100);
}
function nearestEnemy() { let best = null, d = 9999; for (const e of enemies) if (!e.dead && dist(player, e) < d) { best = e; d = dist(player, e); } return best; }
function attack() {
  if (!gameStarted || isPaused || gameOver || attackTimer > 0) return;
  attackTimer = selected.id === 'shade' ? .29 : .39;
  const target = nearestEnemy(); let angle = player.facing;
  if (target && dist(player, target) < 260) angle = Math.atan2(target.y - player.y, target.x - player.x);
  player.facing = angle; tone(selected.id === 'arcanist' ? 390 : 230, .08, 'triangle');
  if (selected.id === 'arcanist') { projectiles.push({ x: player.x + Math.cos(angle) * 20, y: player.y + Math.sin(angle) * 20, vx: Math.cos(angle) * 7.4, vy: Math.sin(angle) * 7.4, r: 8, damage: player.damage, color: selected.color, life: 1.2, friendly: true }); }
  else { for (const e of enemies) { const d = dist(player, e), a = Math.atan2(e.y - player.y, e.x - player.x); let diff = Math.atan2(Math.sin(a - angle), Math.cos(a - angle)); const reach = selected.id === 'vanguard' ? 78 : 60; if (d < reach + e.r && Math.abs(diff) < (selected.id === 'vanguard' ? .95 : .68)) hurtEnemy(e, player.damage * player.power); } burst(player.x + Math.cos(angle) * 40, player.y + Math.sin(angle) * 40, selected.color, 5, .8); }
}
function skill() {
  if (!gameStarted || isPaused || gameOver || cooldown > 0) return;
  cooldown = 5.5; const col = selected.color; tone(520, .18); setTimeout(() => tone(730, .22), 80);
  if (selected.id === 'vanguard') { shake = 8; burst(player.x, player.y, col, 30, 2); for (const e of enemies) if (dist(player, e) < 128) { hurtEnemy(e, player.damage * 1.65); const a = Math.atan2(e.y - player.y, e.x - player.x); e.x += Math.cos(a) * 24; e.y += Math.sin(a) * 24; } }
  if (selected.id === 'shade') { const target = nearestEnemy(); let a = target ? Math.atan2(target.y - player.y, target.x - player.x) : player.facing; player.invuln = .55; player.x = clamp(player.x + Math.cos(a) * 105, 24, W - 24); player.y = clamp(player.y + Math.sin(a) * 105, 32, H - 24); player.facing = a; burst(player.x, player.y, col, 20, 1.5); for (const e of enemies) if (dist(player, e) < 56) hurtEnemy(e, player.damage * 1.8); }
  if (selected.id === 'arcanist') { burst(player.x, player.y, col, 36, 2.5); for (const e of enemies) if (dist(player, e) < 142) hurtEnemy(e, player.damage * 1.5); }
  if (selected.id === 'warden') { player.hp = Math.min(player.maxHp, player.hp + 32); textPop(player.x, player.y - 36, '+32', '#a7f0a1'); burst(player.x, player.y, col, 28, 1.5); for (const e of enemies) if (dist(player, e) < 100) { e.rooted = .95; hurtEnemy(e, player.damage * 1.3); } }
  updateHud();
}
function dodge() { if (!gameStarted || isPaused || gameOver || player.dodge > 0) return; const dx = (keys.d || keys.ArrowRight ? 1 : 0) - (keys.a || keys.ArrowLeft ? 1 : 0) + joystickInput.x; const dy = (keys.s || keys.ArrowDown ? 1 : 0) - (keys.w || keys.ArrowUp ? 1 : 0) + joystickInput.y; const m = Math.hypot(dx, dy) || 1; player.x = clamp(player.x + dx / m * 92, 22, W - 22); player.y = clamp(player.y + dy / m * 92, 28, H - 22); player.invuln = .6; player.dodge = 1.1; burst(player.x, player.y, selected.color, 12); }

function update(dt) {
  if (!gameStarted || isPaused || gameOver) return;
  if (!player) player = freshPlayer();
  const dx = (keys.d || keys.ArrowRight ? 1 : 0) - (keys.a || keys.ArrowLeft ? 1 : 0) + joystickInput.x;
  const dy = (keys.s || keys.ArrowDown ? 1 : 0) - (keys.w || keys.ArrowUp ? 1 : 0) + joystickInput.y;
  const mag = Math.hypot(dx, dy); if (mag > .08) { const nx = dx / Math.max(1, mag), ny = dy / Math.max(1, mag); player.x = clamp(player.x + nx * player.speed * 60 * dt, 22, W - 22); player.y = clamp(player.y + ny * player.speed * 60 * dt, 28, H - 22); player.facing = Math.atan2(ny, nx); player.trail.unshift({ x: player.x, y: player.y, life: .18 }); }
  player.trail.forEach(t => t.life -= dt); player.trail = player.trail.filter(t => t.life > 0); player.invuln = Math.max(0, player.invuln - dt); player.flash = Math.max(0, player.flash - dt); player.dodge = Math.max(0, (player.dodge || 0) - dt);
  if (attackHeld || keys[' ']) attackTimer -= dt; else attackTimer = Math.max(0, attackTimer - dt);
  if (attackHeld || keys[' ']) attack();
  cooldown = Math.max(0, cooldown - dt); document.querySelector('#skill-mask').style.height = `${cooldown / 5.5 * 100}%`; document.querySelector('#skill-btn').classList.toggle('ready', cooldown <= 0);
  spawnTimer -= dt; const maxEnemies = Math.min(9, 3 + wave);
  if (spawnTimer <= 0 && enemies.filter(e => !e.dead).length < maxEnemies) { spawnEnemy(); spawnTimer = Math.max(.45, 1.35 - wave * .06); }
  for (const e of enemies) {
    if (e.dead) continue; e.phase += dt * 3; e.hit = Math.max(0, e.hit - dt); e.attack -= dt; e.rooted = Math.max(0, (e.rooted || 0) - dt);
    const a = Math.atan2(player.y - e.y, player.x - e.x), d = dist(e, player); if (e.kind === 'wisp') { e.x += Math.cos(a) * e.speed * 60 * dt; e.y += Math.sin(a) * e.speed * 60 * dt + Math.sin(e.phase) * 15 * dt; } else if (!e.rooted && d > e.r + player.r + 5) { e.x += Math.cos(a) * e.speed * 60 * dt; e.y += Math.sin(a) * e.speed * 60 * dt; }
    if (d < e.r + player.r + 3 && e.attack <= 0) { if (!player.invuln) { player.hp -= e.damage; player.flash = .2; shake = 5; textPop(player.x, player.y - 24, `-${Math.round(e.damage)}`, '#ff9286'); tone(105, .12, 'sawtooth'); if (player.hp <= 0) endRun(); updateHud(); } e.attack = .85; }
  }
  for (const p of projectiles) { p.x += p.vx * 60 * dt; p.y += p.vy * 60 * dt; p.life -= dt; for (const e of enemies) if (!e.dead && dist(p, e) < p.r + e.r) { hurtEnemy(e, p.damage); p.life = 0; break; } }
  projectiles = projectiles.filter(p => p.life > 0);
  for (const p of pickups) { p.life -= dt; p.bob += dt * 3; if (dist(player, p) < 31) { p.got = true; if (p.type === 'heart') { player.hp = Math.min(player.maxHp, player.hp + 18); textPop(player.x, player.y - 28, '+18', '#abed9b'); updateHud(); } else { xp += 8; if (xp >= level * 70) levelUp(); updateHud(); } } }
  pickups = pickups.filter(p => p.life > 0 && !p.got);
  for (const p of particles) { p.x += p.vx * 60 * dt; p.y += p.vy * 60 * dt; p.vx *= .97; p.vy *= .97; p.life -= dt; }
  particles = particles.filter(p => p.life > 0); for (const f of floating) { f.y -= 30 * dt; f.life -= dt; } floating = floating.filter(f => f.life > 0);
  enemies = enemies.filter(e => !e.dead || Math.random() < .08);
  if (waveHadEnemies && enemies.filter(e => !e.dead).length === 0) { waveHadEnemies = false; wave += 1; spawnTimer = 1.4; waveBanner = 2.3; updateHud(); toast(`WAVE ${String(wave).padStart(2, '0')}`, 'The glen grows wilder with every step.'); }
  shake = Math.max(0, shake - 24 * dt); waveBanner = Math.max(0, waveBanner - dt);
}
function endRun() { gameOver = true; isPaused = false; document.querySelector('#final-wave').textContent = wave; document.querySelector('#ko-overlay').classList.remove('hidden'); }

function drawBackground(t) {
  const grad = ctx.createLinearGradient(0, 0, W, H); grad.addColorStop(0, '#253a35'); grad.addColorStop(.52, '#1d302c'); grad.addColorStop(1, '#263c34'); ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  // Soft shafts of light
  ctx.save(); ctx.globalAlpha = .07; for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#c8d89a' : '#5dd8bd'; ctx.beginPath(); ctx.moveTo(W * (i * .24 - .1), 0); ctx.lineTo(W * (i * .24 + .18), 0); ctx.lineTo(W * (i * .24 + .62), H); ctx.lineTo(W * (i * .24 + .22), H); ctx.fill(); } ctx.restore();
  // Path
  ctx.fillStyle = 'rgba(195,171,126,.10)'; ctx.beginPath(); ctx.ellipse(W * .54, H * .58, W * .30, H * .25, -.28, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(215,197,153,.09)'; ctx.lineWidth = 1; ctx.setLineDash([4, 9]); ctx.beginPath(); ctx.ellipse(W * .53, H * .55, W * .42, H * .35, -.28, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  // Scattered tufts / leaf marks
  for (let i = 0; i < 52; i++) { const x = ((i * 173.1 + Math.sin(i * 7) * 33) % W), y = ((i * 97.7 + Math.cos(i * 4) * 21) % H); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(i * 3.4) * .6); ctx.strokeStyle = i % 3 ? 'rgba(126,174,130,.30)' : 'rgba(211,188,136,.24)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 5); ctx.quadraticCurveTo(-4, -2, -2, -7); ctx.moveTo(1, 5); ctx.quadraticCurveTo(7, 0, 6, -5); ctx.stroke(); ctx.restore(); }
  // Blurred distant trunks
  ctx.save(); ctx.globalAlpha = .35; for (let i = 0; i < 9; i++) { let x = i * W / 8 + Math.sin(i * 9) * 20; ctx.fillStyle = i % 2 ? '#142720' : '#182a25'; ctx.beginPath(); ctx.ellipse(x, 3, 17 + i % 3 * 5, 38 + i % 4 * 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 7, 4); ctx.lineTo(x - 4, H * .26); ctx.lineTo(x + 4, H * .26); ctx.lineTo(x + 6, 4); ctx.fill(); } ctx.restore();
  // Ambient spores
  for (let i = 0; i < 18; i++) { const x = (i * 89 + Math.sin(t * .5 + i) * 14) % W, y = (i * 53 + t * (7 + i % 3)) % H; ctx.fillStyle = `rgba(224,224,151,${.12 + Math.sin(t + i) * .06})`; ctx.beginPath(); ctx.arc(x, y, i % 4 === 0 ? 2 : 1, 0, Math.PI * 2); ctx.fill(); }
}
function drawHero(t) {
  if (!player) return;
  for (const tr of player.trail) { ctx.globalAlpha = tr.life * .23; ctx.fillStyle = selected.color; ctx.beginPath(); ctx.ellipse(tr.x, tr.y + 7, 12, 7, 0, 0, Math.PI * 2); ctx.fill(); } ctx.globalAlpha = 1;
  const bob = Math.sin(t * 8) * 1.8; ctx.save(); ctx.translate(player.x, player.y + bob); if (player.invuln > 0 && Math.floor(t * 18) % 2) ctx.globalAlpha = .55;
  ctx.fillStyle = 'rgba(5,12,12,.36)'; ctx.beginPath(); ctx.ellipse(0, 16, 23, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.rotate(player.facing + Math.PI / 2);
  // cloak silhouette
  ctx.fillStyle = '#182c2b'; ctx.beginPath(); ctx.moveTo(-14, -5); ctx.quadraticCurveTo(-26, 10, -22, 24); ctx.quadraticCurveTo(0, 32, 22, 24); ctx.quadraticCurveTo(26, 8, 14, -5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = selected.id === 'vanguard' ? '#c98250' : selected.id === 'shade' ? '#765396' : selected.id === 'warden' ? '#628f69' : '#447e96'; ctx.beginPath(); ctx.ellipse(0, 8, 16, 20, 0, 0, Math.PI * 2); ctx.fill();
  // scarf / shoulder guards
  ctx.fillStyle = selected.id === 'vanguard' ? '#e3b16f' : selected.color; ctx.beginPath(); ctx.moveTo(-14, -4); ctx.quadraticCurveTo(0, 3, 14, -4); ctx.lineTo(10, 2); ctx.quadraticCurveTo(0, 7, -10, 2); ctx.fill();
  // head
  ctx.fillStyle = '#72b7ae'; ctx.beginPath(); ctx.ellipse(0, -10, 15, 14, 0, 0, Math.PI * 2); ctx.fill();
  // class helmet / hood / ears
  if (selected.id === 'vanguard') { ctx.fillStyle = '#d9d5ba'; ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(-8, -27); ctx.lineTo(0, -18); ctx.lineTo(9, -27); ctx.lineTo(15, -11); ctx.lineTo(8, -7); ctx.lineTo(-8, -7); ctx.fill(); ctx.fillStyle = '#253b3a'; ctx.fillRect(-9, -12, 18, 4); }
  else if (selected.id === 'shade') { ctx.fillStyle = '#322840'; ctx.beginPath(); ctx.moveTo(-17, -8); ctx.quadraticCurveTo(-10, -34, 5, -26); ctx.quadraticCurveTo(18, -24, 18, -7); ctx.lineTo(8, -12); ctx.lineTo(-8, -12); ctx.fill(); ctx.fillStyle = '#f0c574'; ctx.fillRect(-8, -13, 16, 3); }
  else if (selected.id === 'arcanist') { ctx.fillStyle = '#344b63'; ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(-4, -35); ctx.lineTo(4, -21); ctx.lineTo(18, -16); ctx.lineTo(14, -6); ctx.lineTo(-14, -6); ctx.fill(); ctx.fillStyle = '#e8c773'; ctx.beginPath(); ctx.arc(-4, -23, 2, 0, Math.PI * 2); ctx.fill(); }
  else { ctx.fillStyle = '#41634d'; ctx.beginPath(); ctx.moveTo(-18, -13); ctx.quadraticCurveTo(-21, -28, -7, -29); ctx.quadraticCurveTo(2, -38, 18, -24); ctx.lineTo(14, -7); ctx.lineTo(-13, -7); ctx.fill(); ctx.fillStyle = '#b9d98a'; ctx.beginPath(); ctx.ellipse(0, -11, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  // face / eyes
  ctx.fillStyle = '#f5d794'; ctx.beginPath(); ctx.ellipse(-6, -10, 2.4, 3.5, 0, 0, Math.PI * 2); ctx.ellipse(6, -10, 2.4, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#263b3a'; ctx.beginPath(); ctx.arc(-6, -10, 1, 0, Math.PI * 2); ctx.arc(6, -10, 1, 0, Math.PI * 2); ctx.fill();
  // weapon
  ctx.rotate(-Math.PI / 2); ctx.translate(0, 3); if (selected.id === 'arcanist') { ctx.fillStyle = '#b58954'; ctx.fillRect(-20, 15, 3, 25); ctx.fillStyle = selected.color; ctx.shadowColor = selected.color; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(-18, 13, 5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; } else { ctx.fillStyle = selected.id === 'warden' ? '#70523b' : '#bbc6c4'; ctx.beginPath(); ctx.moveTo(18, 4); ctx.lineTo(32, 7); ctx.lineTo(20, 10); ctx.fill(); ctx.strokeStyle = '#725742'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, 7); ctx.lineTo(29, 7); ctx.stroke(); }
  ctx.restore();
}
function drawEnemy(e, t) {
  const bob = Math.sin(t * 5 + e.phase) * 2.2, s = e.kind === 'mossback' ? 1.24 : e.kind === 'wisp' ? .84 : 1; ctx.save(); ctx.translate(e.x, e.y + bob); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(5,10,8,.32)'; ctx.beginPath(); ctx.ellipse(0, 13, e.r * 1.18, e.r * .55, 0, 0, Math.PI * 2); ctx.fill();
  if (e.hit > 0) ctx.globalAlpha = .55 + (Math.sin(t * 45) + 1) * .2;
  if (e.kind === 'muck') {
    ctx.fillStyle = '#83b96f'; ctx.beginPath(); ctx.moveTo(-e.r, 5); ctx.quadraticCurveTo(-e.r - 2, -13, -4, -15); ctx.quadraticCurveTo(12, -20, e.r, 2); ctx.quadraticCurveTo(e.r + 4, 15, 0, 15); ctx.quadraticCurveTo(-e.r, 16, -e.r, 5); ctx.fill(); ctx.fillStyle = '#b4d683'; ctx.beginPath(); ctx.ellipse(-4, -7, 4, 5, -.2, 0, Math.PI * 2); ctx.ellipse(7, -6, 3.4, 4.5, .2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#344638'; ctx.fillRect(-4, -6, 2, 3); ctx.fillRect(8, -5, 2, 3); ctx.fillStyle = '#5b875c'; ctx.beginPath(); ctx.arc(1, 3, 3, 0, Math.PI * 2); ctx.fill();
  } else if (e.kind === 'wisp') {
    ctx.shadowColor = '#d391ce'; ctx.shadowBlur = 13; ctx.fillStyle = '#a76cae'; ctx.beginPath(); ctx.arc(0, -1, 12, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#f3bf87'; ctx.beginPath(); ctx.ellipse(-4, -3, 2.3, 3, 0, 0, Math.PI * 2); ctx.ellipse(4, -3, 2.3, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#493c55'; ctx.beginPath(); ctx.arc(-4, -2, 1, 0, Math.PI * 2); ctx.arc(4, -2, 1, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#c891d0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, 10); ctx.quadraticCurveTo(0, 17, 5, 10); ctx.stroke();
  } else {
    ctx.fillStyle = '#976b54'; ctx.beginPath(); ctx.ellipse(0, -1, 21, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c39a6d'; ctx.beginPath(); ctx.ellipse(0, 5, 12, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#775448'; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 10 - 4, -12); ctx.lineTo(i * 10, -23); ctx.lineTo(i * 10 + 6, -11); ctx.fill(); } ctx.fillStyle = '#f3d59a'; ctx.beginPath(); ctx.arc(-7, -4, 2.8, 0, Math.PI * 2); ctx.arc(7, -4, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#362e2a'; ctx.beginPath(); ctx.arc(-7, -4, 1.2, 0, Math.PI * 2); ctx.arc(7, -4, 1.2, 0, Math.PI * 2); ctx.fill();
  }
  if (e.hp < e.maxHp) { ctx.fillStyle = 'rgba(8,17,15,.7)'; ctx.fillRect(-15, -e.r - 14, 30, 3); ctx.fillStyle = '#ee9480'; ctx.fillRect(-15, -e.r - 14, 30 * Math.max(0, e.hp / e.maxHp), 3); }
  ctx.restore();
}
function draw(t) {
  if (!W || !H) return;
  ctx.save(); if (shake > 0) ctx.translate(rand(-shake, shake), rand(-shake, shake)); drawBackground(t);
  // cozy clearings and rocks
  for (let i = 0; i < 6; i++) { const x = (i * 191 + 78) % W, y = (i * 137 + 105) % H; ctx.fillStyle = i % 2 ? 'rgba(23,46,37,.65)' : 'rgba(44,64,49,.72)'; ctx.beginPath(); ctx.ellipse(x, y, 17 + i % 3 * 6, 11 + i % 2 * 5, .3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(115,152,101,.35)'; ctx.beginPath(); ctx.ellipse(x - 5, y - 3, 5, 2, -.3, 0, Math.PI * 2); ctx.fill(); }
  pickups.forEach(p => { ctx.save(); ctx.translate(p.x, p.y + Math.sin(p.bob) * 3); ctx.shadowBlur = 12; ctx.shadowColor = p.type === 'heart' ? '#f28a88' : '#e8d985'; ctx.fillStyle = p.type === 'heart' ? '#ee9280' : '#e5d786'; ctx.beginPath(); if (p.type === 'heart') { ctx.moveTo(0, 5); ctx.bezierCurveTo(-15, -3, -7, -11, 0, -5); ctx.bezierCurveTo(7, -11, 15, -3, 0, 5); } else { ctx.arc(0, 0, 5, 0, Math.PI * 2); } ctx.fill(); ctx.restore(); });
  for (const e of enemies) if (!e.dead) drawEnemy(e, t);
  for (const p of projectiles) { ctx.save(); ctx.shadowBlur = 18; ctx.shadowColor = p.color; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  for (const p of particles) { ctx.globalAlpha = Math.max(0, p.life / p.max); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * Math.max(.35, p.life / p.max), 0, Math.PI * 2); ctx.fill(); } ctx.globalAlpha = 1;
  if (player) drawHero(t);
  for (const f of floating) { ctx.globalAlpha = Math.min(1, f.life * 1.5); ctx.fillStyle = f.color; ctx.font = '700 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText(f.text, f.x, f.y); } ctx.globalAlpha = 1;
  if (waveBanner > 0 && gameStarted && !isPaused) { ctx.globalAlpha = Math.min(1, waveBanner * 1.8); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(245,233,205,.95)'; ctx.font = '700 11px system-ui'; ctx.letterSpacing = '3px'; ctx.fillText(`WAVE ${String(wave).padStart(2, '0')}`, W / 2, H * .31); ctx.font = '500 10px system-ui'; ctx.letterSpacing = '1px'; ctx.fillStyle = 'rgba(230,224,202,.66)'; ctx.fillText(wave === 1 ? 'THE GLEN STIRS' : 'A NEW PACK APPROACHES', W / 2, H * .31 + 20); ctx.globalAlpha = 1; }
  ctx.restore();
}
function loop(now) { const dt = Math.min(.035, (now - lastTime) / 1000 || 0); lastTime = now; update(dt); draw(now / 1000); requestAnimationFrame(loop); }
requestAnimationFrame(loop);

window.addEventListener('keydown', e => { const k = e.key === ' ' ? ' ' : e.key.toLowerCase(); if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault(); keys[k] = true; if (k === 'q') skill(); if (k === 'shift') dodge(); if (k === 'escape' || k === 'p') togglePause(); if (!gameStarted && [' ', 'enter'].includes(k)) startRun(); });
window.addEventListener('keyup', e => { keys[e.key === ' ' ? ' ' : e.key.toLowerCase()] = false; });
function togglePause() { if (!gameStarted || gameOver || document.querySelector('#level-modal').classList.contains('hidden') === false) return; isPaused = !isPaused; document.querySelector('#pause-overlay').classList.toggle('hidden', !isPaused); }
document.querySelector('#start-btn').addEventListener('click', startRun);
document.querySelector('#pause-btn').addEventListener('click', togglePause); document.querySelector('#resume').addEventListener('click', togglePause);
document.querySelector('#restart').addEventListener('click', startRun); document.querySelector('#retry').addEventListener('click', startRun);
document.querySelector('.sound-toggle').addEventListener('click', e => { soundOn = !soundOn; e.currentTarget.classList.toggle('muted', !soundOn); e.currentTarget.textContent = soundOn ? '♫' : '♪'; if (soundOn) tone(540, .13); });

const attackBtn = document.querySelector('#attack-btn'); attackBtn.addEventListener('pointerdown', e => { e.preventDefault(); attackHeld = true; attackBtn.setPointerCapture(e.pointerId); attack(); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => attackBtn.addEventListener(ev, () => attackHeld = false));
document.querySelector('#skill-btn').addEventListener('pointerdown', e => { e.preventDefault(); skill(); });
let joyActive = false; const joy = document.querySelector('#joystick'), knob = document.querySelector('#joy-knob');
function setJoy(e) { const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, max = r.width * .31; let x = e.clientX - cx, y = e.clientY - cy, m = Math.hypot(x, y); if (m > max) { x = x / m * max; y = y / m * max; } joystickInput = { x: x / max, y: y / max }; knob.style.transform = `translate(${x}px, ${y}px)`; }
joy.addEventListener('pointerdown', e => { e.preventDefault(); joyActive = true; joy.setPointerCapture(e.pointerId); setJoy(e); }); joy.addEventListener('pointermove', e => { if (joyActive) setJoy(e); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => joy.addEventListener(ev, () => { joyActive = false; joystickInput = { x: 0, y: 0 }; knob.style.transform = 'translate(0,0)'; }));

switchClass('vanguard'); resize();
