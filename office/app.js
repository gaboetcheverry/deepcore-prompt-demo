// Deep Core Tech — 3D Visual AI Agent Office (using real isometric room & agent PNG assets)
const ROOMS = [
  {
    id: 'eduia360',
    name: 'Ecosistema EduIA 360',
    sub: 'Twenty CRM · n8n · 3DLab',
    img: 'assets/areas/ecosistema-eduia-360.png',
    accent: '#2563eb',
    badge: 'DOCKER · :3020',
    badgeCls: 'docker',
    url: 'http://localhost:3020',
    liveLinks: [
      { label: 'Abrir Twenty CRM (:3020) →', href: 'http://localhost:3020' },
      { label: 'Abrir n8n EduIA (:5678) →', href: 'http://localhost:5678' },
    ],
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_Diagnostico_Inteligente_v1.0.0',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_3DLab',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_WebAR',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\EduIA360_TwentyCRM',
      'Docker: eduia360-twenty-* · eduia360-n8n',
    ],
    note: '[[Ecosistema EduIA 360]]',
    desc: 'Diagnóstico Inteligente, 3DLab, WebAR, OpenUltron, Twenty CRM y n8n activos en Docker.',
  },
  {
    id: 'jarvis',
    name: 'JARVIS & AIOS 360',
    sub: 'Núcleo multi-agente · n8n',
    img: 'assets/areas/jarvis-aios-360.png',
    accent: '#8b5cf6',
    badge: 'DOCKER · :5678',
    badgeCls: 'docker',
    url: 'http://localhost:5678',
    liveLinks: [
      { label: 'Abrir n8n Flujos (:5678) →', href: 'http://localhost:5678' },
    ],
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\j.a.r.v.y.s.-ai-assistant',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Documentos\\AIOS360_n8n_Chat_Integration',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\JARVIS_BACKUPS',
    ],
    note: '[[JARVIS y AIOS 360]]',
    desc: 'Asistente JARVIS, AIOS 360, integración n8n/chat y contrato de interoperabilidad con Hermes.',
  },
  {
    id: 'prospector',
    name: 'CRM Prospector Plus',
    sub: 'Prospección · Twenty CRM',
    img: 'assets/areas/crm-prospector-plus.png',
    accent: '#f97316',
    badge: 'DOCKER · :3020',
    badgeCls: 'docker',
    url: 'http://localhost:3020',
    liveLinks: [
      { label: 'Abrir Twenty CRM (:3020) →', href: 'http://localhost:3020' },
      { label: 'Abrir Vocero CRM (:3050) →', href: 'http://127.0.0.1:3050' },
    ],
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Documents\\Agente prospección plus',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Agente-Prospeccion-DEMO-EduIA360',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Agente-Prospeccion-ETECME',
    ],
    note: '[[CRM Prospector Plus]]',
    desc: 'Agente prospección plus, demos sectoriales (EduIA 360, ETECME) y CRM Twenty en Docker.',
  },
  {
    id: 'mipyme',
    name: 'Demo MiPyME & Studio',
    sub: 'Constructor en vivo · 8 apps MX',
    img: 'assets/areas/demo-mipyme-studio.png',
    accent: '#06b6d4',
    badge: '● EN VIVO',
    badgeCls: 'live',
    url: '../studio/',
    note: '[[Deep Core Tech Demo MiPyME]]',
    desc: 'Landing interactiva con 4 categorías, 8 integraciones de México, WhatsApp por cliente y Studio en vivo.',
  },
  {
    id: 'avatar3d',
    name: 'Avatar Bot 3D Lab',
    sub: 'Clips 1080p reactivos al cursor',
    img: 'assets/areas/avatar-bot-3d-lab.png',
    accent: '#ec4899',
    badge: '● EN VIVO · 3D',
    badgeCls: 'live',
    url: '../3d-hero/',
    note: '[[Deep Core Tech Avatar Bot 3D]]',
    desc: 'Hero 3D reactivo al cursor para deepcore.mx con video1.mp4 (derecha) y video2.mp4 (izquierda) en 1080p.',
  },
  {
    id: 'identity',
    name: 'Digital Identity 360',
    sub: 'Supabase local · Tarjeta Digital',
    img: 'assets/areas/digital-identity-360.png',
    accent: '#14b8a6',
    badge: 'DOCKER · :54323',
    badgeCls: 'docker',
    url: 'http://localhost:54323',
    liveLinks: [
      { label: 'Abrir Supabase Studio (:54323) →', href: 'http://localhost:54323' },
      { label: 'Abrir Mailpit (:54324) →', href: 'http://localhost:54324' },
    ],
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Documents\\DigitalIdentity360',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Tarjeta digital',
      'Docker: supabase_*_digital-identity-360-local',
    ],
    note: '[[Digital Identity 360]]',
    desc: 'Identidad y Tarjeta Digital 360 respaldada por Supabase local (auth, storage y PostgreSQL).',
  },
  {
    id: 'desafio',
    name: 'Instituto Desafío (Vocero)',
    sub: 'WhatsApp IA · Kanban 5 etapas',
    img: 'assets/areas/instituto-desafio-vocero.png',
    accent: '#22c55e',
    badge: '● EN VIVO',
    badgeCls: 'live',
    url: '../instituto-desafio/',
    note: '[[Instituto Desafio Vocero]]',
    desc: 'Sistema de Admisiones por WhatsApp con IA humanista, Kanban de 5 etapas y control humano total.',
  },
  {
    id: 'metaads',
    name: 'Fábrica Meta Ads',
    sub: '3 anuncios A/B · Dashboard CSV',
    img: 'assets/areas/fabrica-meta-ads.png',
    accent: '#f59e0b',
    badge: '● EN VIVO',
    badgeCls: 'live',
    url: '../meta-ads-factory/',
    note: '[[Fabrica Meta Ads]]',
    desc: 'Lote piloto de 3 anuncios A/B (16:9 y 9:16 con voz dipcór tec) y dashboard CSV con semáforo.',
  },
  {
    id: 'lounge',
    name: 'Ebook Pro & Lounge',
    sub: 'Cursos · Penpot (:9001) · Café',
    img: 'assets/areas/ebook-pro-lounge.png',
    accent: '#a855f7',
    badge: 'DOCKER · :9001',
    badgeCls: 'docker',
    url: 'http://localhost:9001',
    liveLinks: [
      { label: 'Abrir Penpot Design (:9001) →', href: 'http://localhost:9001' },
      { label: 'Abrir Vocero CRM (:3050) →', href: 'http://127.0.0.1:3050' },
    ],
    paths: [
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Deploy_Netlify_IA_en_tu_bolsillo',
      'C:\\Users\\Gabriel Etcheverry\\Documents\\Uso ético IA en Educación',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Desktop\\Agencia IA\\Cursos-Talleres',
      'C:\\Users\\Gabriel Etcheverry\\Desktop\\etcheverry\\Documentos\\Sitios web pro',
    ],
    note: '[[Ebook Pro e IA en tu Bolsillo]]',
    desc: 'IA en tu Bolsillo, Ebook Pro, Cursos-Talleres, Penpot Design y zona de café para agentes.',
  },
];

