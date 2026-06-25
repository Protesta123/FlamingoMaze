// =============================================
// FLAMINGO MAZE GAME
// =============================================
// HOW TO ADD YOUR SCARY IMAGE:
//   Place your image file in the same folder as index.html
//   and name it: scary.png
//   (or change the src in index.html to match your filename)
// =============================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const W = 680;
const H = 520;

// UI elements
const levelDisplay = document.getElementById('levelDisplay');
const startScreen  = document.getElementById('startScreen');
const winScreen    = document.getElementById('winScreen');
const scaryScreen  = document.getElementById('scaryScreen');

// Game state
let currentLevel = 0;
let gameActive   = false;
let playerX      = 0;
let playerY      = 0;
let animFrame    = null;

// =============================================
// LEVEL DEFINITIONS
// Each level has: walls (x,y,w,h), start pos, end pos
// =============================================
const levels = [
  // Level 1 - Simple S-curve (wide)
  {
    walls: [
      { x: 60,  y: 60,  w: 560, h: 18 },
      { x: 60,  y: 60,  w: 18,  h: 280 },
      { x: 60,  y: 320, w: 320, h: 18 },
      { x: 360, y: 180, w: 18,  h: 160 },
      { x: 360, y: 180, w: 260, h: 18 },
      { x: 602, y: 180, w: 18,  h: 260 },
      { x: 360, y: 420, w: 260, h: 18 },
    ],
    start: { x: 90,  y: 150 },
    end:   { x: 560, y: 460 },
  },

  // Level 2 - Zigzag (medium width)
  {
    walls: [
      { x: 50,  y: 50,  w: 580, h: 16 },
      { x: 50,  y: 50,  w: 16,  h: 420 },
      { x: 50,  y: 450, w: 580, h: 16 },
      { x: 614, y: 50,  w: 16,  h: 420 },
      { x: 150, y: 50,  w: 16,  h: 250 },
      { x: 150, y: 300, w: 200, h: 16 },
      { x: 350, y: 200, w: 16,  h: 250 },
      { x: 350, y: 200, w: 150, h: 16 },
      { x: 484, y: 120, w: 16,  h: 200 },
    ],
    start: { x: 90,  y: 240 },
    end:   { x: 560, y: 380 },
  },

  // Level 3 - Spiral (narrower) — SCARE STARTS HERE
  {
    walls: [
      { x: 40,  y: 40,  w: 600, h: 14 },
      { x: 40,  y: 40,  w: 14,  h: 440 },
      { x: 40,  y: 466, w: 600, h: 14 },
      { x: 626, y: 40,  w: 14,  h: 440 },
      { x: 120, y: 40,  w: 14,  h: 320 },
      { x: 120, y: 340, w: 260, h: 14 },
      { x: 366, y: 180, w: 14,  h: 260 },
      { x: 200, y: 180, w: 180, h: 14 },
      { x: 200, y: 180, w: 14,  h: 200 },
      { x: 200, y: 366, w: 140, h: 14 },
      { x: 326, y: 260, w: 14,  h: 120 },
    ],
    start: { x: 75,  y: 400 },
    end:   { x: 580, y: 400 },
  },

  // Level 4 - Narrow corridors
  {
    walls: [
      { x: 30,  y: 30,  w: 620, h: 12 },
      { x: 30,  y: 30,  w: 12,  h: 460 },
      { x: 30,  y: 478, w: 620, h: 12 },
      { x: 638, y: 30,  w: 12,  h: 460 },
      { x: 110, y: 30,  w: 12,  h: 300 },
      { x: 110, y: 318, w: 220, h: 12 },
      { x: 318, y: 150, w: 12,  h: 280 },
      { x: 110, y: 150, w: 220, h: 12 },
      { x: 200, y: 150, w: 12,  h: 100 },
      { x: 200, y: 238, w: 106, h: 12 },
      { x: 420, y: 30,  w: 12,  h: 200 },
      { x: 420, y: 218, w: 200, h: 12 },
      { x: 608, y: 218, w: 12,  h: 180 },
      { x: 420, y: 386, w: 200, h: 12 },
      { x: 420, y: 318, w: 12,  h: 80 },
    ],
    start: { x: 68,  y: 400 },
    end:   { x: 580, y: 440 },
  },

  // Level 5 - Hardest
  {
    walls: [
      { x: 20,  y: 20,  w: 640, h: 10 },
      { x: 20,  y: 20,  w: 10,  h: 480 },
      { x: 20,  y: 490, w: 640, h: 10 },
      { x: 650, y: 20,  w: 10,  h: 480 },
      { x: 90,  y: 20,  w: 10,  h: 260 },
      { x: 90,  y: 268, w: 180, h: 10 },
      { x: 258, y: 120, w: 10,  h: 258 },
      { x: 90,  y: 120, w: 180, h: 10 },
      { x: 180, y: 120, w: 10,  h: 80 },
      { x: 180, y: 188, w: 88,  h: 10 },
      { x: 340, y: 20,  w: 10,  h: 180 },
      { x: 340, y: 188, w: 180, h: 10 },
      { x: 508, y: 188, w: 10,  h: 200 },
      { x: 340, y: 376, w: 180, h: 10 },
      { x: 340, y: 268, w: 10,  h: 120 },
      { x: 258, y: 380, w: 100, h: 10 },
      { x: 258, y: 268, w: 10,  h: 122 },
      { x: 90,  y: 380, w: 180, h: 10 },
      { x: 90,  y: 380, w: 10,  h: 110 },
      { x: 90,  y: 478, w: 260, h: 10 },
      { x: 508, y: 380, w: 10,  h: 110 },
      { x: 508, y: 478, w: 152, h: 10 },
    ],
    start: { x: 50,  y: 250 },
    end:   { x: 600, y: 440 },
  },
];

