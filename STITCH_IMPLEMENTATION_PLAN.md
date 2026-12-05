# RN DECORS — Google Stitch Homepage Implementation Plan (Revised)

**Document Version:** 2.0  
**Project:** RN DECORS (`C:\Project\RN Decors`)  
**Status:** Awaiting User Review & Approval (Zero Source Code Modified)  
**Author:** AI Technical Lead & UI/UX Systems Architect  

---

## 1. Executive Summary & Design Scope

This implementation plan defines the exact translation of the approved **Google Stitch Luxury Architectural Homepage Design** (from project `projects/17050517225413426991`) into the existing RN DECORS React + TypeScript + Tailwind CSS production codebase.

### Strict Boundaries & Principles
1. **Homepage-Only Implementation:** Scope is exclusively the public landing page (`src/pages/HomePage.tsx` and associated homepage components).
2. **Strict Category Discipline:** ONLY the **12 verified product categories** are used. Non-verified categories (such as Acrylic Sheets, Exterior Louvers, Soffit Panels, LVT Vinyl Flooring) are completely excluded from the homepage categories, navigation, and filters.
3. **Rigorous Documentary Evidence:** Every technical claim, material attribute, dimension, and performance metric is cross-checked against the 25 original manufacturer PDFs in `Rn Decors image/`. Any unverified claim is either removed or reworded to match verified documentary facts.
4. **Authentic Imagery:** 100% genuine local product catalog photos (`public/assets/products/`) and showroom stock photographs (`public/assets/products/photos/`) are mapped to every section.
5. **Customer Privacy & Auth Isolation:**
   - **Zero visible phone digits** on screen or in `aria-label` attributes. The action is styled as `CALL US` linking directly to `tel:7667147277`.
   - **Zero customer profile / customer login UI.** No customer login modal, signup buttons, or account dropdowns will be introduced.
   - **Admin authentication is isolated** to existing admin routes (`/admin/login`, `/admin/dashboard`) and not exposed as public customer features.
6. **Zero Code Modification in Current Step:** No files in `src/` have been altered. Implementation will commence only upon explicit user sign-off.

---

## 2. Strict 12-Category Registry

All homepage navigation items, category grids, filter pills, and product showcases must reference **exclusively** these 12 verified categories:

| # | Category Name | Source Manufacturer PDF | Verified Primary Asset Path |
|---|---------------|-------------------------|------------------------------|
| 1 | **3D Wall Panels** | `3D wall panels.pdf` | `/assets/products/3d_wall_panel_model_3501.jpg` |
| 2 | **PU Stone Panels** | Showroom Stock Verification | `/assets/products/photos/photo_07_pu_stone_desert_sand.jpg` |
| 3 | **WPC Panels & Louvers** | `Kiyaan Kalky 17mm WPC Louvers 2.pdf` | `/assets/products/wpc_louver_17mm_kc1702_cover.jpg` |
| 4 | **Fluted Panels** | `Kiyaan Kalky Golden Line Fluted Panels Final.pdf` | `/assets/products/golden_line_fluted_kc1023_cover.jpg` |
| 5 | **WPC Designer Moulds** | `Kiyaan Kalky WPC Pencil Mould Panels 2.pdf` | `/assets/products/wpc_pencil_mould_kc2106_cover.jpg` |
| 6 | **Stone Veneer Sheets** | `STONE VENNER SHEET.pdf` | `/assets/products/stone_veneer_translucent_kc1401.jpg` |
| 7 | **UV Marble & Gold-Foil Sheets** | `Gliding Marble Series.pdf`, `彩金 (1).pdf` | `/assets/products/gliding_marble_gilded_3701.jpg` |
| 8 | **7D Digital Sheets** | `7D digital sheet .pdf` | `/assets/products/digital_sheet_7d_1012_250.jpg` |
| 9 | **Charcoal Panels & Louvers** | `Kalky Interiors Charcoal Panel 25-27.pdf` | `/assets/products/charcoal_panel_series_2501_2504.jpg` |
| 10 | **Texture & Water-Ripple Sheets** | `KALKY TEXTURE SHEETS.pdf` | `/assets/products/photos/photo_05_metal_copper_water_ripple.jpg` |
| 11 | **Mosaic Glass Tiles** | `MOASIC GLASS CATALOUGE APRIL 2025.pdf` | `/assets/products/mosaic_glass_ipl02.jpg` |
| 12 | **PVC Wall Panels** | `Kiyaan Kalky PVC Panels.pdf` | `/assets/products/pvc_panel_kc1511_cover.jpg` |

