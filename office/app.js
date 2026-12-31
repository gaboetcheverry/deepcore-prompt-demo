// Deep Core Tech — Full Ecosystem Pixel-Art Virtual AI Agent Office (9 Rooms · 6 Agents)
const canvas = document.getElementById('officeCanvas');
const ctx = canvas.getContext('2d');

const ROOMS = [
  {
    id: 'eduia360',
    name: 'Ecosistema EduIA 360',
    x: 40, y: 34, w: 310, h: 190,
    floor: '#e8f0fe', tile: '#dae6fc', accent: '#2563eb',
    url: 'http://localhost:3020',
    liveLinks: [
      { label: 'Abrir Twenty CRM (:3020) →', href: 'http://localhost:3020' },
      { label: 'Abrir n8n EduIA (:5678) →', href: 'http://localhost:5678' },
    ],
    badge: 'DOCKER · :3020 / :5678',
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_Diagnostico_Inteligente_v1.0.0',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_3DLab',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_WebAR',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_TwentyCRM',
      'Docker: eduia360-twenty-* · eduia360-n8n',
    ],
    note: '[[Ecosistema EduIA 360]]',
    desc: 'Diagnóstico Inteligente, 3DLab, WebAR, OpenUltron, Twenty CRM y n8n activos en Docker.',
    desk: { x: 120, y: 98, w: 130, h: 40 },
  },
  {
    id: 'jarvis',
    name: 'JARVIS & AIOS 360',
    x: 385, y: 34, w: 310, h: 190,
    floor: '#f1ebfe', tile: '#e4d9fc', accent: '#7c3aed',
    url: 'http://localhost:5678',
    liveLinks: [
      { label: 'Abrir n8n Flujos (:5678) →', href: 'http://localhost:5678' },
    ],
    badge: 'LOCAL · MULTI-AGENTE (:5678)',
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\j.a.r.v.y.s.-ai-assistant',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Documentos\\AIOS360_n8n_Chat_Integration',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\JARVIS_BACKUPS',
    ],
    note: '[[JARVIS y AIOS 360]]',
    desc: 'Asistente JARVIS, AIOS 360, integración n8n/chat y contrato de interoperabilidad con Hermes.',
    desk: { x: 470, y: 98, w: 130, h: 40 },
  },
  {
    id: 'prospector',
    name: 'CRM Prospector Plus',
    x: 730, y: 34, w: 310, h: 190,
    floor: '#fef3e6', tile: '#fce6cc', accent: '#ea580c',
    url: 'http://localhost:3020',
    liveLinks: [
      { label: 'Abrir Twenty CRM (:3020) →', href: 'http://localhost:3020' },
      { label: 'Abrir Vocero CRM (:3050) →', href: 'http://127.0.0.1:3050' },
    ],
    badge: 'DOCKER · :3020 / :3050',
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Documents\\Agente prospección plus',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Agente-Prospeccion-DEMO-EduIA360',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Agente-Prospeccion-ETECME',
    ],
    note: '[[CRM Prospector Plus]]',
    desc: 'Agente prospección plus, demos sectoriales (EduIA 360, ETECME) y CRM Twenty en Docker.',
    desk: { x: 815, y: 98, w: 130, h: 40 },
  },
  // Row 2 (Flagship Web & Identity)
  {
    id: 'mipyme',
    name: 'Demo MiPyME & Studio',
    x: 40, y: 285, w: 310, h: 190,
    floor: '#e6f6fa', tile: '#d4eef5', accent: '#06b6d4',
    url: '../studio/',
    note: '[[Deep Core Tech Demo MiPyME]]',
    desc: 'Landing interactiva con 4 categorías, 8 integraciones de México, WhatsApp por cliente y Studio en vivo.',
    desk: { x: 120, y: 349, w: 130, h: 40 },
  },
  {
    id: 'avatar3d',
    name: 'Avatar Bot 3D Lab',
    x: 385, y: 285, w: 310, h: 190,
    floor: '#efeafa', tile: '#e3dbf7', accent: '#8b5cf6',
    url: '../3d-hero/',
    note: '[[Deep Core Tech Avatar Bot 3D]]',
    desc: 'Hero 3D reactivo al cursor para deepcore.mx con video1.mp4 (derecha) y video2.mp4 (izquierda) en 1080p.',
    desk: { x: 470, y: 349, w: 130, h: 40 },
  },
  {
    id: 'identity',
    name: 'Digital Identity 360',
    x: 730, y: 285, w: 310, h: 190,
    floor: '#e8f5f5', tile: '#d6ebeb', accent: '#0d9488',
    url: 'http://localhost:54323',
    liveLinks: [
      { label: 'Abrir Supabase Studio (:54323) →', href: 'http://localhost:54323' },
      { label: 'Abrir Mailpit (:54324) →', href: 'http://localhost:54324' },
    ],
    badge: 'DOCKER · SUPABASE (:54323)',
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Documents\\DigitalIdentity360',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Tarjeta digital',
      'Docker: supabase_*_digital-identity-360-local',
    ],
    note: '[[Digital Identity 360]]',
    desc: 'Identidad y Tarjeta Digital 360 respaldada por Supabase local (auth, storage y PostgreSQL).',
    desk: { x: 815, y: 349, w: 130, h: 40 },
  },
  // Row 3 (Clients, Ads & Knowledge)
  {
    id: 'desafio',
    name: 'Instituto Desafío (Vocero)',
    x: 40, y: 536, w: 310, h: 190,
    floor: '#e7f6ee', tile: '#d4eedf', accent: '#16a34a',
    url: '../instituto-desafio/',
    note: '[[Instituto Desafio Vocero]]',
    desc: 'Sistema de Admisiones por WhatsApp con IA humanista, Kanban de 5 etapas y control humano total.',
    desk: { x: 120, y: 600, w: 130, h: 40 },
  },
  {
    id: 'metaads',
    name: 'Fábrica Meta Ads',
    x: 385, y: 536, w: 310, h: 190,
    floor: '#fdf3e3', tile: '#f8e6c9', accent: '#f59e0b',
    url: '../meta-ads-factory/',
    note: '[[Fabrica Meta Ads]]',
    desc: 'Lote piloto de 3 anuncios A/B (16:9 y 9:16 con voz dipcór tec) y dashboard CSV con semáforo.',
    desk: { x: 470, y: 600, w: 130, h: 40 },
  },
  {
    id: 'lounge',
    name: 'Ebook Pro & Lounge',
    x: 730, y: 536, w: 310, h: 190,
    floor: '#efe6dc', tile: '#e3d5c6', accent: '#ec4899',
    url: 'http://localhost:9001',
    liveLinks: [
      { label: 'Abrir Penpot Design (:9001) →', href: 'http://localhost:9001' },
      { label: 'Abrir Vocero CRM (:3050) →', href: 'http://127.0.0.1:3050' },
    ],
    badge: 'LOCAL · PENPOT (:9001)',
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Deploy_Netlify_IA_en_tu_bolsillo',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\Uso ético IA en Educación',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Cursos-Talleres',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Documentos\\Sitios web pro',
    ],
    note: '[[Ebook Pro e IA en tu Bolsillo]]',
    desc: 'IA en tu Bolsillo, Ebook Pro, Cursos-Talleres, Penpot Design y zona de café para agentes.',
    desk: { x: 825, y: 608, w: 112, h: 46 },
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
    x: 185, y: 413, tx: 185, ty: 413,
    tasks: ['Editando studio/app.js', 'Desplegando GitHub Pages', 'Revisando 3d-hero/'],
    taskIdx: 0,
  },
  {
    id: 'hermes',
    name: 'Hermes',
    role: 'Nemotron 3.5 · 24/7',
    color: '#f59e0b',
    badge: 'H',
    homeRoom: 'avatar3d',
    x: 535, y: 413, tx: 535, ty: 413,
    tasks: ['Escribiendo relevo-hermes.md', 'Leyendo protocolo.md', 'Sincronizando bóveda'],
    taskIdx: 0,
  },
  {
    id: 'jarvis',
    name: 'JARVIS',
    role: 'AIOS 360 · n8n',
    color: '#7c3aed',
    badge: 'J',
    homeRoom: 'jarvis',
    x: 535, y: 162, tx: 535, ty: 162,
    tasks: ['Orquestando AIOS 360', 'Conectando flujos n8n', 'Revisando contrato MCP'],
    taskIdx: 0,
  },
  {
    id: 'prospector',
    name: 'Prospector',
    role: 'CRM Plus · Twenty',
    color: '#ea580c',
    badge: 'P',
    homeRoom: 'prospector',
    x: 880, y: 162, tx: 880, ty: 162,
    tasks: ['Prospectando MiPyMEs', 'Actualizando Twenty CRM', 'Preparando demo ETECME'],
    taskIdx: 0,
  },
  {
    id: 'vocero',
    name: 'Vocero IA',
    role: 'Admisiones · Desafío',
    color: '#16a34a',
    badge: 'V',
    homeRoom: 'desafio',
    x: 185, y: 664, tx: 185, ty: 664,
    tasks: ['Calificando aspirante', 'Escalando duda de beca', 'Agendando sesión'],
    taskIdx: 0,
  },
  {
    id: 'eduia',
    name: 'EduIA 360',
    role: 'Ebook Pro · Cursos',
    color: '#2563eb',
    badge: 'E',
    homeRoom: 'eduia360',
    x: 185, y: 162, tx: 185, ty: 162,
    tasks: ['Actualizando Diagnóstico', 'Publicando IA en Bolsillo', 'Revisando 3DLab'],
    taskIdx: 0,
  },
];

