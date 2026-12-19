// Supercraft Media — Lazy-Loaded Concept Portfolio Gallery & High-Res Lightbox
// Dynamically imported only when #portfolio nears the viewport or a product tab is selected.

const PORTFOLIO = {
  'maple-syrup': {
    id: 'maple-syrup',
    label: 'Maple Syrup',
    brand: '365 Whole Foods Market · Organic Dark Maple Syrup (32 fl oz)',
    summary: '1 white-background packshot → 7 warm editorial breakfast, baking, pantry & savory campaign scenes.',
    blank: 'assets/portfolio/maple-syrup/blank.webp',
    blankAlt: 'Plain white-background input packshot of 365 Organic Dark Maple Syrup jug',
    items: [
      { slug: 'pancakes-breakfast', title: 'Pancakes Breakfast Hero', alt: 'Organic Dark Maple Syrup jug next to stacked buttered pancakes and steaming coffee on a sunlit wooden table' },
      { slug: 'baking-prep', title: 'Kitchen Island Baking Prep', alt: 'Maple syrup jug alongside ceramic mixing bowl, whisk, and cinnamon jar during morning baking prep' },
      { slug: 'pantry-shelf', title: 'Wooden Pantry Shelf', alt: 'Maple syrup jug styled on an organized oak pantry shelf with glass jars of oats and grains' },
      { slug: 'oatmeal-flatlay', title: 'Breakfast Oatmeal Flat-Lay', alt: 'Overhead flat-lay of maple syrup jug surrounded by berry oatmeal bowls, walnuts, and honey dish' },
      { slug: 'savory-glaze', title: 'Savory Roasted Glaze', alt: 'Maple syrup jug beside a cast-iron skillet of glazed roasted root vegetables and fresh herbs' },
      { slug: 'autumn-closeup', title: 'Autumn Leaves Close-Up', alt: 'Tight editorial close-up of maple syrup jug surrounded by warm autumn maple leaves on wood' },
      { slug: 'linen-studio', title: 'Minimal Linen Studio', alt: 'Clean minimalist studio shot of maple syrup jug on textured cream linen with scattered leaves' },
    ]
  },
  'monk-fruit': {
    id: 'monk-fruit',
    label: 'Chocolate Monk Fruit',
    brand: 'NOW Real Food · Organic Chocolate Monk Fruit (1.8 fl oz)',
    summary: '1 isolated packshot → 7 café, fitness, dessert & morning-routine campaign scenes.',
    blank: 'assets/portfolio/monk-fruit/blank.webp',
    blankAlt: 'Plain white-background input packshot of NOW Organic Chocolate Monk Fruit bottle',
    items: [
      { slug: 'iced-coffee', title: 'Café Iced Coffee Hero', alt: 'Chocolate Monk Fruit bottle beside swirling iced coffee and dark chocolate squares in a bright café' },
      { slug: 'coffee-pour', title: 'In-Use Coffee Pour', alt: 'Hand pouring Chocolate Monk Fruit sweetener into a ceramic coffee mug beside a French press' },
      { slug: 'hot-cocoa', title: 'Hot Cocoa & Brownies', alt: 'Chocolate Monk Fruit bottle next to candlelit hot cocoa mug and rich fudge brownies' },
      { slug: 'yogurt-bowl', title: 'Berry Yogurt Bowl', alt: 'Chocolate Monk Fruit bottle styled beside Greek yogurt bowl topped with raspberries, blueberries, and gold spoon' },
      { slug: 'chia-pudding', title: 'Chia Pudding Flat-Lay', alt: 'Overhead flat-lay of chocolate chia pudding prep with whisk, cacao nibs, cinnamon sticks, and sweetener bottle' },
      { slug: 'protein-smoothie', title: 'Protein Smoothie Prep', alt: 'Chocolate Monk Fruit bottle beside chocolate protein smoothie, stainless shaker, and kitchen blender' },
      { slug: 'desk-tumbler', title: 'Desk & Travel Tumbler', alt: 'Compact Chocolate Monk Fruit bottle on a sunlit desk beside matte black tumbler, notebook, and laptop' },
    ]
  },
  'stevia-drops': {
    id: 'stevia-drops',
    label: 'Organic Stevia',
    brand: '365 Whole Foods Market · Organic Stevia Drops (8 fl oz)',
    summary: '1 basic cutout bottle → 8 beverage, wellness, kitchen & studio pedestal scenes.',
    blank: 'assets/portfolio/stevia-drops/blank.webp',
    blankAlt: 'Plain white-background input packshot of 365 Organic Stevia bottle',
    items: [
      { slug: 'matcha-pour', title: 'Matcha Latte Pour Hero', alt: 'Hand pouring clear drops from Organic Stevia bottle into a foamy matcha latte beside bamboo whisk' },
      { slug: 'botanical-studio', title: 'Botanical Studio Pedestal', alt: 'Organic Stevia bottle on a stone pedestal framed by fresh green stevia leaves against soft studio backdrop' },
      { slug: 'iced-tea', title: 'Garden Iced Tea', alt: 'Organic Stevia bottle beside pitcher and glass of lemon iced tea garnished with mint outdoors' },
      { slug: 'lemonade', title: 'Homemade Lemonade', alt: 'Organic Stevia bottle with bright glasses of fresh lemon water, citrus reamer, and sliced lemons on marble' },
      { slug: 'berry-compote', title: 'Berry Compote Prep', alt: 'Overhead shot of Organic Stevia bottle next to glass mixing bowl of fresh raspberries and blueberries' },
      { slug: 'berry-smoothie', title: 'Berry Protein Smoothie', alt: 'Organic Stevia bottle beside purple berry smoothie, fresh strawberries, and countertop blender' },
      { slug: 'herbal-tea', title: 'Living Room Herbal Tea', alt: 'Organic Stevia bottle on walnut coffee table beside glass teapot, teacup, and open book' },
      { slug: 'pantry-shelf', title: 'Wooden Pantry Shelf', alt: 'Organic Stevia bottle arranged on pantry shelving with glass canisters of loose tea and oats' },
    ]
  },
  'xylitol': {
    id: 'xylitol',
    label: 'Xylitol Pouch',
    brand: 'Prescribed For Life · Pure Xylitol Resealable Pouch',
    summary: '1 flat product render → 9 high-contrast studio, baking, beverage & flat-lay campaign scenes.',
    blank: 'assets/portfolio/xylitol/blank.webp',
    blankAlt: 'Plain white-background input packshot of Prescribed For Life Xylitol pouch',
    items: [
      { slug: 'iced-coffee', title: 'Iced Coffee Counter Hero', alt: 'Black Xylitol pouch standing beside a tall iced coffee and small ceramic bowl of sweetener crystals' },
      { slug: 'dark-studio', title: 'Dark Studio Hero', alt: 'Dramatic dark slate studio shot of Xylitol pouch next to matte black bowl and stainless scoop of crystals' },
      { slug: 'macro-crystals', title: 'Macro Pouch & Crystals', alt: 'Close-up of Xylitol pouch beside a bright pile of fine white crystals on dark stone' },
      { slug: 'cookie-baking', title: 'Baking Sugar-Free Cookies', alt: 'Xylitol pouch on sunlit butcher block with cookie dough bowl, baking sheet, rolling pin, and chocolate chips' },
      { slug: 'berry-smoothie', title: 'Kitchen Berry Smoothie', alt: 'Xylitol pouch beside berry smoothie glass, yogurt bowl, and blender in bright white kitchen' },
      { slug: 'pantry-shelf', title: 'Wooden Pantry Shelf', alt: 'Xylitol pouch centered among airtight glass jars of grains and flour on natural oak shelves' },
      { slug: 'tea-cookies', title: 'Tea & Cookies Table', alt: 'Xylitol pouch next to speckled mug of tea, shortbread cookies, and wooden spoon at sunset' },
      { slug: 'baking-flatlay', title: 'Baking Ingredients Flat-Lay', alt: 'Overhead baking flat-lay featuring Xylitol pouch, whisk, almonds, mixed berries, and glass sugar jar' },
      { slug: 'smoothie-marble-flatlay', title: 'Marble Smoothie Flat-Lay (1:1)', alt: 'Square overhead marble flat-lay with Xylitol pouch, blueberry smoothie, spooned crystal jar, and mint leaves', square: true },
    ]
  }
};

