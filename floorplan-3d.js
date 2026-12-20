// Supercraft Media — Interactive Three.js 3D Floor Plan Dollhouse Viewer
// Modern 2BR / 2BA Corner Rental Apartment (1,188 sq ft interior + 108 sq ft terrace)
// Loaded strictly via dynamic import() when user clicks "Explore Live 3D Dollhouse".

import * as THREE from './vendor/three/three.module.min.js';
import { OrbitControls } from './vendor/three/OrbitControls.js';

const UNIT_ROOMS = [
  {
    id: 'overview',
    label: 'Overview',
    name: 'Full 2BR / 2BA Corner Apartment',
    meta: '1,188 sq ft interior + 108 sq ft balcony',
    desc: 'Drag to orbit 360°, scroll or pinch to zoom, and switch lighting or wall height to experience how prospects explore a listing.',
    pos: [-36, 34, 42],
    target: [0, 1.5, 1.5],
    world: null
  },
  {
    id: 'topdown',
    label: 'Top-Down',
    name: 'Orthographic-Style Plan View',
    meta: "44' × 27' main plate · 9.5' ceilings",
    desc: 'Instantly compare circulation, door swings, and sightlines against traditional monochrome portal blueprints.',
    pos: [0.1, 64, 1.5],
    target: [0, 0, 1.5],
    world: null
  },
  {
    id: 'living',
    label: 'Living & Kitchen',
    name: 'Living, Dining & Chef’s Kitchen',
    meta: "20' × 27' open zone · ~540 sq ft",
    desc: 'Fits a full L-sectional, 4-seat round dining table, and 9-ft Calacatta marble waterfall island with generous balcony sightline.',
    pos: [-28, 17, 25],
    target: [-10, 2.0, 2.0],
    world: [-12.5, 4.5, 7.2],
    tag: "Living · 20' × 13'"
  },
  {
    id: 'kitchen',
    label: null,
    name: 'Chef’s Kitchen',
    meta: "14' × 12.5' · Waterfall Island",
    desc: 'Matte charcoal cabinetry, honed Calacatta marble island seating two, stainless appliances, and recessed brass sink.',
    pos: [-16, 14, 10],
    target: [-5.5, 2.2, -6.5],
    world: [-5.5, 4.5, -6.0],
    tag: "Kitchen · 14' × 12.5'"
  },
  {
    id: 'primary',
    label: 'Primary Suite',
    name: 'Primary Bedroom Suite',
    meta: "14' × 15' · 210 sq ft",
    desc: 'Fits a King bed, two nightstands, and full-width built-in wardrobe with comfortable perimeter clearance.',
    pos: [28, 18, 13],
    target: [14.8, 2.2, -6.2],
    world: [15.0, 4.4, -6.0],
    tag: "Primary · 14' × 15'"
  },
  {
    id: 'bed2',
    label: 'Bed 2 / Office',
    name: 'Second Bedroom / Home Office',
    meta: "14' × 12' · 168 sq ft",
    desc: 'Highlights remote-work flexibility: fits a Queen bed plus a dedicated sunlit oak desk setup.',
    pos: [26, 16, 26],
    target: [14.6, 2.0, 7.5],
    world: [15.0, 4.4, 7.2],
    tag: "Bed 2 · 14' × 12'"
  },
  {
    id: 'balcony',
    label: 'Balcony',
    name: 'Private Corner Terrace',
    meta: "18' × 6' · 108 sq ft outdoor",
    desc: 'Basalt pavers, low-iron glass parapet, dual lounge seating, and olive planters framed off the main living wall.',
    pos: [-28, 13, 30],
    target: [-13, 1.8, 16.2],
    world: [-13.0, 3.6, 16.5],
    tag: "Balcony · 18' × 6'"
  },
  {
    id: 'bath',
    label: null,
    name: 'Primary Spa Bath',
    meta: "6' × 11.5' · Porcelain Slab",
    desc: 'Freestanding soaking tub, oak vanity, and frameless walk-in glass shower.',
    pos: [5, 16, -24],
    target: [5, 1.5, -7.5],
    world: [5.0, 4.0, -8.0],
    tag: "Bath 1 · 6' × 11.5'"
  }
];

/* -------------------------------------------------------------------------
 * Procedural Canvas PBR Textures (zero external network requests)
 * ---------------------------------------------------------------------- */
function makeOakTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d4b892';
  ctx.fillRect(0, 0, 512, 512);

  const plankCount = 8;
  const ph = 512 / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const shade = (Math.sin(i * 2.13) * 0.5 + 0.5) * 18 - 9;
    const r = Math.min(255, Math.max(0, 212 + shade));
    const g = Math.min(255, Math.max(0, 184 + shade * 0.9));
    const b = Math.min(255, Math.max(0, 145 + shade * 0.8));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, i * ph, 512, ph);

    // Subtle wood grain streaks
    for (let s = 0; s < 14; s++) {
      const y = i * ph + (s / 14) * ph + Math.sin(i + s) * 1.5;
      ctx.strokeStyle = s % 2 === 0 ? 'rgba(130, 96, 58, 0.14)' : 'rgba(248, 232, 206, 0.18)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + (s % 3 - 1) * 2.2, 340, y - (s % 2) * 2, 512, y);
      ctx.stroke();
    }

    // Horizontal plank seam
    ctx.fillStyle = 'rgba(92, 66, 38, 0.34)';
    ctx.fillRect(0, i * ph, 512, 1.5);

    // Staggered vertical end joint
    const jointX = ((i * 173 + 90) % 440) + 36;
    ctx.fillRect(jointX, i * ph, 1.5, ph);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2.5);
  tex.anisotropy = 4;
  return tex;
}

function makeMarbleTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5f4f0';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 16; i++) {
    ctx.strokeStyle = `rgba(128, 134, 140, ${0.08 + (i % 4) * 0.04})`;
    ctx.lineWidth = 1 + (i % 3) * 1.4;
    ctx.beginPath();
    const startY = (i * 41) % 512;
    ctx.moveTo(0, startY);
    ctx.bezierCurveTo(160, startY + (i % 2 ? 46 : -38), 320, startY + (i % 3 ? -32 : 54), 512, startY + 24);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1.5);
  return tex;
}

function makeTileTexture(base = '#e6e8ea', grout = '#bfc5cb', rep = 4) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = grout;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 124, 124);
  ctx.strokeRect(130, 2, 124, 124);
  ctx.strokeRect(2, 130, 124, 124);
  ctx.strokeRect(130, 130, 124, 124);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rep, rep);
  return tex;
}

function makeRugTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ece6da';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(130, 122, 110, 0.22)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(166, 154, 138, 0.16)';
  for (let i = 0; i < 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'text') node.textContent = v;
    else if (k === 'className') node.className = val(v);
    else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  for (const ch of children) if (ch) node.append(ch);
  return node;
}

function val(x) {
  return x;
}

function hasWebGL() {
  try {
    const test = document.createElement('canvas');
    return Boolean(test.getContext('webgl2') || test.getContext('webgl'));
  } catch {
    return false;
  }
}

