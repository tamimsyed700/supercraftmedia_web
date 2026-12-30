// Supercraft Media — Lazy-Loaded Interactive 3D Stage, Hardware Inspector & Floor Plan Explorer
// Loaded strictly via dynamic import() when the user clicks "Click to Explore 3D"

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'text') node.textContent = val;
    else if (key === 'className') node.className = val;
    else if (val !== null && val !== undefined) node.setAttribute(key, String(val));
  }
  for (const child of children) {
    if (child) node.append(child);
  }
  return node;
}

function makeSvg(viewBox, ariaLabel, markup) {
  const wrapper = document.createElement('div');
  wrapper.style.inlineSize = '100%';
  wrapper.style.blockSize = '100%';
  // All markup here is strictly static internal studio vector artwork
  wrapper.innerHTML = `<svg xmlns="${SVG_NS}" viewBox="${viewBox}" width="1200" height="900" role="img" aria-label="${ariaLabel}">${markup}</svg>`;
  return wrapper.firstElementChild;
}

function makeChipGroup(labelText, options, initialKey, onSelect) {
  const group = el('div', { className: 'chip-group', role: 'group', 'aria-label': labelText });
  group.append(el('span', { className: 'chip-group-label', text: labelText }));
  const buttons = [];

  options.forEach((opt) => {
    const btn = el('button', {
      type: 'button',
      className: 'chip-btn',
      'aria-pressed': String(opt.key === initialKey),
      text: opt.label
    });
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      onSelect(opt.key);
    });
    buttons.push(btn);
    group.append(btn);
  });

  return group;
}

/* ============================================================================
 * 1. D2C Interactive 3D Product Stage Viewer
 * ========================================================================= */
const D2C_LIGHTING = {
  travertine: {
    label: 'Golden Travertine',
    bg0: '#F5EEE3',
    bg1: '#D6C8B4',
    floor: '#C9B9A2',
    plinthTop: '#FAF6EE',
    plinthSide: '#C6B9A6',
    plinthFront: '#DFD4C4',
    glow: '#FFE6BE',
    glowOpacity: '0.52',
    textDark: true
  },
  softbox: {
    label: 'Studio Softbox',
    bg0: '#F6F7F8',
    bg1: '#DCE1E6',
    floor: '#CFD6DC',
    plinthTop: '#FFFFFF',
    plinthSide: '#BFC7CE',
    plinthFront: '#E4E8EC',
    glow: '#FFFFFF',
    glowOpacity: '0.75',
    textDark: true
  },
  noir: {
    label: 'Dramatic Noir',
    bg0: '#1D2926',
    bg1: '#0C1211',
    floor: '#101A18',
    plinthTop: '#323A3E',
    plinthSide: '#13181B',
    plinthFront: '#20262A',
    glow: '#EFA35B',
    glowOpacity: '0.28',
    textDark: false
  }
};

const D2C_MATERIALS = {
  amber: {
    label: 'Amber Glass',
    s0: '#2A1206',
    s1: '#8D4318',
    s2: '#E38A3E',
    s3: '#F7C27B',
    s4: '#4E200A',
    caustic: '#F09A4E'
  },
  frosted: {
    label: 'Frosted Ceramic',
    s0: '#B9C0C2',
    s1: '#DCE1E2',
    s2: '#F6F7F6',
    s3: '#FFFFFF',
    s4: '#9DA5A8',
    caustic: '#D2DBD9'
  },
  cobalt: {
    label: 'Cobalt Glass',
    s0: '#0B1A33',
    s1: '#18407A',
    s2: '#2D6EC4',
    s3: '#77B0F2',
    s4: '#10274B',
    caustic: '#4E8EE0'
  }
};

const D2C_ANGLES = {
  hero: { label: '3/4 Hero', note: '4K hero PDP crop + 4:5 Meta paid-social cut' },
  front: { label: 'Front Label', note: 'Straight-on Amazon & retail compliance packshot' },
  flatlay: { label: 'Overhead', note: '9:16 Reels / editorial story header layout' }
};

