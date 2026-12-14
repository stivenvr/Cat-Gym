/**
 * Binds all DOM controls (version switcher, views, materials, sliders,
 * multi-cat selector, family dock, measure toggle, and side panel toggles).
 */
export function bindUIControls(state, callbacks) {
  const { onRebuild, onFocusView, onRebuildCats, onToggleMeasure, onClearMeasure } = callbacks;

  // Version switcher (P1 / P2 / P3 / P4)
  document.querySelectorAll('#version-modes .btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextVersion = btn.dataset.version;
      if (state.version === nextVersion) return;

      document.querySelectorAll('#version-modes .btn').forEach((b) => {
        b.classList.remove('active', 'active-v2', 'active-v3', 'active-v4');
      });
      const activeCls =
        nextVersion === 'p4'
          ? 'active-v4'
          : nextVersion === 'p3'
            ? 'active-v3'
            : nextVersion === 'p2'
              ? 'active-v2'
              : 'active';
      btn.classList.add(activeCls);

      state.version = nextVersion;
      state.selectedPiece = null;
      document.getElementById('info-card').classList.remove('hidden');
      onRebuild();
      onFocusView(state.selectedFam);
    });
  });

  // View mode switcher (Armado / Catálogo)
  document.querySelectorAll('#view-modes .btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#view-modes .btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.viewMode = btn.dataset.view;
      state.selectedPiece = null;
      onRebuild();
      onFocusView(state.selectedFam);
    });
  });

  // Material finish selector + top-bar quick Origin toggle
  const btnOrigin = document.getElementById('btn-origin');
  const originHud = document.getElementById('origin-hud');
  let lastNonOriginMat = 'tapizado';

  function syncMaterialUI() {
    const isOrigin = state.matMode === 'origin';
    document.querySelectorAll('#mat-modes .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mat === state.matMode);
    });
    btnOrigin.classList.toggle('active-origin', isOrigin);
    originHud.classList.toggle('hidden', !isOrigin || state.measureMode);
  }

  document.querySelectorAll('#mat-modes .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.matMode = btn.dataset.mat;
      if (state.matMode !== 'origin') lastNonOriginMat = state.matMode;
      syncMaterialUI();
      onRebuild();
    });
  });

  btnOrigin.addEventListener('click', () => {
    state.matMode = state.matMode === 'origin' ? lastNonOriginMat : 'origin';
    syncMaterialUI();
    onRebuild();
  });

  // Bottom family dock
  document.querySelectorAll('#fam-dock .fam-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#fam-dock .fam-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.selectedFam = pill.dataset.fam;
      state.selectedPiece = null;
      document.getElementById('info-card').classList.remove('hidden');
      onRebuild();
      onFocusView(state.selectedFam);
    });
  });

  // Parametric sliders
  const inpDepth = document.getElementById('inp-depth');
  const inpDiam = document.getElementById('inp-diam');
  const inpMidH = document.getElementById('inp-midh');

  inpDepth.addEventListener('input', () => {
    state.balconyDepth = parseFloat(inpDepth.value);
    document.getElementById('val-depth').textContent = `${state.balconyDepth} cm`;
    onRebuild();
  });

  inpDiam.addEventListener('input', () => {
    state.tubeDiam = parseFloat(inpDiam.value);
    document.getElementById('val-diam').textContent = `${state.tubeDiam.toFixed(1)} cm`;
    onRebuild();
  });

  inpMidH.addEventListener('input', () => {
    state.midPostH = parseFloat(inpMidH.value);
    document.getElementById('val-midh').textContent = `${state.midPostH} cm`;
    onRebuild();
  });

  // 3D Dimensions toggle
  document.getElementById('chk-dims').addEventListener('change', (e) => {
    state.showDims = e.target.checked;
    onRebuild();
  });

  // Multi-cat scale count (0, 1, 2, 3 cats)
  document.querySelectorAll('#cat-count-group .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#cat-count-group .seg-btn').forEach((b) => b.classList.remove('active-warm'));
      btn.classList.add('active-warm');
      state.catCount = parseInt(btn.dataset.cats, 10);

      if (state.catCount > 0 && state.viewMode !== 'assembled') {
        document.querySelector('#view-modes .btn[data-view="assembled"]').click();
      } else {
        onRebuildCats();
      }
    });
  });

  // Side panel & mobile collapse
  const sidePanel = document.getElementById('side-panel');
  if (window.innerWidth <= 768) {
    sidePanel.classList.add('collapsed');
  }

  document.getElementById('btn-toggle-panel').addEventListener('click', () => {
    sidePanel.classList.toggle('collapsed');
  });

  document.getElementById('btn-close-panel').addEventListener('click', () => {
    sidePanel.classList.add('collapsed');
  });

  document.getElementById('btn-close-info').addEventListener('click', () => {
    document.getElementById('info-card').classList.add('hidden');
  });

  // Measure tool toggle
  const btnMeasure = document.getElementById('btn-measure');
  const measureHud = document.getElementById('measure-hud');

  btnMeasure.addEventListener('click', () => {
    state.measureMode = !state.measureMode;
    btnMeasure.classList.toggle('active-measure', state.measureMode);
    measureHud.classList.toggle('hidden', !state.measureMode);
    originHud.classList.toggle('hidden', state.matMode !== 'origin' || state.measureMode);
    if (state.measureMode) {
      document.getElementById('info-card').classList.add('hidden');
      sidePanel.classList.add('collapsed');
    }
    onToggleMeasure(state.measureMode);
  });

  document.getElementById('btn-measure-clear').addEventListener('click', () => {
    onClearMeasure();
  });
}
