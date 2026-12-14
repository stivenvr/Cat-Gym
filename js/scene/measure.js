import * as THREE from 'three';
import { createLabelSprite } from './primitives.js';

/**
 * Interactive 3D point-to-point measuring tool working across all views.
 */
export function createMeasureTool(measureGroup) {
  let pts = [];

  const valEl = document.getElementById('measure-val');
  const subEl = document.getElementById('measure-sub');

  function clear() {
    pts = [];
    measureGroup.clear();
    if (valEl) valEl.textContent = 'Modo Medir';
    if (subEl) subEl.textContent = 'Toca el punto A sobre cualquier pieza';
  }

  function addMarker(pt, label) {
    const sp = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, depthTest: false })
    );
    sp.position.copy(pt);
    sp.renderOrder = 100;
    measureGroup.add(sp);

    const badge = createLabelSprite(label, '#0f172a', '#fbbf24', '#f59e0b', 0.65);
    badge.position.copy(pt).add(new THREE.Vector3(0, 4.5, 0));
    measureGroup.add(badge);
  }

  function addPoint(pt) {
    if (pts.length >= 2) clear();
    pts.push(pt.clone());

    if (pts.length === 1) {
      addMarker(pt, 'A');
      valEl.textContent = 'Punto A fijado';
      subEl.textContent = 'Ahora toca el punto B para medir';
      return;
    }

    const [pA, pB] = pts;
    addMarker(pB, 'B');

    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([pA, pB]),
      new THREE.LineBasicMaterial({ color: 0xfbbf24, depthTest: false })
    );
    line.renderOrder = 98;
    measureGroup.add(line);

    const dist = pA.distanceTo(pB);
    const dx = Math.abs(pB.x - pA.x);
    const dy = Math.abs(pB.y - pA.y);
    const dz = Math.abs(pB.z - pA.z);

    const mid = pA.clone().add(pB).multiplyScalar(0.5);
    const distLabel = createLabelSprite(`${dist.toFixed(1)} cm`, 'rgba(15,23,42,0.95)', '#fbbf24', '#f59e0b', 1.05);
    distLabel.position.copy(mid).add(new THREE.Vector3(0, 5.5, 0));
    measureGroup.add(distLabel);

    valEl.textContent = `Distancia: ${dist.toFixed(1)} cm`;
    subEl.textContent = `ΔX ${dx.toFixed(1)} · ΔY ${dy.toFixed(1)} · ΔZ ${dz.toFixed(1)} cm (toca otro punto para remedir)`;
  }

  return { clear, addPoint };
}