const AGENTS = [
  {
    id: 'antigravity',
    name: 'Antigravity',
    role: 'Principal · Local',
    img: 'assets/agentes/antigravity.png',
    color: '#8b5cf6',
    homeRoom: 'mipyme',
    tasks: ['Editando studio/app.js', 'Desplegando GitHub Pages', 'Revisando 3d-hero/'],
    taskIdx: 0,
  },
  {
    id: 'hermes',
    name: 'Hermes',
    role: 'Nemotron 3.5 · 24/7',
    img: 'assets/agentes/hermes.png',
    color: '#f59e0b',
    homeRoom: 'avatar3d',
    tasks: ['Escribiendo relevo-hermes.md', 'Leyendo protocolo.md', 'Sincronizando bóveda'],
    taskIdx: 0,
  },
  {
    id: 'jarvis',
    name: 'JARVIS',
    role: 'AIOS 360 · n8n',
    img: 'assets/agentes/jarvis.png',
    color: '#a855f7',
    homeRoom: 'jarvis',
    tasks: ['Orquestando AIOS 360', 'Conectando flujos n8n', 'Revisando contrato MCP'],
    taskIdx: 0,
  },
  {
    id: 'prospector',
    name: 'Prospector',
    role: 'CRM Plus · Twenty',
    img: 'assets/agentes/prospector.png',
    color: '#f97316',
    homeRoom: 'prospector',
    tasks: ['Prospectando MiPyMEs', 'Actualizando Twenty CRM', 'Preparando demo ETECME'],
    taskIdx: 0,
  },
  {
    id: 'vocero',
    name: 'Vocero IA',
    role: 'Admisiones · Desafío',
    img: 'assets/agentes/vocero-ia.png',
    color: '#22c55e',
    homeRoom: 'desafio',
    tasks: ['Calificando aspirante', 'Escalando duda de beca', 'Agendando sesión'],
    taskIdx: 0,
  },
  {
    id: 'eduia',
    name: 'EduIA 360',
    role: 'Ebook Pro · Cursos',
    img: 'assets/agentes/eduia-360.png',
    color: '#3b82f6',
    homeRoom: 'eduia360',
    tasks: ['Actualizando Diagnóstico', 'Publicando IA en Bolsillo', 'Revisando 3DLab'],
    taskIdx: 0,
  },
];

