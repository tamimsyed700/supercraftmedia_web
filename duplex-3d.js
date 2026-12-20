// Supercraft Media — Interactive Three.js 3D Tour: 3BR + Den Two-Level Duplex
// Faithfully modeled from the 2-level duplex floor plan (Level 1 + Level 2) with
// Side-by-Side, Stacked 2-Story, Level 1, and Level 2 views + Guided Room Tour.

import * as THREE from './vendor/three/three.module.min.js';
import { OrbitControls } from './vendor/three/OrbitControls.js';

const SIDE_OFFSET = 14.8; // X offset for Side-by-Side layout (Level 1 at -14.8, Level 2 at +14.8)
const STACK_HEIGHT = 10.6; // Vertical cutaway spacing for Stacked Duplex mode

function makePresets(layout) {
  const l1x = layout === 'side' ? -SIDE_OFFSET : 0;
  const l2x = layout === 'side' ? SIDE_OFFSET : 0;
  const l2y = layout === 'stacked' ? STACK_HEIGHT : 0;

  if (layout === 'stacked') {
    return [
      {
        id: 'overview',
        label: '2-Story View',
        name: 'Stacked 2-Level 3BR + Den Duplex',
        meta: 'Level 1 + Level 2 vertically aligned · 3 Bed · 2 Bath · Den',
        desc: 'Orbit 360° around both stacked stories to see how the U-shaped staircase links the main living floor to the private upper bedrooms and den.',
        pos: [-34, 29, 44],
        target: [0, 5.5, 0]
      },
      {
        id: 'living',
        label: 'Living & Kitchen',
        name: 'Level 1 — Living/Dining & Galley Kitchen',
        meta: "Living 12'-0\" × 11'-7\" · Galley R/Range/DW",
        desc: 'Open living/dining zone with patio access paired with a streamlined vertical galley kitchen and adjacent coat closet.',
        pos: [-24, 13, 18],
        target: [-5, 1.8, -1.5]
      },
      {
        id: 'primary',
        label: 'Primary Suite',
        name: 'Level 1 — Primary Bedroom & Bath',
        meta: "Primary 10'-10\" × 14'-0\" · Walk-In Closet",
        desc: 'Main-floor primary bedroom with dual windows, reach-in + spacious walk-in closets, and full alcove-tub bathroom.',
        pos: [24, 14, -18],
        target: [6, 1.8, -6]
      },
      {
        id: 'bed2',
        label: 'Bed 2 & Laundry',
        name: 'Level 2 — Bedroom 2, W/D & Bath 2',
        meta: "Bed 2 11'-4\" × 13'-10\" · In-Unit Laundry",
        desc: 'Generous second bedroom with spacious walk-in closet, dedicated washer/dryer alcove, and full second bathroom.',
        pos: [-24, l2y + 15, 16],
        target: [-6.5, l2y + 1.8, -1.0]
      },
      {
        id: 'den',
        label: 'Bed 3 & Den',
        name: 'Level 2 — Bedroom 3 & Home-Office Den',
        meta: "Bed 3 11'-5\" × 11'-4\" · Den 11'-5\" × 8'-2\"",
        desc: 'Third bedroom with walk-in closet plus a bright open den staged for remote work right off the upper stair landing.',
        pos: [24, l2y + 15, 18],
        target: [6, l2y + 1.8, 1.5]
      }
    ];
  }

  return [
    {
      id: 'overview',
      label: layout === 'side' ? 'Both Levels' : layout === 'level1' ? 'Level 1' : 'Level 2',
      name:
        layout === 'side'
          ? '3BR + Den Duplex — Both Levels Side-by-Side'
          : layout === 'level1'
            ? 'Level 1 — Living, Kitchen & Primary Suite'
            : 'Level 2 — Bedrooms 2 & 3, Den & Laundry',
      meta: '3 Bed · 2 Bath · Den · 3 Walk-In Closets · In-Unit W/D',
      desc: 'Drag to orbit 360°, scroll to zoom, switch to Stacked 2-Story mode, or start the guided room-by-room 3D tour.',
      pos: layout === 'side' ? [0, 48, 46] : [0, 34, 34],
      target: [0, 1.2, 0]
    },
    {
      id: 'topdown',
      label: 'Top-Down',
      name: 'Overhead Architectural Plan View',
      meta: '100% matched to the 2D portal floor plan',
      desc: 'Compare exact room proportions, door swings, closet storage, and staircase flow from directly overhead.',
      pos: layout === 'side' ? [0.1, 74, 1.2] : [0.1, 52, 1.0],
      target: [0, 0, 0]
    },
    {
      id: 'living',
      label: 'Living & Kitchen',
      name: 'Level 1 — Living/Dining & Galley Kitchen',
      meta: "Living 12'-0\" × 11'-7\" · Fridge, Range, Sink & DW",
      desc: 'Sunlit living/dining room with patio door and compact 4-seat dining table connected to the full galley kitchen.',
      pos: [l1x - 21, 17, 17],
      target: [l1x - 4.5, 1.8, -1.5]
    },
    {
      id: 'primary',
      label: 'Primary Suite',
      name: 'Level 1 — Primary Bedroom, Closets & Bath',
      meta: "Primary 10'-10\" × 14'-0\" · Dual Closets",
      desc: 'Private main-level primary suite with king/queen bed clearance, reach-in + spacious walk-in closet, and full bath.',
      pos: [l1x + 21, 18, -17],
      target: [l1x + 5.8, 1.8, -4.5]
    },
    {
      id: 'bed2',
      label: 'Bed 2 & W/D',
      name: 'Level 2 — Bedroom 2, Walk-In Closet & Laundry',
      meta: "Bed 2 11'-4\" × 13'-10\" · In-Unit W/D + Bath 2",
      desc: 'Large upper bedroom with spacious walk-in closet, separate laundry alcove, and full tub/shower bathroom.',
      pos: [l2x - 21, 18, 16],
      target: [l2x - 6.0, 1.8, 0.5]
    },
    {
      id: 'den',
      label: 'Bed 3 & Den',
      name: 'Level 2 — Bedroom 3 & Open Work-From-Home Den',
      meta: "Bed 3 11'-5\" × 11'-4\" · Den 11'-5\" × 8'-2\"",
      desc: 'Third bedroom with walk-in closet overlooking a bright bonus den furnished with oak desk and reading chair.',
      pos: [l2x + 22, 18, 17],
      target: [l2x + 5.8, 1.8, 1.2]
    }
  ];
}