export function mountD2CExplorer(slot) {
  let state = { lighting: 'travertine', material: 'amber', angle: 'hero' };

  const root = el('div', { className: 'explorer-root' });
  const stage = el('div', { className: 'explorer-stage' });
  const toolbar = el('div', { className: 'explorer-toolbar' });
  const spec = el('div', { className: 'explorer-spec', 'aria-live': 'polite' });
  const specTitle = el('strong');
  const specMeta = el('span', { className: 'explorer-spec-meta' });
  const specDesc = el('p');

  spec.append(el('div', { className: 'explorer-spec-head' }, [specTitle, specMeta]), specDesc);

  const render = () => {
    const l = D2C_LIGHTING[state.lighting];
    const m = D2C_MATERIALS[state.material];
    const a = D2C_ANGLES[state.angle];

    let sceneSvg = '';
    if (state.angle === 'flatlay') {
      sceneSvg = `
        <rect width="1200" height="900" fill="url(#d2cBgE)"/>
        <polygon points="0,0 520,0 780,900 180,900" fill="${l.glow}" opacity="${Number(l.glowOpacity) * 0.45}"/>
        <circle cx="880" cy="240" r="190" fill="${l.plinthTop}" opacity="0.55"/>
        <rect x="130" y="130" width="380" height="620" rx="16" fill="${l.plinthFront}" opacity="0.52"/>
        <!-- Overhead top-down bottle silhouette + crisp shadow -->
        <ellipse cx="645" cy="495" rx="220" ry="96" fill="#0B0F11" opacity="0.22" transform="rotate(-14 645 495)"/>
        <g transform="translate(590,450) rotate(-14) translate(-110,-220)">
          <path d="M88,36 C88,12 132,12 132,36 L134,76 L86,76 Z" fill="#171C20"/>
          <rect x="76" y="74" width="68" height="30" rx="4" fill="#232A30"/>
          <path d="M84,124 C50,136 30,162 30,202 L30,378 C30,398 58,412 110,412 C162,412 190,398 190,378 L190,202 C190,162 170,136 136,124 Z" fill="url(#d2cMatE)"/>
          <rect x="46" y="218" width="128" height="122" rx="3" fill="#FAF8F4" stroke="#C5BEB2"/>
          <text x="110" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="2.8" fill="#121619">SOLENNE</text>
          <text x="110" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600" fill="#121619">Vitamin C</text>
          <text x="110" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#4A5258">Botanical Serum</text>
        </g>
        <circle cx="870" cy="600" r="68" fill="${m.caustic}" opacity="0.28"/>
        <circle cx="870" cy="600" r="46" fill="none" stroke="${m.caustic}" stroke-width="2" opacity="0.48"/>
      `;
    } else {
      const bottleShift = state.angle === 'hero' ? 'translate(540,455) rotate(-2) translate(-110,-220)' : 'translate(600,455) translate(-110,-220)';
      const plinthSvg =
        state.angle === 'hero'
          ? `
            <polygon points="240,656 598,596 960,656 600,722" fill="${l.plinthTop}"/>
            <polygon points="240,656 600,722 600,836 240,768" fill="${l.plinthSide}"/>
            <polygon points="600,722 960,656 960,768 600,836" fill="${l.plinthFront}"/>
          `
          : `
            <rect x="260" y="646" width="680" height="28" fill="${l.plinthTop}"/>
            <rect x="260" y="674" width="680" height="162" fill="${l.plinthFront}"/>
          `;

      const companion =
        state.angle === 'hero'
          ? `<g transform="translate(730,520)">
               <ellipse cx="70" cy="128" rx="68" ry="12" fill="#0B0F11" opacity="0.26"/>
               <rect x="8" y="28" width="124" height="98" rx="14" fill="${l.plinthTop}" stroke="#B8B2A7"/>
               <rect x="4" y="4" width="132" height="30" rx="6" fill="#171C20"/>
             </g>`
          : '';

      sceneSvg = `
        <rect width="1200" height="900" fill="url(#d2cBgE)"/>
        <rect y="646" width="1200" height="254" fill="${l.floor}"/>
        <circle cx="460" cy="300" r="360" fill="${l.glow}" opacity="${l.glowOpacity}"/>
        ${plinthSvg}
        <ellipse cx="600" cy="654" rx="165" ry="26" fill="${m.caustic}" opacity="0.34"/>
        <ellipse cx="${state.angle === 'hero' ? 545 : 600}" cy="648" rx="82" ry="14" fill="#0B0F11" opacity="0.36"/>
        <g transform="${bottleShift}">
          <path d="M88,36 C88,12 132,12 132,36 L134,76 L86,76 Z" fill="#13181C"/>
          <rect x="76" y="74" width="68" height="30" rx="4" fill="#1E252B"/>
          <rect x="85" y="104" width="50" height="24" fill="${m.s0}"/>
          <path d="M85,128 C52,138 30,162 30,202 L30,378 C30,398 58,412 110,412 C162,412 190,398 190,378 L190,202 C190,162 168,138 135,128 Z" fill="url(#d2cMatE)"/>
          <path d="M50,174 C42,190 40,208 40,226 L40,356 C40,366 47,374 56,376 L56,214 C56,196 58,180 66,166 Z" fill="#FFFFFF" opacity="0.58"/>
          <rect x="44" y="218" width="132" height="122" rx="3" fill="#FAF8F4" stroke="#C5BEB2"/>
          <text x="110" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="2.8" fill="#121619">SOLENNE</text>
          <line x1="66" y1="258" x2="154" y2="258" stroke="#121619" stroke-opacity="0.24"/>
          <text x="110" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600" fill="#121619">Botanical</text>
          <text x="110" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#4A5258">Vitamin C Serum</text>
          <text x="110" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="9.5" font-weight="600" letter-spacing="1.6" fill="#8F4D21">30 ML / 1.0 FL OZ</text>
        </g>
        ${companion}
      `;
    }

    const fullSvg = `
      <defs>
        <linearGradient id="d2cBgE" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${l.bg0}"/>
          <stop offset="100%" stop-color="${l.bg1}"/>
        </linearGradient>
        <linearGradient id="d2cMatE" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${m.s0}"/>
          <stop offset="22%" stop-color="${m.s1}"/>
          <stop offset="38%" stop-color="${m.s2}"/>
          <stop offset="50%" stop-color="${m.s3}"/>
          <stop offset="78%" stop-color="${m.s1}"/>
          <stop offset="100%" stop-color="${m.s4}"/>
        </linearGradient>
      </defs>
      ${sceneSvg}
    `;

    stage.replaceChildren(
      makeSvg(
        '0 0 1200 900',
        `Interactive D2C product stage: ${a.label}, ${l.label} lighting, ${m.label} vessel`,
        fullSvg
      )
    );

    specTitle.textContent = `${m.label} · ${l.label}`;
    specMeta.textContent = `${a.label} · 48h SKU rollout`;
    specDesc.textContent = `${a.note}. Swap finish, mood, or seasonal background across 50+ SKUs with zero re-shooting.`;
  };

  toolbar.append(
    makeChipGroup('Angle', Object.entries(D2C_ANGLES).map(([key, v]) => ({ key, label: v.label })), state.angle, (k) => {
      state.angle = k;
      render();
    }),
    makeChipGroup('Lighting', Object.entries(D2C_LIGHTING).map(([key, v]) => ({ key, label: v.label })), state.lighting, (k) => {
      state.lighting = k;
      render();
    }),
    makeChipGroup('Finish', Object.entries(D2C_MATERIALS).map(([key, v]) => ({ key, label: v.label })), state.material, (k) => {
      state.material = k;
      render();
    })
  );

  root.append(stage, toolbar, spec);
  slot.replaceChildren(root);
  render();
}