let activeBrandKey = 'maple-syrup';
let lightboxBrandKey = 'maple-syrup';
let lightboxIndex = 0;
let lastTriggerBtn = null;

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'text') node.textContent = v;
    else if (k === 'className') node.className = v;
    else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  for (const c of children) {
    if (c) node.append(c);
  }
  return node;
}

function getLightbox() {
  return document.getElementById('portfolio-lightbox');
}

function updateLightboxView() {
  const brand = PORTFOLIO[lightboxBrandKey];
  if (!brand) return;
  const item = brand.items[lightboxIndex];
  if (!item) return;

  const img = document.getElementById('lb-img');
  const title = document.getElementById('lb-title');
  const meta = document.getElementById('lb-meta');
  const counter = document.getElementById('lb-counter');

  img.src = `assets/portfolio/${brand.id}/${item.slug}-1920w.webp`;
  img.alt = item.alt;
  img.width = 1920;
  img.height = item.square ? 1920 : 1080;
  img.dataset.square = item.square ? 'true' : 'false';

  title.textContent = item.title;
  meta.textContent = `${brand.brand} — Full-HD WebP concept preview (1920w, quality 92)`;
  counter.textContent = `${lightboxIndex + 1} / ${brand.items.length}`;
}

function openLightbox(brandKey, index, triggerBtn) {
  const dialog = getLightbox();
  if (!dialog) return;
  lightboxBrandKey = brandKey;
  lightboxIndex = index;
  lastTriggerBtn = triggerBtn || null;
  updateLightboxView();
  if (typeof dialog.showModal === 'function' && !dialog.open) {
    dialog.showModal();
  }
}

