import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * Initializes Three.js Scene, Camera, WebGLRenderer, Lights, Floor Grid,
 * OrbitControls, and top-level scene groups.
 */
export function createSceneContext(container) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 1, 3000);
  camera.position.set(150, 130, 210);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minPolarAngle = 0.02;
  controls.maxPolarAngle = Math.PI - 0.02;
  controls.minDistance = 45;
  controls.maxDistance = 1200;

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.0);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
  dirLight.position.set(160, 280, 210);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 20;
  dirLight.shadow.camera.far = 900;
  const dCam = 340;
  dirLight.shadow.camera.left = -dCam;
  dirLight.shadow.camera.right = dCam;
  dirLight.shadow.camera.top = dCam;
  dirLight.shadow.camera.bottom = -dCam;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.52);
  fillLight.position.set(-180, 120, -140);
  scene.add(fillLight);

  // Specular rim light to make transparent acrylic highlights pop
  const rimLight = new THREE.DirectionalLight(0xffffff, 0.45);
  rimLight.position.set(60, 180, -220);
  scene.add(rimLight);

  // Floor Grid & Shadow Catcher
  const gridHelper = new THREE.GridHelper(1100, 55, 0x334155, 0x1e293b);
  gridHelper.position.y = -0.2;
  scene.add(gridHelper);

  const floorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1400, 900),
    new THREE.ShadowMaterial({ opacity: 0.28 })
  );
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = -0.1;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // Organized top-level groups
  const rootGroup = new THREE.Group();
  const dimsGroup = new THREE.Group();
  const catGroup = new THREE.Group();
  const measureGroup = new THREE.Group();
  scene.add(rootGroup, dimsGroup, catGroup, measureGroup);

  // Camera smooth animation helper
  let camAnim = null;

  function animateCameraTo(pos, target, durationMs = 460) {
    camAnim = {
      startPos: camera.position.clone(),
      endPos: pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: target.clone(),
      startTime: performance.now(),
      duration: durationMs
    };
  }

  function update(now) {
    if (camAnim) {
      const t = Math.min(1, (now - camAnim.startTime) / camAnim.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (t >= 1) camAnim = null;
    }
    controls.update();
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return {
    scene,
    camera,
    renderer,
    controls,
    rootGroup,
    dimsGroup,
    catGroup,
    measureGroup,
    animateCameraTo,
    update
  };
}
