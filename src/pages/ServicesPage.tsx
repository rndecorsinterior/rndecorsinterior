import { useMemo } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Phone,
  Layers,
  SlidersHorizontal,
  MapPin,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import type { Product } from '../types';

interface ServicesPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateShop: (categoryName?: string) => void;
  onNavigateContact: () => void;
  onSelectProduct?: (product: Product) => void;
}

interface OriginalOffering {
  name: string;
  mappedCategoryName?: string;
  note: string;
}

// All 16 original business-card offerings preserved individually in full
const ORIGINAL_OFFERINGS: OriginalOffering[] = [
  {
    name: 'PVC Wall Panels',
    mappedCategoryName: 'PVC WALL PANELS',
    note: 'Extruded polyvinyl chloride tongue-and-groove wall and ceiling panels.',
  },
  {
    name: 'WPC Wall Panels',
    mappedCategoryName: 'WPC PANELS & LOUVERS',
    note: 'Wood-plastic composite panel profiles for interior and exterior wall surfaces.',
  },
  {
    name: 'Charcoal Louvers',
    mappedCategoryName: 'CHARCOAL PANELS & LOUVERS',
    note: 'Activated carbon charcoal composite slatted panels with metallic trim accents.',
  },
  {
    name: 'Fluted Panels',
    mappedCategoryName: 'FLUTED PANELS',
    note: 'Vertical ribbed polymer panels in 10-inch, 12-inch, and 16-inch formats.',
  },
  {
    name: 'UV Marble Sheets',
    mappedCategoryName: 'UV MARBLE & GOLD-FOIL SHEETS',
    note: 'Calcium-core decorative sheets with UV-cured gloss finish and marble patterns.',
  },
  {
    name: 'PU Stone Panels',
    mappedCategoryName: 'PU STONE PANELS',
    note: 'Lightweight polyurethane cladding molded with split-face rock textures.',
  },
  {
    name: 'Acrylic Sheets',
    note: 'Decorative acrylic sheet finishes available through showroom enquiry.',
  },
  {
    name: 'Exterior Louvers',
    mappedCategoryName: 'WPC PANELS & LOUVERS',
    note: '17mm and 23mm WPC architectural louver profiles for exterior elevations.',
  },
  {
    name: 'Soffit Panels',
    note: 'Architectural soffit panel options available through showroom consultation.',
  },
  {
    name: 'LVT Vinyl Flooring',
    note: 'Luxury vinyl tile flooring options available for enquiry at our Sheohar showroom.',
  },
  {
    name: 'Laminate Wooden Flooring',
    note: 'Laminate wooden flooring options available through showroom enquiry.',
  },
  {
    name: 'Decorative Wallpaper',
    note: 'Decorative wallcovering and wallpaper options available through showroom enquiry.',
  },
  {
    name: 'Mosaic Glass Tiles',
    mappedCategoryName: 'MOSAIC GLASS TILES',
    note: '1ft × 1ft beveled architectural mirror and crystal glass mosaic tiles.',
  },
  {
    name: '3D Sculptured Panels',
    mappedCategoryName: '3D WALL PANELS',
    note: 'High-relief polymer composite panels with geometric, oval, and arched reliefs.',
  },
  {
    name: 'Stone Veneer Sheets',
    mappedCategoryName: 'STONE VENEER SHEETS',
    note: 'Ultra-thin natural metamorphic stone bonded to translucent fiberglass resin.',
  },
  {
    name: '7D Digital Sheets',
    mappedCategoryName: '7D DIGITAL SHEETS',
    note: 'Embossed 8ft × 4ft digital polymeric wall slabs with raised tactile artwork.',
  },
];