/* ============================================================================
 * 2. B2B Industrial Hardware Explorer (with Hotspot Spec Pins)
 * ========================================================================= */
const B2B_HOTSPOTS = [
  {
    id: 'chassis',
    num: '1',
    pos: { assembled: [25, 60], exploded: [25, 60], cutaway: [25, 60] },
    title: 'Anodized Aluminum Chassis',
    meta: '2U Rack · IP54 Rated',
    desc: 'Machined bead-blasted enclosure rendered directly from STEP CAD, showing bevel tolerances and mounting ears before tooling closes.'
  },
  {
    id: 'thermal',
    num: '2',
    pos: { assembled: [46, 44], exploded: [46, 44], cutaway: [46, 44] },
    title: 'Copper Thermal Core',
    meta: '320W Passive Sink',
    desc: 'Cutaway reveals internal heat-pipe routing that conventional photographers cannot show without sawing open a $14,000 prototype.'
  },
  {
    id: 'bay',
    num: '3',
    pos: { assembled: [71, 56], exploded: [83, 52], cutaway: [77, 54] },
    title: 'Hot-Swap Compute / I/O Bay',
    meta: 'Tool-less Latch · Dual Rail',
    desc: 'Exploded pull-out state simplifies enterprise buyer onboarding, RFP decks, and field-service manuals.'
  },
  {
    id: 'backplane',
    num: '4',
    pos: { assembled: [54, 60], exploded: [54, 60], cutaway: [54, 60] },
    title: 'Modular Front Bay Array',
    meta: '3× Configurable Slots',
    desc: 'Generate every port density and regional bezel SKU from one verified CAD master with zero factory line downtime.'
  }
];

