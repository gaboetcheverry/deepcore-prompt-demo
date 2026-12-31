// Deep Core Tech Studio — Live Cursor-Reactive Builder & Showcase
const DEFAULT_WA = '524611824875';
const urlWa = new URLSearchParams(window.location.search).get('wa');

function normalizeMxPhone(raw) {
  const digits = (raw || '').replace(/\D/g, '');
  if (digits.length === 10) return `52${digits}`;
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('52')) return digits;
  return '';
}

const AGENCY_WA = normalizeMxPhone(urlWa) || DEFAULT_WA;

const TEMPLATES = {
  barberia: {
    name: 'Barbería El Rey',
    tagline: 'Cortes clásicos, barba y agenda en 30 segundos',
    badge: 'Agenda y Citas · México',
    cta: 'Reservar por WhatsApp →',
    cardLabel: 'Próximo espacio',
    cardValue: 'Hoy 5:30 pm',
    cardSub: 'Confirmación automática',
    services: [
      { title: 'Corte Clásico', price: '$220 MXN' },
      { title: 'Corte + Barba', price: '$360 MXN' },
      { title: 'Paquete VIP', price: '$490 MXN' },
    ],
  },
  restaurante: {
    name: 'Tacos Don Pepe',
    tagline: 'Menú digital QR y pedidos a domicilio sin comisiones',
    badge: 'Menú y Pedidos · México',
    cta: 'Pedir por WhatsApp →',
    cardLabel: 'Entrega estimada',
    cardValue: '25 – 35 min',
    cardSub: 'Pago QR / SPEI / Efectivo',
    services: [
      { title: 'Orden Pastor (5)', price: '$115 MXN' },
      { title: 'Combo Familiar', price: '$390 MXN' },
      { title: 'Agua Fresca 1L', price: '$45 MXN' },
    ],
  },
  tienda: {
    name: 'Luna Boutique',
    tagline: 'Catálogo 24/7 con envíos a todo México y MSI',
    badge: 'Tienda Online · México',
    cta: 'Comprar por WhatsApp →',
    cardLabel: 'Envío gratis',
    cardValue: 'Desde $899 MXN',
    cardSub: 'Mercado Pago · MSI',
    services: [
      { title: 'Blusa Lino', price: '$499 MXN' },
      { title: 'Set Casual', price: '$899 MXN' },
      { title: 'Bolso Minimal', price: '$650 MXN' },
    ],
  },
  clinica: {
    name: 'Sonrisa Dental',
    tagline: 'Agenda tu valoración sin llamadas y con recordatorios',
    badge: 'Salud y Citas · México',
    cta: 'Agendar valoración →',
    cardLabel: 'Primera visita',
    cardValue: 'Valoración $0',
    cardSub: 'Recordatorio por WhatsApp',
    services: [
      { title: 'Limpieza Ultrasónica', price: '$550 MXN' },
      { title: 'Blanqueamiento LED', price: '$1,800 MXN' },
      { title: 'Ortodoncia Plan', price: '$690 / mes' },
    ],
  },
};

let currentBiz = 'barberia';
let currentTheme = 'deepcore';
let motionOn = true;

// DOM
const bizName = document.getElementById('bizName');
const bizTagline = document.getElementById('bizTagline');
const bizWa = document.getElementById('bizWa');
const mockSite = document.getElementById('mockSite');
const mockNavBrand = document.getElementById('mockNavBrand');
const mockBadge = document.getElementById('mockBadge');
const mockTitle = document.getElementById('mockTitle');
const mockTagline = document.getElementById('mockTagline');
const mockCtaBtn = document.getElementById('mockCtaBtn');
const mockCardLabel = document.getElementById('mockCardLabel');
const mockCardValue = document.getElementById('mockCardValue');
const mockCardSub = document.getElementById('mockCardSub');
const mockServices = document.getElementById('mockServices');
const mockIntPills = document.getElementById('mockIntPills');
const previewUrl = document.getElementById('previewUrl');
const mockHero = document.getElementById('mockHero');
const mockOrb = document.getElementById('mockOrb');
const mockHeroContent = document.getElementById('mockHeroContent');
const mock3dCard = document.getElementById('mock3dCard');
const cursorAura = document.getElementById('cursorAura');
const motionToggleBtn = document.getElementById('motionToggleBtn');

function slugify(str) {
  return (str || 'mi-negocio')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mi-negocio';
}

function getActiveIntegrations() {
  return Array.from(document.querySelectorAll('.int-toggle.is-on')).map((b) => b.dataset.int);
}

