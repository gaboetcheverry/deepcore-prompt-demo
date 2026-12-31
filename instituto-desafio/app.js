// Instituto Desafío, A.C. — Demo Interactiva Vocero (Sistema de Admisiones con IA)
const GABRIEL_WA = '524611824875';

const FLOWS = {
  maestria: {
    user: 'Hola, buenas tardes. Me interesa información sobre la Maestría.',
    bot: '¡Hola! Qué gusto saludarte 😊 Gracias por escribir a Instituto Desafío.\nNuestra Maestría se cursa en línea y en vivo, con un enfoque vivencial y respaldo RVOE.\n¿Te gustaría que te comparta los horarios disponibles para una sesión informativa?',
    status: '● Asistente IA activo · 24/7',
    stage: 2,
    stageLabel: 'Etapa Kanban: Etapa 2 · Programa identificado (Maestría)',
  },
  doctorado: {
    user: 'Hola, quiero saber requisitos para entrar al Doctorado.',
    bot: '¡Bienvenido(a)! Será un placer orientarte sobre el Doctorado en Instituto Desafío.\nPara avanzar correctamente: ¿ya cuentas con título o grado de Maestría previo?',
    status: '● Asistente IA activo · 24/7',
    stage: 2,
    stageLabel: 'Etapa Kanban: Etapa 2 · Programa identificado (Doctorado)',
  },
  corto: {
    user: '¿Tienen cursos o programas cortos?',
    bot: '¡Sí! Contamos con programas cortos con nuestro enfoque vivencial en línea y en vivo.\n¿Hay algún tema en particular que estés buscando para recomendarte el próximo inicio?',
    status: '● Asistente IA activo · 24/7',
    stage: 2,
    stageLabel: 'Etapa Kanban: Etapa 2 · Programa identificado (Programa corto)',
  },
  beca: {
    user: '¿Cuál es el costo exacto y cómo aplico a una beca o equivalencia?',
    bot: 'Gracias por tu interés 🙌 Para darte información exacta sobre colegiaturas, becas o equivalencias, te estoy comunicando en este momento con nuestro equipo de admisiones.',
    escalate: '⏸ Control humano activado: la IA se pausó automáticamente y transfirió el chat al equipo de Instituto Desafío.',
    status: '● Escalado a asesor humano',
    stage: 4,
    stageLabel: 'Etapa Kanban: Etapa 4 · Documentación / Revisión humana',
  },
  sesion: {
    user: 'Sí, me gustaría agendar una sesión informativa.',
    bot: '¡Excelente decisión! 📅 Compárteme por favor tu nombre completo y correo para registrar tu lugar y enviarte el enlace de la sesión informativa.',
    status: '● Agendamiento registrado',
    stage: 3,
    stageLabel: 'Etapa Kanban: Etapa 3 · Sesión informativa',
  },
};

const waChat = document.getElementById('waChat');
const waStatus = document.getElementById('waStatus');
const waStageTag = document.getElementById('waStageTag');

function renderFlow(key) {
  const f = FLOWS[key];
  if (!f) return;

  let html = `
    <div class="bubble user">${f.user}</div>
    <div class="bubble bot">${f.bot}</div>
  `;
  if (f.escalate) {
    html += `<div class="bubble escalate">${f.escalate}</div>`;
  }
  waChat.innerHTML = html;
  waStatus.textContent = f.status;
  waStageTag.textContent = f.stageLabel;

  document.querySelectorAll('.f-step').forEach((el) => {
    el.classList.toggle('is-highlighted', Number(el.dataset.stage) === f.stage);
  });
}

document.querySelectorAll('.trig-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.trig-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderFlow(btn.dataset.flow);
  });
});

function openWa() {
  const msg = 'Hola Gabriel 👋\nRevisé la demo interactiva del Sistema de Admisiones por WhatsApp con IA para Instituto Desafío, A.C. y me gustaría coordinar los siguientes pasos.';
  window.open(`https://wa.me/${GABRIEL_WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

document.getElementById('navWaBtn').addEventListener('click', openWa);
document.getElementById('footerWaBtn').addEventListener('click', openWa);

// Init
renderFlow('maestria');
