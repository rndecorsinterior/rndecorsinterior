import { ArrowRight, Check } from 'lucide-react';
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
      className="py-24 bg-[#120D0A] relative border-t border-[#C9973E]/20"
      aria-labelledby="categories-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="PRODUCT ARCHITECTURE"
          title="Master Wall-Panel"
          titleHighlight="Categories"
          subtitle="Explore our comprehensive array of interior and exterior panel systems, engineered for residential and commercial excellence."
        />

        {/* Responsive Grid for 12 Verified Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className="group relative flex flex-col bg-[#17110D] border border-[#C9973E]/30 hover:border-[#E6C77A] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.7)] overflow-hidden"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              {/* Accent Strip */}
              <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#C9973E]/40 to-transparent group-hover:via-[#E6C77A] transition-all duration-300" />

              {/* Image */}
              <div className="relative overflow-hidden bg-[#221813]" style={{ aspectRatio: '4/3' }}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17110D] via-transparent to-transparent opacity-80" />
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#C9973E] opacity-60" />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                <div>
                  <div className="text-[9px] uppercase tracking-widest text-[#C9973E] font-medium mb-1 leading-none">
                    {cat.materialType}
                  </div>
                  <h3
                    className="font-serif text-[15px] font-bold text-[#F5F0E6] group-hover:text-[#E6C77A] transition-colors leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] text-[#F5F0E6]/65 leading-relaxed line-clamp-3">
                    {cat.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-3 pt-2.5 border-t border-[#2B1A12] space-y-1">
                    {cat.highlights.slice(0, 2).map((item) => (
                      <div key={item} className="flex items-center gap-1.5 text-[10px] text-[#ECE4D4]/80">
                        <Check className="w-2.5 h-2.5 text-[#C9973E] flex-shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleViewProducts(cat.name)}
                  className="w-full py-2 px-2 bg-[#221813] hover:bg-[#C9973E] text-[#E6C77A] hover:text-[#17110D] border border-[#C9973E]/40 hover:border-[#C9973E] text-[10px] font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1 group/btn cursor-pointer"
                >
                  <span>View Products</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