### Purged / Excluded Items:
- ❌ **Acrylic Sheets** (Purged from category grid; retained only as secondary inquiry offering if requested, not as a core product category)
- ❌ **Exterior Louvers** (Purged from category grid)
- ❌ **Soffit Panels** (Purged from category grid)
- ❌ **LVT Vinyl Flooring** (Purged from category grid)

---

## 3. Documentary Audit of Technical Claims

The Stitch prototype introduced several high-tech laboratory claims in the "Material Verification Laboratory" section. Below is the strict audit against the 25 source manufacturer PDFs in `Rn Decors image/`:

| Prototype Claim | Source PDF Audit Status | Documentary Evidence in Source Files | Action in Final Implementation |
|---|---|---|---|
| **EN-335 Biological Hazard Classification** | ❌ **UNVERIFIED** | Not mentioned in `Kiyaan Kalky 17mm WPC Louvers 2.pdf` or other WPC catalogs. | **REMOVED.** Replace with verified manufacturer claims: `"Termite Free & Bug Resistant"`, `"Water Resistant"`, `"Anti-Bacterial"`. |
| **PU Mountain Rock weight < 3.5 kg/slab** | ❌ **UNVERIFIED SPECIFIC WEIGHT** | PU stone is physical showroom stock, but exact weight metric `<3.5 kg/slab` is not documented with formal lab test reports. | **REMOVED SPECIFIC METRIC.** State verified physical property: `"Lightweight High-Density Polyurethane Substrate — Structural Featherweight Wall Cladding"`. |
| **9H Surface Hardness / Quad UV Curing** | ❌ **UNVERIFIED** | `Gliding Marble Series.pdf` and `NEW PDF MARBLE.pdf` state `"UV Marble Sheet"` and `"High Gloss"`, but do NOT mention "9H" hardness rating or "Quad UV". | **REMOVED.** Replace with verified specification: `"High-Gloss UV Cured Protective Topcoat with Gilded Metallic Inlay"`. |
| **3-Meter Continuous Vertical Slabs (1200 × 3000 mm)** | ✅ **VERIFIED** | Explicitly stated in `Gliding Marble Series.pdf` (Page 1: `1200mm × 3000mm` slab specifications for Series 3701). | **RETAINED.** Accurately cite `"Full-Height 3-Meter Continuous Slabs (1200 × 3000 mm) for Seamless Floor-to-Ceiling Interior Walls"`. |
| **Translucent Resin Backing for Backlighting** | ✅ **VERIFIED** | Stated in `STONE VENNER SHEET.pdf` (Page 1-2, Code KC-1401 S White Pink, translucent resin-fiberglass backing allowing ambient backlighting). | **RETAINED.** Accurately cite `"Translucent Resin-Bonded Substrate Engineered for Custom Architectural Backlighting"`. |
| **1.5 mm Flexible Slate Thickness** | ⚠️ **PARTIALLY VERIFIED / QUALIFIED** | `STONE VENNER SHEET.pdf` documents flexible natural stone sheet composition, but exact "1.5 mm" is not printed as a specification. | **QUALIFIED.** State: `"Ultra-Thin Flexible Natural Stone Veneer on Translucent Fiberglass-Resin Backing"`. |
| **"100% Waterproof" Absolute Claims** | ❌ **UNVERIFIED ABSOLUTE** | Manufacturer PDFs explicitly specify `"Water Resistant"` (not "100% waterproof"). | **MODIFIED.** Replace every instance of "100% Waterproof" with `"Water Resistant & Moisture Proof"` matching manufacturer documentation. |
| **Showroom Hours: Mon-Sun 09:00 - 20:30 IST** | ❌ **UNVERIFIED** | No formal document or registration specifies fixed 7-day operating hours. | **REMOVED.** Replace with: `"Consultations By Appointment & Direct Proprietor Contact"` or `"Proprietor Consultations: Monday to Sunday"`. |
| **Live Depot Inventory & Automated Real-Time Stock** | ❌ **UNVERIFIED** | RN DECORS is a boutique physical showroom and dealer in Sheohar, Bihar, not a live automated cloud warehouse. | **REMOVED.** Replace with: `"Physical Showroom Displays & Manufacturer Direct Order Supply in Sheohar"`. |
| **Third-Party Awards, Certifications, Customer Counts** | ❌ **UNVERIFIED** | No documented ISO certificates, design awards, or statistical customer counters exist. | **STRICTLY PURGED.** Zero fabricated award badges, customer count tickers, or invented years of establishment. |

