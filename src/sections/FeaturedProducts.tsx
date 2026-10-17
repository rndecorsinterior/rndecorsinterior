import { useState } from 'react';
import { MessageSquare, ArrowUpRight, CheckCircle2, Ruler, Tag } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PRODUCTS } from '../data/products';
import type { Product } from '../types';
import { getWhatsAppLink } from '../data/businessInfo';

interface FeaturedProductsProps {
  onSelectProduct: (product: Product) => void;
  selectedCategoryFilter?: string | null;
  onClearCategoryFilter?: () => void;
}

export const FeaturedProducts = ({
  onSelectProduct,
  selectedCategoryFilter,
  onClearCategoryFilter,
}: FeaturedProductsProps) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filterTabs = [
    { label: 'All Products', value: 'ALL' },
    { label: '3D Wall Panels', value: '3D_PANELS' },
    { label: 'PU Stone', value: 'PU_STONE' },
    { label: 'WPC & Moulds', value: 'WPC_PANELS' },
    { label: 'Fluted Panels', value: 'FLUTED' },
    { label: 'UV Marble & Gold-Foil', value: 'MARBLE' },
    { label: 'Stone Veneer & 7D', value: 'VENEER_7D' },
    { label: 'Texture & Charcoal', value: 'TEXTURE_CHARCOAL' },
    { label: 'Mosaic & PVC', value: 'MOSAIC_PVC' },
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedCategoryFilter && selectedCategoryFilter !== 'ALL') {
      const catLower = p.category.toLowerCase().trim();
      const filterLower = selectedCategoryFilter.toLowerCase().trim();
      return catLower === filterLower || catLower.startsWith(filterLower) || filterLower.startsWith(catLower);
    }
    if (activeFilter === 'ALL') return true;
    if (activeFilter === '3D_PANELS') return p.category === '3D WALL PANELS';
    if (activeFilter === 'PU_STONE') return p.category === 'PU STONE PANELS';
    if (activeFilter === 'WPC_PANELS') return p.category === 'WPC PANELS & LOUVERS' || p.category === 'WPC DESIGNER MOULDS';
    if (activeFilter === 'FLUTED') return p.category === 'FLUTED PANELS';
    if (activeFilter === 'MARBLE') return p.category === 'UV MARBLE & GOLD-FOIL SHEETS';
    if (activeFilter === 'VENEER_7D') return p.category === 'STONE VENEER SHEETS' || p.category === '7D DIGITAL SHEETS';
    if (activeFilter === 'TEXTURE_CHARCOAL') return p.category === 'TEXTURE & WATER-RIPPLE SHEETS' || p.category === 'CHARCOAL PANELS & LOUVERS';
    if (activeFilter === 'MOSAIC_PVC') return p.category === 'MOSAIC GLASS TILES' || p.category === 'PVC WALL PANELS';
    return true;
  });

  return (
    <section
      id="products"
      className="py-24 bg-[#17110D] relative border-t border-[#C9973E]/20"
      aria-labelledby="products-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="VERIFIED PRODUCT CATALOGUE"
          title="Authentic Interior & Exterior"
          titleHighlight="Decorative Materials"
          subtitle="Explore genuine materials sourced directly from our physical showroom stock and authorized catalogues. Click any product to inspect exact model codes, dimensions, and finishes."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {selectedCategoryFilter && (
            <div className="w-full flex items-center justify-center gap-2 text-xs mb-1">
              <span className="text-[#E6C77A]">Showing Category: <strong>{selectedCategoryFilter}</strong></span>
              <button
                type="button"
                onClick={onClearCategoryFilter}
                className="text-[#C9973E] hover:underline cursor-pointer font-semibold"
              >
                ✕ Show All
              </button>
            </div>
          )}
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => {
                if (onClearCategoryFilter) onClearCategoryFilter();
                setActiveFilter(tab.value);
              }}
              className={`px-4 py-2 text-[11px] uppercase tracking-wider font-bold transition-all duration-200 cursor-pointer ${
                activeFilter === tab.value && !selectedCategoryFilter
                  ? 'bg-gradient-to-r from-[#C9973E] to-[#E6C77A] text-[#17110D] shadow-md'
                  : 'bg-[#221813] text-[#F5F0E6]/70 hover:text-[#E6C77A] border border-[#C9973E]/30 hover:border-[#C9973E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col bg-[#221813] border border-[#C9973E]/35 hover:border-[#E6C77A] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.7)] overflow-hidden"
            >
              {/* Product Visual */}
              <div
                onClick={() => onSelectProduct(product)}
                className="relative overflow-hidden bg-[#17110D] cursor-pointer"
                style={{ aspectRatio: '16/10' }}
              >
                <img
                  src={product.image}
                  alt={`${product.name} — RN DECORS Sheohar`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221813] via-transparent to-transparent opacity-90" />

                {/* Category & Brand Badge */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                  <span className="px-2.5 py-0.5 bg-[#17110D]/95 border border-[#C9973E]/55 text-[10px] font-bold uppercase tracking-wider text-[#E6C77A]">
                    {product.category}
                  </span>
                  {product.realPhotoUrl && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#17110D]/95 border border-emerald-500/50 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      Showroom Verified
                    </span>
                  )}
                </div>

                {/* Model Code Top Right */}
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 bg-[#17110D]/90 border border-white/20 text-[10px] font-mono font-bold text-[#F5F0E6]">
                    {product.modelCode.split('/')[0]}
                  </span>
                </div>

                {/* Inspect Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                  <span className="px-4 py-2 bg-[#17110D]/95 border border-[#E6C77A] text-xs uppercase tracking-wider text-[#E6C77A] font-bold flex items-center gap-1.5 shadow-xl">
                    <span>Inspect Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#C9973E] font-medium mb-1">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {product.brand}
                    </span>
                    <span className="flex items-center gap-1 text-[#F5F0E6]/60">
                      <Ruler className="w-3 h-3 text-[#C9973E]" />
                      {product.dimensions.split('(')[0].trim()}
                    </span>
                  </div>

                  <h3
                    onClick={() => onSelectProduct(product)}
                    className="font-serif text-lg font-bold text-[#F5F0E6] group-hover:text-[#E6C77A] transition-colors cursor-pointer leading-snug line-clamp-2"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {product.name}
                  </h3>

                  <p className="mt-2 text-[12.5px] text-[#F5F0E6]/72 leading-relaxed line-clamp-2">
                    {product.shortDesc}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.applications.slice(0, 2).map((app) => (
                      <span key={app} className="text-[10px] px-2 py-0.5 bg-[#17110D] text-[#ECE4D4]/80 border border-white/5 truncate max-w-[170px]">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#2B1A12] pt-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#C9973E] font-semibold uppercase tracking-wide">
                      Model: <span className="text-[#F5F0E6] font-mono">{product.modelCode}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-[#E6C77A] font-bold hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="py-2 bg-[#17110D] hover:bg-[#2B1A12] text-[#F5F0E6] hover:text-[#E6C77A] border border-[#C9973E]/40 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Specs & Views
                    </button>

                    <a
                      href={getWhatsAppLink(`${product.name} (Code: ${product.modelCode})`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-[11px] font-bold tracking-wider uppercase transition-colors text-center flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