export function mountFloorPlan3D(slot) {
  if (!hasWebGL()) {
    slot.replaceChildren(
      el('div', { className: 'webgl-fallback' }, [
        el('strong', { text: 'Interactive WebGL is unavailable in this browser.' }),
        el('p', {
          text: 'Scroll down to compare the 2D Blueprint against the 3D Cutaway Render in our interactive slider.'
        })
      ])
    );
    return;
  }

  let lighting = 'morning';
  let wallMode = 'cutaway';
  let showLabels = true;
  let activeRoomId = 'overview';

  // UI Shell
  const root = el('div', { className: 'dollhouse-root' });
  const viewport = el('div', { className: 'dollhouse-viewport' });
  const labelLayer = el('div', { className: 'dollhouse-labels', 'aria-hidden': 'true' });
  const hintPill = el('div', {
    className: 'dollhouse-hint',
    text: 'Drag to rotate · Scroll to zoom · Right-drag to pan'
  });
  viewport.append(labelLayer, hintPill);

  const controlsBar = el('div', { className: 'dollhouse-controls' });
  const specCard = el('div', { className: 'explorer-spec', 'aria-live': 'polite' });
  const specTitle = el('strong');
  const specMeta = el('span', { className: 'explorer-spec-meta' });
  const specDesc = el('p');
  specCard.append(el('div', { className: 'explorer-spec-head' }, [specTitle, specMeta]), specDesc);

  const updateSpec = (room) => {
    specTitle.textContent = room.name;
    specMeta.textContent = room.meta;
    specDesc.textContent = room.desc;
  };
  updateSpec(UNIT_ROOMS[0]);

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.inlineSize = '100%';
  renderer.domElement.style.blockSize = '100%';
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute(
    'aria-label',
    'Interactive 3D architectural dollhouse model of a 1,188 sq ft 2-bedroom 2-bath corner rental apartment'
  );
  viewport.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#f1eee7');

  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.5, 220);
  camera.position.set(-36, 34, 42);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.maxPolarAngle = Math.PI / 2.08;
  controls.minPolarAngle = 0.08;
  controls.minDistance = 12;
  controls.maxDistance = 95;
  controls.target.set(0, 1.5, 1.5);
  controls.update();

  // Lighting Rig
  const hemi = new THREE.HemisphereLight('#fffaf2', '#b9afa0', 0.92);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#fff2da', 1.65);
  sun.position.set(-32, 46, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 5;
  sun.shadow.camera.far = 130;
  sun.shadow.camera.left = -36;
  sun.shadow.camera.right = 36;
  sun.shadow.camera.top = 32;
  sun.shadow.camera.bottom = -32;
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const rim = new THREE.DirectionalLight('#c8dbe8', 0.42);
  rim.position.set(28, 22, -26);
  scene.add(rim);

  // Warm interior dusk lamps (off in morning, glowing in Golden Dusk)
  const lampLights = [
    new THREE.PointLight('#ffbd73', 0, 26, 1.5), // Living floor lamp
    new THREE.PointLight('#ffba6b', 0, 24, 1.5), // Kitchen island
    new THREE.PointLight('#ffbb70', 0, 20, 1.6), // Primary nightstand
    new THREE.PointLight('#ffbb70', 0, 18, 1.6)  // Bed 2 lamp
  ];
  lampLights[0].position.set(-19.5, 5.2, 2.2);
  lampLights[1].position.set(-5.5, 6.2, -5.8);
  lampLights[2].position.set(19.6, 3.6, -9.8);
  lampLights[3].position.set(19.6, 3.6, 4.6);
  lampLights.forEach((l) => scene.add(l));

  const emissiveBulbs = [];

  // Shared Materials
  const oakTex = makeOakTexture();
  const marbleTex = makeMarbleTexture();
  const bathTileTex = makeTileTexture('#eaeced', '#c4cacf', 3);
  const basaltTex = makeTileTexture('#6a6f75', '#4c5156', 5);
  const rugTex = makeRugTexture();

  const matOak = new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.58, metalness: 0.04 });
  const matMarble = new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.25, metalness: 0.06 });
  const matBathFloor = new THREE.MeshStandardMaterial({ map: bathTileTex, roughness: 0.42, metalness: 0.05 });
  const matTerrace = new THREE.MeshStandardMaterial({ map: basaltTex, roughness: 0.78, metalness: 0.05 });
  const matSlabEdge = new THREE.MeshStandardMaterial({ color: '#393f45', roughness: 0.78 });
  const matWall = new THREE.MeshStandardMaterial({ color: '#f6f3ed', roughness: 0.85 });
  const matWallCap = new THREE.MeshStandardMaterial({ color: '#22272b', roughness: 0.65 });
  const matWoodDark = new THREE.MeshStandardMaterial({ color: '#5c432c', roughness: 0.55 });
  const matWoodLight = new THREE.MeshStandardMaterial({ color: '#b9936c', roughness: 0.52 });
  const matCharcoal = new THREE.MeshStandardMaterial({ color: '#272e34', roughness: 0.48, metalness: 0.12 });
  const matStainless = new THREE.MeshStandardMaterial({ color: '#cfd6db', roughness: 0.28, metalness: 0.78 });
  const matBrass = new THREE.MeshStandardMaterial({ color: '#b7894a', roughness: 0.3, metalness: 0.82 });
  const matSofa = new THREE.MeshStandardMaterial({ color: '#6b7773', roughness: 0.9 });
  const matPillowLight = new THREE.MeshStandardMaterial({ color: '#f2ede4', roughness: 0.9 });
  const matEmerald = new THREE.MeshStandardMaterial({ color: '#145f4d', roughness: 0.84 });
  const matTerracotta = new THREE.MeshStandardMaterial({ color: '#b56e45', roughness: 0.72 });
  const matLinen = new THREE.MeshStandardMaterial({ color: '#f8f6f2', roughness: 0.88 });
  const matRug = new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.95 });
  const matPorcelain = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.18, metalness: 0.08 });
  const matPlant = new THREE.MeshStandardMaterial({ color: '#336149', roughness: 0.72 });
  const matPot = new THREE.MeshStandardMaterial({ color: '#d7cfc4', roughness: 0.8 });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: '#b8d7e0',
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    metalness: 0.1
  });
  const matGroundShadow = new THREE.MeshStandardMaterial({ color: '#e6e1d7', roughness: 1 });

  // Soft studio backdrop stage plane underneath floating dollhouse
  const stagePlane = new THREE.Mesh(new THREE.CircleGeometry(68, 64), matGroundShadow);
  stagePlane.rotation.x = -Math.PI / 2;
  stagePlane.position.y = -1.35;
  stagePlane.receiveShadow = true;
  scene.add(stagePlane);

  // Helper builders
  const box = (w, h, d, mat, x, y, z, parent = scene, cast = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // Floor Slab + Zones
  box(44.8, 1.1, 27.8, matSlabEdge, 0, -0.58, 0, scene, true);
  box(44, 0.08, 27, matOak, 0, 0.01, 0, scene, false);

  // Bath tile overlays
  box(6.0, 0.1, 11.5, matBathFloor, 5.0, 0.03, -7.75, scene, false);
  box(6.0, 0.1, 10.6, matBathFloor, 5.0, 0.03, 8.2, scene, false);

  // Terrace slab & pavers
  box(18.6, 1.0, 6.4, matSlabEdge, -13.0, -0.58, 16.6, scene, true);
  box(18.0, 0.12, 6.0, matTerrace, -13.0, 0.01, 16.5, scene, false);

  // Scalable Dollhouse Wall Group (y-scales cleanly for Cutaway / Full Walls / Floor Only!)
  const wallGroup = new THREE.Group();
  scene.add(wallGroup);
  const BASE_WALL_H = 4.6;
  const wallCapMeshes = [];

  const addWall = (x1, z1, x2, z2, t = 0.65) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;

    const w = new THREE.Mesh(new THREE.BoxGeometry(len, BASE_WALL_H, t), matWall);
    w.position.set(cx, BASE_WALL_H / 2, cz);
    w.rotation.y = -angle;
    w.castShadow = true;
    w.receiveShadow = true;
    wallGroup.add(w);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, 0.14, t + 0.04), matWallCap);
    cap.position.set(cx, BASE_WALL_H + 0.07, cz);
    cap.rotation.y = -angle;
    wallGroup.add(cap);
    wallCapMeshes.push(cap);
  };

  // Perimeter Exterior Walls (with sleek sliding door opening to Balcony!)
  addWall(-22, -13.5, 22, -13.5, 0.8); // North exterior
  addWall(22, -13.5, 22, 13.5, 0.8);   // East exterior
  addWall(-22, -13.5, -22, 13.5, 0.8); // West exterior
  addWall(22, 13.5, -5.5, 13.5, 0.8);  // South exterior right
  addWall(-19.5, 13.5, -22, 13.5, 0.8); // South corner stub

  // Interior Partitions (with clean doorway gaps!)
  addWall(2, -13.5, 2, -5.0, 0.45);     // Primary bath west wall
  addWall(2, 5.2, 2, 13.5, 0.45);       // Guest bath west wall
  addWall(8, -13.5, 8, -4.5, 0.45);     // Primary suite west wall (top)
  addWall(8, 5.0, 8, 13.5, 0.45);       // Bed 2 west wall (bottom)
  addWall(2, -2.0, 5.2, -2.0, 0.45);    // Primary bath south wall
  addWall(2, 2.7, 5.2, 2.7, 0.45);      // Guest bath north wall
  addWall(10.8, 1.5, 22, 1.5, 0.45);    // Divider between Primary & Bed 2

  // Balcony Sliding Glass Door Frame + Glass Parapet
  const glassGroup = new THREE.Group();
  scene.add(glassGroup);
  box(13.8, 4.2, 0.14, matGlass, -12.5, 2.1, 13.5, glassGroup, false);
  box(0.18, 4.2, 0.24, matCharcoal, -12.5, 2.1, 13.5, glassGroup, false);
  box(14.0, 0.18, 0.3, matCharcoal, -12.5, 0.09, 13.5, glassGroup, false);

  // Terrace low-iron glass railings
  box(18.0, 2.9, 0.12, matGlass, -13.0, 1.45, 19.5, scene, false);
  box(0.12, 2.9, 6.0, matGlass, -22.0, 1.45, 16.5, scene, false);
  box(0.12, 2.9, 6.0, matGlass, -4.0, 1.45, 16.5, scene, false);
  box(18.1, 0.1, 0.18, matCharcoal, -13.0, 2.92, 19.5, scene, false);
  box(0.18, 0.1, 6.1, matCharcoal, -22.0, 2.92, 16.5, scene, false);
  box(0.18, 0.1, 6.1, matCharcoal, -4.0, 2.92, 16.5, scene, false);

  // Helpers for plants & lamps
  const addPlant = (x, z, scale = 1) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.68 * scale, 0.52 * scale, 1.25 * scale, 16), matPot);
    pot.position.y = 0.63 * scale;
    pot.castShadow = true;
    g.add(pot);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.11 * scale, 2.0 * scale, 8), matWoodDark);
    stem.position.y = 1.9 * scale;
    g.add(stem);
    [
      [0, 3.0, 0, 0.95],
      [0.45, 2.55, 0.3, 0.72],
      [-0.4, 2.7, -0.25, 0.68],
      [0.15, 3.55, -0.15, 0.62]
    ].forEach(([lx, ly, lz, lr]) => {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(lr * scale, 1), matPlant);
      leaf.position.set(lx * scale, ly * scale, lz * scale);
      leaf.castShadow = true;
      g.add(leaf);
    });
    scene.add(g);
  };

  const addLampShade = (x, y, z, r = 0.45, h = 0.62) => {
    const shadeMat = new THREE.MeshStandardMaterial({
      color: '#f5ead6',
      emissive: '#ffbc6b',
      emissiveIntensity: 0.08,
      roughness: 0.8
    });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r, h, 16), shadeMat);
    shade.position.set(x, y, z);
    scene.add(shade);
    emissiveBulbs.push(shadeMat);
  };

  // --- LIVING & DINING SALON ---
  box(11.6, 0.08, 8.2, matRug, -11.5, 0.07, 6.2, scene, false);

  // L-shaped Sectional Sofa
  box(8.8, 0.85, 3.0, matSofa, -12.0, 0.85, 3.1);
  box(8.8, 1.35, 0.65, matSofa, -12.0, 1.8, 1.9);
  box(0.65, 1.05, 3.0, matSofa, -16.2, 1.55, 3.1);
  // Chaise arm extending +Z on left
  box(3.0, 0.85, 3.4, matSofa, -14.9, 0.85, 6.1);
  box(0.65, 1.05, 3.4, matSofa, -16.2, 1.55, 6.1);
  // Base plinth
  box(8.5, 0.42, 2.8, matWoodDark, -12.0, 0.22, 3.1);
  box(2.8, 0.42, 3.2, matWoodDark, -14.9, 0.22, 6.1);
  // Throw pillows
  box(1.1, 1.0, 0.35, matEmerald, -14.7, 1.75, 2.65);
  box(1.1, 1.0, 0.35, matPillowLight, -13.2, 1.75, 2.65);
  box(1.1, 1.0, 0.35, matTerracotta, -9.2, 1.75, 2.65);

  // Walnut Coffee Table
  box(4.2, 0.24, 2.3, matWoodDark, -10.8, 1.15, 6.9);
  box(0.24, 1.0, 1.8, matWoodDark, -12.5, 0.52, 6.9);
  box(0.24, 1.0, 1.8, matWoodDark, -9.1, 0.52, 6.9);
  // Tabletop book + tray
  box(1.1, 0.1, 0.8, matPillowLight, -11.4, 1.32, 6.8, scene, false);
  box(0.9, 0.08, 0.9, matCharcoal, -10.0, 1.31, 7.0, scene, false);

  // TV Credenza facing sofa (along right side of rug near X=-2)
  box(1.4, 1.5, 6.2, matWoodLight, -2.5, 0.78, 6.8);
  box(0.18, 2.15, 3.9, matCharcoal, -2.5, 2.75, 6.8);

  // Living Floor Lamp
  const fPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.9, 10), matBrass);
  fPole.position.set(-19.5, 2.48, 2.2);
  scene.add(fPole);
  addLampShade(-19.5, 5.15, 2.2, 0.65, 0.88);
  addPlant(-20.0, 10.6, 1.15);

  // Round Dining Table + 4 Chairs
  const dTop = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 0.2, 28), matWoodLight);
  dTop.position.set(-16.2, 2.45, -6.4);
  dTop.castShadow = true;
  dTop.receiveShadow = true;
  scene.add(dTop);
  const dBase = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.95, 2.38, 18), matCharcoal);
  dBase.position.set(-16.2, 1.2, -6.4);
  scene.add(dBase);
  [
    [0, -2.9],
    [0, 2.9],
    [-2.9, 0],
    [2.9, 0]
  ].forEach(([ox, oz]) => {
    box(1.3, 0.22, 1.3, matPillowLight, -16.2 + ox, 1.48, -6.4 + oz);
    box(1.15, 1.2, 1.15, matCharcoal, -16.2 + ox, 0.72, -6.4 + oz);
  });

  // --- CHEF'S KITCHEN ---
  // Back run base cabinets + marble counter
  box(13.2, 2.85, 2.3, matCharcoal, -4.8, 1.44, -12.0);
  box(13.4, 0.18, 2.45, matMarble, -4.8, 2.96, -12.0);
  // Stainless refrigerator
  box(2.7, 6.2, 2.5, matStainless, 0.4, 3.12, -11.9);
  // Cooktop plate
  box(2.8, 0.08, 1.7, new THREE.MeshStandardMaterial({ color: '#111417', roughness: 0.2 }), -5.8, 3.08, -12.0, scene, false);
  // Waterfall Calacatta Marble Island
  box(8.8, 2.85, 3.2, matWoodLight, -5.6, 1.44, -6.2);
  box(9.1, 0.2, 3.4, matMarble, -5.6, 2.96, -6.2);
  box(0.22, 2.9, 3.4, matMarble, -10.05, 1.45, -6.2);
  box(0.22, 2.9, 3.4, matMarble, -1.15, 1.45, -6.2);
  // Recessed sink + brass faucet
  box(1.9, 0.08, 1.2, matStainless, -4.8, 3.08, -6.2, scene, false);
  const fStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.1, 10), matBrass);
  fStem.position.set(-4.8, 3.6, -6.85);
  scene.add(fStem);
  // Two bar stools on living side
  [-7.2, -4.0].forEach((sx) => {
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.54, 0.18, 18), matCharcoal);
    seat.position.set(sx, 2.05, -4.0);
    seat.castShadow = true;
    scene.add(seat);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.35, 1.98, 12), matBrass);
    leg.position.set(sx, 1.0, -4.0);
    scene.add(leg);
  });

  // --- PRIMARY SUITE ---
  box(10.0, 0.07, 8.6, matRug, 15.2, 0.06, -6.0, scene, false);
  // Upholstered King Bed
  box(6.4, 1.3, 6.8, matWoodLight, 17.6, 0.68, -6.2);
  box(6.2, 0.72, 6.5, matLinen, 17.6, 1.68, -6.2);
  box(6.25, 0.3, 2.3, matEmerald, 16.5, 2.02, -6.2); // folded emerald throw oriented nicely
  box(0.45, 3.2, 6.8, matSofa, 20.9, 1.65, -6.2); // headboard
  // Layered pillows
  box(1.15, 0.45, 2.4, matPillowLight, 19.7, 2.22, -7.8);
  box(1.15, 0.45, 2.4, matPillowLight, 19.7, 2.22, -4.6);
  // Dual Nightstands + Lamps
  box(1.6, 1.65, 1.8, matWoodDark, 20.1, 0.84, -10.5);
  box(1.6, 1.65, 1.8, matWoodDark, 20.1, 0.84, -1.9);
  addLampShade(20.1, 2.35, -10.5, 0.4, 0.56);
  addLampShade(20.1, 2.35, -1.9, 0.4, 0.56);
  // Built-in wardrobe
  box(6.4, 4.4, 1.8, matWoodLight, 12.2, 2.22, -12.1);

  // --- BEDROOM 2 / HOME OFFICE ---
  box(8.8, 0.07, 7.6, matRug, 15.4, 0.06, 7.2, scene, false);
  // Queen Bed
  box(5.4, 1.25, 6.4, matWoodDark, 17.8, 0.64, 6.4);
  box(5.2, 0.68, 6.2, matLinen, 17.8, 1.62, 6.4);
  box(5.25, 0.25, 2.1, matTerracotta, 16.8, 1.96, 6.4);
  box(0.42, 3.0, 5.8, matCharcoal, 20.7, 1.54, 6.4);
  box(1.0, 0.42, 2.1, matPillowLight, 19.7, 2.16, 5.0);
  box(1.0, 0.42, 2.1, matPillowLight, 19.7, 2.16, 7.8);
  // Nightstand + lamp
  box(1.4, 1.5, 1.5, matWoodLight, 20.0, 0.78, 2.8);
  addLampShade(20.0, 2.2, 2.8, 0.36, 0.5);
  // WFH Oak Desk + Chair + Monitor
  box(4.6, 0.18, 2.1, matWoodLight, 12.0, 2.45, 11.7);
  box(0.2, 2.38, 1.8, matCharcoal, 9.9, 1.2, 11.7);
  box(0.2, 2.38, 1.8, matCharcoal, 14.1, 1.2, 11.7);
  box(1.7, 1.1, 0.1, matCharcoal, 12.0, 3.2, 12.2);
  box(1.4, 0.2, 1.4, matSofa, 12.0, 1.5, 9.8);
  box(1.4, 1.2, 0.22, matSofa, 12.0, 2.15, 9.2);

  // --- BATHROOMS ---
  // Primary Bath freestanding soaking tub
  const tub = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.25, 1.85, 24), matPorcelain);
  tub.scale.set(1.5, 1, 0.85);
  tub.position.set(5.0, 0.94, -10.8);
  tub.castShadow = true;
  scene.add(tub);
  // Primary vanity
  box(1.6, 2.5, 4.0, matWoodLight, 3.05, 1.26, -6.2);
  box(1.68, 0.14, 4.1, matMarble, 3.05, 2.58, -6.2);
  // Guest bath walk-in glass shower + vanity
  box(5.4, 0.18, 3.4, matBathFloor, 5.0, 0.14, 11.4, scene, false);
  box(3.4, 3.8, 0.12, matGlass, 4.0, 1.9, 9.7, glassGroup, false);
  box(1.6, 2.5, 3.4, matWoodLight, 3.05, 1.26, 6.9);
  box(1.68, 0.14, 3.5, matMarble, 3.05, 2.58, 6.9);
  // Porcelain toilets
  box(1.2, 1.25, 1.8, matPorcelain, 6.8, 0.65, -4.4);
  box(1.2, 1.25, 1.8, matPorcelain, 6.8, 0.65, 6.8);

  // --- PRIVATE BALCONY ---
  [-17.2, -9.2].forEach((bx) => {
    box(2.3, 0.82, 2.2, matWoodLight, bx, 0.48, 16.5);
    box(2.1, 0.3, 2.0, matPillowLight, bx, 1.0, 16.5);
    box(2.1, 0.95, 0.32, matPillowLight, bx, 1.45, 17.4);
  });
  const patioTable = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.8, 1.35, 18), matCharcoal);
  patioTable.position.set(-13.2, 0.68, 16.8);
  patioTable.castShadow = true;
  scene.add(patioTable);
  addPlant(-20.4, 18.0, 0.9);
  addPlant(-5.6, 18.0, 0.9);

  // 3D→2D Room Labels
  const labelNodes = UNIT_ROOMS.filter((r) => r.world).map((room) => {
    const btn = el('button', {
      type: 'button',
      className: 'dollhouse-label',
      text: room.tag || room.name
    });
    btn.style.pointerEvents = 'auto';
    btn.addEventListener('click', () => flyToRoom(room));
    labelLayer.append(btn);
    return { room, btn, vec: new THREE.Vector3(...room.world) };
  });

  // Smooth Camera Transition State
  let camGoal = null;
  const flyToRoom = (room) => {
    activeRoomId = room.id;
    camGoal = {
      pos: new THREE.Vector3(...room.pos),
      target: new THREE.Vector3(...room.target)
    };
    updateSpec(room);
    syncPresetButtons();
  };

  // Controls Cancel Auto-Glide on Manual Drag
  controls.addEventListener('start', () => {
    camGoal = null;
  });

  // Resize handling
  const resize = () => {
    const w = viewport.clientWidth || 800;
    const h = viewport.clientHeight || 450;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(viewport);

  // Lighting Mode Switcher
  const applyLighting = (mode) => {
    lighting = mode;
    const isDusk = mode === 'dusk';
    scene.background.set(isDusk ? '#1b2230' : '#f1eee7');
    matGroundShadow.color.set(isDusk ? '#141a24' : '#e6e1d7');
    hemi.color.set(isDusk ? '#7590bd' : '#fffaf2');
    hemi.groundColor.set(isDusk ? '#262120' : '#b9afa0');
    hemi.intensity = isDusk ? 0.45 : 0.92;
    sun.color.set(isDusk ? '#f5a562' : '#fff2da');
    sun.intensity = isDusk ? 0.62 : 1.65;
    sun.position.set(isDusk ? 34 : -32, isDusk ? 18 : 46, isDusk ? 22 : 26);
    rim.intensity = isDusk ? 0.25 : 0.42;
    renderer.toneMappingExposure = isDusk ? 1.15 : 1.06;

    lampLights.forEach((l) => {
      l.intensity = isDusk ? 22 : 0;
    });
    emissiveBulbs.forEach((m) => {
      m.emissiveIntensity = isDusk ? 2.4 : 0.08;
    });
    viewport.dataset.mood = mode;
  };

  // Wall Mode Switcher
  const applyWallMode = (mode) => {
    wallMode = mode;
    const scaleY = mode === 'full' ? 1.9 : mode === 'floor' ? 0.08 : 1.0;
    wallGroup.scale.y = scaleY;
    glassGroup.visible = mode !== 'floor';
    wallCapMeshes.forEach((cap) => {
      cap.scale.y = 1 / scaleY;
    });
  };

  // Build Toolbar
  const makeGroup = (label, opts, current, onPick) => {
    const g = el('div', { className: 'chip-group', role: 'group', 'aria-label': label });
    g.append(el('span', { className: 'chip-group-label', text: label }));
    const btns = [];
    opts.forEach((opt) => {
      const b = el('button', {
        type: 'button',
        className: 'chip-btn',
        'aria-pressed': String(opt.key === current),
        text: opt.label
      });
      b.addEventListener('click', () => {
        btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        onPick(opt.key);
      });
      btns.push(b);
      g.append(b);
    });
    return { g, btns };
  };

  const presetRooms = UNIT_ROOMS.filter((r) => r.label);
  const presetUI = makeGroup(
    'Camera',
    presetRooms.map((r) => ({ key: r.id, label: r.label })),
    activeRoomId,
    (k) => {
      const r = UNIT_ROOMS.find((x) => x.id === k);
      if (r) flyToRoom(r);
    }
  );
  const syncPresetButtons = () => {
    presetRooms.forEach((r, idx) => {
      presetUI.btns[idx]?.setAttribute('aria-pressed', String(r.id === activeRoomId));
    });
  };

  const lightUI = makeGroup(
    'Lighting',
    [
      { key: 'morning', label: 'Morning Sun' },
      { key: 'dusk', label: 'Golden Dusk' }
    ],
    lighting,
    (k) => applyLighting(k)
  );

  const wallUI = makeGroup(
    'Walls',
    [
      { key: 'cutaway', label: 'Cutaway' },
      { key: 'full', label: 'Full Height' },
      { key: 'floor', label: 'Floor Only' }
    ],
    wallMode,
    (k) => applyWallMode(k)
  );

  const labelsBtn = el('button', {
    type: 'button',
    className: 'chip-btn',
    'aria-pressed': 'true',
    text: 'Room Labels'
  });
  labelsBtn.addEventListener('click', () => {
    showLabels = !showLabels;
    labelsBtn.setAttribute('aria-pressed', String(showLabels));
    labelLayer.hidden = !showLabels;
  });

  controlsBar.append(presetUI.g, lightUI.g, wallUI.g, labelsBtn);
  root.append(viewport, controlsBar, specCard);
  slot.replaceChildren(root);

  // Render Loop (paused safely if canvas leaves DOM)
  let rafId = 0;
  const proj = new THREE.Vector3();
  const animate = () => {
    if (!viewport.isConnected) {
      if (ro) ro.disconnect();
      renderer.dispose();
      return;
    }
    rafId = requestAnimationFrame(animate);

    if (camGoal) {
      camera.position.lerp(camGoal.pos, 0.085);
      controls.target.lerp(camGoal.target, 0.085);
      if (camera.position.distanceTo(camGoal.pos) < 0.18 && controls.target.distanceTo(camGoal.target) < 0.12) {
        camGoal = null;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    if (showLabels) {
      const w = viewport.clientWidth;
      const h = viewport.clientHeight;
      for (const { btn, vec } of labelNodes) {
        proj.copy(vec).project(camera);
        if (proj.z > 1 || proj.x < -1.05 || proj.x > 1.05 || proj.y < -1.05 || proj.y > 1.05) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
        } else {
          const sx = (proj.x * 0.5 + 0.5) * w;
          const sy = (-proj.y * 0.5 + 0.5) * h;
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'auto';
          btn.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%)`;
        }
      }
    }
  };

  animate();
  return () => {
    cancelAnimationFrame(rafId);
    if (ro) ro.disconnect();
    controls.dispose();
    renderer.dispose();
  };
}