const DUPLEX_LABELS = [
  { level: 1, preset: 'living', pos: [-5.5, 4.4, -10.5], text: "Living/Dining · 12'×11'7\"" },
  { level: 1, preset: 'living', pos: [-4.5, 4.2, 8.8], text: 'Galley Kitchen' },
  { level: 1, preset: 'primary', pos: [6.2, 4.4, -9.5], text: "Primary · 10'10\"×14'" },
  { level: 1, preset: 'primary', pos: [6.5, 4.0, 6.8], text: 'Bath 1' },
  { level: 2, preset: 'bed2', pos: [-6.0, 4.4, -9.5], text: "Bed 2 · 11'4\"×13'10\"" },
  { level: 2, preset: 'bed2', pos: [-9.5, 4.0, 5.5], text: 'W/D' },
  { level: 2, preset: 'den', pos: [6.0, 4.4, -10.8], text: "Bed 3 · 11'5\"×11'4\"" },
  { level: 2, preset: 'den', pos: [6.2, 4.2, 5.5], text: "Den · 11'5\"×8'2\"" }
];

/* -------------------------------------------------------------------------
 * Procedural Canvas PBR Textures (zero external files)
 * ---------------------------------------------------------------------- */
function makeOakTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d4b892';
  ctx.fillRect(0, 0, 512, 512);
  const planks = 8;
  const ph = 512 / planks;
  for (let i = 0; i < planks; i++) {
    const shade = (Math.sin(i * 2.13) * 0.5 + 0.5) * 18 - 9;
    ctx.fillStyle = `rgb(${212 + shade},${184 + shade * 0.9},${145 + shade * 0.8})`;
    ctx.fillRect(0, i * ph, 512, ph);
    for (let s = 0; s < 12; s++) {
      const y = i * ph + (s / 12) * ph;
      ctx.strokeStyle = s % 2 ? 'rgba(248,232,206,0.18)' : 'rgba(128,94,56,0.14)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + 2, 340, y - 2, 512, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(90,64,38,0.34)';
    ctx.fillRect(0, i * ph, 512, 1.5);
    ctx.fillRect(((i * 173 + 90) % 440) + 36, i * ph, 1.5, ph);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.5, 3.2);
  tex.anisotropy = 4;
  return tex;
}

function makeTileTexture(base = '#eceee9', grout = '#c4cacf', rep = 3) {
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
  ctx.fillStyle = '#ede7dc';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(130,122,110,0.22)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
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
    else if (k === 'className') node.className = v;
    else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  for (const ch of children) if (ch) node.append(ch);
  return node;
}

function hasWebGL() {
  try {
    const t = document.createElement('canvas');
    return Boolean(t.getContext('webgl2') || t.getContext('webgl'));
  } catch {
    return false;
  }
}

