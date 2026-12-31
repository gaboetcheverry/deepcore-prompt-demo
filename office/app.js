// Deep Core Tech — Pixel-Art Virtual AI Agent Office (connected to Boveda-Agentes projects)
const canvas = document.getElementById('officeCanvas');
const ctx = canvas.getContext('2d');

const ROOMS = [
  {
    id: 'recepcion',
    name: 'Recepción Deep Core',
    x: 40, y: 40, w: 310, h: 225,
    floor: '#e8ecf4', tile: '#dce2ee', accent: '#2563eb',
    url: 'https://deepcore.mx',
    note: '[[protocolo]]',
    desc: 'Centro de control y protocolo único. Regla activa: un escritor por archivo y cero secretos en la bóveda.',
    desk: { x: 110, y: 120, w: 120, h: 42 },
  },
  {
    id: 'mipyme',
    name: 'Demo MiPyME & Studio',
    x: 385, y: 40, w: 310, h: 225,
    floor: '#e6f4f7', tile: '#d6ebf0', accent: '#06b6d4',
    url: '../studio/',
    note: '[[Deep Core Tech Demo MiPyME]]',
    desc: 'Landing interactiva con 4 categorías, 8 integraciones de México, WhatsApp por cliente y Studio en vivo.',
    desk: { x: 470, y: 125, w: 135, h: 44 },
  },
  {
    id: 'avatar3d',
    name: 'Avatar Bot 3D Lab',
    x: 730, y: 40, w: 310, h: 225,
    floor: '#efeafa', tile: '#e3dbf7', accent: '#8b5cf6',
    url: '../3d-hero/',
    note: '[[Deep Core Tech Avatar Bot 3D]]',
    desc: 'Hero 3D reactivo al cursor con clips 1080p video1.mp4 (derecha) y video2.mp4 (izquierda).',
    desk: { x: 815, y: 125, w: 135, h: 44 },
  },
  {
    id: 'desafio',
    name: 'Instituto Desafío (Vocero)',
    x: 40, y: 395, w: 310, h: 225,
    floor: '#e7f6ee', tile: '#d4eedf', accent: '#16a34a',
    url: '../instituto-desafio/',
    note: '[[Instituto Desafio Vocero]]',
    desc: 'Sistema de Admisiones por WhatsApp con IA humanista, Kanban de 5 etapas y control humano total.',
    desk: { x: 115, y: 475, w: 135, h: 44 },
  },
  {
    id: 'metaads',
    name: 'Fábrica Meta Ads',
    x: 385, y: 395, w: 310, h: 225,
    floor: '#fdf3e3', tile: '#f8e6c9', accent: '#f59e0b',
    url: '../meta-ads-factory/',
    note: '[[Fabrica Meta Ads]]',
    desc: 'Lote piloto de 3 anuncios A/B (16:9 y 9:16 con voz dipcór tec) y dashboard CSV con semáforo.',
    desk: { x: 470, y: 475, w: 135, h: 44 },
  },
  {
    id: 'lounge',
    name: 'Lounge & Café',
    x: 730, y: 395, w: 310, h: 225,
    floor: '#efe6dc', tile: '#e3d5c6', accent: '#ec4899',
    url: '../',
    note: '[[2026-12-31-antigravity]]',
    desc: 'Zona de descanso para agentes cuando terminan sus tareas o esperan tu siguiente instrucción.',
    desk: { x: 810, y: 485, w: 110, h: 52 },
  },
];

const AGENTS = [
  {
    id: 'antigravity',
    name: 'Antigravity',
    role: 'Principal · Local',
    color: '#8b5cf6',
    badge: 'A',
    homeRoom: 'mipyme',
    x: 535, y: 192, tx: 535, ty: 192,
    tasks: ['Editando studio/app.js', 'Desplegando GitHub Pages', 'Verificando 3d-hero/'],
    taskIdx: 0,
    working: true,
  },
  {
    id: 'hermes',
    name: 'Hermes',
    role: 'Nemotron 3.5 · 24/7',
    color: '#f59e0b',
    badge: 'H',
    homeRoom: 'avatar3d',
    x: 880, y: 192, tx: 880, ty: 192,
    tasks: ['Escribiendo relevo-hermes.md', 'Leyendo protocolo.md', 'Revisando flujo n8n'],
    taskIdx: 0,
    working: true,
  },
  {
    id: 'vocero',
    name: 'Vocero IA',
    role: 'Admisiones · Desafío',
    color: '#16a34a',
    badge: 'V',
    homeRoom: 'desafio',
    x: 180, y: 542, tx: 180, ty: 542,
    tasks: ['Calificando aspirante', 'Escalando duda de beca', 'Agendando sesión'],
    taskIdx: 0,
    working: true,
  },
  {
    id: 'meta',
    name: 'Meta Ads Bot',
    role: 'Campañas · Reels',
    color: '#06b6d4',
    badge: 'M',
    homeRoom: 'metaads',
    x: 535, y: 542, tx: 535, ty: 542,
    tasks: ['Optimizando AD-02', 'Auditando CSV seguro', 'Calculando CPL WA'],
    taskIdx: 0,
    working: true,
  },
];

