<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Rooftop Rumble</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; }
  body {
    background-color: #161830;
    color: #fff;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    overflow: hidden;
  }
  #wrapper { display: flex; align-items: center; gap: 16px; max-width: 98vw; max-height: 96vh; }
  .side-panel {
    width: 190px; background: #23264c; border-left: 4px solid #f59e0b;
    padding: 16px 14px; border-radius: 4px; box-shadow: 0 8px 25px rgba(0,0,0,0.4);
    display: none; flex-direction: column; gap: 8px; font-size: 13px;
  }
  .side-panel.right { border-left: none; border-right: 4px solid #ef4444; }
  .side-title { font-weight: 800; font-size: 15px; color: #fff; margin-bottom: 6px; }
  .key-row { display: flex; justify-content: space-between; color: #cbd5e1; }
  .key-val { font-weight: 800; color: #fff; }
  .side-tip { margin-top: 10px; font-size: 11.5px; color: #94a3b8; line-height: 1.4; border-top: 1px solid #363b6e; padding-top: 8px; }
  canvas { background: #1b1d36; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.55); max-width: 100%; max-height: 92vh; cursor: pointer; }
</style>
</head>
<body>

<div id="wrapper">
  <div id="p1Panel" class="side-panel">
    <div id="p1PanelTitle" class="side-title">P1 Hulk</div>
    <div id="p1KeyList"></div>
    <div id="p1Tip" class="side-tip">Gamma Smash needs full energy. Tab hides this.</div>
  </div>
  <canvas id="c" width="1120" height="650"></canvas>
  <div id="p2Panel" class="side-panel right">
    <div id="p2PanelTitle" class="side-title">P2 Spider-Man</div>
    <div id="p2KeyList"></div>
    <div id="p2Tip" class="side-tip">Ultimate needs full energy. Tab hides this.</div>
  </div>
</div>

<script>
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const p1Panel = document.getElementById('p1Panel');
const p2Panel = document.getElementById('p2Panel');

let actx = null;
function sfx(type) {
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const o = actx.createOscillator(), g = actx.createGain();
    o.connect(g); g.connect(actx.destination);
    const t = actx.currentTime;
    if (type === 'punch') { o.type = 'triangle'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12); g.gain.setValueAtTime(0.28, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.12); o.start(t); o.stop(t + 0.12); }
    else if (type === 'laser') { o.type = 'sawtooth'; o.frequency.setValueAtTime(750, t); o.frequency.exponentialRampToValueAtTime(150, t + 0.18); g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.18); o.start(t); o.stop(t + 0.18); }
    else if (type === 'ult') { o.type = 'sawtooth'; o.frequency.setValueAtTime(200, t); o.frequency.exponentialRampToValueAtTime(920, t + 0.35); g.gain.setValueAtTime(0.32, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.35); o.start(t); o.stop(t + 0.35); }
    else if (type === 'ko') { o.type = 'sawtooth'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(32, t + 0.65); g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.65); o.start(t); o.stop(t + 0.65); }
    else { o.type = 'sine'; o.frequency.setValueAtTime(520, t); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.06); o.start(t); o.stop(t + 0.06); }
  } catch (e) {}
}

const HEROES = [
  { id:'ironman', name:'Iron Man', p:'#d32f2f', s:'#fbc02d', g:'#38bdf8', hp:1000, spd:6.2, jmp:-15.5, dmg:55, w:50, h:94, ult:'Unibeam' },
  { id:'cap', name:'Captain America', p:'#1d4ed8', s:'#dc2626', g:'#ffffff', hp:1100, spd:6.0, jmp:-15, dmg:65, w:52, h:96, ult:'Shield Rush' },
  { id:'thor', name:'Thor', p:'#334155', s:'#b91c1c', g:'#38bdf8', hp:1250, spd:5.2, jmp:-14.5, dmg:80, w:56, h:102, ult:'Thunderstrike' },
  { id:'hulk', name:'Hulk', p:'#22c55e', s:'#7e22ce', g:'#a3e635', hp:1500, spd:4.4, jmp:-14, dmg:105, w:78, h:124, ult:'Gamma Smash' },
  { id:'widow', name:'Black Widow', p:'#1e293b', s:'#ef4444', g:'#38bdf8', hp:900, spd:7.6, jmp:-16.5, dmg:48, w:46, h:90, ult:'Widow Barrage' },
  { id:'hawkeye', name:'Hawkeye', p:'#581c87', s:'#1e293b', g:'#f87171', hp:950, spd:6.1, jmp:-15, dmg:45, w:50, h:94, ult:'Arrow Rain' },
  { id:'spiderman', name:'Spider-Man', p:'#ef4444', s:'#2563eb', g:'#ffffff', hp:950, spd:7.8, jmp:-17.5, dmg:52, w:46, h:90, ult:'Web Combo' },
  { id:'vision', name:'Vision', p:'#0d9488', s:'#dc2626', g:'#facc15', hp:1050, spd:6.3, jmp:-16, dmg:60, w:50, h:96, ult:'Solar Beam' }
];

let state = 'MENU', mode = '1P', diff = 'MEDIUM', dummyMode = 'STAND';
let menuIdx = 0, diffIdx = 1, p1Sel = 3, p2Sel = 6;
let p1Lock = false, p2Lock = false;
let lockCooldown = 0;
let showHUD = true, winMsg = '', koTimer = 0;
let projs = [], bolts = [], texts = [], shake = 0;

// --- MOUSE CLICK SUPPORT ---
canvas.addEventListener('click', e => {
  const rect = canvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
  const my = (e.clientY - rect.top) * (canvas.height / rect.height);

  if (state === 'MENU') {
    for (let idx = 0; idx < 3; idx++) {
      const by = 260 + idx * 54;
      if (mx >= canvas.width / 2 - 90 && mx <= canvas.width / 2 + 90 && my >= by && my <= by + 42) {
        menuIdx = idx; sfx('laser'); p1Lock = p2Lock = false; lockCooldown = 25;
        if (idx === 0) { mode = '1P'; state = 'DIFF'; }
        else if (idx === 1) { mode = '2P'; state = 'SELECT'; }
        else { mode = 'TRAINING'; state = 'SELECT'; }
      }
    }
  } else if (state === 'DIFF') {
    const diffs = ['EASY', 'MEDIUM', 'HARD'];
    for (let idx = 0; idx < 3; idx++) {
      const by = 270 + idx * 54;
      if (mx >= canvas.width / 2 - 90 && mx <= canvas.width / 2 + 90 && my >= by && my <= by + 42) {
        diffIdx = idx; diff = diffs[idx]; sfx('laser'); lockCooldown = 25; state = 'SELECT';
      }
    }
  } else if (state === 'SELECT') {
    HEROES.forEach((h, idx) => {
      const bx = 185 + (idx % 4) * 195, by = 105 + Math.floor(idx / 4) * 175;
      if (mx >= bx && mx <= bx + 175 && my >= by && my <= by + 150) {
        if (!p1Lock) {
          p1Sel = idx; p1Lock = true; lockCooldown = 25; sfx('laser');
        } else if (!p2Lock) {
          p2Sel = idx; p2Lock = true; sfx('laser');
          startMatch();
        }
      }
    });
  }
});

// --- KEYBOARD & PLAYSTATION/XBOX CONTROLLER WITH STUCK-BUTTON FILTER ---
const keys = {}, pKeys = {};
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'Tab') { e.preventDefault(); showHUD = !showHUD; }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

