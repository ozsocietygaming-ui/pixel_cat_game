
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let cat = { x: 50, y: 220, w: 40, h: 40, vy: 0, jump: false };
let gravity = 0.8;
let score = 0;
let obstacles = [];
let gameOver = false;
let frame = 0;

// Pixel cat drawing
function drawCat() {
  ctx.fillStyle = '#000';
  ctx.fillRect(cat.x, cat.y, cat.w, cat.h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(cat.x + 10, cat.y + 10, 5, 5); // eye
}

// Pixel obstacle
function drawObstacle(o) {
  ctx.fillStyle = '#663300';
  ctx.fillRect(o.x, o.y, o.w, o.h);
}

function update() {
  if (gameOver) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw ground
  ctx.fillStyle = '#444';
  ctx.fillRect(0, 260, canvas.width, 2);

  // Cat jump logic
  cat.y += cat.vy;
  if (cat.y + cat.h < 260) {
    cat.vy += gravity;
  } else {
    cat.y = 220;
    cat.vy = 0;
    cat.jump = false;
  }

  // Obstacles
  if (frame % 90 === 0) {
    let h = 40 + Math.random() * 20;
    obstacles.push({ x: canvas.width, y: 260 - h, w: 20, h: h });
  }
  for (let i = 0; i < obstacles.length; i++) {
    let o = obstacles[i];
    o.x -= 5;
    drawObstacle(o);
    // Collision
    if (cat.x < o.x + o.w && cat.x + cat.w > o.x && cat.y < o.y + o.h && cat.y + cat.h > o.y) {
      gameOver = true;
    }
  }
  obstacles = obstacles.filter(o => o.x + o.w > 0);

  drawCat();
  score++;
  ctx.fillStyle = '#000';
  ctx.fillText("Score: " + score, 10, 20);

  frame++;
  requestAnimationFrame(update);
}

document.addEventListener('keydown', e => {
  if ((e.code === 'Space' || e.code === 'ArrowUp') && !cat.jump) {
    cat.vy = -12;
    cat.jump = true;
  }
  if (gameOver && e.code === 'Enter') {
    location.reload();
  }
});

update();