export function mountB2BExplorer(slot) {
  let mode = 'exploded';
  let activeId = 'thermal';

  const root = el('div', { className: 'explorer-root' });
  const stage = el('div', { className: 'explorer-stage' });
  const svgWrap = el('div');
  svgWrap.style.inlineSize = '100%';
  svgWrap.style.blockSize = '100%';
  const pinsLayer = el('div');
  stage.append(svgWrap, pinsLayer);

  const toolbar = el('div', { className: 'explorer-toolbar' });
  const spec = el('div', { className: 'explorer-spec', 'aria-live': 'polite' });
  const specTitle = el('strong');
  const specMeta = el('span', { className: 'explorer-spec-meta' });
  const specDesc = el('p');
  spec.append(el('div', { className: 'explorer-spec-head' }, [specTitle, specMeta]), specDesc);

  const pinButtons = B2B_HOTSPOTS.map((hs) => {
    const btn = el('button', {
      type: 'button',
      className: 'hotspot-pin',
      'aria-label': `Inspect ${hs.title}`,
      'aria-pressed': String(hs.id === activeId),
      text: hs.num
    });

    const activate = () => {
      activeId = hs.id;
      syncHotspots();
    };
    btn.addEventListener('click', activate);
    btn.addEventListener('pointerenter', activate);
    pinsLayer.append(btn);
    return { hs, btn };
  });

  const syncHotspots = () => {
    const current = B2B_HOTSPOTS.find((h) => h.id === activeId) || B2B_HOTSPOTS[0];
    pinButtons.forEach(({ hs, btn }) => {
      const [x, y] = hs.pos[mode] || hs.pos.exploded;
      btn.style.insetInlineStart = `${x}%`;
      btn.style.insetBlockStart = `${y}%`;
      btn.setAttribute('aria-pressed', String(hs.id === current.id));
    });
    specTitle.textContent = current.title;
    specMeta.textContent = current.meta;
    specDesc.textContent = current.desc;
  };

  const renderHardware = () => {
    const lidLift = mode === 'exploded' ? -104 : 0;
    const bayShiftX = mode === 'exploded' ? 148 : mode === 'cutaway' ? 68 : 0;
    const bayShiftY = mode === 'exploded' ? -36 : mode === 'cutaway' ? -16 : 0;
    const showThermalCore = mode === 'exploded' || mode === 'cutaway';

    const svgMarkup = `
      <defs>
        <linearGradient id="b2bBgE" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#EEF1F4"/>
          <stop offset="100%" stop-color="#CCD4DA"/>
        </linearGradient>
        <linearGradient id="copperE" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E08B4F"/>
          <stop offset="100%" stop-color="#8C4819"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#b2bBgE)"/>
      <polygon points="150,700 710,632 1046,712 496,796" fill="#2A333B" opacity="0.2"/>
      <g transform="translate(150,248)">
        <!-- Base chassis -->
        <polygon points="36,158 264,232 264,432 36,356" fill="#636F78" stroke="#FFFFFF" stroke-opacity="0.3"/>
        <polygon points="264,232 720,164 720,362 264,432" fill="#182026"/>
        <polygon points="36,158 492,98 720,164 264,232" fill="#222B32"/>
        ${
          showThermalCore
            ? `<g>
                 <polygon points="180,148 486,108 624,148 318,192" fill="#14191D" stroke="#4F5A62"/>
                 <g stroke="url(#copperE)" stroke-width="10" stroke-linecap="round">
                   <line x1="226" y1="158" x2="462" y2="124"/>
                   <line x1="262" y1="168" x2="498" y2="134"/>
                   <line x1="298" y1="178" x2="534" y2="144"/>
                   <line x1="334" y1="186" x2="570" y2="152"/>
                 </g>
               </g>`
            : ''
        }
        <!-- Front modular bays -->
        <g fill="#222A31" stroke="#5A6670" stroke-width="1.5">
          <polygon points="296,256 410,239 410,364 296,381"/>
          <polygon points="428,236 542,219 542,344 428,361"/>
          <polygon points="560,216 690,196 690,320 560,340"/>
        </g>
        <circle cx="318" cy="276" r="5" fill="#23B28E"/>
        <circle cx="450" cy="256" r="5" fill="#23B28E"/>
        <circle cx="582" cy="236" r="5" fill="#E5974E"/>

        <!-- Top lid (lifts on Exploded; semi-cutaway on Cutaway) -->
        <g transform="translate(0,${lidLift})" opacity="${mode === 'cutaway' ? '0.42' : '1'}">
          <polygon points="36,158 492,98 720,164 264,232" fill="#E9EEF1" stroke="#FFFFFF" stroke-width="2"/>
          <g stroke="#9DA7B0" stroke-width="2">
            <line x1="110" y1="162" x2="440" y2="116"/>
            <line x1="145" y1="172" x2="475" y2="126"/>
          </g>
        </g>

        <!-- Detached hot-swap bay -->
        <g transform="translate(${bayShiftX},${bayShiftY})">
          ${mode !== 'assembled' ? '<line x1="560" y1="246" x2="640" y2="232" stroke="#0F5C4A" stroke-width="2.5" stroke-dasharray="7 6"/>' : ''}
          <polygon points="620,194 694,216 694,336 620,314" fill="#5D6973"/>
          <polygon points="620,194 714,180 786,200 694,216" fill="#E3E8EC"/>
          <polygon points="694,216 786,200 786,320 694,336" fill="#171E24" stroke="#6E7B85" stroke-width="1.5"/>
          <circle cx="716" cy="236" r="4.5" fill="#23B28E"/>
          <rect x="720" y="272" width="48" height="10" rx="2" fill="#A65E2E" transform="skewY(-8)"/>
        </g>
      </g>
    `;

    svgWrap.replaceChildren(
      makeSvg('0 0 1200 900', `Interactive B2B industrial hardware unit in ${mode} view`, svgMarkup)
    );
    syncHotspots();
  };

  toolbar.append(
    makeChipGroup(
      'View Mode',
      [
        { key: 'assembled', label: 'Assembled' },
        { key: 'exploded', label: 'Exploded' },
        { key: 'cutaway', label: 'Cutaway' }
      ],
      mode,
      (k) => {
        mode = k;
        renderHardware();
      }
    )
  );

  root.append(stage, toolbar, spec);
  slot.replaceChildren(root);
  renderHardware();
  syncHotspots();
}

