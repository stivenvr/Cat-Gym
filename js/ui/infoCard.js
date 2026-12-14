/**
 * Updates the top brand header, live BOM metrics cards, and bottom-left technical info card.
 */

export function updateBrandAndBOM(M) {
  const { cfg } = M;

  document.getElementById('brand-title').textContent = cfg.name;
  document.getElementById('brand-sub').textContent = cfg.subtitle;
  const dot = document.getElementById('brand-dot');
  dot.classList.toggle('v2', cfg.accentClass === 'v2');
  dot.classList.toggle('v3', cfg.accentClass === 'v3');
  dot.classList.toggle('v4', cfg.accentClass === 'v4');

  Object.entries(cfg.dockLabels).forEach(([fid, label]) => {
    const el = document.getElementById(`pill-${fid.toLowerCase()}`);
    if (el) el.textContent = label;
  });

  // Live BOM stats
  document.getElementById('bom-mdf').textContent = `${M.newMdfM2.toFixed(2)} m²`;
  document.getElementById('bom-mdf-sub').textContent = `Reusas 7 tablas (${M.reusedMdfM2.toFixed(2)} m²)`;
  document.getElementById('bom-rope').textContent = `${Math.ceil(M.ropeMeters)} m`;

  document.getElementById('bom-3-label').textContent = 'Escalera';
  document.getElementById('bom-stairs').textContent = `${M.stairLen.toFixed(1)} × 16 cm`;
  document.getElementById('bom-angle').textContent = `${M.stairAngleDeg.toFixed(0)}° · ${M.stairRungs} peldaños`;

  document.getElementById('bom-height').textContent = `${M.totalH.toFixed(0)} cm`;
  document.getElementById('bom-footprint').textContent = `${cfg.width} × ${M.totalDepthFootprint.toFixed(0)} cm`;
}

export function renderInfoCard(state, M, famData) {
  const card = document.getElementById('info-card');
  const titleEl = document.getElementById('info-title');
  const subEl = document.getElementById('info-sub');
  const bodyEl = document.getElementById('info-body');
  const { cfg } = M;
  const vClass = cfg.accentClass ? ` ${cfg.accentClass}` : '';
  const badgeClass = `fam-badge${vClass}`;
  const noteClass = `piece-note${vClass}`;

  if (state.selectedPiece) {
    const p = state.selectedPiece;
    titleEl.innerHTML = `<span class="${badgeClass}">${p.fam}</span>${p.name}`;
    subEl.textContent = `Medidas: ${p.dim}`;
    bodyEl.innerHTML = `<div class="${noteClass}">${p.note || 'Pieza del diseño técnico en MDF 15 mm.'}</div>`;
    card.classList.remove('hidden');
    return;
  }

  if (state.selectedFam !== 'ALL' && famData[state.selectedFam]) {
    const f = famData[state.selectedFam];
    titleEl.innerHTML = `<span class="${badgeClass}">${state.selectedFam}</span>${f.title.replace(/^F\d\s—\s/, '')}`;
    subEl.textContent = f.sub;
    const rows = f.cuts
      .map(
        (c) =>
          `<tr><td>${c[0]}</td><td style="text-align:center">${c[1]}</td><td class="dim">${c[2]}</td></tr>`
      )
      .join('');
    bodyEl.innerHTML = `
      <table class="cut-table">
        <thead><tr><th>Pieza</th><th style="text-align:center">Cant.</th><th>Medidas</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="${noteClass}">${f.note}</div>
    `;
    card.classList.remove('hidden');
    return;
  }

  // Overview summary for active version
  titleEl.innerHTML = `<span class="${badgeClass}">${cfg.badge}</span>${cfg.shortName} · 2–3 Gatos`;
  subEl.textContent = `Ancho ${cfg.width} × Fondo ${M.D} × Alto ${M.totalH.toFixed(0)} cm · ${M.postCount} postes`;
  const chips = cfg.spots.map((s) => `<span class="spot-chip">${s}</span>`).join('');
  bodyEl.innerHTML = `
    <div class="${noteClass}">${cfg.summary}</div>
    <div class="spot-list">${chips}</div>
  `;
}
