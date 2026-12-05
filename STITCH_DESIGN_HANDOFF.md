# RN DECORS — Google Stitch Design System & Handoff Specification

**Project Location:** `C:\Project\RN Decors`  
**Target Platform:** Google Stitch  
**Design Level:** $10,000 Agency Luxury Architectural Design  
**Document Purpose:** Comprehensive UI/UX design handoff, typography tokens, color palette, card schemas, page content blueprints, and interaction rules.

---

## 1. Visual Identity & Design System Tokens

### 1.1 Color Palette
The design system is built on rich espresso earth tones, brushed champagne gold accents, and warm ivory stone hues to create an architectural, luxury interior atmosphere.

```css
/* Core Color Palette Tokens */
--color-espresso: #171310;       /* Primary canvas & monolithic dark backgrounds */
--color-espresso-deep: #0E0B09;  /* Deep shadow, backdrop blur & footer canvas */
--color-walnut: #30241D;         /* Secondary surfaces, card containers & borders */
--color-walnut-light: #423228;   /* Interactive hover states & subtle dividers */
--color-champagne: #C49A58;      /* Primary accent, hairlines, badges & active states */
--color-champagne-light: #E0BC7D;/* Gradient highlight & metallic text glow */
--color-champagne-dim: rgba(196, 154, 88, 0.25); /* Subtle glowing halos & borders */
--color-ivory: #E9E1D3;          /* Primary text color & high-contrast headlines */
--color-stone: #A49A8D;          /* Secondary metadata, specifications & descriptions */
--color-stone-muted: #6B6258;    /* Footnotes, timestamps & disabled states */
```

### 1.2 Typography Hierarchy
- **Primary Serif Heading:** `'Playfair Display', Georgia, serif`
  - *Weights:* `400 (Normal)`, `600 (Semi-bold)`, `700 (Bold)`
  - *Usage:* Large editorial headlines, section titles, modal product names.
  - *Tracking:* `-0.02em` (tight, dignified).
- **Secondary Sans-Serif Body:** `'Inter', -apple-system, BlinkMacSystemFont, sans-serif`
  - *Weights:* `300 (Light)`, `400 (Regular)`, `500 (Medium)`, `600 (Semi-bold)`
  - *Usage:* Body copy, descriptions, button labels, navigation links.
  - *Leading:* `1.65` to `1.75` for relaxed editorial readability.
- **Monospace Technical Badges & Data:** `'JetBrains Mono', monospace`
  - *Weights:* `400 (Regular)`, `500 (Medium)`
  - *Usage:* Model codes (`KC-1702`, `Series 748/11A`), dimensions, collection numerals (`01 / 12`), plate numbers (`PLATE 01 / 26`).
  - *Letter-spacing:* `0.15em` to `0.25em` uppercase.

### 1.3 Surface Styling & Atmospheric Effects
- **Borders:** Thin `1px` hairlines with `rgba(196, 154, 88, 0.35)` or `#30241D`.
- **Glassmorphism:** `bg-[#171310]/85 backdrop-blur-md` for headers and floating action bars.
- **Box Shadows:** `0 20px 40px -15px rgba(0, 0, 0, 0.7)` and subtle gold edge glow `0 0 25px rgba(196, 154, 88, 0.15)`.
- **Corner Radii:** Strict architectural geometry: `rounded-none` or subtle `rounded-xs (2px)`. Avoid bubbly, playful, rounded pills.

---

## 2. Global Navigation & Header System

### 2.1 Desktop Navigation (1280px+)
- **Left:** Architectural Monogram Emblem `[RN]` in champagne gold with subtitle `RN DECORS / Architectural Surfaces`.
- **Center (5 Streamlined Editorial Links):**
  1. `Collections` → Links to `/categories` (or `#categories`)
  2. `Catalogue` → Links to `/products` (or `#products`)
  3. `Materials` → Links to `/materials` (or `#materials`)
  4. `Showroom Gallery` → Links to `/gallery` (or `#gallery`)
  5. `Consultation` → Links to `/consultation` (or `#contact`)
- **Right:**
  - Secondary Action: `WhatsApp` link (hidden below 1380px to guarantee generous spacing).
  - Primary Action: `CALL US` high-contrast button (`tel:7667147277`, border `#C49A58`, hover background `#C49A58`, hover text `#171310`).

### 2.2 Mobile Navigation Drawer (Below 1024px)
- **Top Bar:** Monogram emblem + direct phone call icon + hamburger trigger (`aria-label="Open navigation menu"`).
- **Slide-over Drawer:** Fullscreen dark canvas (`#171310`) featuring all 9 navigation links, operating hours, Sheohar address, and dual `Call Now` / `WhatsApp Consultation` buttons.

### 2.3 Mobile Sticky Bottom Bar (Below 640px)
- Pinned to viewport bottom with dual buttons:
  - Left: `CALL US` (`tel:7667147277`) — High-contrast champagne gold border.
  - Right: `WHATSAPP` (`https://wa.me/917667147277`) — Direct chat with pre-filled greeting.

---

## 3. Page Content & Structural Blueprints for Stitch