/* ============================================================================
 * 3. Real Estate Interactive 2D-to-3D Floor Plan Explorer (with Room Hotspots)
 * ========================================================================= */
const RE_ROOMS = [
  {
    id: 'living',
    num: '1',
    name: 'Living Salon',
    meta: "22' × 17' (374 sq ft) · 10.5' ceiling",
    desc: 'Wide-plank European white oak flooring, acoustic floor-to-ceiling glazing, and unobstructed south-west corner daylight.',
    pos3d: [42, 54],
    pos2d: [36, 44]
  },
  {
    id: 'kitchen',
    num: '2',
    name: "Chef's Kitchen",
    meta: "14' × 12' (168 sq ft) · Waterfall Island",
    desc: 'Honed Calacatta marble island seating four, unlacquered brass tapware, and flush walnut millwork concealing appliances.',
    pos3d: [53, 64],
    pos2d: [48, 60]
  },
  {
    id: 'primary',
    num: '3',
    name: 'Primary Suite',
    meta: "16' × 14' (224 sq ft) · Corner Exposure",
    desc: 'King-scale proportions with recessed blackout tracks, dual walk-in dressing gallery, and direct terrace sightline.',
    pos3d: [71, 54],
    pos2d: [72, 53]
  },
  {
    id: 'bath',
    num: '4',
    name: 'Spa Bath',
    meta: "12' × 10' (120 sq ft) · Heated Porcelain",
    desc: 'Large-format stone-look slab walls, freestanding sculptural soaking tub, frameless glass rain shower, and radiant floors.',
    pos3d: [57, 40],
    pos2d: [69, 30]
  },
  {
    id: 'terrace',
    num: '5',
    name: 'Corner Terrace',
    meta: "24' × 10' (240 sq ft) · Open-Air Loggia",
    desc: 'Slip-resistant basalt pavers, laminated low-iron glass parapet, recessed exterior lighting, and irrigated olive planters.',
    pos3d: [28, 60],
    pos2d: [34, 77]
  }
];

