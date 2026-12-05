import { useEffect, useRef } from 'react';
import { X, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../types';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}) => {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0 && onNext) onNext();
      if (dx > 0 && onPrev) onPrev();
    }
  };
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Showroom Sample: ${item.title}`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#171310]/85 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Lightbox Container */}
      <div className="relative w-full h-[100dvh] sm:h-auto sm:max-w-4xl bg-[#FFFFFF] border-0 sm:border sm:border-[#E8E1D5] shadow-2xl z-10 overflow-y-auto sm:my-auto flex flex-col justify-between animate-in zoom-in-95 duration-200">
        {/* Top Gold Line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-[#C49A58] to-transparent shrink-0" />

        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#FAF8F5] hover:bg-[#30241D] text-[#171310] hover:text-[#FAF8F5] border border-[#E8E1D5] transition-colors cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
          aria-label="Close showroom lightbox"
        >
          <X className="w-4 h-4" />
        </button>

        {/* High Definition Image Display with Prev/Next & Swipe Controls */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex-1 sm:flex-none sm:max-h-[62vh] bg-[#FAF8F5] flex items-center justify-center overflow-hidden p-3 sm:p-4 min-h-[260px]"
        >
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous showroom plate"
              className="absolute left-2 sm:left-4 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#FFFFFF]/95 hover:bg-[#30241D] text-[#171310] hover:text-[#F5D99A] border border-[#E8E1D5] shadow-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <img
            src={item.image}
            alt={`${item.title} — ${item.category} showroom display at RN DECORS`}
            className="w-full max-h-[54vh] sm:max-h-[60vh] object-contain"
          />

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next showroom plate"
              className="absolute right-2 sm:right-4 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#FFFFFF]/95 hover:bg-[#30241D] text-[#171310] hover:text-[#F5D99A] border border-[#E8E1D5] shadow-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {typeof currentIndex === 'number' && typeof totalCount === 'number' && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#171310]/85 text-[#F5D99A] text-[10px] font-mono uppercase tracking-widest border border-[#C49A58]/40">
              Plate {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </div>
          )}
        </div>

        {/* Lightbox Information Bar */}
        <div className="p-6 sm:p-8 bg-[#FFFFFF] border-t border-[#E8E1D5]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#FAF8F5] border border-[#E8E1D5] text-[10px] font-mono tracking-widest text-[#C49A58] uppercase font-bold shadow-2xs">
                  {item.category}
                </span>
                {item.modelCode && (
                  <span className="text-xs font-mono text-[#7A6E63] font-semibold">
                    {item.modelCode}
                  </span>
                )}
              </div>

              <h3
                className="font-serif text-2xl text-[#171310] font-normal leading-snug"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#5C4E43] max-w-2xl leading-relaxed">
                {item.description}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#C49A58] font-bold">
                  Materials:
                </span>
                {item.materialsUsed.map((mat) => (
                  <span
                    key={mat}
                    className="text-[11px] px-2 py-0.5 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            {/* Inquire Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0 pt-2 sm:pt-0">
              {/* Strictly DARK GREEN WhatsApp Action */}
              <a
                href={getWhatsAppLink(`${item.title} (${item.category})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1E6B42] hover:bg-[#165534] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-xs"
                aria-label={`Enquire about ${item.title} on WhatsApp`}
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white fill-current" />
                <span>Enquire Sample</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 btn-gold-primary text-xs font-extrabold tracking-wider uppercase shadow-xs"
                aria-label="Call RN DECORS showroom"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>CALL US</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