### Page 1: Home
- **Hero Unit:**
  - Background Image: High-resolution fluted timber interior (`https://images.unsplash.com/photo-1600210492486-724fe5c67fb0`).
  - Top Badge: `RN DECORS · ARCHITECTURAL SURFACES · SHEOHAR, BIHAR`
  - Headline: `"DESIGN YOUR DREAM INTO REALITY."` (Editorial Serif, 4rem–6rem).
  - Subhead: *"Curated interior & exterior decorative wall panels, acoustic charcoal slats, fluted louvers, and authentic PU stone surfaces."*
  - Dual CTAs:
    - Primary: `EXPLORE COLLECTIONS →`
    - Secondary: `DISCOVER OUR STORY`
  - Bottom Bar: Live Showroom Indicator (`● Showroom Open Mon-Sun`), Studio Location, Scroll Arrow.
- **Categories Showcase:**
  - Asymmetric mosaic of all 12 categories (`01` to `12`).
  - Large photographic feature panels with category index, title, and short architectural summary.
- **Product Catalogue Highlights:**
  - Grid of top 8 verified products with model code chips and "Inspect Plate" buttons.
- **Material Laboratory:**
  - Macro-texture selector (WPC, PU Stone, 3D Polymer, Stone Veneer, UV Marble, Charcoal).
  - Verified badges: `Water Resistant`, `Termite Free & Bug Resistant`, `Fire Resistance`.
- **Showroom Mosaic & About Summary:**
  - 6 featured showroom plates with caption metadata.
  - Accreditation of Proprietor Rahul Kumar.

---

### Page 2: Product Catalogue (`/products`)
- **Header:** "Architectural Material Catalogue — Sheohar Showroom Verified Stock"
- **Filter Component:**
  - Category Pills: `All`, `3D Panels`, `PU Stone`, `WPC Louvers`, `Fluted Panels`, `UV Marble`, `Charcoal`, `Stone Veneer`, `PVC Panels`.
- **Product Card Schema:**
  ```json
  {
    "cardLayout": "Vertical 3:4 or 1:1.41 image container",
    "image": "product.image (lazy-loaded, object-contain)",
    "categoryBadge": "product.category (font-mono, text-[10px], uppercase)",
    "brandBadge": "product.brand",
    "modelCode": "Model Code: {product.modelCode} (font-mono, text-[#C49A58])",
    "title": "product.name (font-serif, text-lg, text-[#E9E1D3])",
    "dimensions": "product.dimensions (badge, text-xs)",
    "description": "product.shortDesc (clamp-2, text-xs, text-[#A49A8D])",
    "actions": [
      { "label": "Inspect Plate", "type": "modal" },
      { "label": "Enquire", "type": "whatsapp_direct" }
    ]
  }
  ```

---

### Page 3: Product Detail View / Modal
- **Split Layout (50/50 Desktop):**
  - **Left (Media Viewport):**
    - High-resolution image canvas.
    - Dual toggle if showroom photo exists: `[BookOpen Catalogue Cut]` vs `[Camera Showroom Plate]`.
  - **Right (Specifications Suite):**
    - Header: Model Code + "Genuine Showroom Stock" verified indicator.
    - Title: Editorial Serif heading.
    - Description: Full architectural description.
    - Specs Matrix: Dimensions, Brand Line, Substrate Material, Application Suitability.
    - Available Finishes: List of colorway badges.
    - Actions: `Enquire on WhatsApp` (Primary) + `Call Consultation` (Secondary).

---

### Page 4: Showroom Gallery (`/gallery`)
- **Layout:** Staggered 3-column / 4-column mosaic for all 26 genuine camera photographs.
- **Photo Card Interaction:**
  - Hover reveals plate numeral (e.g. `PLATE 07 / 26`), material title, and click-to-expand icon.
  - Clicking triggers full-screen dark lightbox with caption, category tag, and Escape dismiss.

---

### Page 5: Consultation & Contact (`/contact` & `/consultation`)
- **Consultation Suite:**
  - Title: *"Private Showroom Consultation"*
  - Subtitle: *"Consult directly with Proprietor Rahul Kumar for sizing, material specifications, and quotes."*
  - Form Fields: Name, Phone Number, Material Selection, Project Scope, Message.
  - Interactive Map: Full-width dark embedded Google Map centered on Sheohar Bus Stand.
  - Legal Badge: `GSTIN: 10JYKPK7574N1ZO`.

---

## 4. Responsive Breakpoint Rules

| Breakpoint | Width | Layout Adjustments |
| :--- | :--- | :--- |
| **Desktop Ultra** | `1440px+` | Full 12-column grid, max-w-7xl, generous 28px–32px vertical section padding. |
| **Desktop / Laptop** | `1280px` | Streamlined 5-link header, WhatsApp text hidden in header, 3-column product cards. |
| **Tablet** | `768px – 1023px` | 2-column product cards, mobile slide-over drawer enabled, touch-optimized swipers. |
| **Mobile** | `375px – 480px` | Single-column cards, sticky bottom `CALL US` / `WhatsApp` contact bar, zero horizontal scroll. |

---

## 5. Interaction & Quality Assurance Checklist for Stitch

- [x] **No Phone Leakage:** Digits `7667147277` never displayed as visible text or in aria-labels.
- [x] **No Invented Ratings:** Zero fake 5-star badges or fabricated client testimonials.
- [x] **No Arbitrary Percentages:** Use verified terms (`Water Resistant`, `Termite Free`, `High-Gloss Mirror Finish`).
- [x] **Verified Imagery:** Only use genuine catalog images and authentic Sheohar showroom photographs.
- [x] **Keyboard Accessibility:** All modals and lightboxes dismiss with `Escape` key.
- [x] **Working Links:** Every WhatsApp button dynamically populates the appropriate enquiry text.
