# Design Specification: CRAV Burgers Reference Audit & Burger Hood Adaptation

## 1. Reference Audit (`https://www.cravburgers.shop/`) — Verified Directly via HTML, CSS & JS Inspection

### A. Layout, Grid, Spacing & Navigation
- **Viewport & Container System**: Fluid `vw`-based responsive scaling (`self` utility: `padding: 8vw 2.5vw` on desktop, `padding: 16vw 4vw` on `<= 1025px` mobile/tablet). Full-bleed viewport sections (`w-full`, `overflow-x: hidden`).
- **Fixed Top Navigation (`<nav>`)**:
  - Single-row, fixed top (`fixed top-0 left-0 w-full z-999`), auto-hides smoothly on scroll down (`y: -(offsetHeight + 12)`, `0.35s`, `power3.out`) and reveals on scroll up or near top (`scroll < 10px`).
  - Left: Brand wordmark (`Modak` font, `#F91814` fill with `5px #FFFFFF` paint-order stroke, `text-[4vw]`, `max-md:text-[10vw]`).
  - Right: Primary action pill button (`Burgers`) + `Menu / Close` toggle pill button with animated 3-bar hamburger-to-X indicator (`0.35s power3.inOut`).
  - Dropdown Drawer (`#main-menu`): Opens from top-right (`scale: 0.3 -> 1`, `back.out(2.5)`) with crimson `#F91814` panel (`rounded-[1.2vw]`), backdrop scrim (`bg-red/30` without heavy liquid glass), `Modak` nav links (`Home`, `About`, `Our Spices`, `Locations`, `Contact`), and bottom location kicker.
  - Adapts colors (`white` vs `black` text/border) when scrolling over `[data-nav-dark="true"]` crimson sections.
- **Home Section Order**:
  1. **Preloader Curtain**: Fullscreen 3-layer curved SVG wipe (`#4C0016` maroon, `#EF6F2E` bun orange, `#F91814` crimson) with 6-layer animated SVG burger build, confetti burst, and bottom mustard progress bar (`#FFD750`).
  2. **Hero (`#hero`)**: `h-screen` (`max-md:h-[200vw]`), giant `THE BURGER` (`text-[30vw]`, `#F91814` + white stroke), tilted rotated kickers (`SMASHED FRESH` `+15deg`, `BOLD FLAVOR` `-15deg` in `#F4A804` Modak), centered floating burger cutout (`size-[40vw]`), oversized brand wordmark overlay (`Modak` `#F4A804`, `text-[15vw]`), and bottom-left/bottom-right dual corner descriptions.
  3. **About & 3-Photo Stack (`#about`)**: Red rotated kicker (`TOP CLASSIC`), oversized `heading300` (`JUICY CHEESY FULLY LOADED`), centered narrative copy, custom SVG blob `Order Now` button, peelable corner sticker (`StickerPeel`), and 3-column tilted photo stack (`+5deg`, `-5deg`, `+8deg`) with GSAP inertia throw-and-snap on mouse leave.
  4. **Crimson Eyes Feature Band (`data-nav-dark="true"`)**: Full-bleed `#F91814` background (`-mt-[15vw]`) topped with animated Jelly SVG wave (`#F5E3CD`), floating corner stickers, `EXPERIENCE` + `FOOD THAT FEELS GOOD` in `#F5E3CD`, flanking 3-line quick facts (`left` & `right`), and central burger-with-hands visual featuring interactive **mouse-tracking cartoon eyeballs & eyebrows**.
  5. **Cheesy Full-Bleed Banner (`h-[160vh] max-md:h-[70vh]`)**: Full-bleed moody melted-cheese burger photo framed top and bottom by `#F5E3CD` / `#F91814` Jelly SVG wave dividers that morph continuously and scale on scroll.
  6. **Parallax Floating Ingredients (`#ingredients`)**: `Pure quality` kicker + stacked 4-line `heading300` (`EVERY LAYER / PACKED WITH / SIGNATURE / FLAVOR`) with 4 layered floating ingredient cutouts moving at independent Lenis scroll speeds (`-0.05` to `-0.09`).
  7. **Golden Mustard Journey (`#map-desktop` & `#map-mobile`)**: Full-bleed `#FFD750` canvas with top `#F5E3CD` Jelly SVG wave, dashed `#F4A804` winding SVG path (`stroke-dasharray: 42 42`), scroll-scrubbed icon following the path (`MotionPathPlugin`), `QUALITY THAT TRAVELS WITH YOU` white stroked heading, and 5 staggered pop-in destination/specialty cards along the trail (`back.out(2.2)` + inertia tilt).
  8. **Final Split CTA (`#cta`)**: `#F5E3CD` canvas with top `#FFD750` Jelly SVG wave, peelable sticker, left column (`FEEL IT` / `FEEL THE CHANGE` / body copy / SVG blob CTA), and right vertical rounded portrait image (`w-[45vw] h-[60vw]`).
  9. **Footer**: Top link row + copyright, animated hairline reveal (`scaleX: 0 -> 1`), tagline strip, and massive `heading600` (`35vw`) brand wordmark with 4 continuously juggling/bouncing ingredient visuals underneath.
