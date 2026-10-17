import { useState, useEffect } from 'react';
import { X, Phone, MessageSquare, Check, Sparkles, Layers, ShieldCheck, Tag, Ruler, Camera, BookOpen } from 'lucide-react';
import type { Product } from '../types';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal = ({ product, onClose }: ProductModalProps) => {
  const [activeView, setActiveView] = useState<'primary' | 'real'>('primary');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const currentImage = activeView === 'real' && product.realPhotoUrl ? product.realPhotoUrl : product.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Product details: ${product.name}`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/88"
        style={{ backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-[#17110D] border border-[#C9973E]/45 shadow-2xl z-10 my-auto overflow-hidden">
        {/* Gold Top Accent Line */}
        <div className="h-0.5 bg-gradient-to-r from-[#8B5A2B] via-[#E6C77A] to-[#8B5A2B]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-3 right-3 z-30 p-2 bg-[#2B1A12]/90 hover:bg-[#C9973E] text-[#F5F0E6] hover:text-[#17110D] border border-[#C9973E]/45 transition-all duration-200 cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[88vh] overflow-y-auto">
          {/* Image Column */}
          <div className="lg:col-span-5 relative bg-[#221813] flex flex-col justify-between min-h-[300px]">
            <div className="relative flex-1 bg-[#120D0A] flex items-center justify-center overflow-hidden">
              <img
                src={currentImage}
                alt={`${product.name} — RN DECORS Sheohar`}
                className="w-full h-full object-contain max-h-[460px] lg:max-h-none transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17110D] via-transparent to-black/20 pointer-events-none" />

              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                <span className="px-2.5 py-1 bg-[#17110D]/90 border border-[#C9973E]/60 text-xs font-semibold uppercase tracking-wider text-[#E6C77A]">
                  {product.category}
                </span>
                <span className="px-2 py-0.5 bg-[#17110D]/90 border border-white/20 text-[10px] font-mono text-[#F5F0E6]">
                  {product.brand}
                </span>
              </div>
            </div>

            {/* Toggle Image Source if Real Photo Available */}
            {product.realPhotoUrl && (
              <div className="p-3 bg-[#17110D] border-t border-[#C9973E]/30 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveView('primary')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                    activeView === 'primary'
                      ? 'bg-[#C9973E] text-[#17110D] border-[#C9973E]'
                      : 'bg-[#221813] text-[#F5F0E6]/70 border-[#C9973E]/30 hover:border-[#C9973E]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Catalogue Cut</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('real')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                    activeView === 'real'
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-[#221813] text-[#F5F0E6]/70 border-emerald-500/40 hover:border-emerald-500'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Showroom Photo</span>
                </button>
              </div>
            )}

            {/* Authentic Certification Footer */}
            <div className="p-3 bg-[#17110D] border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-[#E6C77A]">
                <ShieldCheck className="w-4 h-4 text-[#C9973E] flex-shrink-0" />
                <span>Verified Stock: RN DECORS · Sheohar, Bihar</span>
              </div>
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-[#C9973E] tracking-widest uppercase mb-1">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {product.brand}
                  </span>
                  <span>·</span>
                  <span className="font-mono font-bold text-[#E6C77A]">
                    {product.modelCode}
                  </span>
                </div>
                <h3
                  className="text-2xl sm:text-3xl text-[#F5F0E6] font-medium leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {product.name}
                </h3>
                <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-[#221813] border border-[#C9973E]/30 text-xs text-[#E6C77A]">
                  <Ruler className="w-3.5 h-3.5 text-[#C9973E]" />
                  <span><strong>Dimensions:</strong> {product.dimensions}</span>
                </div>
                <p className="mt-3 text-sm text-[#F5F0E6]/80 leading-relaxed">{product.fullDesc}</p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#C9973E] font-semibold mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Technical & Material Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs text-[#F5F0E6]/90 p-2 bg-[#2B1A12]/40 border border-white/5">
                      <Check className="w-3.5 h-3.5 text-[#C9973E] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#C9973E] font-semibold mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Recommended Architecture & Interior Uses
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.applications.map((app) => (
                    <span key={app} className="text-xs px-2.5 py-1 bg-[#221813] text-[#ECE4D4] border border-[#C9973E]/20">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Available Finishes */}
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#C9973E] font-semibold mb-2">
                  Available Textures & Verified Colors
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.finishes.map((finish) => (
                    <span key={finish} className="text-xs px-2.5 py-1 bg-[#2B1A12] text-[#E6C77A] border border-[#C9973E]/40 font-mono">
                      {finish}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pricing & Local Showroom Notice */}
              <div className="p-3 bg-[#2B1A12]/50 border-l-2 border-[#C9973E] text-xs text-[#F5F0E6]/75 leading-relaxed">
                <span className="font-semibold text-[#E6C77A]">Showroom Availability:</span> Distributed in Sheohar and North Bihar. Competitive distributor and retail prices quoted instantly based on quantity and required thickness.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-[#C9973E]/20 flex flex-col sm:flex-row gap-3">
              <a
                href={getWhatsAppLink(`${product.name} (Code: ${product.modelCode})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm tracking-wide transition-all duration-200 shadow-lg text-center"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Enquire Model on WhatsApp</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-[#C9973E] to-[#E6C77A] text-[#17110D] font-bold text-sm tracking-wide uppercase transition-all duration-200 shadow-lg hover:brightness-105 text-center"
              >
                <Phone className="w-4 h-4" />
                <span>Call Showroom</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
