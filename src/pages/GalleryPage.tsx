import { useState, useMemo } from 'react';
import { Eye, ArrowRight, ChevronRight, Camera, Phone } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { GalleryLightbox } from '../components/GalleryLightbox';
import type { GalleryItem } from '../types';

interface GalleryPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateShop: () => void;
  onNavigateContact: () => void;
}

export const GalleryPage = ({
  onNavigateHome,
  onNavigateShop,
  onNavigateContact,
}: GalleryPageProps) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of GALLERY_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, []);

  const displayedItems: GalleryItem[] = useMemo(() => {
    if (activeCategory === 'ALL') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    selectedIndex !== null && displayedItems[selectedIndex]
      ? displayedItems[selectedIndex]
      : null;

  const handlePrev = () => {
    if (selectedIndex === null || displayedItems.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + displayedItems.length) % displayedItems.length);
  };

  const handleNext = () => {
    if (selectedIndex === null || displayedItems.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % displayedItems.length);
  };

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
          <span className="text-[#C49A58] font-bold">Our Showroom Gallery</span>
        </div>
      </div>

      {/* ── 1. Editorial Hero ── */}
      <section className="bg-[#FFFFFF] border-b border-[#E8E1D5] py-7 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
            <div className="max-w-3xl space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-[#C49A58]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold">
                  PHYSICAL SHOWROOM PHOTOGRAPHS · SHEOHAR, BIHAR
                </span>
              </div>

              <h1
                className="font-serif text-4xl sm:text-5xl font-normal text-[#171310] tracking-tight leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Our{' '}
                <span className="text-shining-gold italic font-normal">
                  Showroom Gallery
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#5C4E43] max-w-2xl leading-relaxed">
                Explore {GALLERY_ITEMS.length} genuine showroom photographs documented on our Sheohar floor — inspect surface relief, natural textures, and authentic material finishes in person or via lightbox.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onNavigateShop}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-gold-primary font-extrabold text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                <span>Browse Product Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onNavigateContact}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-gold-secondary font-bold text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                <span className="text-[#F5D99A]">Book Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Category Filter Strip & Plate Grid ── */}
      <section className="py-10 sm:py-14" aria-label="Showroom Gallery Plates">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E8E1D5]">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#171310] font-bold">
              <Camera className="w-4 h-4 text-[#C49A58]" />
              <span>
                Showing {displayedItems.length} of {GALLERY_ITEMS.length} Showroom Plates
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto snap-x snap-mandatory pb-1">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('ALL');
                  setSelectedIndex(null);
                }}
                className={`snap-start shrink-0 min-h-[42px] px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  activeCategory === 'ALL'
                    ? 'btn-gold-primary border-transparent font-bold'
                    : 'bg-[#FFFFFF] border-[#E8E1D5] text-[#5C4E43] hover:border-[#C49A58]'
                }`}
              >
                All Plates ({GALLERY_ITEMS.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.name);
                    setSelectedIndex(null);
                  }}
                  className={`snap-start shrink-0 min-h-[42px] px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                    activeCategory === cat.name
                      ? 'btn-gold-primary border-transparent font-bold'
                      : 'bg-[#FFFFFF] border-[#E8E1D5] text-[#5C4E43] hover:border-[#C49A58]'
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((item, idx) => (
              <article
                key={item.id}
                className="group bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Inspect ${item.title} (Plate ${String(idx + 1).padStart(2, '0')})`}
                  className="text-left w-full flex-1 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.category} showroom display at RN DECORS`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171310]/40 via-transparent to-transparent opacity-25 group-hover:opacity-10 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] text-[9px] font-mono tracking-widest uppercase text-[#C49A58] font-bold shadow-2xs">
                        {item.category}
                      </span>
                      <span className="px-2 py-0.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] text-[9px] font-mono text-[#5C4E43] font-semibold shadow-2xs">
                        PLATE {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Hover Action Pill */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="px-4 py-2 btn-gold-secondary text-xs font-mono uppercase tracking-wider flex items-center gap-2 shadow-xl">
                        <Eye className="w-3.5 h-3.5 text-[#F5D99A]" />
                        <span className="text-[#F5D99A]">Inspect Plate</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Caption */}
                  <div className="p-5 bg-[#FFFFFF] flex-1 flex flex-col justify-between">
                    <div>
                      {item.modelCode && (
                        <span className="text-[10px] font-mono text-[#C49A58] font-bold block mb-1">
                          {item.modelCode}
                        </span>
                      )}
                      <h2
                        className="font-serif text-base font-semibold text-[#171310] group-hover:text-[#C49A58] transition-colors line-clamp-1"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {item.title}
                      </h2>
                      <p className="text-xs text-[#5C4E43] mt-2 line-clamp-2 font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Catalogue & Consultation CTA ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#261E19] via-[#1D1713] to-[#261E19] border-t border-[#C49A58]/40 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
            EXPLORE &amp; ENQUIRE
          </span>
          <h2
            className="font-serif text-3xl sm:text-4xl font-normal text-[#FAF8F5] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Inspect Full Specifications or{' '}
            <span className="text-shining-gold italic font-normal">
              Visit Our Showroom.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#C2B8AC] max-w-2xl mx-auto leading-relaxed">
            Browse all 23 verified products in our Shop catalogue or connect with Proprietor {BUSINESS_INFO.owner.name} at {BUSINESS_INFO.address.full}.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onNavigateShop}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 btn-gold-primary font-extrabold text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              <span>Browse Product Catalogue</span>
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
          </div>
        </div>
      </section>

      {/* Lightbox with Next / Previous Navigation */}
      <GalleryLightbox
        key={activeItem?.id ?? 'none'}
        item={activeItem}
        onClose={() => setSelectedIndex(null)}
        onPrev={displayedItems.length > 1 ? handlePrev : undefined}
        onNext={displayedItems.length > 1 ? handleNext : undefined}
        currentIndex={selectedIndex ?? undefined}
        totalCount={displayedItems.length}
      />
    </div>
  );
};