- **Secondary Routes**:
  - `#/menu`: Checkered red-and-white (`12-column x 2-row`) interactive burger & sides cards with rotating `+` add-to-cart button, hover quick-details overlay, and slide-up floating Cart FAB + Cart Drawer + Order Confirmation modal.
  - `#/spices`: Ingredients breakdown (`WHAT'S INSIDE / SIMPLE THINGS DONE RIGHT` + `FROM FARM TO BITE` vertical flavor & ingredient cards).
  - `#/contact`: Fullscreen `#F91814` dark-nav contact form with floating corner stickers, bottom-bordered uppercase fields, shake validation on error, and submission modal.
  - `#/terms` & `#/privacy`: Dedicated Terms of Service & Privacy Policy views matching the brand palette (added per user exclusion of `no TOS` / `no privacy policy`).

### B. Typography (Verified from `crav_0.css`)
- **Display Accent Font**: `Modak` (Google Fonts, weight `400`) — used for brand wordmark (`heading600`, `4vw` nav logo), tilted section kickers (`2.8vw`), dropdown menu items (`2.4vw`), and country/spot labels.
- **Primary Heading & Body Font**: `Mouse Memoirs` (Google Fonts, weight `400`) — condensed cartoon display-sans used for `heading300` (`15vw` desktop / `24vw` mobile, `line-height: 0.75–0.85`), `heading180` (`9vw` / `14vw`), `text96` (`4vw` / `8vw`), `text60` (`2.8vw` / `6.5vw`), and `text40` (`1.8vw` / `5vw`, `line-height: 1.1`).
- **Text Stroke Utility**: `-webkit-text-stroke` + `paint-order: stroke fill`:
  - `.text-stroke`: `2.5vw #ffffff`
  - `.text-stroke-180`: `1vw #ffffff`
  - `.text-stroke-180-mustard`: `1vw rgba(244, 168, 4, 0.3)`
  - `.text-stroke-small`: `5px #ffffff`

### C. Color Palette (Verified Hex Values)
- `--beige`: `#F5E3CD` (Primary neutral warm cream canvas — 60%)
- `--red`: `#F91814` (Signature crimson brand color — headings, cards, crimson band, footer wordmark)
- `--mustard`: `#FFD750` (Golden cheddar yellow — journey section, progress bar, cart FAB)
- `--mustard-dark`: `#F4A804` (Warm amber/cheddar — rotated kickers, hero wordmark, dashed trail)
- `--black`: `#1B1B1B` (Deep charcoal ink for high-contrast body copy & borders)
- `--white`: `#FFFFFF` (Text strokes, menu card base, eyes)
- `--maroon`: `#4C0016` (Preloader deepest curtain layer & SVG illustration outlines)
- `--bun`: `#EF6F2E` (Preloader mid curtain layer & bun shadow)
- `--lettuce`: `#60A905` (Confetti & lettuce accent)

