import { useState, useMemo } from 'react';
import {
  Eye,
  Filter,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PRODUCTS } from '../data/products';
import type { Product } from '../types';
import { getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface FeaturedProductsProps {
  onSelectProduct: (product: Product) => void;
  selectedCategoryFilter?: string | null;
  onClearCategoryFilter?: () => void;
  searchQuery?: string;
}

// 4 Signature Architectural Specimens Featured on Homepage
const FEATURED_IDS = [
  '3d-wall-panel-3501',
  'pu-stone-desert-sand',
  'wpc-louver-23mm-kc2318',
  'gliding-marble-gilded-3701',
];

export const FeaturedProducts = ({
  onSelectProduct,
  selectedCategoryFilter,
  onClearCategoryFilter,
  searchQuery = '',
}: FeaturedProductsProps) => {
  const [showAllCatalogue, setShowAllCatalogue] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  // Filter products based on search, category filter, and showAllCatalogue state
  const isFiltering = Boolean(
    (searchQuery && searchQuery.trim() !== '') ||
    (selectedCategoryFilter && selectedCategoryFilter !== 'ALL') ||
    activeCategory !== 'ALL'
  );

  const displayedProducts = useMemo(() => {
    let list = PRODUCTS;

    // Search query
    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.modelCode.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      );
      return list;
    }

    // Selected category from parent
    if (selectedCategoryFilter && selectedCategoryFilter !== 'ALL') {
      const catLower = selectedCategoryFilter.toLowerCase().trim();
      return list.filter(
        (p) =>
          p.category.toLowerCase() === catLower ||
          p.category.toLowerCase().includes(catLower)
      );
    }

    // In-section Category filter tab
    if (activeCategory !== 'ALL') {
      return list.filter((p) => p.category === activeCategory);
    }

    // Default Homepage State: Show strictly 4 featured specimens
    if (!showAllCatalogue) {
      return PRODUCTS.filter((p) => FEATURED_IDS.includes(p.id));
    }

    // Expanded catalogue: All 23 products
    return PRODUCTS;
  }, [searchQuery, selectedCategoryFilter, activeCategory, showAllCatalogue]);

  // List of all 12 verified categories for filter tabs when expanded
  const allCategories = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map((p) => p.category)));
  }, []);

  return (
    <section
      id="products"
      className="py-16 sm:py-24 bg-[#F7F4EE] relative border-t border-[#E8E1D5]"
      aria-labelledby="products-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="CURATED SPECIMENS"
          title="Featured Architectural"
          titleHighlight="Specimens"
          subtitle={
            isFiltering || showAllCatalogue
              ? `Displaying ${displayedProducts.length} verified products from our Sheohar showroom master catalogue.`
              : 'A curated selection of our most distinctive decorative surfaces, tactile composites, and architectural profiles.'
          }
        />

        {/* ── Active Filters Indicator ── */}
        {(selectedCategoryFilter || searchQuery) && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 p-4 bg-[#FFFFFF] border border-[#E8E1D5] shadow-xs">
            <div className="flex items-center gap-2 text-xs font-mono text-[#5C4E43]">
              <Filter className="w-3.5 h-3.5 text-[#C49A58]" />
              <span>Filtering by:</span>
              <span className="text-[#171310] font-bold">
                {selectedCategoryFilter || `Search: "${searchQuery}"`}
              </span>
              <span className="text-[#C49A58] font-semibold">({displayedProducts.length} results)</span>
            </div>
            {onClearCategoryFilter && (
              <button
                type="button"
                onClick={onClearCategoryFilter}
                className="text-xs font-mono uppercase tracking-wider text-[#C49A58] hover:text-[#171310] underline underline-offset-4 cursor-pointer font-bold"
              >
                Reset Filter
              </button>
            )}
          </div>
        )}

        {/* ── Category Filter Tabs when viewing all 23 products ── */}
        {(showAllCatalogue || isFiltering) && (
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`px-4 py-2 text-xs font-mono tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === 'ALL'
                  ? 'btn-gold-primary font-bold shadow-xs'
                  : 'bg-[#FFFFFF] border border-[#E8E1D5] text-[#5C4E43] hover:text-[#171310]'
              }`}
            >
              All 23 Products
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-mono tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'btn-gold-primary font-bold shadow-xs'
                    : 'bg-[#FFFFFF] border border-[#E8E1D5] text-[#5C4E43] hover:text-[#171310]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* ── Product Grid: 4 Columns (Desktop) / 2 Columns (Tablet & Mobile) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {displayedProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with prominent photography space */}
              <div className="relative aspect-[4/3] sm:aspect-square sm:max-h-[290px] w-full bg-[#FAF8F5] border-b border-[#E8E1D5] overflow-hidden flex items-center justify-center p-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Model Code Top-Right Badge */}
                <div className="absolute top-2.5 right-2.5 bg-[#FFFFFF]/98 border border-[#E8E1D5] px-2.5 py-0.5 shadow-2xs">
                  <span className="text-[10px] font-mono tracking-wider text-[#C49A58] font-bold">
                    {product.modelCode.replace(/^Model:\s*/i, '')}
                  </span>
                </div>

                {/* Category Top-Left Badge */}
                <div className="absolute top-2.5 left-2.5 bg-[#FFFFFF]/98 border border-[#E8E1D5] px-2.5 py-0.5 max-w-[55%] shadow-2xs">
                  <span className="text-[9px] font-mono tracking-wider text-[#7A6E63] uppercase truncate block font-semibold">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3
                    className="font-serif text-base sm:text-lg font-semibold text-[#171310] group-hover:text-[#C49A58] transition-colors leading-snug line-clamp-2"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#5C4E43] font-sans mt-2 line-clamp-2 leading-relaxed">
                    {product.shortDesc}
                  </p>
                </div>

                {/* Specifications Strip */}
                <div className="pt-3 border-t border-[#E8E1D5] flex items-center justify-between text-[11px] font-mono text-[#7A6E63]">
                  <span className="font-semibold text-[#7A6E63]">{product.brand}</span>
                  <span className="truncate max-w-[55%] text-right font-medium text-[#171310]">{product.dimensions}</span>
                </div>

                {/* Card Actions: View Details (Shining Golden Sheen) + DARK GREEN WhatsApp Enquire Action */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full py-2.5 px-2 btn-gold-secondary text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                    aria-label={`View details of ${product.name}`}
                  >
                    <Eye className="w-3.5 h-3.5 text-[#F5D99A]" />
                    <span className="text-[#F5D99A]">Details</span>
                  </button>

                  {/* Strictly DARK GREEN with white text and white WhatsApp icon */}
                  <a
                    href={getWhatsAppLink(`${product.name} (Model: ${product.modelCode})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-2 bg-[#1E6B42] hover:bg-[#165534] text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                    aria-label={`Enquire about ${product.name} on WhatsApp`}
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-white fill-current" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ── View All 23 Products Toggle Button ── */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAllCatalogue(!showAllCatalogue)}
            className="inline-flex items-center gap-3 px-8 py-4 btn-gold-secondary hover:bg-[#171310] transition-all duration-300 font-mono text-xs uppercase tracking-[0.2em] cursor-pointer group"
          >
            <span className="text-[#F5D99A] group-hover:text-[#FFFFFF] font-bold transition-colors">
              {showAllCatalogue
                ? 'Show 4 Signature Specimens Only'
                : 'View All 23 Verified Products'}
            </span>
            {showAllCatalogue ? (
              <ChevronUp className="w-4 h-4 text-[#F5D99A] group-hover:text-[#FFFFFF] transition-colors" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#F5D99A] group-hover:text-[#FFFFFF] transition-colors group-hover:translate-y-0.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