let selectedRoom = ROOMS[0];
let selectedAgentId = 'antigravity';
let coffeeMode = false;
let t = 0;

const insTitle = document.getElementById('insTitle');
const insDesc = document.getElementById('insDesc');
const insLink = document.getElementById('insLink');
const statWorking = document.getElementById('statWorking');
const liveLog = document.getElementById('liveLog');
const agentList = document.getElementById('agentList');
const searchInput = document.getElementById('searchInput');

const projModal = document.getElementById('projModal');
const pmBadge = document.getElementById('pmBadge');
const pmTitle = document.getElementById('pmTitle');
const pmDesc = document.getElementById('pmDesc');
const pmLinks = document.getElementById('pmLinks');
const pmPaths = document.getElementById('pmPaths');
const pmNote = document.getElementById('pmNote');

function openProjectModal(room) {
  pmBadge.textContent = room.badge || 'PROYECTO LOCAL';
  pmTitle.textContent = room.name;
  pmDesc.textContent = room.desc;
  pmLinks.innerHTML = (room.liveLinks || [])
    .map((l) => `<a href="${l.href}" target="_blank" rel="noopener" class="pm-open">${l.label}</a>`)
    .join('');
  pmPaths.innerHTML = (room.paths || [])
    .map((p) => `<div class="pm-item"><code>${p}</code><button type="button" class="pm-copy" data-path="${p.replace(/"/g, '&quot;')}">Copiar</button></div>`)
    .join('');
  pmNote.textContent = `Nota en Obsidian: ${room.note} (Boveda-Agentes/Proyectos/). Los enlaces localhost solo abren mientras Docker Desktop esté encendido en esta PC.`;
  pmPaths.querySelectorAll('.pm-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.path).then(() => {
        btn.textContent = '¡Copiado!';
        setTimeout(() => { btn.textContent = 'Copiar'; }, 1400);
      });
    });
  });
  projModal.hidden = false;
}