// =============================================
// LOAD LEVEL
// =============================================
function loadLevel(lvl) {
  const L = levels[lvl];
  playerX = L.start.x;
  playerY = L.start.y;
  levelDisplay.textContent = `Level ${lvl + 1} / ${levels.length}`;
  levelDisplay.style.display = 'block';
}

// =============================================
// DRAW
// =============================================
function draw() {
  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, 0, W, H);

  const L = levels[currentLevel];

  // End zone
  ctx.fillStyle = '#00ff88';
  ctx.beginPath();
  ctx.arc(L.end.x, L.end.y, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '14px serif';
  ctx.textAlign = 'center';
  ctx.fillText('🏁', L.end.x, L.end.y + 5);

  // Walls (neon purple glow)
  ctx.shadowColor = '#cc44ff';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#cc44ff';
  for (const w of L.walls) {
    ctx.fillRect(w.x, w.y, w.w, w.h);
  }
  ctx.shadowBlur = 0;

  // Flamingo player
  ctx.font = '22px serif';
  ctx.textAlign = 'center';
  ctx.fillText('🦩', playerX, playerY + 8);
}

// =============================================
// COLLISION DETECTION
// =============================================
function checkCollision(px, py) {
  const r = 8;
  const L = levels[currentLevel];

  // Canvas boundary
  if (px < 10 || px > W - 10 || py < 10 || py > H - 10) return true;

  // Wall collision
  for (const w of L.walls) {
    if (
      px + r > w.x &&
      px - r < w.x + w.w &&
      py + r > w.y &&
      py - r < w.y + w.h
    ) {
      return true;
    }
  }
  return false;
}

// =============================================
// WIN CHECK
// =============================================
function checkWin(px, py) {
  const end = levels[currentLevel].end;
  const dx = px - end.x;
  const dy = py - end.y;
  return Math.sqrt(dx * dx + dy * dy) < 20;
}

// =============================================
// GAME LOOP
// =============================================
function loop() {
  draw();
  animFrame = requestAnimationFrame(loop);
}

// =============================================
// SCARY SOUND (Web Audio API)
// =============================================
function playScarySound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(80, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.8, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0);
    osc.start();
    osc.stop(ctx.currentTime + 1.0);
  } catch (e) {
    // Audio not supported — silent fail
  }
}

// =============================================
// TRIGGER SCARE
// =============================================
function triggerScare() {
  gameActive = false;
  cancelAnimationFrame(animFrame);
  playScarySound();
  scaryScreen.style.display = 'flex';
}

// =============================================
// FAIL (wall hit)
// =============================================
function triggerFail() {
  gameActive = false;
  cancelAnimationFrame(animFrame);

  if (currentLevel >= 2) {
    // Level 3 and above → show scary image
    triggerScare();
  } else {
    // Levels 1-2 → just reset to start of level
    setTimeout(() => {
      loadLevel(currentLevel);
      gameActive = true;
      loop();
    }, 300);
  }
}

// =============================================
// MOUSE MOVE — main game input
// =============================================
document.getElementById('gameContainer').addEventListener('mousemove', (e) => {
  if (!gameActive) return;

  const rect = canvas.getBoundingClientRect();
  const scaleX = W / rect.width;
  const scaleY = H / rect.height;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top) * scaleY;

  if (checkCollision(mx, my)) {
    triggerFail();
    return;
  }

  if (checkWin(mx, my)) {
    playerX = mx;
    playerY = my;
    draw();
    currentLevel++;

    if (currentLevel >= levels.length) {
      // All levels complete!
      gameActive = false;
      cancelAnimationFrame(animFrame);
      winScreen.style.display = 'flex';
    } else {
      // Next level
      loadLevel(currentLevel);
    }
    return;
  }

  playerX = mx;
  playerY = my;
});

// =============================================
// BUTTON EVENTS
// =============================================
document.getElementById('startBtn').addEventListener('click', () => {
  startScreen.style.display = 'none';
  currentLevel = 0;
  loadLevel(0);
  gameActive = true;
  loop();
});

document.getElementById('replayBtn').addEventListener('click', () => {
  winScreen.style.display = 'none';
  currentLevel = 0;
  loadLevel(0);
  gameActive = true;
  loop();
});

document.getElementById('restartBtn').addEventListener('click', () => {
  scaryScreen.style.display = 'none';
  loadLevel(currentLevel);
  gameActive = true;
  loop();
});

// =============================================
// INITIAL DRAW (shows maze before game starts)
// =============================================
loadLevel(0);
draw();
