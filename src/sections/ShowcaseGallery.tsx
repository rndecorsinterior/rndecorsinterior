import { useState } from 'react';
import { Eye, ChevronDown, ChevronUp, Camera } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { GALLERY_ITEMS } from '../data/gallery';
import type { GalleryItem } from '../types';

interface ShowcaseGalleryProps {
  onOpenLightbox: (item: GalleryItem) => void;
  onNavigateGallery?: () => void;
}

// 3 Curated Showroom Plates for Minimal Homepage Preview
// g3 = Hammered Copper Water Ripple, g4 = PU Stone Desert Sand, g1 = 3D Oval Racetrack
const HOMEPAGE_GALLERY_IDS = ['g3', 'g4', 'g1'];

export const ShowcaseGallery: React.FC<ShowcaseGalleryProps> = ({ onOpenLightbox, onNavigateGallery }) => {
  const [showAllGallery, setShowAllGallery] = useState<boolean>(false);

  // Selected items: 3 on default homepage, all 25 when expanded
  const displayedItems = showAllGallery
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => HOMEPAGE_GALLERY_IDS.includes(item.id));

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FFFFFF] relative border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="PHYSICAL SHOWROOM PHOTOGRAPHS"
          title="Authentic Showroom"
          titleHighlight="Preview"
          subtitle={
            showAllGallery
              ? 'Complete photographic repository of all 25 authentic materials documented on our Sheohar showroom floor.'
              : 'Direct physical inventory photography documented on our Sheohar showroom floor — showing true relief, texture, and natural lighting.'
          }
        />

        {/* ── Consistent 3-Column Preview Grid (Desktop) / 1-Column (Mobile) ── */}
        <div className={`grid gap-6 mt-12 ${showAllGallery ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-3'}`}>
          {displayedItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="group bg-[#FAF8F5] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              {/* Consistent Aspect-Ratio Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171310]/40 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity" />

                {/* Top Badge: Category & Plate Index */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#FFFFFF]/98 border border-[#E8E1D5] text-[9px] font-mono tracking-widest uppercase text-[#C49A58] font-bold shadow-2xs">
                    {item.category}
                  </span>
                  <span className="px-2 py-0.5 bg-[#FFFFFF]/98 border border-[#E8E1D5] text-[9px] font-mono text-[#5C4E43] font-semibold shadow-2xs">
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
              <div className="p-5 bg-[#FAF8F5]">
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
                <p className="text-xs text-[#5C4E43] mt-2 line-clamp-2 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Link to View Complete Showroom Gallery ── */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-center">
          <button
            type="button"
            onClick={() => setShowAllGallery(!showAllGallery)}
            className="inline-flex items-center gap-3 px-8 py-4 btn-gold-secondary hover:bg-[#171310] transition-all duration-300 font-mono text-xs uppercase tracking-[0.2em] shadow-md cursor-pointer group"
          >
            <Camera className="w-4 h-4 text-[#F5D99A] group-hover:text-[#FFFFFF] transition-colors" />
            <span className="text-[#F5D99A] group-hover:text-[#FFFFFF] font-bold transition-colors">
              {showAllGallery
                ? 'Show 3 Showroom Highlights Only'
                : 'View Complete Showroom Gallery (All 25 Plates)'}
            </span>
            {showAllGallery ? (
              <ChevronUp className="w-4 h-4 text-[#F5D99A] group-hover:text-[#FFFFFF] transition-colors" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#F5D99A] group-hover:text-[#FFFFFF] transition-colors group-hover:translate-y-0.5" />
            )}
          </button>

          {onNavigateGallery && (
            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigateGallery();
              }}
              className="inline-flex items-center gap-2 px-7 py-4 btn-gold-primary font-extrabold text-xs uppercase tracking-[0.18em] shadow-md"
            >
              <span>Open Full Gallery Page</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