document.getElementById('closeProjModal').addEventListener('click', () => { projModal.hidden = true; });
projModal.addEventListener('click', (e) => { if (e.target === projModal) projModal.hidden = true; });

document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const r = ROOMS.find((rm) => rm.id === btn.dataset.modal);
    if (r) openProjectModal(r);
  });
});

function selectRoom(room) {
  selectedRoom = room;
  insTitle.textContent = room.name;
  insDesc.textContent = `${room.desc} (${room.note})`;
  if (room.liveLinks && room.liveLinks.length) {
    insLink.href = room.liveLinks[0].href;
    insLink.target = '_blank';
    insLink.onclick = null;
    insLink.textContent = room.liveLinks[0].label;
  } else if (room.url) {
    insLink.href = room.url;
    insLink.target = '_blank';
    insLink.onclick = null;
    insLink.textContent = 'Abrir proyecto en vivo →';
  } else {
    insLink.href = '#';
    insLink.target = '_self';
    insLink.textContent = 'Ver rutas y Docker →';
    insLink.onclick = (e) => {
      e.preventDefault();
      openProjectModal(room);
    };
  }
}

function renderSidebar() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = AGENTS.filter((a) => {
    const room = ROOMS.find((r) => r.id === a.homeRoom);
    return !q || a.name.toLowerCase().includes(q) || a.role.toLowerCase().includes(q) || room.name.toLowerCase().includes(q);
  });

  agentList.innerHTML = filtered
    .map((a) => {
      const statusText = coffeeMode ? 'Pausa en Ebook & Lounge' : a.tasks[a.taskIdx];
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
  liveLog.textContent = '● 6 agentes activos en 9 salas';
  renderSidebar();
});

coffeeBtn.addEventListener('click', () => {
  coffeeMode = true;
  coffeeBtn.classList.add('is-active');
  workModeBtn.classList.remove('is-active');
  const spots = [
    { x: 785, y: 590 }, { x: 865, y: 582 }, { x: 950, y: 592 },
    { x: 790, y: 690 }, { x: 880, y: 692 }, { x: 965, y: 688 },
  ];
  AGENTS.forEach((a, i) => { a.tx = spots[i].x; a.ty = spots[i].y; });
  selectRoom(ROOMS.find((r) => r.id === 'lounge'));
  liveLog.textContent = '☕ Pausa de café en Lounge';
  renderSidebar();
});

searchInput.addEventListener('input', renderSidebar);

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

setInterval(() => {
  if (coffeeMode) return;
  AGENTS.forEach((a) => { a.taskIdx = (a.taskIdx + 1) % a.tasks.length; });
  renderSidebar();
}, 4500);

