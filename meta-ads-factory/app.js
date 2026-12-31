// Deep Core Tech — Fábrica de Anuncios Meta Ads & Dashboard Interactivo
const AGENCY_WA = '524611824875';

const AD_PROMPTS = {
  ad1: `GUIÓN AD-01 (Dolor · 9:16 · 19s)
Hook: "¿Tu negocio todavía pierde ventas porque tardas en contestar WhatsApp?"
Cuerpo: Contraste rápido entre mensajes sin leer y una web conectada que agenda, cobra con Mercado Pago / espei y manda el pedido listo a WhatsApp.
Cierre TTS: "Entra a dipcór punto eme equis, dipcór tec."
Prompt Magi 2 (Higgsfield): Hyper-realistic dramatic close-up of a Mexican small business owner at a barber shop counter looking stressed at unanswered phone notifications, then cutting to calm confidence as glowing cyan/violet clean holographic order confirmations appear, cinematic lighting, 9:16 vertical, no text.`,
  ad2: `GUIÓN AD-02 (Demo en Vivo · 16:9 / 9:16 · 20s)
Hook: "Escribe tu giro y mira cómo se arma tu página en vivo."
Cuerpo: Grabación del Studio cambiando nombre, color e integraciones (WhatsApp, Maps, Calendar, ce efe de i) en segundos.
Cierre TTS: "Pruébalo gratis hoy en dipcór punto eme equis."
Prompt Magi 2 (Higgsfield): Sleek over-the-shoulder studio shot of a modern dark-mode laptop displaying glowing violet and cyan connected business cards floating smoothly above the screen, clean shallow depth of field, realistic commercial ad look, no watermark.`,
  ad3: `GUIÓN AD-03 (Oferta / 3D · 9:16 · 15s)
Hook: "No pagues una página a ciegas. Primero mira la de tu negocio."
Cuerpo: Avatar Bot 3D reaccionando al cursor + entrega rápida con dominio, WhatsApp y video promo incluido.
Cierre TTS: "Recibe tu demo en tu WhatsApp desde dipcór tec."
Prompt Magi 2 (Higgsfield): Dramatic dark studio reveal of a minimalist matte black futuristic AI robot avatar with glowing cyan visor turning confidently toward camera as a soft violet rim light flares behind it, crisp commercial 9:16 vertical aesthetic, no text.`,
};

// Escenario de ejemplo inicial (editable o reemplazable vía importación de CSV)
const SAMPLE_ROWS = [
  { name: 'AD-01 · Dolor (WhatsApp)', spend: 450, impressions: 14200, clicks: 312, leads: 18 },
  { name: 'AD-02 · Demo en vivo',     spend: 450, impressions: 15800, clicks: 410, leads: 29 },
  { name: 'AD-03 · Oferta / 3D',      spend: 300, impressions: 9800,  clicks: 118, leads: 4  },
];

let rows = SAMPLE_ROWS.map((r) => ({ ...r }));

