import {
  MapPin,
  User,
  ShieldCheck,
  Mail,
  Phone,
  ArrowRight,
  ChevronRight,
  Layers,
  PackageCheck,
  UserCheck,
  Calculator,
  Eye,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { CATEGORIES } from '../data/categories';
import { GALLERY_ITEMS } from '../data/gallery';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BrandLogo } from '../components/BrandLogo';
import type { GalleryItem } from '../types';

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateShop: (categoryName?: string) => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

const BUSINESS_OFFERINGS = [
  'PVC Wall Panels',
  'WPC Wall Panels',
  'Charcoal Louvers',
  'Fluted Panels',
  'UV Marble Sheets',
  'PU Stone Panels',
  'Acrylic Sheets',
  'Exterior Louvers',
  'Soffit Panels',
  'LVT Vinyl Flooring',
  'Laminate Wooden Flooring',
  'Decorative Wallpaper',
  'Mosaic Glass Tiles',
  '3D Sculptured Panels',
  'Stone Veneer Sheets',
  '7D Digital Sheets',
];

const SHOWROOM_PILLARS = [
  {
    number: '01',
    title: 'Physical Showroom Inspection',
    description:
      'Examine panel thickness, surface relief, and material finishes directly on our Sheohar showroom floor before placing an order.',
    icon: Layers,
  },
  {
    number: '02',
    title: '12 Verified Surface Categories',
    description:
      'Browse 23 verified architectural products spanning 3D wall panels, PU stone, WPC louvers, fluted profiles, UV marble, and stone veneer.',
    icon: PackageCheck,
  },
  {
    number: '03',
    title: 'Direct Proprietor Guidance',
    description:
      'Consult directly with Proprietor Rahul Kumar for finish coordination, surface selection, and application suitability.',
    icon: UserCheck,
  },
  {
    number: '04',
    title: 'Clear Showroom Quotations',
    description:
      'Receive transparent per-square-foot and project-based estimates via showroom visit, phone call, or WhatsApp enquiry.',
    icon: Calculator,
  },
];

// Curated genuine showroom photographs from GALLERY_ITEMS
const FEATURED_SHOWROOM_IDS = ['g1', 'g2', 'g3', 'g4', 'g5', 'g10'];