---

## 4. Authentic Business & Contact Registry

All contact touchpoints and legal entity representations will adhere strictly to verified records:

- **Business Name:** RN DECORS
- **Proprietor:** Rahul Kumar
- **Tagline:** Design Your Dream Into Reality.
- **Physical Address:** Near New Bus Stand, Ward No. 2, Sheohar, Bihar – 843329, India
- **GSTIN:** `10JYKPK7574N1ZO`
- **Email:** `rndecorsinterior@gmail.com`
- **Telephone Link:** `tel:7667147277` (Displayed visually and in screen readers strictly as `CALL US` — zero digits rendered in plaintext or aria attributes)
- **WhatsApp Direct Link:** `https://wa.me/917667147277` (With pre-filled inquiry message: `"Hello Rahul ji, I would like to enquire about architectural wall panels at RN DECORS."`)
- **Map & Directions:** Direct link to Google Maps for Sheohar showroom navigation.

---

## 5. Homepage Architectural & Component Blueprint

The homepage will be structured into 9 modular, high-performance, and responsive components:

```mermaid
flowchart TD
    A[Public Navigation Header] --> B[Hero: Cinematic Architectural Stage]
    B --> C[Right-to-Left Infinite Showcase: Authentic Showroom Stock]
    C --> D[12 Verified Architectural Categories: Asymmetric Editorial Grid]
    D --> E[Featured Product Catalogue: 23 Verified Records with Filter Tabs]
    E --> F[Material Specification Lab: Verified Performance Indicators]
    F --> G[Showroom Mosaic: 26 Genuine Photographs with Lightbox]
    G --> H[Proprietor & Showroom Consultation Section]
    H --> I[Luxury Architectural Footer & Legal Disclosure]
```

### Component Details:

### 1. `HeaderNav.tsx` (Top Navigation)
- **Brand Typography:** Classic serif `RN DECORS` with tracking `tracking-widest` and luxury gold sub-mark `SHEOHAR`.
- **Navigation Links:** `Collections` (12 categories), `Showroom Products`, `Material Specs`, `Gallery`, `Visit Us`.
- **Actions:** 
  - `CALL US` button (links to `tel:7667147277`, no raw digits).
  - WhatsApp Quick-Chat pill button (`wa.me/917667147277`).
- **Mobile Menu:** Full-screen backdrop blur drawer with staggered entrance animations.

### 2. `HeroStage.tsx` (Cinematic Hero)
- **Visual Asset:** High-resolution luxury interior image (`/assets/products/gliding_marble_gilded_3701.jpg` or showroom highlight).
- **Headline:** *"Transforming Architectural Space with Distinction."*
- **Subheadline:** *"Bespoke decorative wall panels, fluted surfaces, natural stone veneers, and UV marble sheets curated in Sheohar, Bihar."*
- **Action Buttons:** 
  - `Explore 12 Collections` (smooth scrolls to `#categories`)
  - `Showroom Consultation` (smooth scrolls to `#contact`)
- **Micro-Badges (Verified Only):** 
  - `GSTIN: 10JYKPK7574N1ZO`
  - `Proprietor: Rahul Kumar`
  - `Sheohar, Bihar`

### 3. `ShowcaseMarquee.tsx` (Right-to-Left Product Showcase)
- **Continuous Stream:** Framer Motion infinite ticker scrolling from Right to Left (`x: [0, -1000]`).
- **Items:** Showroom stock photos (`photo_01` to `photo_08`) featuring genuine PU Stone, Water-Ripple Copper, WPC Charcoal Louvers, and Marble Slabs with model codes and category tags.
- **Interaction:** Pauses on hover, click opens quick preview.

### 4. `CategoryGrid.tsx` (12 Verified Collections)
- **Layout:** Asymmetric luxury editorial grid (2-row / 3-column alternating feature cards on desktop, touch swipeable on mobile).
- **Cards (Strictly 12):**
  1. 3D Wall Panels (Model 3501)
  2. PU Stone Panels (Desert Sand / Featherweight)
  3. WPC Panels & Louvers (17mm KC-1702)
  4. Fluted Panels (Golden Line KC-1023)
  5. WPC Designer Moulds (Pencil Mould KC-2106)
  6. Stone Veneer Sheets (Translucent KC-1401)
  7. UV Marble & Gold-Foil Sheets (Gilded 3701)
  8. 7D Digital Sheets (Model 1012-250)
  9. Charcoal Panels & Louvers (Series 2501-2504)
  10. Texture & Water-Ripple Sheets (Copper Water Ripple)
  11. Mosaic Glass Tiles (Series IPL02)
  12. PVC Wall Panels (KC-1511 Series)