function drawRoundRect(x, y, w, h, r, fill, stroke, lw = 2) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function drawParkBackground() {
  ctx.fillStyle = '#1b3529';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#234435';
  for (let gx = 20; gx < canvas.width; gx += 52) {
    for (let gy = 20; gy < canvas.height; gy += 52) {
      ctx.fillRect(gx, gy, 6, 4);
    }
  }
  // Two sleek hallways connecting the 3 rows of rooms
  [224, 475].forEach((hy) => {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(40, hy, 1000, 61);
    ctx.fillStyle = '#b4c2d4';
    ctx.fillRect(40, hy + 28, 1000, 5);
  });
}

function drawRoom(r) {
  const isSel = selectedRoom && selectedRoom.id === r.id;
  ctx.fillStyle = r.floor;
  ctx.fillRect(r.x, r.y, r.w, r.h);

  ctx.fillStyle = r.tile;
  for (let tx = r.x; tx < r.x + r.w; tx += 26) {
    for (let ty = r.y; ty < r.y + r.h; ty += 26) {
      if (((tx + ty) / 26) % 2 === 0) ctx.fillRect(tx, ty, 26, 26);
    }
  }

  ctx.strokeStyle = isSel ? r.accent : '#1e293b';
  ctx.lineWidth = isSel ? 5 : 3.5;
  ctx.strokeRect(r.x, r.y, r.w, r.h);

  drawRoundRect(r.x + r.w / 2 - 106, r.y - 13, 212, 24, 7, '#0f172a', r.accent, 2);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 11px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(r.name, r.x + r.w / 2, r.y + 3);

  // Furniture
  if (r.id === 'lounge') {
    drawRoundRect(r.desk.x, r.desk.y, r.desk.w, r.desk.h, 6, '#0ea5e9', '#0f172a', 2);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(r.desk.x + r.desk.w / 2, r.desk.y); ctx.lineTo(r.desk.x + r.desk.w / 2, r.desk.y + r.desk.h); ctx.stroke();
    drawRoundRect(r.x + 22, r.y + 36, 76, 26, 7, '#8b5cf6', '#1e1b4b', 2);
  } else {
    drawRoundRect(r.desk.x, r.desk.y, r.desk.w, r.desk.h, 6, '#8d6e63', '#4e342e', 2);
    drawRoundRect(r.desk.x + r.desk.w / 2 - 20, r.desk.y + 6, 40, 16, 4, '#0f172a', r.accent, 2);
    ctx.fillStyle = r.accent;
    ctx.fillRect(r.desk.x + r.desk.w / 2 - 14, r.desk.y + 9, 28, 10);
  }

  // Plant
  ctx.fillStyle = '#7c5338';
  ctx.fillRect(r.x + r.w - 28, r.y + 22, 14, 12);
  ctx.fillStyle = '#15803d';
  ctx.beginPath(); ctx.arc(r.x + r.w - 21, r.y + 18, 10, 0, Math.PI * 2); ctx.fill();
}

function drawAgent(a) {
  a.x += (a.tx - a.x) * 0.05;
  a.y += (a.ty - a.y) * 0.05;
  const bob = Math.sin(t * 4 + a.x * 0.02) * (coffeeMode ? 1.2 : 2.2);
  const px = a.x;
  const py = a.y + bob;

  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(a.x, a.y + 14, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill();

  drawRoundRect(px - 10, py - 3, 20, 16, 5, a.color, '#0f172a', 2);
  drawRoundRect(px - 9, py - 21, 18, 18, 5, '#fde68a', '#0f172a', 2);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(px - 4, py - 14, 2.5, 3.5);
  ctx.fillRect(px + 1.5, py - 14, 2.5, 3.5);

  if (selectedAgentId === a.id) {
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(a.x, a.y + 14, 18, 7, 0, 0, Math.PI * 2); ctx.stroke();
  }

  drawRoundRect(px - 36, py + 15, 72, 15, 5, '#0f172a', a.color, 1.5);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 9.5px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(a.name, px, py + 26);

  const msg = coffeeMode ? '☕ Pausa' : a.tasks[a.taskIdx];
  ctx.font = '600 9.5px Inter, sans-serif';
  const tw = Math.min(180, ctx.measureText(msg).width + 16);
  drawRoundRect(px - tw / 2, py - 44, tw, 18, 7, '#ffffff', '#0f172a', 1.4);
  ctx.fillStyle = '#0f172a';
  ctx.fillText(msg, px, py - 32);
}

function loop() {
  t += 0.04;
  drawParkBackground();
  ROOMS.forEach(drawRoom);
  AGENTS.forEach(drawAgent);
  requestAnimationFrame(loop);
}

selectRoom(ROOMS[0]);
renderSidebar();
loop();