### D. Imagery & Illustration Style
- Crisp food photography paired with bold `#4C0016`-outlined vector illustrations, rotated 3-card photo fan (`rounded-[4%]`), soft rounded vertical CTA frame (`rounded-[2vw]`), and 12-column red/white checkered menu cards (`rounded-[2vw]`).

### E. Animations & Interactions (GSAP + Lenis)
- Smooth scroll via **Lenis**.
- **SplitText Pop-in**: Words/chars pop upward from `y: 18–40px, scale: 0, rotation: -16..16deg` with `back.out(2.35)` (`stagger: 0.055s`, `duration: 0.72s`).
- **Jelly SVG Waves**: Continuous organic sine-wave bezier oscillation (`1s–2s sine.inOut yoyo`) + scroll-scrubbed `scaleY: 1 -> 1.5`.
- **Interactive Burger Eyes**: `atan2` cursor tracking rotating pupils in real time.
- **Inertia Throw Cards**: `mousemove` velocity tracking + smooth spring-back on `mouseleave`.
- **Page Transition Curtain**: 3-layer curved quadratic SVG wipe (`#4C0016` -> `#EF6F2E` -> `#F91814`) on route changes.
- **Respects `prefers-reduced-motion`**.

### F. Responsive Breakpoints
- Primary mobile/tablet breakpoint: `max-md` (`< 768px`) and `<= 1025px` typography scale adjustments.
- Desktop `#map-desktop` (`hidden` below `md`) swaps cleanly to vertical trail `#map-mobile` (`block` below `md`).
- Touch targets >= 44px on mobile; top bar stays compact and single-row.

---

## 2. Burger Hood Ulhasnagar — Verified Facts vs. Limitations

### Verified Information
- **Name**: Burger Hood (listed on Google Maps as `Burgerhood`)
- **Verified Google Maps URL**: `https://maps.app.goo.gl/6eGSH9Hos7hWQm679` (Coordinates: `19.2358187° N, 73.1575891° E`)
- **Verified Instagram Handle**: `https://www.instagram.com/burgerhood.unr/`
- **Verified Justdial URL**: `https://www.justdial.com/Thane/Burger-Hood-Gol-Maidan-Ulhasnagar-No-1/022PXX22-XX22-260426042322-W2Y1`
- **Verified Address (Justdial)**: Kalyani Resi Complex, Plot No. 619, Sidhi Vinayak Nagar, Opposite Madhuban Hotel, Gol Maidan, Ulhasnagar No. 1, Thane, Maharashtra 421002.
- **Hours (Justdial)**: Opens from 5:30 PM onwards.
- **Directory Rating & Positioning (Justdial)**: 3.8 / 5 local rating (`approx. ₹200–₹400 for two`).
- **Verified Categories**: Burgers and Side Fast-Food Items (offered at the Gol Maidan counter).

### Inaccessible Sources (Disclosed Limitations — Nothing Fabricated)
- **Official Burger Hood Logo (`@burgerhood.unr` / Google Maps)**: Protected behind Instagram's login gate (`accounts/login/`) and HTTP 429 rate-limit on Maps; `BrandLogo.tsx` includes a clean drop-in `BRAND_LOGO_ASSET` slot in `src/data/assets.ts` with an uncropped `object-contain` container ready for the real logo file.
- **Complete Itemized Dish List, Exact INR Prices & Store Food Photos**: Neither Justdial (HTTP 403 / in-app menu photos), Instagram (`@burgerhood.unr`), nor Google Maps exposed individual dish names, ₹ prices, or dish images online. `/menu` shows clean Category Previews (`Burgers` & `Sides`) without inventing dish names or INR prices.
- **Zomato & Swiggy Direct Store URLs**: Web search returned zero indexed Ulhasnagar Zomato/Swiggy outlets for Burger Hood (only an unrelated Dahisar outlet on Swiggy). External links on the site connect strictly to verified **Google Maps**, **Instagram (`@burgerhood.unr`)**, and **Justdial**.
- **Visual Assets**: Custom high-resolution food studio visuals are used for visual continuity with `cravburgers.shop` and are transparently labeled as studio previews rather than store photographs.