export const ServicesPage = ({
  onNavigateHome,
  onNavigateShop,
  onNavigateContact,
  onSelectProduct,
}: ServicesPageProps) => {
  const categoryMap = useMemo(() => {
    const map: Record<string, (typeof CATEGORIES)[number]> = {};
    for (const cat of CATEGORIES) {
      map[cat.name] = cat;
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat.name] = 0;
    }
    for (const product of PRODUCTS) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, []);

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
          <span className="text-[#C49A58] font-bold">Services &amp; Solutions</span>
        </div>
      </div>

      {/* ── A. Hero Section ── */}
      <section className="bg-[#FFFFFF] border-b border-[#E8E1D5] py-7 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-[#C49A58]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold">
                  RN DECORS · {BUSINESS_INFO.tagline}
                </span>
              </div>

              <h1
                className="font-serif text-4xl sm:text-5xl font-normal text-[#171310] tracking-tight leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Materials &amp;{' '}
                <span className="text-shining-gold italic font-normal">
                  Decorative Solutions
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#5C4E43] max-w-2xl leading-relaxed">
                Explore decorative wall surfaces, panels, sheets, and interior finish options available through RN DECORS. Browse the materials below and contact our Sheohar showroom for product details and consultation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateShop()}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-gold-primary font-extrabold text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                <span>Browse Product Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs uppercase tracking-[0.18em] transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── B. Materials & Solutions Overview (All 16 Original Business-Card Offerings) ── */}
      <section
        className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E8E1D5]"
        aria-labelledby="solutions-offerings-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
              COMPLETE BUSINESS-CARD PORTFOLIO
            </span>
            <h2
              id="solutions-offerings-heading"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#171310]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              16 Material{' '}
              <span className="champagne-gradient-text italic">Offerings</span>
            </h2>
            <p className="text-sm text-[#5C4E43] leading-relaxed">
              Every decorative panel, sheet, louver, and flooring line listed on the original RN DECORS showroom portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ORIGINAL_OFFERINGS.map((offering, idx) => {
              const matchedCat = offering.mappedCategoryName
                ? categoryMap[offering.mappedCategoryName]
                : undefined;

              return (
                <article
                  key={offering.name}
                  className="bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {matchedCat ? (
                    <div className="relative aspect-[16/10] w-full bg-[#F4EFE6] overflow-hidden border-b border-[#E8E1D5]">
                      <img
                        src={matchedCat.image}
                        alt={offering.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] text-[10px] font-mono text-[#C49A58] font-bold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full bg-[#F4EFE6] border-b border-[#E8E1D5] p-5 flex flex-col justify-between">
                      <span className="self-start px-2 py-0.5 bg-[#FFFFFF] border border-[#E8E1D5] text-[10px] font-mono text-[#C49A58] font-bold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#7A6E63]">
                        <Layers className="w-4 h-4 text-[#C49A58] shrink-0" />
                        <span>Showroom Offering</span>
                      </div>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3
                        className="font-serif text-lg font-semibold text-[#171310] leading-snug"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {offering.name}
                      </h3>
                      <p className="text-xs text-[#5C4E43] mt-2 leading-relaxed">
                        {matchedCat ? matchedCat.tagline : offering.note}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E8E1D5] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          matchedCat
                            ? onNavigateShop(matchedCat.name)
                            : onNavigateShop()
                        }
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#C49A58] hover:text-[#171310] font-bold cursor-pointer transition-colors"
                      >
                        <span>
                          {matchedCat ? 'Browse Category' : 'Explore Shop'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {matchedCat && onSelectProduct && (() => {
                        const sample = PRODUCTS.find((p) => p.category === matchedCat.name);
                        if (!sample) return null;
                        return (
                          <button
                            type="button"
                            onClick={() => onSelectProduct(sample)}
                            className="text-[11px] font-mono uppercase tracking-wider text-[#5C4E43] hover:text-[#C49A58] font-semibold cursor-pointer transition-colors"
                          >
                            Details
                          </button>
                        );
                      })()}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── C. Explore All 12 Verified Product Categories ── */}
      <section
        className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E8E1D5]"
        aria-labelledby="solutions-categories-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
                VERIFIED SHOP PORTFOLIOS
              </span>
              <h2
                id="solutions-categories-heading"
                className="font-serif text-3xl sm:text-4xl font-normal text-[#171310]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Explore{' '}
                <span className="champagne-gradient-text italic">
                  12 Product Categories
                </span>
              </h2>
              <p className="text-sm text-[#5C4E43] leading-relaxed">
                Select any verified category below to filter our {PRODUCTS.length}-product Shop catalogue directly.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CATEGORIES.map((cat, idx) => {
              const count = categoryCounts[cat.name] ?? 0;
              return (
                <a
                  key={cat.id}
                  href={`/shop?category=${encodeURIComponent(cat.name)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateShop(cat.name);
                  }}
                  className="group bg-[#FAF8F5] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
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
                    <div className="absolute top-2.5 right-2.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] px-2.5 py-0.5">
                      <span className="text-[10px] font-mono text-[#171310] font-semibold">
                        {count} {count === 1 ? 'Product' : 'Products'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] flex-1 flex flex-col justify-between gap-2">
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
                    </div>
                    <div className="pt-2.5 border-t border-[#E8E1D5] flex items-center justify-between text-[11px] font-mono text-[#7A6E63] group-hover:text-[#171310]">
                      <span>View in Shop</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C49A58]" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── D. Choosing Materials ── */}
      <section className="py-14 sm:py-16 bg-[#F7F4EE] border-b border-[#E8E1D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C49A58] font-bold">
                <SlidersHorizontal className="w-4 h-4" />
                <span>SHOWROOM SELECTION GUIDE</span>
              </div>
              <h2
                className="font-serif text-2xl sm:text-3xl font-normal text-[#171310]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Comparing Designs, Finishes &amp; Dimensions
              </h2>
              <p className="text-sm text-[#5C4E43] leading-relaxed">
                Each product series in the RN DECORS catalogue differs in panel width, length, surface texture, and finish options. We encourage visitors to compare available dimensions and finishes in our Shop catalogue and contact Proprietor{' '}
                <strong className="text-[#171310]">{BUSINESS_INFO.owner.name}</strong> at our Sheohar showroom for product-specific details before placing an order.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="p-4 bg-[#FAF8F5] border border-[#E8E1D5] flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C49A58] mt-0.5 shrink-0" />
                <div className="text-xs text-[#5C4E43] leading-relaxed">
                  <strong className="text-[#171310] block mb-0.5">Showroom Address</strong>
                  {BUSINESS_INFO.address.full}
                </div>
              </div>
              <button
                type="button"
                onClick={onNavigateContact}
                className="w-full py-3.5 px-5 btn-gold-secondary text-xs font-bold uppercase tracking-[0.18em] cursor-pointer flex items-center justify-center gap-2"
              >
                <span className="text-[#F5D99A]">Contact Showroom</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F5D99A]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── E. Closing CTA ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#261E19] via-[#1D1713] to-[#261E19] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
            RN DECORS · SHEOHAR, BIHAR
          </span>
          <h2
            className="font-serif text-3xl sm:text-4xl font-normal text-[#FAF8F5] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Browse Materials or{' '}
            <span className="text-shining-gold italic font-normal">
              Connect With Us.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#C2B8AC] max-w-2xl mx-auto leading-relaxed">
            Explore our complete 23-product Shop catalogue, send a WhatsApp enquiry, or call our Sheohar showroom directly.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigateShop()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 btn-gold-primary font-extrabold text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              <span>Browse Shop</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs uppercase tracking-[0.18em] transition-colors shadow-xl"
            >
              <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 btn-gold-secondary text-xs font-bold uppercase tracking-[0.18em]"
              aria-label="Call RN DECORS showroom"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5D99A]" />
              <span className="text-[#F5D99A]">CALL US</span>
            </a>

            <button
              type="button"
              onClick={onNavigateContact}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 btn-gold-secondary text-xs font-bold uppercase tracking-[0.18em] cursor-pointer"
            >
              <span className="text-[#F5D99A]">Contact RN DECORS</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