let prevBtns = [{}, {}];
let padInitialized = [false, false];
let ignoredGhostButtons = [{}, {}];

function getPad(idx) {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  const p = pads[idx];
  if (!p) {
    padInitialized[idx] = false;
    return { on: false };
  }

  if (!padInitialized[idx]) {
    ignoredGhostButtons[idx] = {};
    for (let i = 0; i < p.buttons.length; i++) {
      if (p.buttons[i] && p.buttons[i].pressed) ignoredGhostButtons[idx][i] = true;
      prevBtns[idx][i] = true;
    }
    padInitialized[idx] = true;
    return { on: true };
  }

  const b = i => {
    if (!p.buttons[i]) return false;
    const isPressed = p.buttons[i].pressed;
    if (!isPressed && ignoredGhostButtons[idx][i]) delete ignoredGhostButtons[idx][i];
    if (ignoredGhostButtons[idx][i]) return false;
    return isPressed;
  };
  const jp = i => b(i) && !prevBtns[idx][i];

  const ax = Math.abs(p.axes[0] || 0) > 0.55 ? p.axes[0] : 0;
  const ay = Math.abs(p.axes[1] || 0) > 0.55 ? p.axes[1] : 0;

  const res = {
    on: true,
    l: b(14) || ax < -0.55,
    r: b(15) || ax > 0.55,
    u: b(12) || ay < -0.55,
    d: b(13) || ay > 0.55,
    jJ: jp(0),
    sJ: jp(1),
    mJ: jp(2),
    uJ: jp(3) || jp(7),
    dJ: jp(5) || jp(4),
    blk: b(6),
    esc: jp(9),
    hud: jp(8),
    lJ: (b(14) || ax < -0.55) && !prevBtns[idx].l,
    rJ: (b(15) || ax > 0.55) && !prevBtns[idx].r,
    uJ2: (b(12) || ay < -0.55) && !prevBtns[idx].u,
    dJ2: (b(13) || ay > 0.55) && !prevBtns[idx].d
  };

  for (let i = 0; i < p.buttons.length; i++) prevBtns[idx][i] = b(i);
  prevBtns[idx].l = res.l; prevBtns[idx].r = res.r; prevBtns[idx].u = res.u; prevBtns[idx].d = res.d;
  return res;
}

function getInput(num) {
  const pad = getPad(num - 1);
  const kJ = c => keys[c] && !pKeys[c];
  if (num === 1) return {
    pad: pad.on,
    l: keys['KeyA'] || (mode !== '2P' && keys['ArrowLeft']) || pad.l,
    r: keys['KeyD'] || (mode !== '2P' && keys['ArrowRight']) || pad.r,
    jJ: kJ('KeyW') || kJ('Space') || (mode !== '2P' && kJ('ArrowUp')) || pad.jJ,
    menuConfirm: kJ('Enter') || kJ('Space') || pad.jJ,
    mJ: kJ('KeyF') || pad.mJ,
    sJ: kJ('KeyG') || pad.sJ,
    uJ: kJ('KeyH') || pad.uJ,
    dJ: kJ('ShiftLeft') || pad.dJ,
    blk: keys['KeyQ'] || pad.blk,
    lJ: kJ('KeyA') || kJ('ArrowLeft') || pad.lJ,
    rJ: kJ('KeyD') || kJ('ArrowRight') || pad.rJ,
    uJ2: kJ('KeyW') || kJ('ArrowUp') || pad.uJ2,
    dJ2: kJ('KeyS') || kJ('ArrowDown') || pad.dJ2,
    esc: kJ('Escape') || pad.esc,
    hud: pad.hud
  };
  return {
    pad: pad.on,
    l: keys['ArrowLeft'] || pad.l, r: keys['ArrowRight'] || pad.r,
    jJ: kJ('ArrowUp') || pad.jJ,
    menuConfirm: kJ('KeyK') || pad.jJ,
    mJ: kJ('KeyK') || pad.mJ,
    sJ: kJ('KeyL') || pad.sJ,
    uJ: kJ('Semicolon') || pad.uJ,
    dJ: kJ('Enter') || pad.dJ,
    blk: keys['KeyM'] || pad.blk,
    lJ: kJ('ArrowLeft') || pad.lJ, rJ: kJ('ArrowRight') || pad.rJ,
    uJ2: kJ('ArrowUp') || pad.uJ2, dJ2: kJ('ArrowDown') || pad.dJ2,
    esc: pad.esc, hud: pad.hud
  };
}