export const AboutPage = ({
  onNavigateHome,
  onNavigateShop,
  onOpenLightbox,
}: AboutPageProps) => {
  const showroomPhotos = GALLERY_ITEMS.filter((item) =>
    FEATURED_SHOWROOM_IDS.includes(item.id)
  );

  return (
    <div className="pt-[72px] sm:pt-24 bg-[#FAF8F5] min-h-screen pb-16 lg:pb-0">
      {/* ── Breadcrumb Strip ── */}
      <div className="w-full bg-[#F4EFE6] border-y border-[#E8E1D5] py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#7A6E63]">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="hover:text-[#C49A58] transition-colors cursor-pointer font-semibold"
          >
            Home
          </button>
          <ChevronRight className="w-3 h-3 text-[#A49A8D]" />
          <span className="text-[#C49A58] font-bold">About RN DECORS</span>
        </div>
      </div>

      {/* ── 1. Page Hero with Architectural Showroom Image ── */}
      <section
        className="relative bg-[#171310] text-[#FAF8F5] overflow-hidden border-b border-[#C49A58]/40"
        aria-label="About RN DECORS Hero"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/hero_stitch_desktop.jpg"
            alt="RN DECORS architectural wall panel showroom interior"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171310]/95 via-[#171310]/85 to-[#171310]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-transparent to-[#171310]/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#C49A58]/60 bg-[#171310]/85 backdrop-blur-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C49A58]" />
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold">
                ABOUT RN DECORS · SHEOHAR, BIHAR
              </span>
            </div>

            <h1
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF8F5] tracking-tight leading-[1.1]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Design Your Dream{' '}
              <span className="text-shining-gold italic font-normal">
                Into Reality.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#E9E1D3] font-sans max-w-2xl leading-relaxed">
              RN DECORS is an architectural interior and exterior wall panel showroom in Sheohar, Bihar, led by Proprietor Rahul Kumar — offering physical material samples across 12 verified surface categories and 16 core showroom offerings.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigateShop()}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 btn-gold-primary font-extrabold text-xs tracking-[0.18em] uppercase cursor-pointer"
              >
                <span>Browse Shop Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs tracking-[0.18em] uppercase transition-colors shadow-lg"
              >
                <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2 & 3. Business & Showroom Introduction + Verified Credentials ── */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E8E1D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Business Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
                  SHOWROOM INTRODUCTION
                </span>
                <h2
                  className="font-serif text-3xl sm:text-4xl font-normal text-[#171310] leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Architectural Surfaces in{' '}
                  <span className="champagne-gradient-text italic">Sheohar, Bihar</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#5C4E43] font-sans leading-relaxed">
                Led by Proprietor <strong className="text-[#171310]">Rahul Kumar</strong>, <strong className="text-[#171310]">{BUSINESS_INFO.name}</strong> (also searched for as RN Decor Interior / RN Decors Interior) operates as a dedicated interior and exterior wall panel showroom located at {BUSINESS_INFO.address.full}. Guided by our official tagline, <em>&ldquo;{BUSINESS_INFO.tagline}.&rdquo;</em>, we help homeowners, interior designers, and contractors evaluate architectural surface materials in person.
              </p>

              <p className="text-sm sm:text-base text-[#5C4E43] font-sans leading-relaxed">
                Visitors to our Sheohar showroom can inspect physical surface profiles, relief depth, woodgrain textures, and finish samples across 3D wall panels, lightweight PU mountain stone, exterior-grade WPC louvers, fluted wall profiles, flexible stone veneers, and UV marble sheets before finalizing project quantities.
              </p>

              <div className="pt-2">
                <BrandLogo size="md" showSubtitle={true} />
              </div>
            </div>

            {/* Right: Verified Business Details Card (5 cols) */}
            <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#E8E1D5] p-6 sm:p-8 space-y-5 shadow-xs">
              <div className="border-b border-[#E8E1D5] pb-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C49A58] font-bold block">
                  VERIFIED BUSINESS RECORD
                </span>
                <h3
                  className="font-serif text-xl font-semibold text-[#171310] mt-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Showroom Credentials
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-[#C49A58] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A6E63] block font-bold">
                      Proprietor
                    </span>
                    <span className="text-[#171310] font-semibold">
                      {BUSINESS_INFO.owner.name}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C49A58] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A6E63] block font-bold">
                      Showroom Address
                    </span>
                    <span className="text-[#171310] leading-relaxed block">
                      {BUSINESS_INFO.address.full}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#C49A58] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A6E63] block font-bold">
                      GSTIN
                    </span>
                    <span className="font-mono text-[#171310] font-bold">
                      {BUSINESS_INFO.gstin}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C49A58] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A6E63] block font-bold">
                      Email
                    </span>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-[#171310] hover:text-[#C49A58] transition-colors font-medium break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C49A58] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A6E63] block font-bold">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="font-mono text-[#171310] hover:text-[#C49A58] transition-colors font-bold uppercase tracking-wider"
                      aria-label="Call RN DECORS showroom"
                    >
                      CALL US
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Our 16 Original Business-Card Offerings ── */}
      <section
        className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E8E1D5]"
        aria-labelledby="offerings-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
              ORIGINAL BUSINESS-CARD SCOPE
            </span>
            <h2
              id="offerings-heading"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#171310]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              16 Showroom <span className="champagne-gradient-text italic">Offerings</span>
            </h2>
            <p className="text-sm text-[#5C4E43] leading-relaxed">
              Our complete sixteen-item architectural surface and flooring portfolio, preserved in full from the original RN DECORS business card.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {BUSINESS_OFFERINGS.map((offering, idx) => (
              <div
                key={offering}
                className="bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] px-4 py-3.5 flex items-center gap-3 transition-colors"
              >
                <span className="text-xs font-mono text-[#C49A58] font-bold shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm text-[#171310] font-medium">
                  {offering}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Our 12 Verified Product Categories ── */}
      <section
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E8E1D5]"
        aria-labelledby="about-categories-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
                ARCHITECTURAL PORTFOLIOS
              </span>
              <h2
                id="about-categories-heading"
                className="font-serif text-3xl sm:text-4xl font-normal text-[#171310]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                12 Verified Product{' '}
                <span className="champagne-gradient-text italic">Categories</span>
              </h2>
              <p className="text-sm text-[#5C4E43] leading-relaxed">
                Select any category to inspect its verified products and model specifications in our Shop catalogue.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateShop()}
              className="inline-flex items-center gap-2 px-5 py-3 btn-gold-secondary text-xs font-bold uppercase tracking-[0.16em] cursor-pointer self-start md:self-auto"
            >
              <span className="text-[#F5D99A]">View All 23 Products</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F5D99A]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                onClick={() => onNavigateShop(cat.name)}
                className="group bg-[#FAF8F5] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] px-2.5 py-0.5">
                    <span className="text-[10px] font-mono text-[#C49A58] font-bold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-2 bg-[#FFFFFF]">
                  <div>
                    <span className="text-[10px] font-mono text-[#7A6E63] uppercase tracking-wider line-clamp-1">
                      {cat.materialType}
                    </span>
                    <h3
                      className="font-serif text-base font-semibold text-[#171310] group-hover:text-[#C49A58] transition-colors mt-1"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#5C4E43] mt-1.5 line-clamp-2 leading-relaxed">
                      {cat.tagline}
                    </p>
                  </div>
                  <div className="pt-2.5 mt-1 border-t border-[#E8E1D5] flex items-center justify-between text-[11px] font-mono text-[#7A6E63] group-hover:text-[#171310]">
                    <span>Explore Category</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C49A58]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Genuine Showroom Photography ── */}
      <section
        className="py-16 sm:py-20 bg-[#F7F4EE] border-b border-[#E8E1D5]"
        aria-labelledby="showroom-photos-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
                PHYSICAL INVENTORY PHOTOGRAPHY
              </span>
              <h2
                id="showroom-photos-heading"
                className="font-serif text-3xl sm:text-4xl font-normal text-[#171310]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Genuine Showroom{' '}
                <span className="champagne-gradient-text italic">Photography</span>
              </h2>
              <p className="text-sm text-[#5C4E43] leading-relaxed">
                Authentic photographs taken on our Sheohar showroom floor — click any plate to inspect full details.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateHome('gallery')}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C49A58] hover:text-[#171310] font-bold cursor-pointer transition-colors"
            >
              <span>View All 25 Showroom Plates</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {showroomPhotos.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="group bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] text-[9px] font-mono tracking-widest uppercase text-[#C49A58] font-bold">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="px-4 py-2 btn-gold-secondary text-xs font-mono uppercase tracking-wider flex items-center gap-2 shadow-xl">
                      <Eye className="w-3.5 h-3.5 text-[#F5D99A]" />
                      <span className="text-[#F5D99A]">Inspect Plate</span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  {item.modelCode && (
                    <span className="text-[10px] font-mono text-[#C49A58] font-bold block mb-1">
                      {item.modelCode}
                    </span>
                  )}
                  <h3
                    className="font-serif text-base font-semibold text-[#171310] group-hover:text-[#C49A58] transition-colors line-clamp-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5C4E43] mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Why Explore RN DECORS ── */}
      <section
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E8E1D5]"
        aria-labelledby="why-explore-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
              THE RN DECORS APPROACH
            </span>
            <h2
              id="why-explore-heading"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#171310]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Why Explore <span className="champagne-gradient-text italic">RN DECORS</span>
            </h2>
            <p className="text-sm text-[#5C4E43] leading-relaxed">
              Practical showroom transparency for residential interiors, commercial spaces, and exterior facade cladding.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWROOM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="bg-[#FAF8F5] border border-[#E8E1D5] hover:border-[#C49A58] p-6 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-mono text-[#C49A58] font-black">
                        {pillar.number}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#E8E1D5] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#C49A58]" />
                      </div>
                    </div>
                    <h3
                      className="font-serif text-lg font-semibold text-[#171310]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#5C4E43] mt-2.5 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 8. Contact & Consultation CTA ── */}
      <section className="py-20 sm:py-24 bg-gradient-to-br from-[#261E19] via-[#1D1713] to-[#261E19] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,154,88,0.16),transparent_70%)] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C49A58]/50 bg-[#171310]/85">
            <Sparkles className="w-3.5 h-3.5 text-[#C49A58]" />
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold">
              VISIT OR ENQUIRE
            </span>
          </div>

          <h2
            className="font-serif text-3xl sm:text-5xl font-normal text-[#FAF8F5] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Consult with{' '}
            <span className="text-shining-gold italic font-normal">
              RN DECORS Sheohar.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#C2B8AC] max-w-2xl mx-auto leading-relaxed">
            Visit us at {BUSINESS_INFO.address.full}, call our showroom directly, or send a WhatsApp enquiry to discuss wall panel dimensions, finishes, and showroom availability with Proprietor {BUSINESS_INFO.owner.name}.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 btn-gold-primary font-extrabold text-xs tracking-[0.2em] uppercase"
            >
              <Phone className="w-4 h-4" />
              <span>CALL US</span>
            </a>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs tracking-[0.2em] uppercase transition-colors shadow-xl"
            >
              <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
              <span>WhatsApp Us</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigateHome('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 btn-gold-secondary text-xs font-bold tracking-[0.2em] uppercase cursor-pointer"
            >
              <span className="text-[#F5D99A]">Showroom Directions</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F5D99A]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
