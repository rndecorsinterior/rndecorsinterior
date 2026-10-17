import { useState } from 'react';
import { Eye } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { GALLERY_ITEMS } from '../data/gallery';
import type { GalleryItem } from '../types';

interface ShowcaseGalleryProps {
  onOpenLightbox: (item: GalleryItem) => void;
}

export const ShowcaseGallery: React.FC<ShowcaseGalleryProps> = ({ onOpenLightbox }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Showroom Samples', 'TV Wall', 'Living Room', 'Exterior & Facade', 'Office', 'Ceiling & Louvers'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-[#17110D] relative border-t border-[#C9973E]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="PROJECT INSPIRATION"
          title="Interior & Exterior"
          titleHighlight="Showcase Gallery"
          subtitle="Explore modern architectural applications of our wall paneling systems across residential living spaces, bedrooms, corporate suites, and exterior facades."
        />

        {/* Gallery Filter Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 text-xs uppercase tracking-wider font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-linear-to-r from-[#C9973E] to-[#E6C77A] text-[#17110D] font-bold shadow-md'
                  : 'bg-[#221813] text-[#F5F0E6]/70 hover:text-[#E6C77A] border border-[#C9973E]/30 hover:border-[#C9973E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Staggered Gallery Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="group relative break-inside-avoid bg-[#221813] border border-[#C9973E]/30 hover:border-[#E6C77A] transition-all duration-300 overflow-hidden cursor-pointer shadow-lg"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#17110D] via-transparent to-transparent opacity-85 group-hover:opacity-60 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 bg-[#17110D]/90 border border-[#C9973E]/40 text-[10px] uppercase tracking-wider text-[#E6C77A]">
                    {item.category}
                  </span>
                </div>

                {/* Hover Eye Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-[#17110D]/90 border border-[#E6C77A] text-[#E6C77A] flex items-center justify-center shadow-xl">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="p-4 sm:p-5 bg-[#221813]">
                <h3 className="font-serif text-lg font-medium text-[#F5F0E6] group-hover:text-[#E6C77A] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#F5F0E6]/70 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {item.materialsUsed.map((m) => (
                    <span
                      key={m}
                      className="text-[10px] px-2 py-0.5 bg-[#17110D] border border-white/5 text-[#E6C77A]/90"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