function updateSidePanels(i1, i2) {
  if ((state !== 'FIGHT' && state !== 'KO_ANIM') || !showHUD) {
    p1Panel.style.display = 'none'; p2Panel.style.display = 'none'; return;
  }
  p1Panel.style.display = 'flex';
  document.getElementById('p1PanelTitle').textContent = `P1 ${f1.h.name}`;
  document.getElementById('p1Tip').textContent = `${f1.h.ult} needs full energy. Tab hides this.`;
  const p1Rows = i1.pad ? [['Move','Stick / D-Pad'],['Jump','X / A'],['Melee combo','Square / X'],['Special','Circle / B'],['Ultimate','Triangle / Y / R2'],['Block','L2 / LT'],['Dash','R1 / RB'],['Pause','Start']]
    : [['Move','A D'],['Jump','W'],['Melee combo','F'],['Special','G'],['Ultimate','H'],['Block','Q'],['Dash','L-Shift'],['Pause','Esc']];
  document.getElementById('p1KeyList').innerHTML = p1Rows.map(r => `<div class="key-row"><span>${r[0]}</span><span class="key-val">${r[1]}</span></div>`).join('');

  if (mode === '2P') {
    p2Panel.style.display = 'flex';
    document.getElementById('p2PanelTitle').textContent = `P2 ${f2.h.name}`;
    document.getElementById('p2Tip').textContent = `${f2.h.ult} needs full energy. Tab hides this.`;
    const p2Rows = i2.pad ? [['Move','Stick / D-Pad'],['Jump','X / A'],['Melee combo','Square / X'],['Special','Circle / B'],['Ultimate','Triangle / Y / R2'],['Block','L2 / LT'],['Dash','R1 / RB'],['Pause','Start']]
      : [['Move','Left / Right'],['Jump','Up Arrow'],['Melee combo','K'],['Special','L'],['Ultimate',';'],['Block','M'],['Dash','Enter'],['Pause','Esc']];
    document.getElementById('p2KeyList').innerHTML = p2Rows.map(r => `<div class="key-row"><span>${r[0]}</span><span class="key-val">${r[1]}</span></div>`).join('');
  } else { p2Panel.style.display = 'none'; }
}

