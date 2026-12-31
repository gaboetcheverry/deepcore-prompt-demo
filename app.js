// Deep Core Tech — Prototipo Interactivo MiPyMEs México
// Configura aquí tu número de WhatsApp por defecto (o pasa ?wa=52XXXXXXXXXX en la URL)
const DEFAULT_WHATSAPP_NUMBER = '524611824875';
const urlWaParam = new URLSearchParams(window.location.search).get('wa');

function normalizeMxPhone(raw) {
  const digits = (raw || '').replace(/\D/g, '');
  if (digits.length === 10) return `52${digits}`;
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('52')) return digits;
  return '';
}

const AGENCY_WHATSAPP = normalizeMxPhone(urlWaParam) || DEFAULT_WHATSAPP_NUMBER;

// 8 Integraciones que más venden en MiPyMEs actualmente en México
const INTEGRATIONS = [
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    tag: 'Cierre directo',
    keywords: ['whatsapp', 'wa', 'mensaje', 'bot', 'chat', 'reserva', 'pedido', 'cotiz'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="20" fill="#25D366"/>
      <path d="M33.2 29.5c-.5-.25-2.9-1.43-3.35-1.6-.45-.16-.78-.25-1.1.25-.33.5-1.27 1.6-1.56 1.92-.28.33-.57.37-1.06.12-.5-.25-2.08-.77-3.96-2.44-1.46-1.3-2.45-2.91-2.74-3.4-.28-.5-.03-.76.22-1 .22-.22.5-.57.74-.86.25-.28.33-.49.5-.82.16-.33.08-.61-.04-.86-.12-.25-1.1-2.66-1.51-3.64-.4-.96-.81-.83-1.11-.84h-.95c-.33 0-.86.12-1.31.61-.45.5-1.72 1.68-1.72 4.1s1.76 4.75 2 5.08c.25.33 3.46 5.29 8.39 7.42 1.17.5 2.09.8 2.8 1.03 1.18.38 2.25.32 3.1.2.94-.14 2.9-1.18 3.31-2.33.41-1.15.41-2.13.29-2.33-.12-.2-.45-.33-.95-.58Z" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'mercadopago',
    name: 'Mercado Pago',
    tag: 'QR y MSI',
    keywords: ['mercado pago', 'mercadopago', 'pago', 'cobro', 'msi', 'qr', 'venta', 'tienda', 'online'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <rect width="48" height="48" rx="12" fill="#009EE3" fill-opacity="0.12"/>
      <ellipse cx="24" cy="24" rx="16" ry="11" fill="#009EE3"/>
      <path d="M14 23.5c2.2-2.6 5.2-3 7.6-1.4l2.4 1.6 2.4-1.6c2.4-1.6 5.4-1.2 7.6 1.4" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M17.5 26.8c2 1.4 4.1 2.2 6.5 2.2s4.5-.8 6.5-2.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'spei',
    name: 'SPEI / Transfer',
    tag: 'Sin comisión',
    keywords: ['spei', 'transferencia', 'transfer', 'banco', 'anticipo', 'deposito', 'depósito'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <rect width="48" height="48" rx="12" fill="#0D9488" fill-opacity="0.12"/>
      <path d="M12 18h20l-4-4" stroke="#0D9488" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M36 30H16l4 4" stroke="#14B8A6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="3" fill="#0F766E"/>
    </svg>`,
  },
  {
    id: 'maps',
    name: 'Google Maps',
    tag: 'Clientes locales',
    keywords: ['maps', 'mapa', 'ubicación', 'ubicacion', 'domicilio', 'sucursal', 'local', 'restaurante', 'barbería', 'barberia', 'clínica', 'clinica'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <path d="M24 6c-7.2 0-13 5.7-13 12.8 0 9.6 13 23.2 13 23.2s13-13.6 13-23.2C37 11.7 31.2 6 24 6Z" fill="#EA4335"/>
      <path d="M24 6c-7.2 0-13 5.7-13 12.8 0 2.5.8 5.2 2.1 7.8l10.9-10.9V6Z" fill="#4285F4"/>
      <path d="M24 18.8v23.2c3.5-3.7 13-13.8 13-23.2 0-1.9-.4-3.7-1.1-5.3L24 18.8Z" fill="#34A853"/>
      <circle cx="24" cy="18.6" r="5.3" fill="#fff"/>
      <circle cx="24" cy="18.6" r="2.7" fill="#FBBC05"/>
    </svg>`,
  },
  {
    id: 'calendar',
    name: 'Google Calendar',
    tag: 'Agenda 24/7',
    keywords: ['cita', 'agenda', 'reserva', 'turno', 'calendario', 'calendar', 'barbería', 'barberia', 'clínica', 'clinica', 'dental', 'spa', 'consulta'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <rect x="8" y="10" width="32" height="30" rx="6" fill="#4285F4"/>
      <rect x="12" y="18" width="24" height="18" rx="3" fill="#fff"/>
      <rect x="16" y="7" width="4" height="7" rx="2" fill="#1D4ED8"/>
      <rect x="28" y="7" width="4" height="7" rx="2" fill="#1D4ED8"/>
      <text x="24" y="31.5" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1E40AF">31</text>
    </svg>`,
  },
  {
    id: 'cfdi',
    name: 'Facturación CFDI',
    tag: 'SAT 4.0',
    keywords: ['cfdi', 'factura', 'sat', 'fiscal', 'contable', 'despacho', 'sistema', 'crm', 'empresa', 'b2b'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <rect width="48" height="48" rx="12" fill="#0F766E" fill-opacity="0.12"/>
      <rect x="12" y="8" width="24" height="32" rx="4" fill="#0F766E"/>
      <path d="M17 17h14M17 23h10M17 29h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="31" cy="30" r="6" fill="#10B981"/>
      <path d="m28.5 30 1.8 1.8 3.4-3.6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'meta',
    name: 'Meta Pixel',
    tag: 'IG y FB Ads',
    keywords: ['meta', 'pixel', 'facebook', 'instagram', 'anuncio', 'ads', 'publicidad', 'marketing', 'retargeting'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <path d="M10.5 28.5c0-6.4 3.4-11.5 7.4-11.5 3.1 0 5.4 3 6.1 4.4.7-1.4 3-4.4 6.1-4.4 4 0 7.4 5.1 7.4 11.5 0 4-2.2 6.5-5.3 6.5-2.7 0-4.9-2.2-6.8-5.7l-1.4-2.6-1.4 2.6c-1.9 3.5-4.1 5.7-6.8 5.7-3.1 0-5.3-2.5-5.3-6.5Z" stroke="#0866FF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'stripe',
    name: 'Clip / Stripe',
    tag: 'Tarjetas',
    keywords: ['tarjeta', 'stripe', 'clip', 'suscripción', 'suscripcion', 'recurrente', 'membresía', 'membresia', 'online'],
    icon: `<svg viewBox="0 0 48 48" fill="none">
      <rect x="8" y="8" width="32" height="32" rx="9" fill="#635BFF"/>
      <path d="M29.4 20.4c-.9-.6-2.4-1.1-4.1-1.1-2.5 0-4.1 1.1-4.1 2.9 0 3.2 4.6 2.8 4.6 4.7 0 .8-.7 1.2-1.9 1.2-1.5 0-3.1-.6-4.2-1.3v3.5c1.2.6 2.8 1 4.4 1 2.9 0 4.8-1.2 4.8-3.4 0-3.4-4.7-2.9-4.7-4.8 0-.7.6-1.1 1.6-1.1 1.3 0 2.6.5 3.6 1v-3.6Z" fill="#fff"/>
    </svg>`,
  },
];

// 4 Categorías (chips) que más venden en MiPyMEs de México
const CATEGORIES = {
  tienda: {
    label: 'Tienda / Catálogo',
    prompt: 'Quiero una tienda online para mi negocio con catálogo de productos, carrito, cobros con Mercado Pago o SPEI y cierre de pedidos por WhatsApp.',
    activeIntegrations: ['whatsapp', 'mercadopago', 'spei', 'meta', 'stripe'],
    modules: [
      'Catálogo visual con variantes, precios y fotos HD',
      'Carrito de compras conectado a WhatsApp Business',
      'Pagos con Mercado Pago (QR / MSI), tarjeta y SPEI',
      'Meta Pixel listo para campañas en Instagram y Facebook',
    ],
    previewTitle: 'Tu Tienda Online',
    previewSub: 'Catálogo 24/7 · Envíos nacionales',
    previewItems: [
      { name: 'Producto Estrella', price: '$499 MXN' },
      { name: 'Combo Más Vendido', price: '$899 MXN' },
      { name: 'Pago Mercado Pago', price: 'MSI Activo' },
      { name: 'Pedido por WhatsApp', price: '1 clic' },
    ],
  },
  menu: {
    label: 'Menú y Pedidos',
    prompt: 'Necesito un menú digital para mi restaurante con pedidos a domicilio por WhatsApp, cobro con tarjeta o SPEI y ubicación en Google Maps.',
    activeIntegrations: ['whatsapp', 'mercadopago', 'spei', 'maps', 'meta'],
    modules: [
      'Menú digital QR editable desde el celular',
      'Pedidos para recoger o domicilio directo a WhatsApp',
      'Cobros rápidos con QR de Mercado Pago o SPEI',
      'Botón "Cómo llegar" en Google Maps y reseñas',
    ],
    previewTitle: 'Menú Digital QR',
    previewSub: 'Abierto hoy · Entrega en 30 min',
    previewItems: [
      { name: 'Platillo Especial', price: '$165 MXN' },
      { name: 'Combo para 2', price: '$290 MXN' },
      { name: 'Ubicación Maps', price: 'Ver ruta' },
      { name: 'Pedir por WhatsApp', price: 'Enviar' },
    ],
  },
  agenda: {
    label: 'Agenda y Citas',
    prompt: 'Quiero una página para mi barbería con lista de precios, agenda de citas sincronizada con Google Calendar y recordatorios por WhatsApp.',
    activeIntegrations: ['whatsapp', 'calendar', 'maps', 'mercadopago', 'meta'],
    modules: [
      'Reserva de citas en línea sin contestar mensajes manuales',
      'Sincronización automática con Google Calendar',
      'Recordatorios y confirmaciones por WhatsApp Business',
      'Anticipos con Mercado Pago o SPEI para evitar faltas',
    ],
    previewTitle: 'Agenda en Línea',
    previewSub: 'Reserva tu horario en 30 segundos',
    previewItems: [
      { name: 'Servicio Básico', price: '$250 MXN' },
      { name: 'Paquete Completo', price: '$420 MXN' },
      { name: 'Próximo espacio', price: 'Hoy 5:30 pm' },
      { name: 'Confirmar cita', price: 'WhatsApp' },
    ],
  },
  sistema: {
    label: 'Sistema y CFDI',
    prompt: 'Necesito un sistema para controlar clientes, ventas, cotizaciones, seguimiento por WhatsApp y facturación electrónica CFDI 4.0.',
    activeIntegrations: ['whatsapp', 'cfdi', 'mercadopago', 'spei', 'calendar', 'stripe'],
    modules: [
      'Panel de control de clientes, leads y cotizaciones',
      'Emisión y seguimiento de Facturación CFDI 4.0 (SAT)',
      'Seguimiento automático de ventas por WhatsApp',
      'Control de cobros por SPEI, Mercado Pago y tarjeta',
    ],
    previewTitle: 'Panel MiPyME + CFDI',
    previewSub: 'Ventas, clientes y facturas en un solo lugar',
    previewItems: [
      { name: 'Leads del mes', price: '48 activos' },
      { name: 'Cotizaciones hoy', price: '$24,500' },
      { name: 'Facturas CFDI 4.0', price: 'Listas' },
      { name: 'Cobros conciliados', price: 'SPEI / MP' },
    ],
  },
};

const PLACEHOLDERS = [
  'Por ejemplo: una página para mi barbería con precios, agenda y reservas por WhatsApp.',
  'Por ejemplo: un menú digital para mi taquería con pedidos a domicilio y pago por SPEI.',
  'Por ejemplo: una tienda online de ropa con Mercado Pago y anuncios en Instagram.',
  'Por ejemplo: un sistema para mi clínica dental con citas, seguimiento y facturas CFDI.',
];

const SALES_PRESETS = [
  {
    category: 'agenda',
    title: 'Barbería / Spa / Clínica Dental',
    prompt: 'Quiero una página para mi clínica dental con servicios, agenda en Google Calendar, ubicación en Maps y recordatorios por WhatsApp.',
  },
  {
    category: 'menu',
    title: 'Restaurante / Cafetería / Taquería',
    prompt: 'Necesito un menú digital QR para mi restaurante con pedidos a domicilio por WhatsApp, cobros con Mercado Pago y ubicación en Google Maps.',
  },
  {
    category: 'tienda',
    title: 'Tienda de Ropa / Boutique / Skincare',
    prompt: 'Quiero una tienda online para mi boutique con catálogo, pagos a MSI con Mercado Pago, SPEI y Meta Pixel para Instagram Ads.',
  },
  {
    category: 'sistema',
    title: 'Despacho / Taller / Servicios B2B',
    prompt: 'Necesito un sistema CRM para controlar cotizaciones, cobranza por SPEI, seguimiento por WhatsApp y facturación electrónica CFDI 4.0.',
  },
];

// State
let selectedCategory = null;
let placeholderIdx = 0;

// DOM Elements
const stage = document.getElementById('interactiveStage');
const promptCard = document.getElementById('promptCard');
const promptInput = document.getElementById('promptInput');
const clearPromptBtn = document.getElementById('clearPromptBtn');
const chips = Array.from(document.querySelectorAll('.chip'));
const integrationsGrid = document.getElementById('integrationsGrid');
const connectorPins = document.getElementById('connectorPins');
const wiresSvg = document.getElementById('wiresSvg');
const statusText = document.getElementById('statusText');
const generateBtn = document.getElementById('generateBtn');

// Modals
const demoModal = document.getElementById('demoModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const presetsModal = document.getElementById('presetsModal');
const openPresetsBtn = document.getElementById('openPresetsBtn');
const closePresetsBtn = document.getElementById('closePresetsBtn');
const presetsList = document.getElementById('presetsList');
const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
const testOwnWhatsAppBtn = document.getElementById('testOwnWhatsAppBtn');
const leadNameInput = document.getElementById('leadNameInput');
const leadPhoneInput = document.getElementById('leadPhoneInput');

// Render Integration Tiles
function renderIntegrations() {
  integrationsGrid.innerHTML = INTEGRATIONS.map(
    (item) => `
      <button type="button" class="integration-item" data-integration="${item.id}" title="${item.name} — ${item.tag}">
        <span class="integration-tile">${item.icon}</span>
        <span class="integration-name">${item.name}</span>
        <span class="integration-tag">${item.tag}</span>
      </button>
    `
  ).join('');

  // Allow clicking an integration card to append it to the prompt
  integrationsGrid.querySelectorAll('.integration-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.integration;
      const item = INTEGRATIONS.find((i) => i.id === id);
      if (!item) return;
      const current = promptInput.value.trim();
      if (!current.toLowerCase().includes(item.name.toLowerCase().split(' ')[0])) {
        promptInput.value = current
          ? `${current.replace(/\.$/, '')} + ${item.name}.`
          : `Quiero un sistema para mi negocio conectado con ${item.name}.`;
        updateStateFromPrompt();
      }
      promptInput.focus();
    });
  });
}

// Compute active integration IDs from selected category + typed keywords
function getActiveIntegrations() {
  const text = promptInput.value.toLowerCase().trim();
  const active = new Set();

  if (selectedCategory && CATEGORIES[selectedCategory]) {
    CATEGORIES[selectedCategory].activeIntegrations.forEach((id) => active.add(id));
  }

  if (text.length > 0) {
    INTEGRATIONS.forEach((item) => {
      if (item.keywords.some((kw) => text.includes(kw))) {
        active.add(item.id);
      }
    });
  }

  // Always suggest WhatsApp if user wrote a real sentence
  if (text.length > 10) {
    active.add('whatsapp');
  }

  return Array.from(active);
}

// Infer best category from typed text
function inferCategory() {
  if (selectedCategory) return selectedCategory;
  const text = promptInput.value.toLowerCase();
  if (/menú|menu|restaurante|taco|café|cafe|comida|domicilio/.test(text)) return 'menu';
  if (/cita|agenda|barber|clínica|clinica|dental|spa|salón|salon|reserva/.test(text)) return 'agenda';
  if (/cfdi|factura|sat|crm|panel|despacho|sistema|control/.test(text)) return 'sistema';
  return 'tienda';
}

// Update UI highlights and wires
function applyActiveHighlights() {
  const activeIds = getActiveIntegrations();
  const hasFilter = activeIds.length > 0;

  stage.classList.toggle('is-active', hasFilter);
  clearPromptBtn.hidden = promptInput.value.length === 0;

  // Highlight integration tiles
  integrationsGrid.querySelectorAll('.integration-item').forEach((el) => {
    const id = el.dataset.integration;
    const isActive = activeIds.includes(id);
    el.classList.toggle('is-active', isActive);
    el.classList.toggle('is-dimmed', hasFilter && !isActive);
  });

  // Highlight pins
  connectorPins.querySelectorAll('.connector-pin').forEach((pin) => {
    pin.classList.toggle('is-active', activeIds.includes(pin.dataset.integration));
  });

  // Highlight SVG wires
  wiresSvg.querySelectorAll('.wire-base').forEach((path) => {
    const isActive = activeIds.includes(path.dataset.integration);
    path.classList.toggle('is-active', isActive);
    path.classList.toggle('is-dimmed', hasFilter && !isActive);
  });
  wiresSvg.querySelectorAll('.wire-pulse').forEach((path) => {
    path.classList.toggle('is-active', activeIds.includes(path.dataset.integration));
  });

  // Status message
  if (!hasFilter) {
    statusText.textContent = 'Haz clic en una categoría arriba o escribe tu negocio para ver qué integraciones te convienen';
  } else {
    const catLabel = selectedCategory ? CATEGORIES[selectedCategory].label : 'Recomendado para tu negocio';
    statusText.textContent = `${catLabel}: ${activeIds.length} ${activeIds.length === 1 ? 'integración conectada' : 'integraciones conectadas'} — haz clic en "Ver mi demo gratis"`;
  }
}

function updateStateFromPrompt() {
  const text = promptInput.value.trim();
  if (selectedCategory && text !== CATEGORIES[selectedCategory].prompt && text.length === 0) {
    selectedCategory = null;
    chips.forEach((c) => {
      c.classList.remove('is-selected');
      c.setAttribute('aria-pressed', 'false');
    });
  }
  applyActiveHighlights();
}

// Draw curved SVG Bézier wires from promptCard bottom to each integration tile top
function drawWires() {
  if (window.innerWidth <= 960) {
    wiresSvg.innerHTML = '';
    connectorPins.innerHTML = '';
    return;
  }

  const stageRect = stage.getBoundingClientRect();
  const cardRect = promptCard.getBoundingClientRect();
  const items = Array.from(integrationsGrid.querySelectorAll('.integration-item'));
  const cardWidth = cardRect.width;

  const pinsHtml = [];
  const pathsHtml = [];

  items.forEach((item, idx) => {
    const tile = item.querySelector('.integration-tile');
    const tileRect = tile.getBoundingClientRect();
    const id = item.dataset.integration;

    // Anchor on promptCard bottom edge spaced evenly inside 8%..92%
    const t = items.length === 1 ? 0.5 : idx / (items.length - 1);
    const startX = (cardRect.left - stageRect.left) + cardWidth * (0.09 + t * 0.82);
    const startY = (cardRect.bottom - stageRect.top) + 1;

    // End at top center of the square tile
    const endX = (tileRect.left - stageRect.left) + tileRect.width / 2;
    const endY = (tileRect.top - stageRect.top) - 2;

    // Smooth vertical S-curve
    const midY = startY + (endY - startY) * 0.55;
    const d = `M ${endX.toFixed(1)} ${endY.toFixed(1)} C ${endX.toFixed(1)} ${midY.toFixed(1)}, ${startX.toFixed(1)} ${midY.toFixed(1)}, ${startX.toFixed(1)} ${startY.toFixed(1)}`;

    const pinLeftPct = (0.09 + t * 0.82) * 100;
    pinsHtml.push(`<span class="connector-pin" data-integration="${id}" style="left:${pinLeftPct.toFixed(2)}%"></span>`);

    const delay = (idx * 0.18).toFixed(2);
    pathsHtml.push(`<path class="wire-base" data-integration="${id}" d="${d}" />`);
    pathsHtml.push(`<path class="wire-pulse" data-integration="${id}" d="${d}" style="animation-delay:-${delay}s" />`);
  });

  connectorPins.innerHTML = pinsHtml.join('');
  wiresSvg.setAttribute('viewBox', `0 0 ${stageRect.width} ${stageRect.height}`);
  wiresSvg.innerHTML = `
    <defs>
      <linearGradient id="wirePulseGrad" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0"/>
        <stop offset="50%" stop-color="#06b6d4" stop-opacity="1"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="1"/>
      </linearGradient>
    </defs>
    ${pathsHtml.join('')}
  `;

  applyActiveHighlights();
}

// Rotating placeholders
setInterval(() => {
  if (document.activeElement === promptInput || promptInput.value.length > 0) return;
  placeholderIdx = (placeholderIdx + 1) % PLACEHOLDERS.length;
  promptInput.setAttribute('placeholder', PLACEHOLDERS[placeholderIdx]);
}, 4200);

// Chip click handlers
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const catKey = chip.dataset.category;
    const isSame = selectedCategory === catKey;
    selectedCategory = isSame ? null : catKey;

    chips.forEach((c) => {
      const active = c.dataset.category === selectedCategory;
      c.classList.toggle('is-selected', active);
      c.setAttribute('aria-pressed', String(active));
    });

    if (selectedCategory) {
      promptInput.value = CATEGORIES[selectedCategory].prompt;
    } else {
      promptInput.value = '';
    }
    applyActiveHighlights();
  });
});

promptInput.addEventListener('input', updateStateFromPrompt);
clearPromptBtn.addEventListener('click', () => {
  promptInput.value = '';
  selectedCategory = null;
  chips.forEach((c) => {
    c.classList.remove('is-selected');
    c.setAttribute('aria-pressed', 'false');
  });
  applyActiveHighlights();
  promptInput.focus();
});

// Open Demo Modal
function openDemoModal() {
  const catKey = inferCategory();
  const cat = CATEGORIES[catKey];
  const promptText = promptInput.value.trim() || cat.prompt;
  const activeIds = getActiveIntegrations();
  const finalIds = activeIds.length >= 2 ? activeIds : cat.activeIntegrations;
  const finalIntegrations = INTEGRATIONS.filter((i) => finalIds.includes(i.id));

  document.getElementById('modalCategoryBadge').textContent = cat.label;
  document.getElementById('modalPromptQuote').textContent = `"${promptText}"`;

  document.getElementById('modalModulesList').innerHTML = cat.modules
    .map((m) => `<li>${m}</li>`)
    .join('');

  document.getElementById('modalIntegrations').innerHTML = finalIntegrations
    .map((i) => `<span class="int-pill">${i.name}</span>`)
    .join('');

  document.getElementById('miniPreview').innerHTML = `
    <div class="preview-topbar">
      <span class="preview-dots"><span></span><span></span><span></span></span>
      <span>${cat.previewTitle}</span>
      <span style="color:#06b6d4">● En vivo</span>
    </div>
    <div class="preview-hero">
      <h4>${cat.previewTitle}</h4>
      <p>${cat.previewSub}</p>
    </div>
    <div class="preview-cards">
      ${cat.previewItems
        .map(
          (card) => `
        <div class="preview-card">
          <strong>${card.name}</strong>
          <span>${card.price}</span>
        </div>`
        )
        .join('')}
    </div>
  `;

  demoModal.hidden = false;
  document.body.style.overflow = 'hidden';

  // Store summary for WhatsApp button
  sendWhatsAppBtn.dataset.category = cat.label;
  sendWhatsAppBtn.dataset.prompt = promptText;
  sendWhatsAppBtn.dataset.integrations = finalIntegrations.map((i) => i.name).join(', ');
}

function closeDemoModal() {
  demoModal.hidden = true;
  document.body.style.overflow = '';
}

generateBtn.addEventListener('click', openDemoModal);
closeModalBtn.addEventListener('click', closeDemoModal);
demoModal.addEventListener('click', (e) => {
  if (e.target === demoModal) closeDemoModal();
});

// Live update preview business name & enable user's own WhatsApp test button
function syncLeadPreview() {
  const rawPhone = leadPhoneInput.value;
  const normalized = normalizeMxPhone(rawPhone);
  testOwnWhatsAppBtn.disabled = !normalized;
  if (normalized) {
    testOwnWhatsAppBtn.textContent = `Probar en mi WhatsApp (${rawPhone.trim()}) →`;
  } else {
    testOwnWhatsAppBtn.textContent = 'Probar botón en mi propio WhatsApp →';
  }
}

leadPhoneInput.addEventListener('input', syncLeadPreview);

// Send qualified lead to agency WhatsApp (includes user's own phone if provided)
sendWhatsAppBtn.addEventListener('click', () => {
  const bizName = leadNameInput.value.trim() || 'Mi negocio';
  const userPhone = leadPhoneInput.value.trim();
  const category = sendWhatsAppBtn.dataset.category;
  const promptText = sendWhatsAppBtn.dataset.prompt;
  const integrations = sendWhatsAppBtn.dataset.integrations;

  const lines = [
    `Hola Deep Core Tech 👋`,
    `Acabo de probar la demo interactiva:`,
    `• Negocio: ${bizName}`,
  ];
  if (userPhone) lines.push(`• Mi WhatsApp: ${userPhone}`);
  lines.push(
    `• Categoría: ${category}`,
    `• Integraciones: ${integrations}`,
    `• Idea: ${promptText}`,
    ``,
    `Quiero recibir mi vista previa y opciones de plan.`
  );

  const url = `https://wa.me/${AGENCY_WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
});

// Let the prospect test how their OWN customers would message THEM
testOwnWhatsAppBtn.addEventListener('click', () => {
  const normalized = normalizeMxPhone(leadPhoneInput.value);
  if (!normalized) return;
  const bizName = leadNameInput.value.trim() || 'tu negocio';
  const category = sendWhatsAppBtn.dataset.category;
  const sampleMsg = [
    `Hola ${bizName} 👋`,
    `[Mensaje de prueba desde la demo de Deep Core Tech]`,
    `Así te llegarían los pedidos o citas de "${category}" directo a tu WhatsApp.`,
  ].join('\n');
  window.open(`https://wa.me/${normalized}?text=${encodeURIComponent(sampleMsg)}`, '_blank', 'noopener');
});

// Presets Modal
function renderPresets() {
  presetsList.innerHTML = SALES_PRESETS.map(
    (p, idx) => `
      <button type="button" class="preset-btn" data-preset-idx="${idx}">
        <strong>${p.title}</strong>
        <span>"${p.prompt}"</span>
      </button>
    `
  ).join('');

  presetsList.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = SALES_PRESETS[Number(btn.dataset.presetIdx)];
      selectedCategory = preset.category;
      chips.forEach((c) => {
        const active = c.dataset.category === selectedCategory;
        c.classList.toggle('is-selected', active);
        c.setAttribute('aria-pressed', String(active));
      });
      promptInput.value = preset.prompt;
      applyActiveHighlights();
      presetsModal.hidden = true;
      document.body.style.overflow = '';
    });
  });
}

openPresetsBtn.addEventListener('click', () => {
  presetsModal.hidden = false;
  document.body.style.overflow = 'hidden';
});
closePresetsBtn.addEventListener('click', () => {
  presetsModal.hidden = true;
  document.body.style.overflow = '';
});
presetsModal.addEventListener('click', (e) => {
  if (e.target === presetsModal) {
    presetsModal.hidden = true;
    document.body.style.overflow = '';
  }
});

// Escape key closes modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDemoModal();
    presetsModal.hidden = true;
    document.body.style.overflow = '';
  }
});

// Init
renderIntegrations();
renderPresets();
requestAnimationFrame(() => {
  drawWires();
});
window.addEventListener('resize', drawWires);
window.addEventListener('load', drawWires);