let selectedRoom = ROOMS[1];
let selectedAgentId = 'antigravity';
let coffeeMode = false;
let t = 0;

// Inspector DOM
const insTitle = document.getElementById('insTitle');
const insDesc = document.getElementById('insDesc');
const insLink = document.getElementById('insLink');
const statWorking = document.getElementById('statWorking');
const liveLog = document.getElementById('liveLog');
const agentList = document.getElementById('agentList');
const searchInput = document.getElementById('searchInput');

function selectRoom(room) {
  selectedRoom = room;
  insTitle.textContent = room.name;
  insDesc.textContent = `${room.desc} (${room.note})`;
  insLink.href = room.url;
  insLink.textContent = room.url.startsWith('http') ? 'Visitar sitio →' : 'Abrir proyecto en vivo →';
}

function renderSidebar() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = AGENTS.filter((a) => {
    const room = ROOMS.find((r) => r.id === a.homeRoom);
    return !q || a.name.toLowerCase().includes(q) || a.role.toLowerCase().includes(q) || room.name.toLowerCase().includes(q);
  });

  agentList.innerHTML = filtered
    .map((a) => {
      const statusText = coffeeMode ? 'Tomando café en Lounge' : a.tasks[a.taskIdx];
      return `
        <button type="button" class="agent-card ${selectedAgentId === a.id ? 'is-selected' : ''}" data-ag="${a.id}">
          <span class="ag-avatar" style="background:${a.color}">${a.badge}</span>
          <span class="ag-info">
            <strong>${a.name}</strong>
            <small>${statusText}</small>
          </span>
          <span class="ag-status ${coffeeMode ? 'idle' : ''}"></span>
        </button>`;
    })
    .join('');

  agentList.querySelectorAll('.agent-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ag = AGENTS.find((a) => a.id === btn.dataset.ag);
      if (!ag) return;
      selectedAgentId = ag.id;
      const room = ROOMS.find((r) => r.id === (coffeeMode ? 'lounge' : ag.homeRoom));
      if (room) selectRoom(room);
      renderSidebar();
    });
  });

  statWorking.textContent = coffeeMode ? '0' : String(AGENTS.length);
}

// Mode controls
const workModeBtn = document.getElementById('workModeBtn');
const coffeeBtn = document.getElementById('coffeeBtn');

workModeBtn.addEventListener('click', () => {
  coffeeMode = false;
  workModeBtn.classList.add('is-active');
  coffeeBtn.classList.remove('is-active');
  AGENTS.forEach((a) => {
    const r = ROOMS.find((rm) => rm.id === a.homeRoom);
    a.tx = r.desk.x + r.desk.w / 2;
    a.ty = r.desk.y + r.desk.h + 24;
  });
  liveLog.textContent = '● Todos los agentes en sus salas';
  renderSidebar();
});

coffeeBtn.addEventListener('click', () => {
  coffeeMode = true;
  coffeeBtn.classList.add('is-active');
  workModeBtn.classList.remove('is-active');
  const spots = [
    { x: 785, y: 465 },
    { x: 845, y: 455 },
    { x: 935, y: 470 },
    { x: 880, y: 575 },
  ];
  AGENTS.forEach((a, i) => {
    a.tx = spots[i].x;
    a.ty = spots[i].y;
  });
  selectRoom(ROOMS.find((r) => r.id === 'lounge'));
  liveLog.textContent = '☕ Pausa de café en Lounge';
  renderSidebar();
});

searchInput.addEventListener('input', renderSidebar);

// Click room on canvas
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
  const my = (e.clientY - rect.top) * (canvas.height / rect.height);
  const hit = ROOMS.find((r) => mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h);
  if (hit) {
    selectRoom(hit);
    liveLog.textContent = `● Sala activa: ${hit.name}`;
  }
});

// Rotate agent tasks gently every 4.5s
setInterval(() => {
  if (coffeeMode) return;
  AGENTS.forEach((a) => { a.taskIdx = (a.taskIdx + 1) % a.tasks.length; });
  renderSidebar();
}, 4500);

// ---------- DRAWING HELPERS ----------
function drawRoundRect(x, y, w, h, r, fill, stroke, lw = 2) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function drawParkBackground() {
  ctx.fillStyle = '#1b3529';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // Subtle grass dots
  ctx.fillStyle = '#234435';
  for (let gx = 20; gx < canvas.width; gx += 48) {
    for (let gy = 20; gy < canvas.height; gy += 48) {
      ctx.fillRect(gx, gy, 6, 4);
    }
  }
  // Central hallway connecting top & bottom rooms
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(40, 265, 1000, 130);
  ctx.fillStyle = '#b9c6d6';
  ctx.fillRect(40, 326, 1000, 8);
  // Hallway plants
  [85, 365, 710, 995].forEach((px) => {
    ctx.fillStyle = '#7c5338';
    ctx.fillRect(px - 8, 282, 16, 14);
    ctx.fillStyle = '#16a34a';
    ctx.beginPath(); ctx.arc(px, 278, 12, 0, Math.PI * 2); ctx.fill();
  });
}

