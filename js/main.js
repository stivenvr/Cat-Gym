import * as THREE from 'three';
import { computeMetrics, getFamilyCatalogData } from './config/designs.js';
import { createSceneContext } from './scene/setup.js';
import { getMaterials } from './scene/materials.js';
import { buildGymScene } from './scene/builders.js';
import { buildCats } from './scene/cats.js';
import { createMeasureTool } from './scene/measure.js';
import { updateBrandAndBOM, renderInfoCard } from './ui/infoCard.js';
import { bindUIControls } from './ui/controls.js';

// ============================================================================
// APPLICATION STATE
// ============================================================================
const state = {
  version: 'p4',          // 'p1' | 'p2' | 'p3' | 'p4'
  viewMode: 'assembled',  // 'assembled' | 'catalog'
  matMode: 'tapizado',    // 'tapizado' | 'mdf' | 'xray'
  selectedFam: 'ALL',     // 'ALL' | 'F1'..'F7'
  selectedPiece: null,
  showDims: true,
  catCount: 3,            // 0 | 1 | 2 | 3
  measureMode: false,
  // Parametric sliders (cm)
  balconyDepth: 65,       // 60..68 (65 matches user's T1/T2!)
  tubeDiam: 8.5,          // 7.0..10.5
  midPostH: 35            // 32..42
};

// ============================================================================
// SCENE & INTERACTION BOOTSTRAP
// ============================================================================
const ctx = createSceneContext(document.getElementById('canvas-container'));
const measureTool = createMeasureTool(ctx.measureGroup);

let pickableMeshes = [];
let catalogAnchors = {};
let highlightMesh = null;

function clearHighlight() {
  if (highlightMesh) {
    highlightMesh.material = highlightMesh.userData._origMat;
    highlightMesh = null;
  }
}

function rebuildAll() {
  clearHighlight();
  measureTool.clear();

  const mats = getMaterials(state.matMode);
  const M = computeMetrics(state);
  const famData = getFamilyCatalogData(state, M);

  const built = buildGymScene(ctx.rootGroup, ctx.dimsGroup, state, mats, M);
  pickableMeshes = built.pickable;
  catalogAnchors = built.catalogAnchors;

  buildCats(ctx.catGroup, state, M);
  updateBrandAndBOM(M);
  renderInfoCard(state, M, famData);
}

function focusView(fam = state.selectedFam) {
  if (state.viewMode === 'catalog') {
    if (fam === 'ALL' || !catalogAnchors[fam]) {
      ctx.animateCameraTo(new THREE.Vector3(0, 200, 470), new THREE.Vector3(0, 18, 0));
    } else {
      const a = catalogAnchors[fam];
      ctx.animateCameraTo(
        new THREE.Vector3(a.target.x + a.dist * 0.25, a.dist * 0.58, a.dist * 0.92),
        a.target
      );
    }
    return;
  }

  // Assembled view camera framing (angled toward left/front to showcase T1 stairs)
  ctx.animateCameraTo(new THREE.Vector3(-125, 118, 215), new THREE.Vector3(0, 74, 5));
}

// ============================================================================
// RAYCASTING (CLICK / TAP PIECE SELECTION & 3D MEASURING)
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPt = { x: 0, y: 0 };

ctx.renderer.domElement.addEventListener('pointerdown', (e) => {
  downPt = { x: e.clientX, y: e.clientY };
});

ctx.renderer.domElement.addEventListener('pointerup', (e) => {
  const dragDist = Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y);
  if (dragDist > 7) return;

  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, ctx.camera);

  if (state.measureMode) {
    const allMeshes = [];
    ctx.rootGroup.traverse((obj) => {
      if (obj.isMesh) allMeshes.push(obj);
    });
    const mHits = raycaster.intersectObjects(allMeshes, false);
    if (mHits.length > 0) {
      measureTool.addPoint(mHits[0].point);
    }
    return;
  }

  const hits = raycaster.intersectObjects(pickableMeshes, false);
  clearHighlight();

  const M = computeMetrics(state);
  const famData = getFamilyCatalogData(state, M);

  if (hits.length > 0) {
    const hit = hits[0].object;
    hit.userData._origMat = hit.material;
    const hiHex =
      state.version === 'p4' ? 0xd97706 : state.version === 'p3' ? 0x059669 : state.version === 'p2' ? 0x7c3aed : 0x0284c7;

    if (Array.isArray(hit.material)) {
      hit.material = hit.material.map((m) => {
        const c = m.clone();
        if (c.emissive) c.emissive.setHex(hiHex);
        if (c.emissiveIntensity !== undefined) c.emissiveIntensity = 0.45;
        return c;
      });
    } else {
      const hiMat = hit.material.clone();
      if (hiMat.emissive) hiMat.emissive.setHex(hiHex);
      if (hiMat.emissiveIntensity !== undefined) hiMat.emissiveIntensity = 0.55;
      hit.material = hiMat;
    }
    highlightMesh = hit;
    state.selectedPiece = hit.userData;
  } else {
    state.selectedPiece = null;
  }

  renderInfoCard(state, M, famData);
});

// ============================================================================
// UI BINDING & RENDER LOOP
// ============================================================================
bindUIControls(state, {
  onRebuild: rebuildAll,
  onFocusView: focusView,
  onRebuildCats: () => buildCats(ctx.catGroup, state, computeMetrics(state)),
  onToggleMeasure: () => measureTool.clear(),
  onClearMeasure: () => measureTool.clear()
});

function animate(now) {
  requestAnimationFrame(animate);
  ctx.update(now);
}

rebuildAll();
focusView('ALL');
requestAnimationFrame(animate);