let selectedRoom = ROOMS[0];
let selectedAgentId = 'antigravity';
let coffeeMode = false;

const roomsGrid = document.getElementById('roomsGrid');
const agentList = document.getElementById('agentList');
const searchInput = document.getElementById('searchInput');
const statWorking = document.getElementById('statWorking');
const liveLog = document.getElementById('liveLog');
const insBotImg = document.getElementById('insBotImg');
const insTitle = document.getElementById('insTitle');
const insDesc = document.getElementById('insDesc');
const insLink = document.getElementById('insLink');

// Modal refs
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
  pmNote.textContent = `Nota en Obsidian: ${room.note} (Boveda-Agentes/Proyectos/). Los enlaces localhost abren mientras Docker Desktop esté encendido.`;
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
  insBotImg.src = room.id === 'avatar3d' ? '../3d-hero/assets/avatar-neutral.png' : room.img;
  if (room.liveLinks && room.liveLinks.length) {
    insLink.href = room.liveLinks[0].href;
    insLink.target = '_blank';
    insLink.onclick = null;
    insLink.textContent = room.liveLinks[0].label;
  } else {
    insLink.href = room.url;
    insLink.target = '_blank';
    insLink.onclick = null;
    insLink.textContent = 'Abrir proyecto en vivo →';
  }
  renderRooms();
}

function renderRooms() {
  roomsGrid.innerHTML = ROOMS.map((r) => {
    const here = AGENTS.filter((a) => (coffeeMode ? 'lounge' : a.homeRoom) === r.id);
    const dockHtml = here
      .map(
        (a) => `
        <div class="dock-agent" style="--ag-color:${a.color}" title="${a.name}: ${coffeeMode ? 'Pausa de café' : a.tasks[a.taskIdx]}">
          <img src="${a.img}" alt="${a.name}" />
          <span>${coffeeMode ? a.name : a.tasks[a.taskIdx]}</span>
        </div>`
      )
      .join('');

    return `
      <button type="button" class="room-card ${selectedRoom.id === r.id ? 'is-selected' : ''}" data-room="${r.id}" style="--room-accent:${r.accent}">
        <div class="room-media">
          <img src="${r.img}" alt="${r.name}" class="room-photo" loading="lazy" />
          <span class="room-badge ${r.badgeCls}">${r.badge}</span>
          <div class="room-agents-dock">${dockHtml}</div>
        </div>
        <div class="room-body">
          <div>
            <strong>${r.name}</strong>
            <small>${r.sub}</small>
          </div>
          <span class="room-arrow">→</span>
        </div>
      </button>`;
  }).join('');

  roomsGrid.querySelectorAll('.room-card').forEach((card) => {
    card.addEventListener('click', () => {
      const r = ROOMS.find((rm) => rm.id === card.dataset.room);
      if (!r) return;
      selectRoom(r);
      liveLog.textContent = `● Sala activa: ${r.name}`;
      if (r.paths) {
        openProjectModal(r);
      }
    });
  });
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
          <img src="${a.img}" alt="${a.name}" class="ag-img" />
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
  liveLog.textContent = '● 6 agentes activos en 9 salas';
  renderSidebar();
  renderRooms();
});

coffeeBtn.addEventListener('click', () => {
  coffeeMode = true;
  coffeeBtn.classList.add('is-active');
  workModeBtn.classList.remove('is-active');
  selectRoom(ROOMS.find((r) => r.id === 'lounge'));
  liveLog.textContent = '☕ Pausa de café en Lounge';
  renderSidebar();
});

searchInput.addEventListener('input', renderSidebar);

setInterval(() => {
  if (coffeeMode) return;
  AGENTS.forEach((a) => { a.taskIdx = (a.taskIdx + 1) % a.tasks.length; });
  renderSidebar();
  renderRooms();
}, 4800);

selectRoom(ROOMS[0]);
renderSidebar();