- **Card Content:** Category name, authentic thumbnail image, verified material substrate, and "Explore Series" prompt.

### 5. `FeaturedCatalogue.tsx` (Product Grid with Filter Tabs)
- **Category Filter Tabs:** Clean champagne/walnut pills for quick filtering across the 12 categories.
- **Product Cards:** Authentic photography, exact model/code (e.g. `KC-1702`, `KC-1023`, `Model 3501`), verified dimensions (`120cm × 300cm`, `17mm × 120mm × 2.9m`), material badges, and `Enquire via WhatsApp` action.
- **Product Modal:** Complete modal dialog with high-res zoom, exact dimensions, and verified technical attributes.

### 6. `MaterialVerificationLab.tsx` (Documentary Material Specifications)
- **Audited Cards:**
  - **UV Cured Gloss Marble:** 3-Meter Continuous Height (`1200 × 3000 mm`), High-Gloss UV Protective Finish, Metallic Foil Accent.
  - **Engineered WPC Substrate:** Water Resistant & Termite Free, Anti-Bacterial Substrate, Interlocking Tongue-and-Groove Profile.
  - **Flexible Translucent Stone Veneer:** Natural Quartzite & Slate Surface, Translucent Fiberglass-Resin Backing for Backlit Installations.
  - **High-Density PU Architectural Stone:** Lightweight Polyurethane Formulation, 3D Natural Rock Texture, Easy Mechanical & Adhesive Mount.

### 7. `ShowroomMosaic.tsx` (26 Genuine Photographs)
- **Visual Display:** Masonry / editorial photo collage of all 26 verified showroom photos (`photo_01` to `photo_26`).
- **Interactive Lightbox:** Clicking any photo opens a full-screen high-fidelity lightbox with previous/next controls, photo title, and Sheohar showroom tag.

### 8. `ProprietorContact.tsx` (Showroom Consultation & Inquiry)
- **Consultation Experience:** Warm, professional architectural consultation form.
- **Proprietor Card:** 
  - Rahul Kumar, Proprietor
  - Near New Bus Stand, Ward No. 2, Sheohar, Bihar – 843329
  - GSTIN `10JYKPK7574N1ZO`
- **Actions:** 
  - `CALL US` button (`tel:7667147277` — zero visible digits).
  - Direct WhatsApp button with pre-filled message.
  - Quick consultation inquiry form (Name, Phone, Category of Interest, Message) sending to WhatsApp or local submission handler.

### 9. `LuxuryFooter.tsx` (Footer & Legal Compliance)
- **Full Legal Block:** RN DECORS, Proprietor: Rahul Kumar, GSTIN: 10JYKPK7574N1ZO.
- **Address & Navigation:** Sheohar showroom address, quick category directory (12 verified categories).
- **Privacy Assurance:** Zero tracker cookies, phone number privacy compliant.
- **Admin Portal Link:** Subtle, discrete lock icon linking to `/admin/login`.

---

## 6. Implementation Phasing & Safety Steps

When approved by the user, execution will follow these rigorous steps:

1. **Step 1: Backup & Validation Check**
   - Confirm current git status (`main` branch).
   - Ensure development server builds cleanly before starting (`npm run build`).

2. **Step 2: Component Refinement & Synchronization**
   - Update `src/pages/HomePage.tsx` to align with the Stitch luxury architectural design while strictly adhering to the 12 verified categories.
   - Refine `src/components/` (Navigation, Hero, Categories, Showcase, Material Lab, Gallery, Contact, Footer) to enforce documentary claims and remove unverified data.

3. **Step 3: Verification & Quality Assurance**
   - Run TypeScript typecheck: `npm run typecheck`
   - Run ESLint: `npm run lint`
   - Run production Vite build: `npm run build`
   - Launch local browser visual QA to verify desktop, tablet, and mobile responsiveness.

4. **Step 4: Report to User**
   - Deliver complete visual and functional inspection report with zero source control commits or pushes.

---

## 7. Approval Checkpoint

**Current Status:** All planning and claim verifications are complete. No source files have been modified.  
**Action Required:** Please review this implementation plan and provide your approval to proceed with the component updates.