export function mountREExplorer(slot) {
  let view = '3d';
  let daylight = 'morning';
  let activeId = 'living';

  const root = el('div', { className: 'explorer-root' });
  const stage = el('div', { className: 'explorer-stage' });
  const svgWrap = el('div');
  svgWrap.style.inlineSize = '100%';
  svgWrap.style.blockSize = '100%';
  const pinsLayer = el('div');
  stage.append(svgWrap, pinsLayer);

  const toolbar = el('div', { className: 'explorer-toolbar' });
  const spec = el('div', { className: 'explorer-spec', 'aria-live': 'polite' });
  const specTitle = el('strong');
  const specMeta = el('span', { className: 'explorer-spec-meta' });
  const specDesc = el('p');
  spec.append(el('div', { className: 'explorer-spec-head' }, [specTitle, specMeta]), specDesc);

  const pinNodes = RE_ROOMS.map((room) => {
    const btn = el('button', {
      type: 'button',
      className: 'hotspot-pin',
      'aria-label': `Inspect ${room.name}`,
      'aria-pressed': String(room.id === activeId),
      text: room.num
    });
    const activate = () => {
      activeId = room.id;
      syncRoom();
    };
    btn.addEventListener('click', activate);
    btn.addEventListener('pointerenter', activate);
    pinsLayer.append(btn);
    return { room, btn };
  });

  const syncRoom = () => {
    const current = RE_ROOMS.find((r) => r.id === activeId) || RE_ROOMS[0];
    pinNodes.forEach(({ room, btn }) => {
      const [x, y] = view === '3d' ? room.pos3d : room.pos2d;
      btn.style.insetInlineStart = `${x}%`;
      btn.style.insetBlockStart = `${y}%`;
      btn.setAttribute('aria-pressed', String(room.id === current.id));
    });
    specTitle.textContent = current.name;
    specMeta.textContent = current.meta;
    specDesc.textContent = current.desc;
  };

  const renderPlan = () => {
    if (view === '2d') {
      const bpMarkup = `
        <rect width="1200" height="900" fill="#13222B"/>
        <!-- Subtle CAD grid -->
        <g stroke="#294352" stroke-width="1">
          <path d="M0 150H1200M0 300H1200M0 450H1200M0 600H1200M0 750H1200M200 0V900M400 0V900M600 0V900M800 0V900M1000 0V900"/>
        </g>
        <text x="80" y="92" font-family="ui-sans-serif, system-ui, sans-serif" font-size="18" font-weight="700" letter-spacing="2.4" fill="#CBE4F0">2D ARCHITECTURAL BLUEPRINT · UNIT 14B</text>
        <text x="80" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#8FB4C7">1,640 SQ FT INTERIOR · 240 SQ FT TERRACE · SCALE 1/4&quot; = 1'-0&quot;</text>

        <!-- Outer blueprint perimeter -->
        <g fill="none" stroke="#EAF6FC" stroke-width="5">
          <rect x="180" y="190" width="840" height="440"/>
          <rect x="180" y="630" width="460" height="120" stroke-dasharray="12 8" stroke="#6EE7C8"/>
        </g>
        <!-- Interior CAD partitions -->
        <g fill="none" stroke="#CFE7F2" stroke-width="3">
          <line x1="650" y1="190" x2="650" y2="630"/>
          <line x1="650" y1="360" x2="1020" y2="360"/>
          <line x1="500" y1="450" x2="650" y2="450"/>
        </g>
        <!-- CAD door swing arcs -->
        <g fill="none" stroke="#78B6CF" stroke-width="1.5">
          <path d="M650 360 A54 54 0 0 1 704 414"/>
          <line x1="650" y1="360" x2="650" y2="414"/>
          <path d="M360 630 A58 58 0 0 1 418 572"/>
        </g>
        <!-- Room CAD outlines & labels -->
        <g font-family="ui-sans-serif, system-ui, sans-serif" fill="#EAF6FC" font-size="15" font-weight="600">
          <text x="315" y="340">LIVING SALON</text>
          <text x="315" y="366" font-size="13" fill="#9BC3D6">22'0&quot; × 17'0&quot;</text>
          <rect x="520" y="485" width="110" height="110" fill="#1C3542" stroke="#89BFD6" stroke-width="2"/>
          <text x="530" y="545" font-size="12">ISLAND</text>
          <text x="770" y="295">SPA BATH</text>
          <text x="770" y="320" font-size="13" fill="#9BC3D6">12'0&quot; × 10'0&quot;</text>
          <text x="770" y="495">PRIMARY SUITE</text>
          <text x="770" y="520" font-size="13" fill="#9BC3D6">16'0&quot; × 14'0&quot;</text>
          <text x="300" y="700" fill="#6EE7C8">CORNER TERRACE · 24'0&quot; × 10'0&quot;</text>
        </g>
        <!-- Dimension lines -->
        <g stroke="#F3B888" stroke-width="1.5">
          <line x1="180" y1="160" x2="1020" y2="160"/>
          <text x="600" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#F3B888">48' - 0&quot; OVERALL SPAN</text>
        </g>
      `;
      svgWrap.replaceChildren(
        makeSvg('0 0 1200 900', '2D architectural CAD blueprint for penthouse Unit 14B', bpMarkup)
      );
      syncRoom();
      return;
    }

    const isDusk = daylight === 'dusk';
    const bg0 = isDusk ? '#202938' : '#F6F3EC';
    const bg1 = isDusk ? '#0F151E' : '#DAD2C4';
    const oak0 = isDusk ? '#8A7053' : '#D9BE96';
    const oak1 = isDusk ? '#5E4B37' : '#BA9B72';
    const wallL = isDusk ? '#D8D2C8' : '#FFFFFF';
    const wallR = isDusk ? '#989EA6' : '#DDD7CD';
    const glass = isDusk ? '#F4BC7A' : '#B5D3DC';
    const textMain = isDusk ? '#F4F3EF' : '#121619';
    const textSub = isDusk ? '#BFCBD6' : '#4A5258';

    const isoMarkup = `
      <defs>
        <linearGradient id="reBgE" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg0}"/>
          <stop offset="100%" stop-color="${bg1}"/>
        </linearGradient>
        <linearGradient id="oakE" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${oak0}"/>
          <stop offset="100%" stop-color="${oak1}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#reBgE)"/>
      <polygon points="150,536 600,320 1054,536 600,776" fill="#0B0F12" opacity="${isDusk ? '0.45' : '0.2'}"/>
      <!-- Slab thickness -->
      <polygon points="146,500 600,740 600,776 146,536" fill="${isDusk ? '#4B5056' : '#8C8378'}"/>
      <polygon points="600,740 1054,500 1054,536 600,776" fill="${isDusk ? '#32373D' : '#6F675E'}"/>
      <!-- Main floor -->
      <polygon points="146,500 600,284 1054,500 600,740" fill="url(#oakE)"/>
      <!-- Spa bath tile -->
      <polygon points="600,284 826,392 678,468 456,354" fill="${isDusk ? '#929EA6' : '#E7EBEE'}"/>
      <!-- Terrace deck -->
      <polygon points="146,500 410,636 530,574 266,442" fill="${isDusk ? '#555E66' : '#C6C1B6'}"/>
      <!-- Cutaway walls -->
      <polygon points="146,500 146,374 600,158 600,284" fill="${wallL}"/>
      <polygon points="600,158 1054,374 1054,500 600,284" fill="${wallR}"/>
      <polygon points="134,368 600,146 600,162 146,378" fill="#1F2428"/>
      <polygon points="600,146 1066,368 1054,378 600,162" fill="#2E353A"/>
      <!-- Glazing -->
      <polygon points="222,424 388,345 388,266 222,345" fill="${glass}" opacity="${isDusk ? '0.52' : '0.68'}" stroke="#30383E" stroke-width="2"/>
      <!-- Warm interior glow pools at dusk -->
      ${isDusk ? '<ellipse cx="480" cy="495" rx="140" ry="70" fill="#FFB969" opacity="0.24"/><ellipse cx="830" cy="490" rx="120" ry="62" fill="#FFB969" opacity="0.2"/>' : ''}
      <!-- Interior divider -->
      <polygon points="600,426 780,336 780,418 600,508" fill="${isDusk ? '#B4ADA2' : '#ECE7DF'}" opacity="0.92"/>
      <polygon points="600,426 780,336 788,340 608,430" fill="#262C30"/>
      <!-- Furniture -->
      <polygon points="348,504 510,424 624,482 462,562" fill="${isDusk ? '#B6AFA5' : '#EFEAE1'}" opacity="0.88"/>
      <polygon points="374,474 474,424 504,439 404,489" fill="#5D6B68"/>
      <polygon points="404,489 504,439 504,468 404,518" fill="#71817D"/>
      <!-- Kitchen Island -->
      <g transform="translate(566,536)">
        <polygon points="0,34 86,-8 140,19 54,61" fill="#FAFBFD"/>
        <polygon points="0,34 54,61 54,96 0,69" fill="#3A4248"/>
        <polygon points="54,61 140,19 140,54 54,96" fill="#262C30"/>
      </g>
      <!-- Bed -->
      <g transform="translate(760,446)">
        <polygon points="0,42 96,-6 184,38 88,86" fill="#FBF9F5"/>
        <polygon points="50,67 146,19 184,38 88,86" fill="#0F5C4A"/>
      </g>
      <!-- Soaking tub -->
      <ellipse cx="676" cy="364" rx="46" ry="22" fill="#FFFFFF" stroke="#B6C0C8" stroke-width="2"/>
      <ellipse cx="676" cy="360" rx="35" ry="14" fill="${isDusk ? '#8BB2C4' : '#DCECF0'}"/>
      <!-- Balcony rail -->
      <polygon points="146,458 410,594 410,636 146,500" fill="${glass}" opacity="0.3" stroke="#536874" stroke-width="2"/>
      <!-- Corner spec -->
      <text x="80" y="84" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16" font-weight="700" letter-spacing="2" fill="${textMain}">3D CUTAWAY · UNIT 14B (${isDusk ? 'GOLDEN DUSK' : 'MORNING SUN'})</text>
      <text x="80" y="109" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="${textSub}">Click or hover any numbered room marker to inspect dimensions &amp; finishes</text>
    `;

    svgWrap.replaceChildren(
      makeSvg(
        '0 0 1200 900',
        `Interactive 3D cutaway floor plan of Unit 14B in ${daylight} lighting`,
        isoMarkup
      )
    );
    syncRoom();
  };

  const planViewGroup = makeChipGroup(
    'Plan View',
    [
      { key: '3d', label: '3D Cutaway' },
      { key: '2d', label: '2D Blueprint' }
    ],
    view,
    (k) => {
      view = k;
      renderPlan();
    }
  );

  toolbar.append(
    planViewGroup,
    makeChipGroup(
      'Daylight',
      [
        { key: 'morning', label: 'Morning Sun' },
        { key: 'dusk', label: 'Golden Dusk' }
      ],
      daylight,
      (k) => {
        daylight = k;
        if (view !== '3d') {
          view = '3d';
          const btns = planViewGroup.querySelectorAll('.chip-btn');
          btns.forEach((b, idx) => b.setAttribute('aria-pressed', String(idx === 0)));
        }
        renderPlan();
      }
    )
  );

  root.append(stage, toolbar, spec);
  slot.replaceChildren(root);
  renderPlan();
}
