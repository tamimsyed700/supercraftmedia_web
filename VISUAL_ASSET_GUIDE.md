# Visual Asset Generation Guide — Supercraft Media

Every visual slot in [`index.html`](index.html) currently renders a lightweight, studio-art-directed inline/local SVG placeholder so the page loads immediately with **zero broken images**, **zero layout shift (CLS 0.00)**, and **95+ Lighthouse scores** out of the box.

When you are ready to swap in photorealistic renders or studio photography, generate each slot using the exact prompt below, export **AVIF + WebP** at the recommended sizes, save them into `assets/`, and uncomment the matching `<source>` tags inside `<picture data-asset-slot="...">`.

---

## Global Art Direction (Keep Every Slot Cohesive)

- **Color Palette:** Warm alabaster (`#FAF9F6`), honed travertine (`#E5DDD0`), deep forest emerald (`#0F5C4A`), brushed anodized aluminum (`#20262B`), subtle burnished copper accents (`#A65E2E`).
- **Lighting Signature:** Natural architectural window key light from top-left, crisp soft-edged contact shadows, realistic glass caustics, zero neon/sci-fi glow clichés.
- **Image Export Settings:**
  - **AVIF:** quality `62–72`, 4:2:0 subsampling (primary `<source type="image/avif">`)
  - **WebP:** quality `78–84` (secondary `<source type="image/webp">`)
  - **Target Byte Budgets:** LCP hero `≤ 120 KB` AVIF (`≤ 180 KB` WebP); below-the-fold slots `≤ 95 KB` AVIF (`≤ 140 KB` WebP).
  - **Important:** Do **not** remove `width="1200" height="900"` or CSS `aspect-ratio: 4 / 3` on any slot.

---

## Image Slot Manifest

| Slot ID (`data-asset-slot`) | Section | Aspect Ratio | Export Files (in `assets/`) | Loading Strategy |
| :--- | :--- | :---: | :--- | :--- |
| `hero-product` | Hero (Above the Fold) | `4:3` | `hero-product-800w.avif/webp`, `hero-product-1200w.avif/webp` | `fetchpriority="high"`, **no** `loading="lazy"` |
| `before-raw-bottle` | Before / After Slider (Left) | `4:3` | `before-raw-bottle-800w.avif/webp`, `before-raw-bottle-1200w.avif/webp` | `loading="lazy" decoding="async"` |
| `after-studio-bottle` | Before / After Slider (Right) | `4:3` | `after-studio-bottle-800w.avif/webp`, `after-studio-bottle-1200w.avif/webp` | `loading="lazy" decoding="async"` |
| `d2c-campaign-set` | Solutions Tab: D2C Facade | `4:3` | `d2c-campaign-set-800w.avif/webp`, `d2c-campaign-set-1200w.avif/webp` | `loading="lazy" decoding="async"` |
| `b2b-hardware-render` | Solutions Tab: B2B Facade | `4:3` | `b2b-hardware-render-800w.avif/webp`, `b2b-hardware-render-1200w.avif/webp` | `loading="lazy" decoding="async"` |
| `realestate-3d-floorplan` | Solutions Tab: Real Estate Facade | `4:3` | `realestate-3d-floorplan-800w.avif/webp`, `realestate-3d-floorplan-1200w.avif/webp` | `loading="lazy" decoding="async"` |

---

## Exact Image Generation Prompts

### 1. `hero-product` (LCP Priority — `1200×900` & `800×600`, `4:3`)

> **Prompt:**  
> Editorial luxury commercial still life photography combining three high-ticket product sectors on stepped honed travertine stone plinths against a warm alabaster plaster studio cyclorama (`#ECE7DE`). Left plinth holds a sculpted 30ml amber glass botanical skincare dropper bottle with a matte black ribbed cap, crisp ivory cotton paper label reading "SOLENNE Botanical Vitamin C Serum", warm amber caustic light cast across the stone, and a tall frosted deep-emerald glass slab positioned softly behind it. Right lower plinth holds a sleek compact anodized dark-slate and brushed aluminum industrial edge hardware controller with precision chamfered heat-sink fins and subtle status pin lights. Soft angled window gobo leaf shadows cast across the background plaster wall. Shot on medium-format Hasselblad 80mm f/5.6 lens, tack-sharp commercial retouching, physically accurate glass refraction, natural morning sunlight from upper left, clean uncluttered composition with breathing room on edges, zero watermarks, zero floating UI overlays.

---

### 2. `before-raw-bottle` (`1200×900` & `800×600`, `4:3` — Match framing with Slot #3)