const GY = 515;
class Fighter {
  constructor(hero, x, ai) {
    this.h = hero; this.x = x; this.y = GY - hero.h;
    this.vx = 0; this.vy = 0; this.dir = 1; this.ai = ai;
    this.hp = hero.hp; this.maxHp = hero.hp;
    this.eng = mode === 'TRAINING' ? 100 : 0; this.ground = true;
    this.jumps = (hero.id === 'widow' || hero.id === 'spiderman') ? 2 : 1;
    this.blk = false; this.inv = 0; this.stun = 0; this.slow = 0;
    this.dashCd = 0; this.atkT = 0; this.specCd = 0; this.ultT = 0;
    this.hitDone = false; this.combo = 0; this.comboDmg = 0; this.comboT = 0;
    this.isKO = false; this.koAngle = 0; this.koFallDir = 1;
  }
  triggerKO(fromDir) {
    if (this.isKO) return;
    this.isKO = true; this.blk = false; this.ultT = 0; this.atkT = 0;
    this.koFallDir = fromDir || -this.dir; this.vx = this.koFallDir * 11; this.vy = -10.5; this.ground = false;
  }
  updateKO() {
    this.x += this.vx; this.y += this.vy;
    if (!this.ground) this.vy += 0.65;
    const targetAngle = this.koFallDir * (Math.PI / 2);
    if (Math.abs(this.koAngle) < Math.abs(targetAngle)) {
      this.koAngle += this.koFallDir * 0.085;
      if (Math.abs(this.koAngle) > Math.abs(targetAngle)) this.koAngle = targetAngle;
    }
    if (this.y + this.h.h >= GY) { this.y = GY - this.h.h; this.vy = 0; this.ground = true; this.vx *= 0.72; }
    if (this.x < 55) { this.x = 55; this.vx = 0; }
    if (this.x + this.h.w > canvas.width - 55) { this.x = canvas.width - 55 - this.h.w; this.vx = 0; }
  }
  update(opp, inp) {
    if (this.isKO) { this.updateKO(); return; }
    if (mode === 'TRAINING') { this.eng = 100; if (this.hp < this.maxHp && this.stun <= 0 && this.comboT <= 0) this.hp = Math.min(this.maxHp, this.hp + 15); }
    if (this.inv > 0) this.inv--; if (this.stun > 0) this.stun--; if (this.slow > 0) this.slow--;
    if (this.dashCd > 0) this.dashCd--; if (this.specCd > 0) this.specCd--;
    if (this.comboT > 0 && --this.comboT === 0) { this.combo = 0; this.comboDmg = 0; }
    if (this.ultT > 0) { this.ultT--; this.doUlt(opp); }
    if (this.atkT > 0 && --this.atkT === 0) this.hitDone = false;

    const myCenter = this.x + this.h.w / 2, oppCenter = opp.x + opp.h.w / 2;
    if (this.ultT <= 0) this.dir = oppCenter >= myCenter ? 1 : -1;

    let c = this.ai ? this.getAI(opp) : inp;
    if (this.stun <= 0 && this.ultT <= 0) {
      this.blk = c.blk && this.ground && this.atkT <= 0;
      const spd = this.h.spd * (this.slow > 0 ? 0.5 : 1);
      if (!this.blk) { if (c.l) this.vx = -spd; else if (c.r) this.vx = spd; else this.vx *= 0.76; }
      else this.vx *= 0.5;

      if (c.jJ && this.jumps > 0 && !this.blk) { this.vy = this.h.jmp; this.ground = false; this.jumps--; }
      if (c.dJ && this.dashCd <= 0 && !this.blk) {
        const dashDir = c.l ? -1 : c.r ? 1 : this.dir;
        this.vx = dashDir * 18; this.inv = this.h.id === 'vision' ? 24 : 14; this.dashCd = 42; sfx('laser');
      }
      if (c.mJ && this.atkT <= 0 && !this.blk) { this.atkT = 15; this.hitDone = false; this.vx = this.dir * 5; sfx('punch'); }
      if (c.sJ && this.specCd <= 0 && !this.blk) this.useSpec(opp);
      if (c.uJ && this.eng >= 100 && !this.blk) this.useUlt(opp);
    } else { this.blk = false; this.vx *= 0.85; }

    this.x += this.vx; this.y += this.vy;
    if (!this.ground) this.vy += 0.72;
    if (this.y + this.h.h >= GY) { this.y = GY - this.h.h; this.vy = 0; this.ground = true; this.jumps = (this.h.id === 'widow' || this.h.id === 'spiderman') ? 2 : 1; }
    if (this.x < 45) this.x = 45;
    if (this.x + this.h.w > canvas.width - 45) this.x = canvas.width - 45 - this.h.w;

    if (this.atkT > 4 && !this.hitDone) {
      const reach = this.h.id === 'hulk' ? 78 : 64;
      const hx = this.dir === 1 ? this.x + this.h.w : this.x - reach;
      if (hit({ x: hx, y: this.y + 15, w: reach, h: this.h.h - 20 }, opp.box())) {
        this.hitDone = true; opp.hurt(this.h.dmg, this.dir * 9, -3, this);
      }
    }
  }
  useSpec(opp) {
    this.specCd = 52; sfx('laser');
    const cx = this.x + this.h.w / 2 + this.dir * 26, cy = this.y + this.h.h * 0.42;
    const dx = (opp.x + opp.h.w / 2) - cx, dy = (opp.y + opp.h.h * 0.45) - cy;
    const dist = Math.hypot(dx, dy) || 1, speed = 16;
    const vx = this.h.id === 'hulk' ? this.dir * 12 : (dx / dist) * speed;
    const vy = this.h.id === 'hulk' || this.h.id === 'cap' || this.h.id === 'thor' ? 0 : (dy / dist) * speed * 0.45;
    const ret = (this.h.id === 'cap' || this.h.id === 'thor') ? 0 : undefined;
    projs.push({ own: this, id: this.h.id, x: cx, y: this.h.id === 'hulk' ? GY - 34 : cy, vx, vy, w: 32, h: 16, dmg: 70, c: this.h.g, t: ret });
  }
  useUlt(opp) {
    this.eng = 0; this.inv = 42; sfx('ult'); shake = 14;
    texts.push({ x: this.x + this.h.w / 2, y: this.y - 20, txt: this.h.ult + '!', c: this.h.g, l: 45 });
    if (this.h.id === 'thor') { for (let i = 0; i < 4; i++) bolts.push({ own: this, x: opp.x + opp.h.w / 2 + (i - 1.5) * 85, t: 24, dmg: 85, hit: false }); }
    else if (this.h.id === 'hawkeye') { for (let i = 0; i < 7; i++) projs.push({ own: this, id: 'arrow', x: opp.x - 110 + i * 42, y: -40 - i * 28, vx: 0, vy: 17, w: 10, h: 35, dmg: 45, c: '#f87171' }); }
    else { this.ultT = 32; }
  }
  doUlt(opp) {
    if (this.h.id === 'ironman' || this.h.id === 'vision') {
      const box = { x: this.dir === 1 ? this.x + this.h.w : 0, y: this.y + 24, w: this.dir === 1 ? canvas.width - this.x : this.x, h: 32 };
      if (this.ultT % 6 === 0 && hit(box, opp.box())) opp.hurt(55, this.dir * 6, -1, this);
    } else {
      this.vx = this.dir * 16;
      if (this.ultT % 6 === 0 && hit(this.box(), opp.box())) opp.hurt(60, this.dir * 8, -4, this);
    }
  }
  hurt(amt, kx, ky, atk) {
    if (this.inv > 0 || this.isKO) return;
    let d = this.blk ? Math.round(amt * 0.2) : amt;
    if (!this.blk) {
      this.vx = kx; this.vy = ky; if (ky < 0) this.ground = false; this.stun = 12; shake = 8;
      if (atk) { atk.combo++; atk.comboDmg += d; atk.comboT = 95; atk.eng = Math.min(100, atk.eng + Math.round(d * 0.16)); }
    }
    texts.push({ x: this.x + this.h.w / 2, y: this.y - 10, txt: this.blk ? 'BLOCK' : '-' + d, c: this.blk ? '#38bdf8' : '#facc15', l: 40 });
    this.hp = Math.max(0, this.hp - d);
    this.eng = Math.min(100, this.eng + Math.round(d * 0.08));
  }
  box() { return { x: this.x, y: this.y, w: this.h.w, h: this.h.h }; }
  getAI(opp) {
    const o = { l: 0, r: 0, jJ: 0, mJ: 0, sJ: 0, uJ: 0, dJ: 0, blk: 0 };
    if (mode === 'TRAINING') { if (dummyMode === 'BLOCK') o.blk = 1; return o; }
    const dist = opp.x - this.x, ad = Math.abs(dist);
    const ag = diff === 'EASY' ? 0.025 : diff === 'MEDIUM' ? 0.065 : 0.13;
    if (this.eng >= 100 && ad < 550 && Math.random() < ag * 1.5) { o.uJ = 1; return o; }
    if (ad > 85) { dist > 0 ? o.r = 1 : o.l = 1; if (ad > 240 && Math.random() < ag) o.sJ = 1; }
    else { if (Math.random() < ag * 1.6) o.mJ = 1; else if (Math.random() < ag * 0.5) o.blk = 1; }
    if (opp.y < this.y - 70 && Math.random() < ag) o.jJ = 1;
    return o;
  }
  draw() {
    ctx.save();
    if (!this.isKO && this.inv > 0 && Math.floor(this.inv / 3) % 2 === 0) ctx.globalAlpha = 0.45;
    const { x, y } = this, { w, h, p, s, g, id } = this.h;
    ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath();
    if (this.isKO && Math.abs(this.koAngle) > 1.0) ctx.ellipse(x + w / 2, GY, h * 0.5, 9, 0, 0, Math.PI * 2);
    else ctx.ellipse(x + w / 2, GY, w * 0.6, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    if (this.isKO) {
      const px = x + w / 2, py = y + h - 8;
      ctx.translate(px, py); ctx.rotate(this.koAngle); ctx.translate(-px, -py);
    }
    if (id === 'thor' || id === 'vision') {
      ctx.fillStyle = s; ctx.beginPath();
      ctx.moveTo(x + w / 2, y + 26); ctx.lineTo(x + w / 2 - this.dir * 28, y + h - 8); ctx.lineTo(x + w / 2 + this.dir * 6, y + h - 8); ctx.fill();
    }
    ctx.fillStyle = p; ctx.beginPath(); ctx.roundRect(x + 8, y + 26, w - 16, h - 50, 8); ctx.fill();
    ctx.fillStyle = (id === 'hulk' || id === 'spiderman' || id === 'hawkeye') ? s : p;
    ctx.fillRect(x + 10, y + h - 26, (w - 24) / 2, 26); ctx.fillRect(x + w / 2 + 2, y + h - 26, (w - 24) / 2, 26);
    ctx.fillStyle = (id === 'cap' || id === 'thor' || id === 'widow' || id === 'hawkeye') ? '#fed7aa' : p;
    ctx.beginPath(); ctx.arc(x + w / 2, y + 16, 15, 0, Math.PI * 2); ctx.fill();

    const eyeX = x + w / 2 + this.dir * 6;
    if (this.isKO) {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(eyeX - 3, y + 11); ctx.lineTo(eyeX + 3, y + 17); ctx.moveTo(eyeX + 3, y + 11); ctx.lineTo(eyeX - 3, y + 17); ctx.stroke();
    } else if (id === 'spiderman') {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(eyeX, y + 14, 5, 3, this.dir * -0.3, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'ironman') {
      ctx.fillStyle = s; ctx.fillRect(x + w / 2 + (this.dir === 1 ? 1 : -11), y + 9, 10, 12);
      ctx.fillStyle = g; ctx.fillRect(eyeX - 2, y + 12, 5, 3);
    } else {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(eyeX, y + 13, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(eyeX + this.dir * 1, y + 13, 1.2, 0, Math.PI * 2); ctx.fill();
    }

    if (id === 'cap') {
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(x + w / 2 + this.dir * 12, y + 52, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + w / 2 + this.dir * 12, y + 52, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.arc(x + w / 2 + this.dir * 12, y + 52, 5, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'thor') {
      ctx.fillStyle = '#facc15'; ctx.fillRect(x + w / 2 - 14, y + 3, 28, 10);
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + w / 2 + this.dir * 20, y + 48, 18, 12);
    } else if (id === 'widow') { ctx.fillStyle = '#b91c1c'; ctx.fillRect(x + w / 2 - 14, y + 3, 28, 18); }

    if (this.atkT > 0 && !this.isKO) {
      ctx.fillStyle = p; ctx.fillRect(this.dir === 1 ? x + w - 4 : x - 26, y + 34, 30, 14);
      ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + w / 2 + this.dir * 32, y + 42, 26, -0.7, 0.7); ctx.stroke();
    }
    if (this.ultT > 0 && !this.isKO && (id === 'ironman' || id === 'vision')) {
      ctx.fillStyle = g; ctx.fillRect(this.dir === 1 ? x + w : 0, y + 26, this.dir === 1 ? canvas.width - x : x, 28);
      ctx.fillStyle = '#fff'; ctx.fillRect(this.dir === 1 ? x + w : 0, y + 33, this.dir === 1 ? canvas.width - x : x, 14);
    }
    if (this.blk && !this.isKO) {
      ctx.strokeStyle = '#38bdf8'; ctx.fillStyle = 'rgba(56, 189, 248, 0.22)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(x - 10, y - 8, w + 20, h + 14, 14); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }
}

function hit(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }

const BLDGS = [
  { x: 0, w: 95, h: 250 }, { x: 85, w: 110, h: 310 }, { x: 185, w: 90, h: 210 },
  { x: 265, w: 120, h: 290 }, { x: 375, w: 100, h: 240 }, { x: 465, w: 115, h: 320 },
  { x: 570, w: 95, h: 230 }, { x: 655, w: 110, h: 295 }, { x: 755, w: 100, h: 250 },
  { x: 845, w: 115, h: 310 }, { x: 950, w: 95, h: 220 }, { x: 1035, w: 100, h: 280 }
];

function drawRooftop() {
  ctx.fillStyle = '#1b1d36'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(920, 130, 48, 0, Math.PI * 2); ctx.fill();
  BLDGS.forEach((b, idx) => {
    ctx.fillStyle = '#13152a'; ctx.fillRect(b.x, GY - b.h, b.w, b.h);
    ctx.fillStyle = '#facc15';
    for (let wy = GY - b.h + 18; wy < GY - 25; wy += 24) {
      for (let wx = b.x + 14; wx < b.x + b.w - 16; wx += 20) {
        if ((wx + wy + idx * 7) % 3 === 0) ctx.fillRect(wx, wy, 6, 9);
      }
    }
  });
  ctx.fillStyle = '#282c4b'; ctx.fillRect(0, GY - 12, canvas.width, 12);
  ctx.fillStyle = '#ef4444';
  for (let lx = 35; lx < canvas.width; lx += 95) { ctx.beginPath(); ctx.arc(lx, GY - 12, 3.5, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#333856'; ctx.fillRect(0, GY, canvas.width, canvas.height - GY);
  ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(canvas.width / 2, GY + 65, 190, 36, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#64748b';
  ctx.fillRect(canvas.width / 2 - 28, GY + 46, 8, 38); ctx.fillRect(canvas.width / 2 + 20, GY + 46, 8, 38); ctx.fillRect(canvas.width / 2 - 28, GY + 62, 56, 7);
}

function drawTitleLogo(y) {
  ctx.save(); ctx.textAlign = 'center'; ctx.font = 'italic 900 64px Impact, "Arial Black", sans-serif';
  const grad = ctx.createLinearGradient(0, y - 48, 0, y + 8);
  grad.addColorStop(0, '#f43f5e'); grad.addColorStop(0.5, '#fb923c'); grad.addColorStop(1, '#facc15');
  ctx.fillStyle = grad; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.fillText('Rooftop Rumble', canvas.width / 2, y); ctx.restore();
}

function drawMenuButton(text, y, selected) {
  const bw = 180, bh = 42, bx = canvas.width / 2 - bw / 2;
  ctx.fillStyle = selected ? '#373b6e' : '#2a2e59'; ctx.fillRect(bx, y, bw, bh);
  ctx.strokeStyle = selected ? '#f59e0b' : '#474d8a'; ctx.lineWidth = selected ? 2.5 : 1.5; ctx.strokeRect(bx, y, bw, bh);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(text, canvas.width / 2, y + 26);
}

function drawCombatBars() {
  const barW = 410;
  ctx.fillStyle = '#090a14'; ctx.fillRect(35, 22, barW, 24);
  ctx.fillStyle = '#f59e0b'; ctx.fillRect(35, 22, barW * (f1.hp / f1.maxHp), 24);
  ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5; ctx.strokeRect(35, 22, barW, 24);
  ctx.fillStyle = '#090a14'; ctx.fillRect(35, 50, barW * 0.85, 8);
  ctx.fillStyle = f1.eng >= 100 ? '#facc15' : '#38bdf8'; ctx.fillRect(35, 50, (barW * 0.85) * (f1.eng / 100), 8);
  ctx.fillStyle = '#fff'; ctx.font = 'italic 900 17px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(f1.h.name, 36, 78);

  const p2X = canvas.width - 35 - barW;
  ctx.fillStyle = '#090a14'; ctx.fillRect(p2X, 22, barW, 24);
  ctx.fillStyle = '#f59e0b'; const w2 = barW * (f2.hp / f2.maxHp); ctx.fillRect(p2X + (barW - w2), 22, w2, 24);
  ctx.strokeRect(p2X, 22, barW, 24);
  const e2W = barW * 0.85;
  ctx.fillStyle = '#090a14'; ctx.fillRect(canvas.width - 35 - e2W, 50, e2W, 8);
  ctx.fillStyle = f2.eng >= 100 ? '#facc15' : '#38bdf8'; const e2Fill = e2W * (f2.eng / 100); ctx.fillRect(canvas.width - 35 - e2Fill, 50, e2Fill, 8);
  ctx.textAlign = 'right'; ctx.fillText(f2.h.name, canvas.width - 36, 78);
}

let f1 = null, f2 = null;
function startMatch() {
  projs = []; bolts = []; texts = [];
  f1 = new Fighter(HEROES[p1Sel], 260, false);
  f2 = new Fighter(HEROES[p2Sel], 800, mode !== '2P');
  state = 'FIGHT';
}

function loop() {
  const i1 = getInput(1), i2 = getInput(2);
  if (i1.hud || i2.hud) showHUD = !showHUD;
  if (lockCooldown > 0) lockCooldown--;
  updateSidePanels(i1, i2);

  const confirmNow = lockCooldown === 0 && i1.menuConfirm;

  if (state === 'MENU') {
    drawRooftop();
    ctx.fillStyle = 'rgba(20, 22, 46, 0.78)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawTitleLogo(230);
    const opts = ['1P vs CPU', '2P Versus', 'Training'];
    if (i1.uJ2) { menuIdx = (menuIdx + 2) % 3; sfx('select'); }
    if (i1.dJ2) { menuIdx = (menuIdx + 1) % 3; sfx('select'); }
    if (confirmNow) {
      sfx('laser'); p1Lock = p2Lock = false; lockCooldown = 25;
      if (menuIdx === 0) { mode = '1P'; state = 'DIFF'; }
      else if (menuIdx === 1) { mode = '2P'; state = 'SELECT'; }
      else { mode = 'TRAINING'; state = 'SELECT'; }
    }
    opts.forEach((label, idx) => drawMenuButton(label, 260 + idx * 54, idx === menuIdx));
    ctx.fillStyle = '#cbd5e1'; ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Click or use D-pad/Arrows + Enter/X/A to confirm', canvas.width / 2, 445);

  } else if (state === 'DIFF') {
    drawRooftop();
    ctx.fillStyle = 'rgba(20, 22, 46, 0.82)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawTitleLogo(210);
    ctx.fillStyle = '#facc15'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SELECT CPU DIFFICULTY', canvas.width / 2, 245);
    const diffs = ['EASY', 'MEDIUM', 'HARD'];
    if (i1.uJ2) { diffIdx = (diffIdx + 2) % 3; sfx('select'); }
    if (i1.dJ2) { diffIdx = (diffIdx + 1) % 3; sfx('select'); }
    if (confirmNow) { diff = diffs[diffIdx]; sfx('laser'); lockCooldown = 25; state = 'SELECT'; }
    if (lockCooldown === 0 && (i1.sJ || i1.esc)) { sfx('select'); lockCooldown = 25; state = 'MENU'; }
    diffs.forEach((d, idx) => drawMenuButton(d, 270 + idx * 54, idx === diffIdx));

  } else if (state === 'SELECT') {
    drawRooftop();
    ctx.fillStyle = 'rgba(20, 22, 46, 0.88)'; ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = 'center'; ctx.font = '900 30px sans-serif';
    if (mode === '2P') { ctx.fillStyle = '#fff'; ctx.fillText('CHOOSE YOUR HEROES (P1 & P2)', canvas.width / 2, 62); }
    else if (!p1Lock) { ctx.fillStyle = '#f59e0b'; ctx.fillText('STEP 1: CHOOSE YOUR HERO (P1)', canvas.width / 2, 62); }
    else { ctx.fillStyle = '#ef4444'; ctx.fillText(`STEP 2: NOW PICK ${mode === 'TRAINING' ? 'DUMMY' : 'CPU'} OPPONENT!`, canvas.width / 2, 62); }

    if (!p1Lock) {
      if (i1.lJ) { p1Sel = (p1Sel + 7) % 8; sfx('select'); }
      if (i1.rJ) { p1Sel = (p1Sel + 1) % 8; sfx('select'); }
      if (i1.uJ2 || i1.dJ2) { p1Sel = (p1Sel + 4) % 8; sfx('select'); }
      if (confirmNow) {
        p1Lock = true;
        lockCooldown = 25;
        sfx('laser');
      }
    } else if (lockCooldown === 0 && (i1.sJ || i1.esc)) {
      p1Lock = false; p2Lock = false; lockCooldown = 25; sfx('select');
    }

    if (mode === '2P') {
      if (!p2Lock) {
        if (i2.lJ) { p2Sel = (p2Sel + 7) % 8; sfx('select'); }
        if (i2.rJ) { p2Sel = (p2Sel + 1) % 8; sfx('select'); }
        if (i2.uJ2 || i2.dJ2) { p2Sel = (p2Sel + 4) % 8; sfx('select'); }
        if (lockCooldown === 0 && i2.menuConfirm) { p2Lock = true; sfx('laser'); }
      } else if (i2.sJ) { p2Lock = false; sfx('select'); }
    } else if (p1Lock && !p2Lock) {
      if (i1.lJ) { p2Sel = (p2Sel + 7) % 8; sfx('select'); }
      if (i1.rJ) { p2Sel = (p2Sel + 1) % 8; sfx('select'); }
      if (i1.uJ2 || i1.dJ2) { p2Sel = (p2Sel + 4) % 8; sfx('select'); }
      if (confirmNow) { p2Lock = true; sfx('laser'); }
    }

    if (p1Lock && p2Lock) startMatch();
    if (lockCooldown === 0 && i1.esc && !p1Lock) state = 'MENU';

    const oppTag = mode === '2P' ? 'P2' : mode === 'TRAINING' ? 'DUMMY' : 'CPU';
    HEROES.forEach((h, idx) => {
      const bx = 185 + (idx % 4) * 195, by = 105 + Math.floor(idx / 4) * 175;
      ctx.fillStyle = '#23264c'; ctx.fillRect(bx, by, 175, 150);
      ctx.fillStyle = h.p; ctx.fillRect(bx, by, 175, 12);

      if (p1Sel === idx) {
        ctx.strokeStyle = p1Lock ? '#22c55e' : '#f59e0b'; ctx.lineWidth = 4; ctx.strokeRect(bx - 3, by - 3, 181, 156);
        ctx.fillStyle = p1Lock ? '#22c55e' : '#f59e0b'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(p1Lock ? 'P1 READY' : 'P1', bx + 38, by + 30);
      }
      if (p2Sel === idx && (mode === '2P' || p1Lock)) {
        ctx.strokeStyle = p2Lock ? '#22c55e' : '#ef4444'; ctx.lineWidth = 4; ctx.strokeRect(bx + 2, by + 2, 171, 146);
        ctx.fillStyle = p2Lock ? '#22c55e' : '#ef4444'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(p2Lock ? `${oppTag} READY` : oppTag, bx + 135, by + 30);
      }
      ctx.fillStyle = '#fff'; ctx.font = '800 16px sans-serif'; ctx.fillText(h.name, bx + 87, by + 82);
      ctx.fillStyle = '#94a3b8'; ctx.font = '12px sans-serif'; ctx.fillText('Ult: ' + h.ult, bx + 87, by + 112);
    });

    ctx.fillStyle = '#facc15'; ctx.font = 'bold 18px sans-serif';
    const oppPreview = (mode === '2P' || p1Lock) ? HEROES[p2Sel].name : '???';
    ctx.fillText(`${HEROES[p1Sel].name}  VS  ${oppPreview}`, canvas.width / 2, 488);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '14px sans-serif';
    ctx.fillText('Click a hero or use Arrows/D-Pad + Enter/X/A | Back: O/B/Esc', canvas.width / 2, 525);

  } else if (state === 'FIGHT' || state === 'KO_ANIM') {
    if (state === 'FIGHT' && (i1.esc || i2.esc)) state = 'MENU';
    if (mode === 'TRAINING') {
      if (keys['Digit1']) dummyMode = 'STAND';
      if (keys['Digit2']) dummyMode = 'BLOCK';
      if (keys['Digit3']) dummyMode = 'FIGHT';
    }

    if (state === 'FIGHT') { f1.update(f2, i1); f2.update(f1, i2); }
    else { if (f1.isKO) f1.updateKO(); if (f2.isKO) f2.updateKO(); }

    for (let i = projs.length - 1; i >= 0; i--) {
      const p = projs[i]; p.x += p.vx; p.y += p.vy;
      if (p.t !== undefined && ++p.t === 22) p.vx = -p.vx;
      const tgt = p.own === f1 ? f2 : f1;
      if (state === 'FIGHT' && hit(p, tgt.box())) {
        tgt.hurt(p.dmg, Math.sign(p.vx || 1) * 7, -2, p.own);
        if (p.id === 'spiderman') tgt.slow = 110;
        if (p.id === 'widow') tgt.stun = 40;
        projs.splice(i, 1); continue;
      }
      if (p.x < -80 || p.x > canvas.width + 80 || p.y > GY) projs.splice(i, 1);
    }

    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i]; b.t--;
      const tgt = b.own === f1 ? f2 : f1;
      if (state === 'FIGHT' && !b.hit && b.t < 16 && hit({ x: b.x - 25, y: 0, w: 50, h: GY }, tgt.box())) { b.hit = true; tgt.hurt(b.dmg, 0, -6, b.own); }
      if (b.t <= 0) bolts.splice(i, 1);
    }

    ctx.save();
    if (shake > 0) { shake--; ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10); }
    drawRooftop();
    bolts.forEach(b => { ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(b.x, 0); ctx.lineTo(b.x, GY); ctx.stroke(); });
    if (f1.isKO) { f1.draw(); f2.draw(); } else { f2.draw(); f1.draw(); }
    projs.forEach(p => {
      ctx.fillStyle = p.c;
      if (p.id === 'cap') { ctx.beginPath(); ctx.arc(p.x + 14, p.y + 8, 14, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(p.x, p.y, p.w, p.h);
    });
    for (let i = texts.length - 1; i >= 0; i--) {
      const t = texts[i]; t.y -= 1.2;
      ctx.fillStyle = t.c; ctx.font = '900 16px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(t.txt, t.x, t.y);
      if (--t.l <= 0) texts.splice(i, 1);
    }
    ctx.restore();

    drawCombatBars();
    if (mode === 'TRAINING') { ctx.textAlign = 'center'; ctx.fillStyle = '#94a3b8'; ctx.font = '13px sans-serif'; ctx.fillText(`TRAINING (${dummyMode}) - Press 1: Stand | 2: Block | 3: Fight`, canvas.width / 2, 38); }
    if (f1.combo >= 2) { ctx.textAlign = 'left'; ctx.fillStyle = '#facc15'; ctx.font = 'italic 900 28px sans-serif'; ctx.fillText(`${f1.combo} HIT COMBO!`, 38, 125); }
    if (f2.combo >= 2) { ctx.textAlign = 'right'; ctx.fillStyle = '#facc15'; ctx.font = 'italic 900 28px sans-serif'; ctx.fillText(`${f2.combo} HIT COMBO!`, canvas.width - 38, 125); }

    if (state === 'FIGHT' && mode !== 'TRAINING' && (f1.hp <= 0 || f2.hp <= 0)) {
      sfx('ko'); shake = 18; koTimer = 175;
      if (f1.hp <= 0) { f1.triggerKO(f2.dir); winMsg = `${f2.h.name} Wins!`; }
      else { f2.triggerKO(f1.dir); winMsg = `${f1.h.name} Wins!`; }
      state = 'KO_ANIM';
    }

    if (state === 'KO_ANIM') {
      koTimer--;
      ctx.save(); ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 18;
      const koScale = koTimer > 155 ? 1 + (koTimer - 155) * 0.04 : 1;
      ctx.translate(canvas.width / 2, 235); ctx.scale(koScale, koScale);
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 6;
      ctx.font = 'italic 900 92px Impact, "Arial Black", sans-serif';
      ctx.strokeText('K.O.!', 0, 0); ctx.fillText('K.O.!', 0, 0); ctx.restore();

      ctx.save(); ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffffff'; ctx.font = '900 34px sans-serif'; ctx.fillText(winMsg, canvas.width / 2, 295);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '15px sans-serif'; ctx.fillText('Returning to Lobby...', canvas.width / 2, 335); ctx.restore();

      if (koTimer <= 0 || (koTimer < 120 && confirmNow)) {
        p1Lock = p2Lock = false; lockCooldown = 25; state = 'MENU';
      }
    }
  }

  for (const k in keys) pKeys[k] = keys[k];
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
</script>
</body>
</html>
