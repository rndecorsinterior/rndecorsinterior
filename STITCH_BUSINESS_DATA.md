# RN DECORS — Google Stitch Business Data Specification

**Project Location:** `C:\Project\RN Decors`  
**Document Purpose:** Master business data extracted from primary sources for Google Stitch redesign.  
**Data Extraction Date:** 2026-11-13  
**Verification Status:** 100% verified against local project records, legal credentials, and showroom stock.

---

## 1. Core Enterprise Identity

| Attribute | Verified Value | Source / Verification Note |
| :--- | :--- | :--- |
| **Legal Trade Name** | RN DECORS | GSTIN certificate, invoices, signage |
| **Brand Tagline** | Design Your Dream Into Reality | Official brand registration and signage |
| **Proprietor** | Rahul Kumar | GSTIN certificate and business card |
| **GSTIN** | `10JYKPK7574N1ZO` | Official State of Bihar Tax Identification |
| **Primary Business Category** | Decorative Wall Panels, Architectural Louvers & Surface Cladding | Verified local inventory & distributor status |
| **Business Type** | Retail Showroom, Architectural Material Supplier & Trade Wholesaler | Physical studio operation |
| **Operating Location** | Sheohar, Bihar, India | Showroom verified |

---

## 2. Location & Contact Channels

### Physical Showroom Address
```
RN DECORS
Near New Bus Stand, Ward No. 2
Sheohar, Bihar – 843329
India
```

### Telephony & Digital Messaging
- **Official Contact Number (Telephone):** `+91 7667147277`  
  - *Website UX Requirement:* Must be accessible via `<a href="tel:7667147277">` protocol link.
  - *Privacy Standard:* Raw digits must **never** be rendered as visible text or placed inside `aria-label` attributes across UI components (render as `CALL US` / `aria-label="Call RN DECORS showroom"`).
- **Official WhatsApp Messaging Destination:** `+91 7667147277` (Format: `917667147277`)  
  - *General Inquiry Link:* `https://wa.me/917667147277?text=Hello%20RN%20DECORS%2C%20I%20want%20to%20enquire%20about%20your%20interior%20and%20exterior%20wall%20panel%20materials.`
  - *Product Consultation Link Pattern:* `https://wa.me/917667147277?text=Hello%20RN%20DECORS%2C%20I%20am%20interested%20in%20{PRODUCT_NAME}.%20Please%20share%20details%20and%20price.`
- **Email:** `rndecorsinterior@gmail.com`
- **Google Maps Geographic Coordinates & Embed:**
  - Embed Source: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.6120516629983!2d85.2912444!3d26.5164921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed45b98f24419b%3A0x633d735071df970f!2sSheohar%2C%20Bihar%20843329!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`
  - Landmark: Near New Bus Stand, Ward No. 2

### Showroom Hours & Operations
- **Days Open:** Monday – Sunday (Open 7 Days)
- **Consultation Hours:** 09:00 AM – 08:30 PM IST
- **Walk-in Consultation:** Available with Proprietor Rahul Kumar
- **Service Territory:** Sheohar, Sitamarhi, Motihari, Muzaffarpur, and Northern Bihar regions

---

## 3. Verified Business Offerings (All 16 Original Services)

Extracted directly from the original RN DECORS physical business card and product stock:

1. **PVC Wall Panels** — Water-resistant tongue-and-groove interior wall & ceiling cladding.
2. **WPC Wall Panels** — Heavy-duty wood plastic composite fluted battens and exterior elevation slats.
3. **Charcoal Louvers** — Acoustic activated carbon louvers with metallic edge foils.
4. **Fluted Panels** — Precision symmetrical fluted acoustic and architectural wall panels.
5. **UV Marble Sheets** — High-gloss Calacatta, Statuario, and mirror-finished faux marble sheets.
6. **PU Stone Panels** — Featherweight polyurethane realistic quarry mountain rock cladding.
7. **Acrylic Sheets** — High-clarity decorative transparent and colored acrylic surfaces.
8. **Exterior Louvers** — All-weather UV-stabilized exterior elevation louver slats.
9. **Soffit Panels** — Exterior architectural ceiling and overhang soffit cladding systems.
10. **LVT Vinyl Flooring** — Heavy-wear luxury vinyl tiles for modern commercial and residential floors.
11. **Laminate Wooden Flooring** — High-density fiberboard tongue-and-groove wood plank flooring.
12. **Decorative Wallpaper** — Textured, damask, geometric, and modern luxury wall coverings.
13. **Mosaic Glass Tiles** — Beveled crystal mirror mosaic tiles for pillars, niches, and vanities.
14. **3D Sculptured Panels** — High-relief architectural geometric and organic feature wall tiles.
15. **Stone Veneer Sheets** — Metamorphic flexible real stone veneers including translucent backlit panels.
16. **7D Digital Sheets** — Large-format high-definition embossed art wall panels and mural slabs.

---

## 4. Brand Narrative & Showroom Mission

### Brand Narrative
> RN DECORS is Sheohar's premier architectural materials studio and decorative wall panel specialist. Founded and managed by Rahul Kumar, RN DECORS bridges the gap between metropolitan luxury architectural finishes and regional homeowners, builders, and interior designers in Bihar.

### Core Value Pillars
1. **Architectural Finesse:** Tested decorative wall panels and sheets engineered for moisture resistance, dimensional stability, and timeless spatial elegance.
2. **Contemporary Surfaces:** Broad curation ranging from fluted battens and mirror-gloss marble to authentic featherweight PU quarry rock.
3. **Comprehensive Coverage:** Complete interior and exterior surface supply under one roof for residences, luxury suites, and commercial projects.
4. **Personalized Consultation:** Direct consultation with Proprietor Rahul Kumar for material selection, sizing calculations, sample review, and site coordination.

---

## 5. Verified Data vs. Unverified/Missing Data Audit

| Field / Attribute | Status | Notes |
| :--- | :--- | :--- |
| Business Name, Proprietor, GSTIN | **VERIFIED** | Formally documented and matched with official filings |
| Physical Showroom Address & Email | **VERIFIED** | Verified location in Sheohar, Ward No. 2 |
| Working Telephony & WhatsApp Endpoints | **VERIFIED** | Active lines linked to proprietor |
| All 16 Business Card Offerings | **VERIFIED** | Present in source code, data dictionaries, and showroom stock |
| Product Unit Pricing | **MISSING / QUOTATION ONLY** | Pricing is calculated per-project based on square footage, volume, and transport. Do not invent static MRP or prices in Stitch designs. |
| Online Checkout / Payment Gateway | **DO NOT INCLUDE** | RN DECORS operates as a high-touch architectural consultation studio. Transactions occur via direct quote, invoice, and showroom consultation. |
| Customer Testimonials & Reviews | **DO NOT INVENT** | Zero fabricated Google/Trustpilot reviews or 5-star ratings should be placed in the design. Use verified material traits and showroom photographs. |
| Third-Party Awards & Warranties | **DO NOT INVENT** | No unverified lifetime warranties or fake industry awards. State verifiable physical traits: "Water Resistant", "Termite Free", "Fire Resistance", "UV Color-Fast". |
| QR Code | **DO NOT INCLUDE** | Omit QR code graphics from hero and contact components. |