> **Prompt:**  
> Unedited everyday smartphone photograph of a single 30ml amber glass skincare dropper bottle with a matte black cap and minimalist ivory paper label reading "SOLENNE Botanical Vitamin C Serum" standing dead center on a speckled beige laminate kitchen counter, tilted very slightly (~2 degrees). Harsh overhead cool-fluorescent kitchen ceiling lighting creating unflattering double shadows and a blown-out flash glare spot on the upper glass shoulder. White subway tile backsplash behind with a visible electrical wall outlet, a loose gray charging cable resting off to the right edge, and the soft corner of a brown cardboard mailer box far right. Slightly muted greenish-gray phone auto-white-balance, average smartphone 26mm lens depth of field, authentic amateur e-commerce seller snapshot aesthetic. Keep bottle strictly centered vertically and horizontally so it aligns with a split-screen before/after comparison.

---

### 3. `after-studio-bottle` (`1200×900` & `800×600`, `4:3` — Align silhouette with Slot #2)

> **Prompt:**  
> Ultra-crisp luxury commercial studio product photograph of the exact same 30ml amber glass skincare dropper bottle with matte black ribbed cap and ivory cotton paper label reading "SOLENNE Botanical Vitamin C Serum", centered upright in the exact same position and scale as a split-screen comparison. Bottle rests on a geometric honed travertine stone plinth against a rich deep forest-emerald studio cyclorama (`#14372E`) with sculpted curved architectural background monoliths. Dramatic warm golden key light from upper left rim-lighting the amber glass edges, luminous caustic refraction pool projected on the stone surface, tiny crystal-clear serum droplets beside the base. Shot on Phase One IQ4 100MP, 120mm macro f/8, razor-sharp typography, magazine campaign grade color grading, zero text overlays, zero clutter.

---

### 4. `d2c-campaign-set` (`1200×900` & `800×600`, `4:3`)

> **Prompt:**  
> Cohesive luxury D2C skincare product family campaign photograph arranged on multi-level warm travertine stone slabs against a cream limestone plaster backdrop (`#F2ECE2`) with soft architectural diagonal sunbeam light. Center elevated plinth holds a 30ml amber glass dropper serum bottle; left holds a 100ml frosted emerald glass hydrating mist spray bottle with matte black atomizer; right holds a matte ivory ceramic 50ml night cream jar with satin obsidian lid. Minimal matching editorial labels, soft natural contact shadows, realistic glass thickness and subtle stone veining, crisp e-commerce catalog lighting balanced for high click-through rate on Meta and Shopify hero banners. Medium-format 90mm lens, f/8 sharpness front to back, ample lower-center negative space for UI overlay button.

---

### 5. `b2b-hardware-render` (`1200×900` & `800×600`, `4:3`)

> **Prompt:**  
> Photorealistic industrial CAD product visualization of a sleek 2U modular enterprise rack-mount hardware controller unit seen from a crisp isometric 3/4 hero angle on a seamless cool light-gray studio sweep (`#E6EAEE`) with subtle technical floor perspective lines. Precision bead-blasted anodized aluminum top cover lifted slightly in a clean cutaway revealing brushed copper heat-pipe thermal fins inside, matte charcoal steel front bezel featuring three configurable modular compute bays with machined pull handles and tiny emerald status LEDs, and one hot-swap I/O module cleanly slid partway out to the right showing precision alignment rails. Diffused overhead commercial studio softbox reflections, crisp micro-bevels, zero factory clutter, zero sci-fi neon glow, ultra-clean B2B distributor catalog aesthetic, ample empty bottom space.

---

### 6. `realestate-3d-floorplan` (`1200×900` & `800×600`, `4:3`)

> **Prompt:**  
> High-end sunlit architectural 3D cutaway isometric floor plan visualization of a modern 1,640 sq ft two-bedroom luxury corner penthouse apartment floating on a soft warm alabaster backdrop (`#F3EFE7`). Crisp matte charcoal section-cut wall tops revealing an airy open-plan layout: wide-plank European white oak living salon with muted sage sectional sofa and walnut coffee table, honed Calacatta marble waterfall kitchen island with brass fixtures, serene king primary bedroom suite with deep forest-emerald linen throw, porcelain-clad spa bathroom with freestanding oval soaking tub, and a wraparound basalt-paver corner terrace framed by low-iron glass railings and olive tree planters. Physically accurate morning sunlight casting soft interior ambient occlusion shadows through floor-to-ceiling windows, architectural studio visualization quality suitable for luxury off-plan real estate pre-sales, clean open margin around perimeter.

---

## Quick Swap Checklist

1. Generate each image at **4:3** (`1200×900` or higher, then resize cleanly).
2. Convert to both `800w` and `1200w` in **AVIF** and **WebP** (e.g., via `avifenc` / `cwebp` / `sharp` / Squoosh).
3. Drop the exported files into `assets/`.
4. Uncomment the `<source type="image/avif">` and `<source type="image/webp">` lines inside each matching `<picture data-asset-slot="...">` in `index.html`.
5. Keep the `<svg>` fallback or replace `src="assets/<slot>.svg"` with `src="assets/<slot>-1200w.webp"` if you prefer a raster fallback.
6. Re-run Google Lighthouse (Desktop & Mobile) to verify LCP stays under `1.2s` and CLS stays `0.00`.
