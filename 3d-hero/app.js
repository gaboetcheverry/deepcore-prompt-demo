// Deep Core Tech — Avatar Bot 3D Cursor-Reactive Hero (deepcore.mx)
const AGENCY_WA = '524611824875';

const stage = document.getElementById('heroStage');
const ambientGlow = document.getElementById('ambientGlow');
const avatarHalo = document.getElementById('avatarHalo');
const avatarTilt = document.getElementById('avatarTilt');
const avatarRim = document.getElementById('avatarRim');
const cardLeft = document.getElementById('cardLeft');
const cardRight = document.getElementById('cardRight');
const dirIndicator = document.getElementById('dirIndicator');

const vidRight = document.getElementById('vidRight');
const vidLeft = document.getElementById('vidLeft');

let videoMode = false;

// Auto-detect if user uploaded public/video1.mp4 & public/video2.mp4 (web-3d-animada-ia flow)
Promise.all([
  fetch('public/video1.mp4', { method: 'HEAD' }).then((r) => r.ok).catch(() => false),
  fetch('public/video2.mp4', { method: 'HEAD' }).then((r) => r.ok).catch(() => false),
]).then(([has1, has2]) => {
  if (has1 && has2) {
    videoMode = true;
    vidRight.hidden = false;
    vidLeft.hidden = false;
    avatarTilt.style.opacity = '0';
    vidRight.play().catch(() => {});
    vidLeft.play().catch(() => {});
    dirIndicator.textContent = '● Modo Video 3D activo';
  }
});

// Cursor-reactive tilt + directional side-card lighting
function handlePointer(clientX, clientY) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const nx = Math.max(-1, Math.min(1, (clientX / w) * 2 - 1)); // -1 (left) .. +1 (right)
  const ny = Math.max(-1, Math.min(1, (clientY / h) * 2 - 1));

  // Ambient glow follows cursor
  const pctX = (clientX / w) * 100;
  const pctY = (clientY / h) * 100;
  const color = nx < 0 ? 'rgba(139,92,246,0.22)' : 'rgba(6,182,212,0.22)';
  ambientGlow.style.background = `radial-gradient(640px circle at ${pctX}% ${pctY}%, ${color}, rgba(37,99,235,0.09) 45%, transparent 72%)`;

  // Highlight active side card
  cardLeft.classList.toggle('is-lit-left', nx < -0.15);
  cardRight.classList.toggle('is-lit-right', nx > 0.15);

  if (videoMode) {
    // Smooth directional crossfade between video1 (right) and video2 (left)
    if (nx > 0.08) {
      vidRight.classList.add('is-visible');
      vidLeft.classList.remove('is-visible');
      dirIndicator.textContent = '→ Agentes IA & Automatización';
    } else if (nx < -0.08) {
      vidLeft.classList.add('is-visible');
      vidRight.classList.remove('is-visible');
      dirIndicator.textContent = '← Sistemas Web & Apps';
    }
  } else {
    // Buttery 3D tilt + rim light tracking on neutral Avatar Bot frame
    avatarTilt.style.transform = `rotateY(${nx * 14}deg) rotateX(${ny * -9}deg) scale(1.04)`;
    avatarHalo.style.transform = `translate(${nx * 36}px, ${ny * 24}px)`;
    avatarRim.style.opacity = String(0.35 + Math.abs(nx) * 0.55);
    if (nx > 0.15) {
      dirIndicator.textContent = '→ Mirando: Agentes IA';
    } else if (nx < -0.15) {
      dirIndicator.textContent = '← Mirando: Sistemas Web';
    } else {
      dirIndicator.textContent = '↔ Mueve el cursor';
    }
  }
}

document.addEventListener('mousemove', (e) => handlePointer(e.clientX, e.clientY));
stage.addEventListener('mouseleave', () => {
  avatarTilt.style.transform = '';
  avatarHalo.style.transform = '';
  cardLeft.classList.remove('is-lit-left');
  cardRight.classList.remove('is-lit-right');
  dirIndicator.textContent = '↔ Mueve el cursor';
});

// Copy prompt buttons
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const el = document.getElementById(btn.dataset.copy);
    if (!el) return;
    navigator.clipboard.writeText(el.textContent.trim()).then(() => {
      const old = btn.textContent;
      btn.textContent = '¡Copiado!';
      setTimeout(() => { btn.textContent = old; }, 1600);
    });
  });
});

// WhatsApp CTAs
function openWa() {
  const msg = 'Hola Deep Core Tech 👋\nVi el prototipo del Avatar Bot 3D para deepcore.mx y quiero implementar algo así.';
  window.open(`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}
document.getElementById('navWaBtn').addEventListener('click', openWa);
document.getElementById('bottomWaBtn').addEventListener('click', openWa);
