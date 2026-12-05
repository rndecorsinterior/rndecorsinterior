import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { CATEGORIES } from '../data/categories';

interface ProductCategoriesProps {
  onSelectCategory?: (categoryName: string) => void;
}

export const ProductCategories = ({ onSelectCategory }: ProductCategoriesProps) => {
  const handleViewProducts = (categoryName: string) => {
    if (onSelectCategory) onSelectCategory(categoryName);
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="categories"
      className="py-16 sm:py-24 bg-[#FAF8F5] relative border-t border-[#E8E1D5]"
      aria-labelledby="categories-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="ARCHITECTURAL COLLECTIONS"
          title="Curated Material"
          titleHighlight="Collections"
          subtitle="Explore all twelve verified surface categories — engineered for refined interior and exterior architectural installations."
        />

        {/* ── Compact Consistent 4-Column Grid (Desktop) / 2-Column (Tablet & Mobile) ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-12">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              onClick={() => handleViewProducts(cat.name)}
              className="group relative bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171310]/40 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity" />

                {/* Index Tag */}
                <div className="absolute top-2.5 left-2.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] px-2.5 py-0.5 shadow-xs">
                  <span className="text-[10px] font-mono tracking-widest text-[#C49A58] font-bold">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* Category Info & Action */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 bg-[#FFFFFF]">
                <div>
                  <span className="text-[10px] font-mono text-[#7A6E63] uppercase tracking-wider line-clamp-1 font-semibold">
                    {cat.materialType}
                  </span>
                  <h3
                    className="font-serif text-sm sm:text-base font-semibold text-[#171310] group-hover:text-[#C49A58] transition-colors mt-1.5 line-clamp-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {cat.name}
                  </h3>
                </div>

                <div className="pt-2.5 border-t border-[#E8E1D5] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#7A6E63] group-hover:text-[#171310] transition-colors font-semibold">
                    Explore Collection
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C49A58] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
