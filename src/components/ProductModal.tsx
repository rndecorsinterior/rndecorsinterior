import { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Phone,
  Check,
  Camera,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Layers,
  MapPin,
} from 'lucide-react';
import type { Product } from '../types';
import { CATEGORIES } from '../data/categories';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  productList?: Product[];
  onSelectProduct?: (product: Product) => void;
  onNavigateShop?: (categoryName?: string) => void;
  onNavigateContact?: () => void;
}

interface ProductImageView {
  key: 'primary' | 'catalog' | 'showroom';
  url: string;
  label: string;
  sourceType: 'catalog' | 'showroom';
}

export const ProductModal = ({
  product,
  onClose,
  productList = [],
  onSelectProduct,
  onNavigateShop,
  onNavigateContact,
}: ProductModalProps) => {
  const [activeViewKey, setActiveViewKey] = useState<'primary' | 'catalog' | 'showroom'>('primary');
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Save previous focus & original body/html overflow, lock scroll while open, restore on close
  const isOpen = Boolean(product);
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // Move focus to the close button for keyboard accessibility
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  // Build deduplicated genuine image views for the current product
  const imageViews: ProductImageView[] = useMemo(() => {
    if (!product) return [];
    const views: ProductImageView[] = [];
    const seenUrls = new Set<string>();

    const primaryIsShowroom = product.image.includes('/photos/');
    views.push({
      key: 'primary',
      url: product.image,
      label: primaryIsShowroom ? 'Showroom Plate 1' : 'Catalogue Cut',
      sourceType: primaryIsShowroom ? 'showroom' : 'catalog',
    });
    seenUrls.add(product.image);

    if (product.catalogPageUrl && !seenUrls.has(product.catalogPageUrl)) {
      views.push({
        key: 'catalog',
        url: product.catalogPageUrl,
        label: 'Catalogue Variant',
        sourceType: 'catalog',
      });
      seenUrls.add(product.catalogPageUrl);
    }

    if (product.realPhotoUrl && !seenUrls.has(product.realPhotoUrl)) {
      views.push({
        key: 'showroom',
        url: product.realPhotoUrl,
        label: primaryIsShowroom ? 'Showroom Plate 2' : 'Showroom Plate',
        sourceType: 'showroom',
      });
      seenUrls.add(product.realPhotoUrl);
    }

    return views;
  }, [product]);

  const currentView =
    imageViews.find((v) => v.key === activeViewKey) || imageViews[0] || null;

  const hasBothSources = useMemo(() => {
    const hasCatalog = imageViews.some((v) => v.sourceType === 'catalog');
    const hasShowroom = imageViews.some((v) => v.sourceType === 'showroom');
    return hasCatalog && hasShowroom;
  }, [imageViews]);

  // Canonical / context-preserving product navigation
  const currentIndex = useMemo(() => {
    if (!product || productList.length <= 1) return -1;
    return productList.findIndex((p) => p.id === product.id);
  }, [product, productList]);

  const canNavigateProducts = currentIndex !== -1 && productList.length > 1 && Boolean(onSelectProduct);

  const handlePrevProduct = () => {
    if (!canNavigateProducts || !onSelectProduct) return;
    const prevIdx = (currentIndex - 1 + productList.length) % productList.length;
    setActiveViewKey('primary');
    onSelectProduct(productList[prevIdx]);
  };

  const handleNextProduct = () => {
    if (!canNavigateProducts || !onSelectProduct) return;
    const nextIdx = (currentIndex + 1) % productList.length;
    setActiveViewKey('primary');
    onSelectProduct(productList[nextIdx]);
  };

  // Keyboard shortcuts: Escape to close, Alt+ArrowLeft/Right or Left/Right when not on input
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && canNavigateProducts) {
        e.preventDefault();
        const prevIdx = (currentIndex - 1 + productList.length) % productList.length;
        setActiveViewKey('primary');
        onSelectProduct?.(productList[prevIdx]);
      } else if (e.key === 'ArrowRight' && canNavigateProducts) {
        e.preventDefault();
        const nextIdx = (currentIndex + 1) % productList.length;
        setActiveViewKey('primary');
        onSelectProduct?.(productList[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose, canNavigateProducts, currentIndex, productList, onSelectProduct]);

  if (!product) return null;

  const categoryMeta = CATEGORIES.find((c) => c.name === product.category);
  const cleanModelCode = product.modelCode.replace(/^Model:\s*/i, '');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Product details: ${product.name}`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#171310]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full h-[100dvh] sm:h-auto sm:max-w-5xl bg-[#FFFFFF] border-0 sm:border sm:border-[#E8E1D5] shadow-2xl z-10 sm:my-auto overflow-hidden flex flex-col">
        {/* Hairline top metallic accent */}
        <div className="h-1 bg-gradient-to-r from-transparent via-[#C49A58] to-transparent shrink-0" />

        {/* Close Button */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          type="button"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#FAF8F5] hover:bg-[#30241D] text-[#171310] hover:text-[#FAF8F5] border border-[#E8E1D5] transition-all duration-200 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
          aria-label="Close product details modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Scrollable Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 sm:max-h-[82vh] overflow-y-auto">
          {/* Image & Photo Mode Toggle Column */}
          <div className="lg:col-span-6 relative bg-[#FAF8F5] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E8E1D5]">
            <div className="relative flex-1 bg-[#FAF8F5] flex items-center justify-center p-5 sm:p-6 overflow-hidden min-h-[260px] sm:min-h-[320px]">
              {currentView && (
                <img
                  src={currentView.url}
                  alt={`${product.name} — ${currentView.label} (${product.category})`}
                  className="w-full h-full object-contain max-h-[340px] transition-all duration-300"
                />
              )}

              <div className="absolute top-4 left-4 flex flex-col gap-1.5 max-w-[75%]">
                <span className="px-2.5 py-1 bg-[#FFFFFF]/95 border border-[#E8E1D5] text-[10px] font-mono tracking-widest uppercase text-[#C49A58] font-bold shadow-2xs truncate">
                  {product.category}
                </span>
                {product.brand && (
                  <span className="px-2 py-0.5 bg-[#FFFFFF]/95 border border-[#E8E1D5] text-[9px] font-mono text-[#5C4E43] font-medium shadow-2xs truncate">
                    {product.brand}
                  </span>
                )}
              </div>

              {currentView && (
                <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#FFFFFF]/95 border border-[#E8E1D5] text-[10px] font-mono uppercase tracking-wider text-[#5C4E43]">
                  {currentView.label}
                </div>
              )}
            </div>

            {/* Image Switching Controls: ONLY rendered when multiple distinct genuine images exist */}
            {imageViews.length > 1 && (
              <div className="p-3.5 bg-[#FFFFFF] border-t border-[#E8E1D5] space-y-2">
                <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Product image views">
                  {imageViews.map((view) => {
                    const isSelected = currentView?.key === view.key;
                    const Icon = view.sourceType === 'showroom' ? Camera : BookOpen;
                    return (
                      <button
                        key={view.key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveViewKey(view.key)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58] ${
                          isSelected
                            ? 'btn-gold-primary border-transparent'
                            : 'bg-[#FAF8F5] text-[#5C4E43] border-[#E8E1D5] hover:border-[#C49A58]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{view.label}</span>
                      </button>
                    );
                  })}
                </div>
                {hasBothSources && (
                  <p className="text-[10px] text-[#7A6E63] text-center leading-snug">
                    Catalogue cuts and showroom plates are separate visual sources; showroom photos show display samples, not live stock status.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Details & Inquiries Column */}
          <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between space-y-6 bg-[#FFFFFF]">
            <div className="space-y-4">
              {/* Model Code Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E1D5] pb-3 pr-10 sm:pr-12">
                <span className="text-xs font-mono text-[#C49A58] uppercase tracking-wider font-bold">
                  Model Code: {cleanModelCode}
                </span>
                {categoryMeta?.materialType && (
                  <span className="text-[11px] text-[#7A6E63] font-mono">
                    {categoryMeta.materialType}
                  </span>
                )}
              </div>

              {/* Title & Description */}
              <div>
                <h2
                  className="font-serif text-2xl sm:text-3xl font-normal text-[#171310] leading-snug"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {product.name}
                </h2>
                {(product.fullDesc || product.shortDesc) && (
                  <p className="mt-3 text-xs sm:text-sm text-[#5C4E43] leading-relaxed">
                    {product.fullDesc || product.shortDesc}
                  </p>
                )}
              </div>

              {/* Technical Specifications Matrix */}
              {(product.dimensions || product.brand || categoryMeta?.materialType) && (
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C49A58] font-bold block">
                    Verified Specifications
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {product.dimensions && (
                      <div className="p-3 bg-[#FAF8F5] border border-[#E8E1D5]">
                        <span className="block text-[10px] font-mono text-[#7A6E63] uppercase">
                          Dimensions
                        </span>
                        <span className="font-mono text-[#171310] font-bold">
                          {product.dimensions}
                        </span>
                      </div>
                    )}
                    {product.brand && (
                      <div className="p-3 bg-[#FAF8F5] border border-[#E8E1D5]">
                        <span className="block text-[10px] font-mono text-[#7A6E63] uppercase">
                          Product Series
                        </span>
                        <span className="text-[#171310] font-semibold">{product.brand}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Finishes */}
              {product.finishes && product.finishes.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C49A58] font-bold block">
                    Available Finishes / Designs
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.finishes.map((f) => (
                      <span
                        key={f}
                        className="text-[11px] px-2.5 py-1 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Applications */}
              {product.applications && product.applications.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C49A58] font-bold block">
                    Applications
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="text-[11px] px-2.5 py-1 bg-[#FFFFFF] border border-[#E8E1D5] text-[#5C4E43]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Material Traits */}
              {product.features && product.features.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C49A58] font-bold block">
                    Documented Traits
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#5C4E43]">
                    {product.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#C49A58] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Direct Consultation Actions */}
            <div className="pt-5 border-t border-[#E8E1D5] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Strictly DARK GREEN WhatsApp Action */}
                <a
                  href={getWhatsAppLink(`${product.name} (Model: ${cleanModelCode})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-[#1E6B42] hover:bg-[#165534] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6B42]"
                  aria-label={`Enquire about ${product.name} on WhatsApp`}
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white fill-current" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-2 py-3 px-4 btn-gold-primary text-xs font-extrabold uppercase tracking-wider shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
                  aria-label="Call RN DECORS showroom"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL US</span>
                </a>
              </div>

              {/* Secondary Navigation Links: Contact RN DECORS & Browse More Products */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono">
                {onNavigateContact && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateContact();
                    }}
                    className="inline-flex items-center gap-1.5 text-[#5C4E43] hover:text-[#C49A58] font-semibold uppercase tracking-wider cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C49A58]" />
                    <span>Contact RN DECORS</span>
                  </button>
                )}

                {onNavigateShop && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateShop(product.category);
                    }}
                    className="inline-flex items-center gap-1.5 text-[#C49A58] hover:text-[#171310] font-bold uppercase tracking-wider cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Browse More Products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Product Navigation Bar (Previous / Next Product) */}
        {canNavigateProducts && (
          <div
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-[#FAF8F5] border-t border-[#E8E1D5] flex items-center justify-between gap-2 sm:gap-3 shrink-0"
            style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
          >
            <button
              type="button"
              onClick={handlePrevProduct}
              aria-label="Previous product"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] text-xs font-mono uppercase tracking-wider text-[#171310] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
            >
              <ChevronLeft className="w-4 h-4 text-[#C49A58]" />
              <span>Previous</span>
            </button>

            <span className="text-[11px] font-mono text-[#7A6E63] shrink-0">
              {currentIndex + 1} of {productList.length}
            </span>

            <button
              type="button"
              onClick={handleNextProduct}
              aria-label="Next product"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] text-xs font-mono uppercase tracking-wider text-[#171310] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4 text-[#C49A58]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