function drawRoom(r) {
  const isSel = selectedRoom && selectedRoom.id === r.id;
  // Floor
  ctx.fillStyle = r.floor;
  ctx.fillRect(r.x, r.y, r.w, r.h);

  // Subtle tile grid
  ctx.fillStyle = r.tile;
  for (let tx = r.x; tx < r.x + r.w; tx += 28) {
    for (let ty = r.y; ty < r.y + r.h; ty += 28) {
      if (((tx + ty) / 28) % 2 === 0) ctx.fillRect(tx, ty, 28, 28);
    }
  }

  // Walls
  ctx.strokeStyle = isSel ? r.accent : '#1e293b';
  ctx.lineWidth = isSel ? 5 : 4;
  ctx.strokeRect(r.x, r.y, r.w, r.h);

  // Room label plaque
  drawRoundRect(r.x + r.w / 2 - 96, r.y - 14, 192, 26, 7, '#0f172a', r.accent, 2);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 12px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(r.name, r.x + r.w / 2, r.y + 3);

  // Doorway opening into hallway
  ctx.fillStyle = '#cbd5e1';
  const doorY = r.y < 300 ? r.y + r.h - 4 : r.y - 3;
  ctx.fillRect(r.x + r.w / 2 - 26, doorY, 52, 8);

  // Desk / Table furniture
  if (r.id === 'lounge') {
    // Ping-pong table + sofa
    drawRoundRect(r.desk.x, r.desk.y, r.desk.w, r.desk.h, 6, '#0ea5e9', '#0f172a', 2);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(r.desk.x + r.desk.w / 2, r.desk.y); ctx.lineTo(r.desk.x + r.desk.w / 2, r.desk.y + r.desk.h); ctx.stroke();
    // Cozy sofa
    drawRoundRect(r.x + 28, r.y + 42, 92, 32, 8, '#8b5cf6', '#1e1b4b', 2);
  } else {
    drawRoundRect(r.desk.x, r.desk.y, r.desk.w, r.desk.h, 6, '#8d6e63', '#4e342e', 2);
    // Glowing monitor on desk
    drawRoundRect(r.desk.x + r.desk.w / 2 - 22, r.desk.y + 6, 44, 18, 4, '#0f172a', r.accent, 2);
    ctx.fillStyle = r.accent;
    ctx.fillRect(r.desk.x + r.desk.w / 2 - 16, r.desk.y + 10, 32, 10);
  }

  // Corner decorative plant
  ctx.fillStyle = '#7c5338';
  ctx.fillRect(r.x + r.w - 30, r.y + 24, 16, 14);
  ctx.fillStyle = '#15803d';
  ctx.beginPath(); ctx.arc(r.x + r.w - 22, r.y + 20, 12, 0, Math.PI * 2); ctx.fill();
}

function drawAgent(a) {
  // Smooth walk toward target
  a.x += (a.tx - a.x) * 0.05;
  a.y += (a.ty - a.y) * 0.05;

  const bob = Math.sin(t * 4 + a.x * 0.02) * (coffeeMode ? 1.5 : 2.5);
  const px = a.x;
  const py = a.y + bob;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(a.x, a.y + 16, 14, 5, 0, 0, Math.PI * 2); ctx.fill();

  // Body (pixel-art feel)
  drawRoundRect(px - 11, py - 4, 22, 18, 5, a.color, '#0f172a', 2);
  // Head
  drawRoundRect(px - 10, py - 24, 20, 20, 6, '#fde68a', '#0f172a', 2);
  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(px - 5, py - 16, 3, 4);
  ctx.fillRect(px + 2, py - 16, 3, 4);

  // Selected ring
  if (selectedAgentId === a.id) {
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(a.x, a.y + 16, 20, 8, 0, 0, Math.PI * 2); ctx.stroke();
  }

  // Name badge
  drawRoundRect(px - 36, py + 18, 72, 16, 5, '#0f172a', a.color, 1.5);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 10px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(a.name, px, py + 29);

  // Speech/status bubble
  const msg = coffeeMode ? '☕ Pausa' : a.tasks[a.taskIdx];
  ctx.font = '600 10px Inter, sans-serif';
  const tw = Math.min(180, ctx.measureText(msg).width + 18);
  drawRoundRect(px - tw / 2, py - 50, tw, 20, 8, '#ffffff', '#0f172a', 1.5);
  ctx.fillStyle = '#0f172a';
  ctx.fillText(msg, px, py - 37);
}

function loop() {
  t += 0.04;
  drawParkBackground();
  ROOMS.forEach(drawRoom);
  AGENTS.forEach(drawAgent);
  requestAnimationFrame(loop);
}

selectRoom(ROOMS[1]);
renderSidebar();
loop();