const kpiRow = document.getElementById('kpiRow');
const adsTbody = document.getElementById('adsTbody');

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function csvSafeCell(str) {
  const val = String(str ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(val) ? `'${val}` : val;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

function fmtMoney(n) {
  return `$${Math.round(n).toLocaleString('es-MX')}`;
}

function decisionFor(spend, ctr, leads, cpl) {
  if (leads >= 10 && cpl <= 35 && ctr >= 1.8) return { label: 'Escalar', cls: 'status-scale' };
  if (spend >= 250 && (leads <= 4 || cpl > 60)) return { label: 'Pausar', cls: 'status-pause' };
  return { label: 'Iterar hook', cls: 'status-iter' };
}

function renderDashboard() {
  const totalSpend = rows.reduce((s, r) => s + Number(r.spend || 0), 0);
  const totalImp   = rows.reduce((s, r) => s + Number(r.impressions || 0), 0);
  const totalClk   = rows.reduce((s, r) => s + Number(r.clicks || 0), 0);
  const totalLeads = rows.reduce((s, r) => s + Number(r.leads || 0), 0);

  const avgCtr = totalImp > 0 ? (totalClk / totalImp) * 100 : 0;
  const avgCpc = totalClk > 0 ? totalSpend / totalClk : 0;
  const avgCpl = totalLeads > 0 ? totalSpend / totalLeads : 0;

  kpiRow.innerHTML = `
    <div class="kpi"><span>Gasto total</span><strong>${fmtMoney(totalSpend)}</strong></div>
    <div class="kpi"><span>Impresiones</span><strong>${totalImp.toLocaleString('es-MX')}</strong></div>
    <div class="kpi"><span>CTR promedio</span><strong>${avgCtr.toFixed(2)}%</strong></div>
    <div class="kpi"><span>CPC promedio</span><strong>${fmtMoney(avgCpc)}</strong></div>
    <div class="kpi"><span>CPL (WhatsApp)</span><strong>${totalLeads > 0 ? fmtMoney(avgCpl) : '—'}</strong></div>
  `;

  adsTbody.innerHTML = rows
    .map((r, i) => {
      const spend = Number(r.spend || 0);
      const imp = Number(r.impressions || 0);
      const clk = Number(r.clicks || 0);
      const leads = Number(r.leads || 0);
      const ctr = imp > 0 ? (clk / imp) * 100 : 0;
      const cpc = clk > 0 ? spend / clk : 0;
      const cpl = leads > 0 ? spend / leads : 0;
      const dec = decisionFor(spend, ctr, leads, cpl);

      return `
        <tr>
          <td><input class="name-in" type="text" data-i="${i}" data-f="name" value="${escapeHtml(r.name)}" /></td>
          <td><input type="number" min="0" data-i="${i}" data-f="spend" value="${spend}" /></td>
          <td><input type="number" min="0" data-i="${i}" data-f="impressions" value="${imp}" /></td>
          <td><input type="number" min="0" data-i="${i}" data-f="clicks" value="${clk}" /></td>
          <td><input type="number" min="0" data-i="${i}" data-f="leads" value="${leads}" /></td>
          <td>${ctr.toFixed(2)}%</td>
          <td>${clk > 0 ? fmtMoney(cpc) : '—'}</td>
          <td>${leads > 0 ? fmtMoney(cpl) : '—'}</td>
          <td><span class="status-pill ${dec.cls}">${dec.label}</span></td>
        </tr>`;
    })
    .join('');

  adsTbody.querySelectorAll('input').forEach((inp) => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.i);
      const field = inp.dataset.f;
      rows[idx][field] = field === 'name' ? inp.value : Number(inp.value || 0);
      renderDashboard();
    });
  });
}

// Copy ad scripts + Magi 2 prompts
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const text = AD_PROMPTS[btn.dataset.copy];
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const old = btn.textContent;
      btn.textContent = '¡Copiado!';
      setTimeout(() => { btn.textContent = old; }, 1600);
    });
  });
});

// Toolbar actions
document.getElementById('addRowBtn').addEventListener('click', () => {
  rows.push({ name: `AD-0${rows.length + 1} · Nuevo ángulo`, spend: 0, impressions: 0, clicks: 0, leads: 0 });
  renderDashboard();
});

document.getElementById('resetDemoBtn').addEventListener('click', () => {
  rows = SAMPLE_ROWS.map((r) => ({ ...r }));
  renderDashboard();
});

document.getElementById('exportCsvBtn').addEventListener('click', () => {
  const header = 'name,spend,impressions,clicks,leads\n';
  const body = rows.map((r) => `${csvSafeCell(r.name)},${Number(r.spend)||0},${Number(r.impressions)||0},${Number(r.clicks)||0},${Number(r.leads)||0}`).join('\n');
  const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'deepcore-meta-ads-dashboard.csv';
  a.click();
});

document.getElementById('csvInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const lines = String(reader.result || '').trim().split(/\r?\n/);
    if (lines.length < 2) return;
    const parsed = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map((c) => c.replace(/^"|"$/g, '').trim());
      if (cols.length >= 5) {
        parsed.push({
          name: cols[0] || `AD-${i}`,
          spend: Number(cols[1]) || 0,
          impressions: Number(cols[2]) || 0,
          clicks: Number(cols[3]) || 0,
          leads: Number(cols[4]) || 0,
        });
      }
    }
    if (parsed.length) {
      rows = parsed;
      renderDashboard();
    }
  };
  reader.readAsText(file);
});

// Send dashboard summary via WhatsApp
document.getElementById('waReportBtn').addEventListener('click', () => {
  const totalSpend = rows.reduce((s, r) => s + Number(r.spend || 0), 0);
  const totalLeads = rows.reduce((s, r) => s + Number(r.leads || 0), 0);
  const cpl = totalLeads > 0 ? Math.round(totalSpend / totalLeads) : 0;
  const msg = [
    `Reporte Meta Ads — Deep Core Tech`,
    `• Anuncios activos: ${rows.length}`,
    `• Gasto total: ${fmtMoney(totalSpend)} MXN`,
    `• Leads WhatsApp: ${totalLeads}`,
    `• CPL promedio: $${cpl} MXN`,
  ].join('\n');
  window.open(`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

renderDashboard();