function renderSite() {
  const tpl = TEMPLATES[currentBiz];
  const name = bizName.value.trim() || tpl.name;
  const tagline = bizTagline.value.trim() || tpl.tagline;

  mockSite.dataset.theme = currentTheme;
  mockNavBrand.textContent = name;
  mockTitle.textContent = name;
  mockTagline.textContent = tagline;
  mockBadge.textContent = tpl.badge;
  mockCtaBtn.textContent = tpl.cta;
  mockCardLabel.textContent = tpl.cardLabel;
  mockCardValue.textContent = tpl.cardValue;
  mockCardSub.textContent = tpl.cardSub;
  previewUrl.textContent = `${slugify(name)}.deepcore.mx`;

  mockServices.innerHTML = tpl.services
    .map((s) => `<div class="mock-svc"><strong>${s.title}</strong><span>${s.price}</span></div>`)
    .join('');

  const ints = getActiveIntegrations();
  mockIntPills.innerHTML = ints.length
    ? ints.map((i) => `<span class="mock-int-pill">✓ ${i}</span>`).join('')
    : `<span class="mock-int-pill">Activa al menos una integración</span>`;
}

// Business selector
document.querySelectorAll('.biz-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentBiz = btn.dataset.biz;
    document.querySelectorAll('.biz-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    const tpl = TEMPLATES[currentBiz];
    bizName.value = tpl.name;
    bizTagline.value = tpl.tagline;
    renderSite();
  });
});

// Live text inputs
bizName.addEventListener('input', renderSite);
bizTagline.addEventListener('input', renderSite);

// Color swatches
document.querySelectorAll('.swatch').forEach((sw) => {
  sw.addEventListener('click', () => {
    currentTheme = sw.dataset.theme;
    document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('is-active', s === sw));
    renderSite();
  });
});

// Integration toggles
document.querySelectorAll('.int-toggle').forEach((t) => {
  t.addEventListener('click', () => {
    t.classList.toggle('is-on');
    renderSite();
  });
});

// Desktop / Mobile preview switch
document.querySelectorAll('.tool-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tool-btn[data-view]').forEach((b) => b.classList.toggle('is-active', b === btn));
    mockSite.classList.toggle('is-mobile', btn.dataset.view === 'mobile');
  });
});

// 3D Cursor Toggle
motionToggleBtn.addEventListener('click', () => {
  motionOn = !motionOn;
  motionToggleBtn.classList.toggle('is-active', motionOn);
  motionToggleBtn.textContent = motionOn ? '3D Cursor: ON' : '3D Cursor: OFF';
  if (!motionOn) {
    mockOrb.style.transform = '';
    mockHeroContent.style.transform = '';
    mock3dCard.style.transform = '';
  }
});

// Global ambient aura + 3D Cursor-Reactive Hero (mirrors web-3d-animada-ia feel)
document.addEventListener('mousemove', (e) => {
  if (!motionOn) return;
  cursorAura.style.left = `${e.clientX}px`;
  cursorAura.style.top = `${e.clientY}px`;
});

mockHero.addEventListener('mousemove', (e) => {
  if (!motionOn) return;
  const rect = mockHero.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 .. 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  mockOrb.style.transform = `translate(${x * -55}px, ${y * -40}px) scale(1.08)`;
  mockHeroContent.style.transform = `translate(${x * 10}px, ${y * 6}px)`;
  mock3dCard.style.transform = `rotateY(${x * 16}deg) rotateX(${y * -14}deg) translateZ(14px)`;
});

mockHero.addEventListener('mouseleave', () => {
  mockOrb.style.transform = '';
  mockHeroContent.style.transform = '';
  mock3dCard.style.transform = '';
});

// Clicking CTA inside live preview opens the user's OWN WhatsApp if entered, else agency
mockCtaBtn.addEventListener('click', () => {
  const userWa = normalizeMxPhone(bizWa.value);
  const target = userWa || AGENCY_WA;
  const name = bizName.value.trim() || TEMPLATES[currentBiz].name;
  const msg = userWa
    ? `Hola ${name} 👋\n[Prueba en vivo desde Deep Core Tech Studio]\nAsí recibirías los mensajes de tus clientes.`
    : `Hola Deep Core Tech 👋\nProbé el botón en vivo para "${name}". Quiero mi sitio con este diseño.`;
  window.open(`https://wa.me/${target}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

// Launch Site button -> sends full blueprint to Deep Core Tech WhatsApp
function sendOrder() {
  const name = bizName.value.trim() || TEMPLATES[currentBiz].name;
  const userPhone = bizWa.value.trim();
  const ints = getActiveIntegrations().join(', ') || 'Por definir';
  const lines = [
    `Hola Deep Core Tech 👋`,
    `Armé mi sitio en el Studio en vivo:`,
    `• Negocio: ${name}`,
    `• Giro: ${TEMPLATES[currentBiz].badge}`,
    `• Tema: ${currentTheme}`,
    `• Integraciones: ${ints}`,
  ];
  if (userPhone) lines.push(`• Mi WhatsApp: ${userPhone}`);
  lines.push(``, `Quiero lanzarlo con ustedes.`);
  window.open(`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
}

document.getElementById('launchSiteBtn').addEventListener('click', sendOrder);
document.getElementById('headerOrderBtn').addEventListener('click', sendOrder);

// Init
renderSite();