function stepLightbox(delta) {
  const brand = PORTFOLIO[lightboxBrandKey];
  if (!brand) return;
  lightboxIndex = (lightboxIndex + delta + brand.items.length) % brand.items.length;
  updateLightboxView();
}

function bindLightboxOnce() {
  const dialog = getLightbox();
  if (!dialog || dialog.dataset.bound === 'true') return;
  dialog.dataset.bound = 'true';

  document.getElementById('lb-close')?.addEventListener('click', () => dialog.close());
  document.getElementById('lb-prev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lb-next')?.addEventListener('click', () => stepLightbox(1));

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepLightbox(1);
    }
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  dialog.addEventListener('close', () => {
    if (lastTriggerBtn && typeof lastTriggerBtn.focus === 'function') {
      lastTriggerBtn.focus();
    }
    lastTriggerBtn = null;
  });
}

function renderBrandSuite(container, brandKey) {
  const brand = PORTFOLIO[brandKey];
  if (!brand || !container) return;
  activeBrandKey = brandKey;

  const strip = el('div', { className: 'portfolio-input-strip' }, [
    el('div', { className: 'portfolio-blank-thumb' }, [
      el('img', {
        src: brand.blank,
        alt: brand.blankAlt,
        width: '120',
        height: '120',
        loading: 'lazy',
        decoding: 'async'
      })
    ]),
    el('div', { className: 'portfolio-input-copy' }, [
      el('span', { className: 'portfolio-spec-badge', text: 'Concept Sample • 1 Input Photo' }),
      el('h3', { text: brand.brand }),
      el('p', { text: brand.summary })
    ])
  ]);

  const grid = el('div', { className: 'portfolio-grid' });

  brand.items.forEach((item, index) => {
    const base = `assets/portfolio/${brand.id}/${item.slug}`;
    const btn = el('button', {
      type: 'button',
      className: 'portfolio-card',
      'aria-label': `Inspect ${item.title} in full HD`
    });

    const frame = el('div', {
      className: `portfolio-frame${item.square ? ' portfolio-frame-square' : ''}`
    });

    const img = el('img', {
      src: `${base}-960w.webp`,
      srcset: `${base}-640w.webp 640w, ${base}-960w.webp 960w`,
      sizes: '(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 31vw',
      alt: item.alt,
      width: '960',
      height: item.square ? '960' : '540',
      loading: 'lazy',
      decoding: 'async'
    });

    frame.append(img);

    const caption = el('div', { className: 'portfolio-card-meta' }, [
      el('strong', { text: item.title }),
      el('span', { text: 'Inspect HD' })
    ]);

    btn.append(frame, caption);
    btn.addEventListener('click', () => openLightbox(brand.id, index, btn));
    grid.append(btn);
  });

  container.replaceChildren(strip, grid);
}

export function initPortfolio(initialKey = null) {
  const stage = document.getElementById('portfolio-stage');
  const tablist = document.getElementById('portfolio-tablist');
  if (!stage || !tablist) return;

  bindLightboxOnce();

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

  const activateTab = (targetTab, { moveFocus = false, scrollTab = true } = {}) => {
    const key = targetTab.dataset.portfolioKey;
    if (!key || !PORTFOLIO[key]) return;

    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });

    stage.setAttribute('aria-labelledby', targetTab.id);
    renderBrandSuite(stage, key);
    if (scrollTab) targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (moveFocus) targetTab.focus();
  };

  if (tablist.dataset.bound !== 'true') {
    tablist.dataset.bound = 'true';
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== -1) {
          e.preventDefault();
          activateTab(tabs[next], { moveFocus: true });
        }
      });
    });
  }

  // Render requested or initial active tab without yanking page scroll
  if (!stage.dataset.mounted) {
    stage.dataset.mounted = 'true';
    const target =
      (initialKey && tabs.find((t) => t.dataset.portfolioKey === initialKey)) ||
      tabs.find((t) => t.getAttribute('aria-selected') === 'true') ||
      tabs[0];
    if (target) activateTab(target, { scrollTab: false });
  } else if (initialKey) {
    const target = tabs.find((t) => t.dataset.portfolioKey === initialKey);
    if (target) activateTab(target, { scrollTab: false });
  }
}