export function mountDuplex3D(slot) {
  if (!hasWebGL()) {
    slot.replaceChildren(
      el('div', { className: 'webgl-fallback' }, [
        el('strong', { text: 'Interactive WebGL is unavailable in this browser.' }),
        el('p', { text: 'Use the 2D ↔ 3D slider above to inspect the photorealistic 2-level duplex render.' })
      ])
    );
    return () => {};
  }

  let layoutMode = 'side'; // 'side' | 'stacked' | 'level1' | 'level2'
  let lighting = 'morning';
  let wallMode = 'cutaway';
  let showLabels = true;
  let activePresetId = 'overview';
  let touring = false;
  let tourIndex = 0;
  let tourTimer = 0;

  const root = el('div', { className: 'dollhouse-root' });
  const viewport = el('div', { className: 'dollhouse-viewport' });
  const labelLayer = el('div', { className: 'dollhouse-labels', 'aria-hidden': 'true' });
  const hintPill = el('div', {
    className: 'dollhouse-hint',
    text: 'Drag to orbit 360° · Scroll to zoom · Switch Side-by-Side / Stacked 2-Story'
  });
  viewport.append(labelLayer, hintPill);

  const controlsBar = el('div', { className: 'dollhouse-controls' });
  const specCard = el('div', { className: 'explorer-spec', 'aria-live': 'polite' });
  const specTitle = el('strong');
  const specMeta = el('span', { className: 'explorer-spec-meta' });
  const specDesc = el('p');
  specCard.append(el('div', { className: 'explorer-spec-head' }, [specTitle, specMeta]), specDesc);

  const updateSpec = (p) => {
    specTitle.textContent = p.name;
    specMeta.textContent = p.meta;
    specDesc.textContent = p.desc;
  };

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
    'Interactive Three.js 3D tour of a 2-level 3-bedroom plus den duplex floor plan with Level 1 and Level 2'
  );
  viewport.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#f1eee7');

  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.5, 260);
  camera.position.set(0, 48, 46);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.maxPolarAngle = Math.PI / 2.08;
  controls.minPolarAngle = 0.08;
  controls.minDistance = 12;
  controls.maxDistance = 115;
  controls.target.set(0, 1.2, 0);
  controls.update();

  // Lighting
  const hemi = new THREE.HemisphereLight('#fffaf2', '#b9afa0', 0.94);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#fff2da', 1.65);
  sun.position.set(-34, 52, 28);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 5;
  sun.shadow.camera.far = 160;
  sun.shadow.camera.left = -42;
  sun.shadow.camera.right = 42;
  sun.shadow.camera.top = 42;
  sun.shadow.camera.bottom = -42;
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const rim = new THREE.DirectionalLight('#c8dbe8', 0.42);
  rim.position.set(32, 24, -28);
  scene.add(rim);

  // Materials
  const matOak = new THREE.MeshStandardMaterial({ map: makeOakTexture(), roughness: 0.58, metalness: 0.04 });
  const matTile = new THREE.MeshStandardMaterial({ map: makeTileTexture(), roughness: 0.42, metalness: 0.05 });
  const matRug = new THREE.MeshStandardMaterial({ map: makeRugTexture(), roughness: 0.94 });
  const matSlab = new THREE.MeshStandardMaterial({ color: '#393f45', roughness: 0.78 });
  const matWall = new THREE.MeshStandardMaterial({ color: '#f6f3ed', roughness: 0.85 });
  const matWallCap = new THREE.MeshStandardMaterial({ color: '#22272b', roughness: 0.65 });
  const matWoodDark = new THREE.MeshStandardMaterial({ color: '#5c432c', roughness: 0.55 });
  const matWoodLight = new THREE.MeshStandardMaterial({ color: '#bc966e', roughness: 0.52 });
  const matCharcoal = new THREE.MeshStandardMaterial({ color: '#272e34', roughness: 0.48, metalness: 0.12 });
  const matStainless = new THREE.MeshStandardMaterial({ color: '#cfd6db', roughness: 0.28, metalness: 0.78 });
  const matCounter = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.28 });
  const matSofa = new THREE.MeshStandardMaterial({ color: '#7a847e', roughness: 0.9 });
  const matPillow = new THREE.MeshStandardMaterial({ color: '#f3eee5', roughness: 0.9 });
  const matLinen = new THREE.MeshStandardMaterial({ color: '#f8f6f2', roughness: 0.88 });
  const matEmerald = new THREE.MeshStandardMaterial({ color: '#145f4d', roughness: 0.84 });
  const matSage = new THREE.MeshStandardMaterial({ color: '#7e9682', roughness: 0.86 });
  const matTerra = new THREE.MeshStandardMaterial({ color: '#b56e45', roughness: 0.8 });
  const matPorcelain = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.18, metalness: 0.06 });
  const matPlant = new THREE.MeshStandardMaterial({ color: '#336149', roughness: 0.72 });
  const matPot = new THREE.MeshStandardMaterial({ color: '#d7cfc4', roughness: 0.8 });
  const matGround = new THREE.MeshStandardMaterial({ color: '#e6e1d7', roughness: 1 });
  const matStackPost = new THREE.MeshStandardMaterial({ color: '#8f4d21', transparent: true, opacity: 0.4 });

  const stagePlane = new THREE.Mesh(new THREE.CircleGeometry(84, 64), matGround);
  stagePlane.rotation.x = -Math.PI / 2;
  stagePlane.position.y = -1.35;
  stagePlane.receiveShadow = true;
  scene.add(stagePlane);

  // Subtle corner guide rods visible ONLY in Stacked 2-Story mode
  const stackGuides = new THREE.Group();
  stackGuides.visible = false;
  [
    [-11.8, -16.3],
    [11.8, -16.3],
    [11.8, 16.3],
    [-6.3, 16.3]
  ].forEach(([gx, gz]) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, STACK_HEIGHT, 8), matStackPost);
    rod.position.set(gx, STACK_HEIGHT / 2, gz);
    stackGuides.add(rod);
  });
  scene.add(stackGuides);

  const BASE_WALL_H = 4.6;
  const wallGroups = [];
  const wallCapMeshes = [];
  const duskLights = [];
  const emissiveShades = [];

  const box = (w, h, d, mat, x, y, z, parent, cast = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  const makeWallAdder = (parent) => {
    const wg = new THREE.Group();
    parent.add(wg);
    wallGroups.push(wg);
    return (x1, z1, x2, z2, t = 0.5) => {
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
      wg.add(w);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, 0.14, t + 0.04), matWallCap);
      cap.position.set(cx, BASE_WALL_H + 0.07, cz);
      cap.rotation.y = -angle;
      wg.add(cap);
      wallCapMeshes.push(cap);
    };
  };

  const addLamp = (parent, x, y, z, r = 0.38, addLight = false) => {
    const shadeMat = new THREE.MeshStandardMaterial({
      color: '#f5ead6',
      emissive: '#ffbd70',
      emissiveIntensity: 0.08,
      roughness: 0.8
    });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r, r * 1.4, 14), shadeMat);
    shade.position.set(x, y, z);
    parent.add(shade);
    emissiveShades.push(shadeMat);
    if (addLight) {
      const pt = new THREE.PointLight('#ffbd70', 0, 22, 1.5);
      pt.position.set(x, y + 0.6, z);
      parent.add(pt);
      duskLights.push(pt);
    }
  };

  const addBed = (parent, x, z, headDir, throwMat, w = 5.4, l = 6.4) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    if (headDir === 'east') g.rotation.y = 0;
    else if (headDir === 'west') g.rotation.y = Math.PI;
    box(l, 1.15, w, matWoodLight, 0, 0.58, 0, g);
    box(l - 0.2, 0.65, w - 0.2, matLinen, 0, 1.48, 0, g);
    box(2.1, 0.24, w - 0.15, throwMat, -1.1, 1.82, 0, g);
    box(0.38, 2.9, w, matSofa, l / 2 + 0.12, 1.5, 0, g);
    box(1.0, 0.4, w * 0.4, matPillow, l / 2 - 0.8, 2.0, -w * 0.24, g);
    box(1.0, 0.4, w * 0.4, matPillow, l / 2 - 0.8, 2.0, w * 0.24, g);
    parent.add(g);
  };

  const addClosetRack = (parent, x, z, len, alongZ = true) => {
    const palette = [matCharcoal, matPillow, matEmerald, matSage, matTerra];
    const count = Math.max(4, Math.floor(len / 0.55));
    for (let i = 0; i < count; i++) {
      const offset = -len / 2 + 0.35 + (i * (len - 0.7)) / Math.max(1, count - 1);
      const cx = alongZ ? x : x + offset;
      const cz = alongZ ? z + offset : z;
      box(alongZ ? 1.1 : 0.32, 2.2, alongZ ? 0.32 : 1.1, palette[i % palette.length], cx, 1.8, cz, parent, false);
    }
  };

  const addUStairs = (parent, dir) => {
    // U-shaped staircase in bottom-right footprint x=[3.8..11.6], z=[10.5..16.2]
    const steps = 8;
    const totalH = 4.5;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      // Lower flight along south wall (z=14.6), upper flight along north side (z=12.0)
      const h1 = dir === 'up' ? 0.35 + t * (totalH * 0.48) : totalH - t * (totalH * 0.48);
      const x1 = 4.2 + i * 0.72;
      box(0.68, h1, 2.35, matWoodLight, x1, h1 / 2, 14.65, parent);

      const h2 = dir === 'up' ? totalH * 0.52 + t * (totalH * 0.48) : totalH * 0.48 - t * (totalH * 0.48);
      const x2 = 9.2 - i * 0.72;
      box(0.68, h2, 2.35, matWoodLight, x2, h2 / 2, 11.95, parent);
    }
    // Right turn landing
    const landH = totalH * 0.5;
    box(2.1, landH, 5.1, matWoodLight, 10.6, landH / 2, 13.3, parent);
    // Center handrail bar
    box(6.8, 0.15, 0.16, matCharcoal, 7.0, totalH * 0.72, 13.3, parent, false);
  };

  const addPlant = (parent, x, z, scale = 0.9) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.6 * scale, 0.45 * scale, 1.1 * scale, 14), matPot);
    pot.position.y = 0.55 * scale;
    pot.castShadow = true;
    g.add(pot);
    [
      [0, 2.2, 0, 0.85],
      [0.35, 1.85, 0.25, 0.62],
      [-0.3, 1.95, -0.2, 0.58]
    ].forEach(([lx, ly, lz, lr]) => {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(lr * scale, 1), matPlant);
      leaf.position.set(lx * scale, ly * scale, lz * scale);
      leaf.castShadow = true;
      g.add(leaf);
    });
    parent.add(g);
  };

  /* =========================================================================
   * LEVEL 1 GROUP (x: -12..+12 top, step-in x: -6.5..+12 bottom; z: -16.5..+16.5)
   * ====================================================================== */
  const level1 = new THREE.Group();
  scene.add(level1);

  // L-shaped floor slab + oak flooring matching exact step-in cutout
  box(24.8, 1.0, 12.2, matSlab, 0, -0.54, -10.5, level1);
  box(19.3, 1.0, 21.8, matSlab, 2.75, -0.54, 5.9, level1);
  box(24.0, 0.08, 11.7, matOak, 0, 0.01, -10.65, level1, false);
  box(18.5, 0.08, 21.3, matOak, 2.75, 0.01, 5.85, level1, false);
  // Primary bath tile zone
  box(11.3, 0.1, 6.5, matTile, 6.2, 0.03, 6.9, level1, false);

  const w1 = makeWallAdder(level1);
  // Perimeter Level 1
  w1(-12, -16.5, 12, -16.5, 0.72);   // North
  w1(12, -16.5, 12, 16.5, 0.72);     // East
  w1(12, 16.5, -6.5, 16.5, 0.72);    // South
  w1(-12, -16.5, -12, -4.8, 0.72);   // West upper (Living)
  w1(-12, -4.8, -6.5, -4.8, 0.72);   // Step-in horizontal
  w1(-6.5, -4.8, -6.5, -2.5, 0.72);  // Above entry door
  w1(-6.5, 1.2, -6.5, 16.5, 0.72);   // West lower (Kitchen)
  // Interior partitions Level 1
  w1(0.5, -16.5, 0.5, -4.2, 0.45);   // Living / Primary Bedroom divider
  w1(0.5, -1.6, 0.5, 10.4, 0.45);    // Hallway / Closet+Bath spine
  w1(0.5, -1.6, 3.6, -1.6, 0.45);    // Reach-in closet top
  w1(0.5, 3.6, 4.2, 3.6, 0.45);      // Bath 1 top-left
  w1(7.2, 3.6, 12, 3.6, 0.45);       // Bath 1 top-right / Spacious closet bottom
  w1(7.4, -2.2, 12, -2.2, 0.45);     // Primary bedroom bottom-right (Spacious closet top)
  w1(7.4, 1.2, 7.4, 3.6, 0.45);      // Spacious closet west stub
  w1(0.5, 10.2, 12, 10.2, 0.45);     // Bath 1 / Stairs divider
  w1(0.5, 13.8, 3.5, 13.8, 0.45);    // Coat closet bottom
  w1(3.5, 10.2, 3.5, 13.8, 0.45);    // Coat closet east wall

  // Level 1 Living/Dining furnishings
  box(7.8, 0.07, 7.4, matRug, -7.2, 0.06, -10.8, level1, false);
  box(2.7, 0.85, 6.2, matSofa, -10.0, 0.72, -10.8, level1);
  box(0.55, 1.35, 6.2, matSofa, -11.1, 1.48, -10.8, level1);
  box(0.85, 0.85, 0.35, matEmerald, -10.4, 1.5, -12.3, level1);
  box(0.85, 0.85, 0.35, matPillow, -10.4, 1.5, -9.2, level1);
  box(1.9, 0.2, 3.3, matWoodDark, -6.7, 1.05, -10.8, level1);
  box(0.18, 0.9, 2.8, matWoodDark, -6.7, 0.5, -10.8, level1);
  // Round 4-seat oak dining table
  const dTable = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.16, 22), matWoodLight);
  dTable.position.set(-4.4, 2.25, -5.8);
  dTable.castShadow = true;
  level1.add(dTable);
  const dPed = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.7, 2.15, 14), matCharcoal);
  dPed.position.set(-4.4, 1.1, -5.8);
  level1.add(dPed);
  [
    [0, -2.15],
    [0, 2.15],
    [-2.15, 0],
    [2.15, 0]
  ].forEach(([ox, oz]) => {
    box(1.05, 0.18, 1.05, matWoodLight, -4.4 + ox, 1.35, -5.8 + oz, level1);
  });
  addPlant(level1, -1.6, -14.8, 1.05);
  addLamp(level1, -9.8, 4.2, -14.6, 0.48, true);

  // Level 1 Galley Kitchen (top to bottom: Fridge, Range, Counter+Sink, DW)
  box(2.5, 5.4, 2.7, matStainless, -4.9, 2.72, 3.3, level1); // R
  box(2.4, 2.75, 2.8, matCharcoal, -4.9, 1.4, 7.2, level1);  // Range
  box(2.1, 0.08, 2.2, matStainless, -4.9, 2.82, 7.2, level1, false);
  box(2.4, 2.75, 7.1, matWoodLight, -4.9, 1.4, 12.4, level1); // Counter + Sink + DW
  box(2.5, 0.16, 7.2, matCounter, -4.9, 2.84, 12.4, level1);
  box(1.4, 0.08, 1.8, matStainless, -4.9, 2.94, 12.0, level1, false); // Sink

  // Level 1 Primary Bedroom + Closets + Bath + Stairs
  box(7.8, 0.07, 7.2, matRug, 6.8, 0.06, -9.5, level1, false);
  addBed(level1, 7.8, -9.5, 'east', matEmerald, 5.6, 6.4);
  box(1.5, 1.5, 1.5, matWoodDark, 10.4, 0.78, -13.4, level1);
  box(1.5, 1.5, 1.5, matWoodDark, 10.4, 0.78, -5.6, level1);
  addLamp(level1, 10.4, 2.15, -13.4, 0.36, true);
  addLamp(level1, 10.4, 2.15, -5.6, 0.36, false);
  addClosetRack(level1, 1.5, 0.9, 4.4, true);
  addClosetRack(level1, 10.8, 0.7, 4.8, true);
  addClosetRack(level1, 1.5, 12.0, 2.6, true);
  // Primary Bath fixtures (alcove tub left, vanity top-right, toilet bottom-right)
  box(2.7, 1.65, 5.6, matPorcelain, 2.2, 0.85, 6.8, level1);
  box(1.7, 2.4, 2.6, matWoodLight, 10.6, 1.22, 5.4, level1);
  box(1.8, 0.14, 2.7, matCounter, 10.6, 2.48, 5.4, level1);
  box(1.7, 1.25, 1.2, matPorcelain, 10.5, 0.65, 8.6, level1);
  addUStairs(level1, 'up');

  /* =========================================================================
   * LEVEL 2 GROUP (full rectangle x: -12..+12, z: -16.5..+16.5)
   * ====================================================================== */
  const level2 = new THREE.Group();
  scene.add(level2);

  box(24.8, 1.0, 33.8, matSlab, 0, -0.54, 0, level2);
  box(24.0, 0.08, 33.0, matOak, 0, 0.01, 0, level2, false);
  // Bath 2 + W/D tile zones
  box(8.6, 0.1, 8.5, matTile, -7.5, 0.03, 12.1, level2, false);
  box(5.0, 0.1, 4.0, matTile, -9.4, 0.03, 5.6, level2, false);

  const w2 = makeWallAdder(level2);
  // Perimeter Level 2
  w2(-12, -16.5, 12, -16.5, 0.72);
  w2(12, -16.5, 12, 16.5, 0.72);
  w2(12, 16.5, -12, 16.5, 0.72);
  w2(-12, -16.5, -12, 16.5, 0.72);
  // Interior partitions Level 2
  w2(-0.3, -16.5, -0.3, 3.2, 0.45);  // Bed 2 / Bed 3 spine
  w2(-12, -2.4, -5.2, -2.4, 0.45);   // Bed 2 bottom (Spacious closet top)
  w2(-12, 3.4, -4.0, 3.4, 0.45);     // Bed 2 closet bottom / W/D top
  w2(-12, 7.7, -6.8, 7.7, 0.45);     // W/D bottom / Bath 2 top
  w2(-7.0, 3.4, -7.0, 4.6, 0.45);    // W/D east stub
  w2(-3.2, 7.7, -3.2, 16.5, 0.45);   // Bath 2 east wall
  w2(-3.2, 12.9, -0.2, 12.9, 0.45);  // Utility closet top
  w2(-0.2, 12.9, -0.2, 16.5, 0.45);  // Utility closet east
  w2(5.2, -5.0, 12, -5.0, 0.45);     // Bed 3 Spacious closet top
  w2(5.2, -5.0, 5.2, 0.8, 0.45);     // Bed 3 Spacious closet west
  w2(3.6, 0.8, 12, 0.8, 0.45);       // Bed 3 closet bottom / Den top
  w2(2.6, 10.2, 12, 10.2, 0.35);     // Den / Stairs low parapet wall

  // Level 2 Bedroom 2 + Walk-In Closet
  box(7.6, 0.07, 7.0, matRug, -6.2, 0.06, -9.5, level2, false);
  addBed(level2, -7.2, -9.5, 'west', matSage, 5.2, 6.2);
  box(1.4, 1.45, 1.4, matWoodLight, -10.5, 0.74, -13.1, level2);
  box(1.4, 1.45, 1.4, matWoodLight, -10.5, 0.74, -5.8, level2);
  addLamp(level2, -10.5, 2.05, -5.8, 0.34, true);
  addClosetRack(level2, -10.8, 0.5, 4.8, true);
  addClosetRack(level2, -8.2, 2.4, 4.4, false);

  // Level 2 Laundry (W/D)
  box(2.4, 3.2, 2.4, matPorcelain, -9.8, 1.62, 5.5, level2);
  box(2.0, 0.14, 0.4, matCharcoal, -9.8, 3.28, 4.5, level2, false);

  // Level 2 Bath 2 (alcove tub left, vanity & toilet along south wall)
  box(2.6, 1.65, 5.4, matPorcelain, -10.3, 0.85, 10.9, level2);
  box(2.7, 2.4, 1.7, matWoodLight, -7.6, 1.22, 15.0, level2);
  box(2.8, 0.14, 1.8, matCounter, -7.6, 2.48, 15.0, level2);
  box(1.25, 1.25, 1.7, matPorcelain, -4.8, 0.65, 14.9, level2);

  // Level 2 Bedroom 3 + Walk-In Closet
  box(7.2, 0.07, 6.6, matRug, 6.4, 0.06, -10.6, level2, false);
  addBed(level2, 7.6, -10.6, 'east', matTerra, 5.0, 6.0);
  box(1.4, 1.45, 1.4, matWoodDark, 10.4, 0.74, -14.0, level2);
  addLamp(level2, 10.4, 2.05, -14.0, 0.34, false);
  addClosetRack(level2, 6.3, -2.1, 4.6, true);
  addClosetRack(level2, 10.8, -2.1, 4.6, true);

  // Level 2 Den (Home-office oak desk + laptop + chair + corner reading chair & floor lamp)
  box(4.6, 0.16, 2.2, matWoodDark, 7.2, 2.4, 2.4, level2);
  box(0.2, 2.35, 1.9, matCharcoal, 5.1, 1.18, 2.4, level2);
  box(0.2, 2.35, 1.9, matCharcoal, 9.3, 1.18, 2.4, level2);
  box(1.5, 0.95, 0.1, matCharcoal, 7.2, 3.0, 2.1, level2);
  box(1.3, 0.2, 1.3, matPillow, 7.2, 1.45, 4.1, level2);
  // Corner reading armchair + warm floor lamp
  box(2.5, 0.85, 2.5, matPillow, 9.2, 0.65, 7.8, level2);
  box(2.5, 1.2, 0.45, matPillow, 9.2, 1.45, 8.8, level2);
  addLamp(level2, 10.5, 3.9, 5.4, 0.42, true);
  addUStairs(level2, 'down');

  // Position Level 1 & Level 2 cleanly for Side-by-Side initial state
  level1.position.set(-SIDE_OFFSET, 0, 0);
  level2.position.set(SIDE_OFFSET, 0, 0);

  let targetL1 = new THREE.Vector3(-SIDE_OFFSET, 0, 0);
  let targetL2 = new THREE.Vector3(SIDE_OFFSET, 0, 0);
  let camGoal = null;

  // Room labels
  const labelNodes = DUPLEX_LABELS.map((item) => {
    const btn = el('button', { type: 'button', className: 'dollhouse-label', text: item.text });
    btn.style.pointerEvents = 'auto';
    btn.addEventListener('click', () => {
      stopTour();
      const presets = makePresets(layoutMode);
      const match = presets.find((p) => p.id === item.preset) || presets[0];
      flyToPreset(match);
    });
    labelLayer.append(btn);
    return { item, btn, local: new THREE.Vector3(...item.pos), world: new THREE.Vector3() };
  });

  let presetButtonsWrap = el('div', { className: 'chip-group', role: 'group', 'aria-label': 'Camera' });

  const flyToPreset = (preset) => {
    activePresetId = preset.id;
    camGoal = {
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target)
    };
    updateSpec(preset);
    presetButtonsWrap.querySelectorAll('.chip-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.presetId === activePresetId));
    });
  };

  const rebuildPresetButtons = () => {
    const presets = makePresets(layoutMode);
    presetButtonsWrap.replaceChildren(el('span', { className: 'chip-group-label', text: 'Camera' }));
    presets.forEach((p) => {
      const b = el('button', {
        type: 'button',
        className: 'chip-btn',
        'data-preset-id': p.id,
        'aria-pressed': String(p.id === activePresetId),
        text: p.label
      });
      b.addEventListener('click', () => {
        stopTour();
        flyToPreset(p);
      });
      presetButtonsWrap.append(b);
    });
    const cur = presets.find((p) => p.id === activePresetId) || presets[0];
    updateSpec(cur);
  };

  const applyLayout = (mode) => {
    stopTour();
    layoutMode = mode;
    if (mode === 'side') {
      level1.visible = true;
      level2.visible = true;
      targetL1.set(-SIDE_OFFSET, 0, 0);
      targetL2.set(SIDE_OFFSET, 0, 0);
      stackGuides.visible = false;
    } else if (mode === 'stacked') {
      level1.visible = true;
      level2.visible = true;
      targetL1.set(0, 0, 0);
      targetL2.set(0, STACK_HEIGHT, 0);
      stackGuides.visible = true;
    } else if (mode === 'level1') {
      level1.visible = true;
      level2.visible = false;
      targetL1.set(0, 0, 0);
      stackGuides.visible = false;
    } else {
      level1.visible = false;
      level2.visible = true;
      targetL2.set(0, 0, 0);
      stackGuides.visible = false;
    }
    activePresetId = 'overview';
    rebuildPresetButtons();
    flyToPreset(makePresets(layoutMode)[0]);
  };

  const applyLighting = (mode) => {
    lighting = mode;
    const isDusk = mode === 'dusk';
    scene.background.set(isDusk ? '#1b2230' : '#f1eee7');
    matGround.color.set(isDusk ? '#141a24' : '#e6e1d7');
    hemi.color.set(isDusk ? '#7590bd' : '#fffaf2');
    hemi.groundColor.set(isDusk ? '#262120' : '#b9afa0');
    hemi.intensity = isDusk ? 0.45 : 0.94;
    sun.color.set(isDusk ? '#f5a562' : '#fff2da');
    sun.intensity = isDusk ? 0.62 : 1.65;
    renderer.toneMappingExposure = isDusk ? 1.15 : 1.06;
    duskLights.forEach((l) => { l.intensity = isDusk ? 22 : 0; });
    emissiveShades.forEach((m) => { m.emissiveIntensity = isDusk ? 2.4 : 0.08; });
  };

  const applyWallMode = (mode) => {
    wallMode = mode;
    const sy = mode === 'full' ? 1.85 : mode === 'floor' ? 0.08 : 1.0;
    wallGroups.forEach((wg) => { wg.scale.y = sy; });
    wallCapMeshes.forEach((cap) => { cap.scale.y = 1 / sy; });
  };

  // Guided Room-by-Room Tour (WCAG 2.2.2 Pause/Stop button)
  const tourBtn = el('button', { type: 'button', className: 'chip-btn', text: '▶ Play Guided Tour' });
  const stopTour = () => {
    touring = false;
    clearInterval(tourTimer);
    tourBtn.textContent = '▶ Play Guided Tour';
  };
  const startTour = () => {
    const seq = makePresets(layoutMode).filter((p) => p.id !== 'topdown');
    touring = true;
    tourIndex = 0;
    tourBtn.textContent = '■ Stop Tour';
    flyToPreset(seq[tourIndex]);
    clearInterval(tourTimer);
    tourTimer = window.setInterval(() => {
      if (!touring) return;
      tourIndex = (tourIndex + 1) % seq.length;
      flyToPreset(seq[tourIndex]);
    }, 3400);
  };
  tourBtn.addEventListener('click', () => (touring ? stopTour() : startTour()));

  controls.addEventListener('start', () => {
    camGoal = null;
    if (touring) stopTour();
  });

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
    return g;
  };

  const layoutGroup = makeGroup(
    'Levels',
    [
      { key: 'side', label: 'Side-by-Side' },
      { key: 'stacked', label: 'Stacked 2-Story' },
      { key: 'level1', label: 'Level 1' },
      { key: 'level2', label: 'Level 2' }
    ],
    layoutMode,
    applyLayout
  );

  const lightGroup = makeGroup(
    'Lighting',
    [
      { key: 'morning', label: 'Morning Sun' },
      { key: 'dusk', label: 'Golden Dusk' }
    ],
    lighting,
    applyLighting
  );

  const wallGroupUI = makeGroup(
    'Walls',
    [
      { key: 'cutaway', label: 'Cutaway' },
      { key: 'full', label: 'Full Height' },
      { key: 'floor', label: 'Floor Only' }
    ],
    wallMode,
    applyWallMode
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

  rebuildPresetButtons();
  controlsBar.append(layoutGroup, presetButtonsWrap, lightGroup, wallGroupUI, tourBtn, labelsBtn);
  root.append(viewport, controlsBar, specCard);
  slot.replaceChildren(root);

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

  let rafId = 0;
  let disposed = false;
  const proj = new THREE.Vector3();

  const animate = () => {
    if (disposed || !viewport.isConnected) {
      cleanup();
      return;
    }
    rafId = requestAnimationFrame(animate);

    level1.position.lerp(targetL1, 0.1);
    level2.position.lerp(targetL2, 0.1);

    if (camGoal) {
      camera.position.lerp(camGoal.pos, 0.085);
      controls.target.lerp(camGoal.target, 0.085);
      if (camera.position.distanceTo(camGoal.pos) < 0.2 && controls.target.distanceTo(camGoal.target) < 0.14) {
        camGoal = null;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    if (showLabels) {
      const w = viewport.clientWidth;
      const h = viewport.clientHeight;
      for (const node of labelNodes) {
        const grp = node.item.level === 1 ? level1 : level2;
        if (!grp.visible) {
          node.btn.style.opacity = '0';
          node.btn.style.pointerEvents = 'none';
          continue;
        }
        node.world.copy(node.local).add(grp.position);
        proj.copy(node.world).project(camera);
        if (proj.z > 1 || proj.x < -1.05 || proj.x > 1.05 || proj.y < -1.05 || proj.y > 1.05) {
          node.btn.style.opacity = '0';
          node.btn.style.pointerEvents = 'none';
        } else {
          const sx = (proj.x * 0.5 + 0.5) * w;
          const sy = (-proj.y * 0.5 + 0.5) * h;
          node.btn.style.opacity = '1';
          node.btn.style.pointerEvents = 'auto';
          node.btn.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%)`;
        }
      }
    }
  };

  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    stopTour();
    cancelAnimationFrame(rafId);
    if (ro) ro.disconnect();
    controls.dispose();
    renderer.dispose();
  };

  animate();
  return cleanup;
}
