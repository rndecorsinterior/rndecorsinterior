# RN DECORS — Google Stitch Website Sitemap & Architecture Blueprint

**Project Location:** `C:\Project\RN Decors`  
**Document Purpose:** Architectural analysis of the current single-page website and formal multi-page specification for Google Stitch.  
**Framework Baseline:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion.  
**Status:** Existing Single-Page Architecture Documented + 9-Page Multi-Page Structure Specified.

---

## 1. Existing Single-Page Website Architecture (Current Implementation)

The current production website is an editorial single-page application (SPA) designed with deep section anchoring and modal states.

### Component Breakdown
- [App.tsx](file:///c:/Project/RN%20Decors/src/App.tsx): Central container controlling global state (`selectedProduct`, `selectedGalleryIndex`, `activeCategoryFilter`).
- [Navbar.tsx](file:///c:/Project/RN%20Decors/src/components/Navbar.tsx): Frosted sticky header with 5 desktop editorial links, `CALL US` consultation trigger, and full mobile slide-over drawer.
- [Hero.tsx](file:///c:/Project/RN%20Decors/src/sections/Hero.tsx): Fullscreen cinematic interior with dual CTAs (`#categories` and `#about`).
- [ProductCategories.tsx](file:///c:/Project/RN%20Decors/src/sections/ProductCategories.tsx): Asymmetric editorial mosaic of all 12 categories (`01`–`12`) with filter-and-scroll triggers.
- [FeaturedProducts.tsx](file:///c:/Project/RN%20Decors/src/sections/FeaturedProducts.tsx): 23-product architectural catalogue with filter pills, quick inquiry buttons, and inspection triggers.
- [ProductModal.tsx](file:///c:/Project/RN%20Decors/src/components/ProductModal.tsx): Dual-view modal (`Catalogue Cut` vs. `Showroom Stock Plate`), technical specs matrix, WhatsApp enquiry.
- [ShowcaseGallery.tsx](file:///c:/Project/RN%20Decors/src/sections/ShowcaseGallery.tsx): 26 showroom photographs arranged in an editorial masonry mosaic.
- [GalleryLightbox.tsx](file:///c:/Project/RN%20Decors/src/components/GalleryLightbox.tsx): Fullscreen high-definition lightbox with keyboard navigation (`Escape`).
- [MaterialShowcase.tsx](file:///c:/Project/RN%20Decors/src/sections/MaterialShowcase.tsx): Interactive material laboratory comparing tactile macro textures and substrate traits.
- [WhyChooseUs.tsx](file:///c:/Project/RN%20Decors/src/sections/WhyChooseUs.tsx): The 8 RN DECORS architectural standards.
- [About.tsx](file:///c:/Project/RN%20Decors/src/sections/About.tsx): Brand narrative, proprietor attribution, and the 16 original business offerings.
- [ContactSection.tsx](file:///c:/Project/RN%20Decors/src/sections/ContactSection.tsx): Private consultation booking suite, validation logic, dark Google Maps embed.
- [MobileContactBar.tsx](file:///c:/Project/RN%20Decors/src/components/MobileContactBar.tsx): Ergonomic sticky bottom bar for mobile screens (`CALL US` and `WhatsApp`).
- [Footer.tsx](file:///c:/Project/RN%20Decors/src/components/Footer.tsx): Luxury monolithic dark footer with GSTIN, proprietor name, address, and legal offerings directory.

### Existing SEO & Metadata Profile
- **Page Title:** `RN DECORS | Interior & Exterior Wall Panels in Sheohar`
- **Meta Description:** `RN DECORS is Sheohar's premier studio for architectural wall panels, WPC louvers, fluted panels, UV marble sheets, PU stone, charcoal panels, and decorative surfaces. Near New Bus Stand, Sheohar, Bihar.`
- **Keywords:** `RN DECORS, wall panels Sheohar, WPC louvers Bihar, PVC panels Sheohar, fluted wall panels, UV marble sheets, PU stone panels, Rahul Kumar Sheohar, interior decoration Sheohar`
- **Schema.org Structured Data:** Validated `HomeGoodsStore` entity declaring legal name, proprietor, GSTIN `10JYKPK7574N1ZO`, coordinates, email, telephone, and postal address.

---

## 2. Proposed Multi-Page Website Architecture for Google Stitch

To transition from the single-page experience to a luxury multi-page architecture, the following 9 pages are defined:

```mermaid
flowchart TD
    Home["1. Home (/)"] --> Shop["2. All Products / Shop (/products)"]
    Home --> Categories["3. Product Category Listing (/categories)"]
    Home --> About["6. About Us (/about)"]
    Home --> Gallery["7. Showroom Gallery (/gallery)"]
    Home --> Contact["8. Contact Us (/contact)"]
    Home --> Consult["9. Enquiry / Consultation (/consultation)"]
    
    Categories --> CatDetail["Category Filter (/category/:id)"]
    Shop --> ProductDetail["4. Individual Product Details (/product/:id)"]
    CatDetail --> ProductDetail
    
    Home --> Search["5. Search Results (/search)"]
    Shop --> Search
```

---

### Page 01: Home (`/`)
- **Status:** Existing (Enhanced)
- **Primary Objective:** Deliver an immediate $10,000 agency-grade luxury architectural impression; establish brand authority in Sheohar; direct visitors to categories, catalogue, and consultation.
- **Key Sections:**
  1. *Cinematic Fullscreen Hero:* Dramatic morning interior lighting, serif headline `"DESIGN YOUR DREAM INTO REALITY."`, live showroom pill, dual CTAs.
  2. *Curated Category Strip:* Fast access to key collections (WPC Louvers, 3D Panels, PU Stone, UV Marble).
  3. *Featured Material Showcase:* Tactile macro-texture laboratory with water-resistant & termite-free indicators.
  4. *Selected Architectural Catalogue:* 8 featured products with direct inquiry links.
  5. *Showroom Gallery Teaser:* 6 high-impact showroom photograph moments.
  6. *Brand Heritage & Proprietor Introduction:* Rahul Kumar accreditation & 4 pillars.
  7. *Showroom Consultation Banner:* Direct WhatsApp & phone invitation.
  8. *Global Luxury Footer:* Complete business directory & credentials.

---

### Page 02: All Products / Shop (`/products`)
- **Status:** Proposed New Multi-Page Route
- **Primary Objective:** Comprehensive browsable catalogue of all 23 verified products with multi-faceted filtering.
- **Key Sections & Features:**
  - *Hero Header:* "Architectural Materials Catalogue — All 23 Showroom Verified Lines".
  - *Filter Sidebar / Pill Bar:* Filter by 12 Categories, Core Material (Polymer, Polyurethane, WPC, Stone, Glass, Metal), Application (Interior, Exterior, Backlit, Damp Walls).
  - *Sort Controls:* Sort by Featured, Model Code A-Z, Category.
  - *Product Grid:* 3-column / 4-column cards with model codes, dimension badges, image zoom, and "Inspect Specifications" button.
  - *No Prices Notice:* Clear micro-copy: *"All architectural materials quoted per square foot / project bundle. Request direct quote via WhatsApp."*

---

### Page 03: Product Category Listing (`/categories` and `/category/:slug`)
- **Status:** Proposed New Multi-Page Route
- **Primary Objective:** Editorial showcase of all 12 material categories, transitioning into dedicated category landing pages.
- **Key Sections & Features:**
  - *Main `/categories` Index:* Large asymmetric editorial layouts with high-resolution imagery, collection numbers (`01`–`12`), technical substrate descriptions, and verified series list.
  - *Dedicated `/category/:slug` Landing Page (e.g. `/category/wpc-louvers`, `/category/pu-stone`):*
    - Category banner with verified thickness/depth highlights.
    - Architectural advantages (e.g., UV stability, concealed interlocking).
    - Grid of products strictly belonging to this category.
    - Material application guide (Living room vs. exterior facade).

---

### Page 04: Individual Product Details (`/product/:slug`)
- **Status:** Proposed New Multi-Page Route (Upgrades existing modal into dedicated indexable URLs)
- **Primary Objective:** Provide deep technical specifications, dual-mode photographic plates, application guidance, and direct 1-click WhatsApp quote requests.
- **Key Sections & Features:**
  - *Dual Photographic Viewport:* Switcher between `Catalogue Cut` (official manufacturer scan) and `Showroom Stock Plate` (authentic Sheohar showroom capture).
  - *Product Header:* Brand Line (Kiyaan Kalky / Kalky Creations), Exact Model Code, Product Title.
  - *Technical Specifications Matrix Table:*
    - Dimensions (Imperial & Metric)
    - Core Substrate Material
    - Finish / Texture Type
    - Water Resistance & Termite Status
    - Mounting / Application Method (SS Clips / Nail-Free Adhesive)
    - Source Catalogue Reference
  - *Available Colorways & Finishes List:* Badges for each verified finish.
  - *Architectural Applications Grid:* Residential & commercial use-cases.
  - *Action Bar:* Primary `Enquire via WhatsApp` (pre-filled with product name) + Secondary `Call Consultation`.
  - *Related Products Carousel:* 3 related items from the same category.

---

### Page 05: Search Results (`/search?q=...`)
- **Status:** Proposed New Multi-Page Route
- **Primary Objective:** Allow architects, contractors, and clients to search by model code (e.g. `KC-1702`, `3501`, `KL9009`), finish name (e.g. `Teak`, `Charcoal`, `Gold`), or substrate.
- **Key Sections & Features:**
  - *Search Input Bar:* Instant debounce search with auto-complete suggestions.
  - *Results Count & Query Breadcrumb:* E.g. *"Showing 4 products matching 'fluted'"*.
  - *Zero Results State:* Graceful fallback showing popular categories and direct WhatsApp consultation button.

---

### Page 06: About Us (`/about`)
- **Status:** Proposed New Multi-Page Route
- **Primary Objective:** Tell the complete RN DECORS story, reinforce Sheohar roots, highlight Rahul Kumar's leadership, and display all 16 verified business offerings.
- **Key Sections & Features:**
  - *Editorial Header:* "Architectural Passion, Local Roots — Sheohar, Bihar".
  - *Founder & Proprietor Profile:* Rahul Kumar biography and showroom vision.
  - *Complete 16-Offering Architectural Matrix:* Visual cards for all 16 business card services (PVC, WPC, Charcoal, Fluted, Marble, PU Stone, Acrylic, Exterior Louvers, Soffit, LVT, Laminate, Wallpaper, Glass Mosaic, 3D Panels, Stone Veneer, 7D Digital).
  - *Quality Standards:* The 8 authentic operational standards.
  - *Verified Invoices & Stock Proof:* Featuring Plate 14 showroom documentation.

---

### Page 07: Showroom Gallery (`/gallery`)
- **Status:** Proposed New Multi-Page Route
- **Primary Objective:** Immersive presentation of all 26 authentic showroom camera photographs with filterable plates.
- **Key Sections & Features:**
  - *Filter Bar:* All Plates, 3D Panels, PU Stone, Louvers & Moulds, Texture Sheets, Material Finishes.
  - *Staggered Mosaic Grid:* All 26 photographs with high-definition cropping and plate numerals (`PLATE 01` through `PLATE 26`).
  - *Fullscreen Lightbox Integration:* High-resolution inspection, plate caption, zoom, and keyboard arrow/Escape controls.

---

### Page 08: Contact Us (`/contact`)
- **Status:** Proposed New Multi-Page Route
- **Primary Objective:** Full showroom directory, interactive Google Maps, operating hours, direct phone triggers, and driving directions.
- **Key Sections & Features:**
  - *Showroom Coordinates:* Near New Bus Stand, Ward No. 2, Sheohar, Bihar – 843329.
  - *Consultation Actions:* High-contrast `CALL US` button and WhatsApp trigger.
  - *Interactive Google Maps Embed:* Dark-toned full-width interactive map centered on Sheohar.
  - *Legal & Tax Identification:* GSTIN `10JYKPK7574N1ZO` and proprietor attribution.

---

### Page 09: Enquiry / Consultation (`/consultation`)
- **Status:** Proposed New Multi-Page Route
- **Primary Objective:** Dedicated inquiry funnel for homeowners, architects, and builders requesting material quantity estimations and showroom appointments.
- **Key Sections & Features:**
  - *Form Fields:* Full Name, Phone Number, Project City/District, Material Categories of Interest (multi-select), Project Type (Residential / Commercial / Renovation), Approximate Area (Sq. Ft.), Message / Specifications.
  - *Direct WhatsApp Routing:* On submit, validates input and opens WhatsApp with a pre-formatted architectural project briefing.
  - *Consultation Checklist:* What to bring (rough wall measurements, photos of current walls).
