import { useEffect } from 'react';
import { X, MessageSquare, Phone, Tag } from 'lucide-react';
import type { GalleryItem } from '../types';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl bg-[#17110D] border border-[#C9973E]/40 shadow-2xl z-10 overflow-hidden my-auto animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 z-20 p-2.5 bg-black/70 hover:bg-[#C9973E] text-white hover:text-[#17110D] border border-white/20 transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative max-h-[65vh] bg-black flex items-center justify-center overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full max-h-[65vh] object-contain"
          />
        </div>

        <div className="p-6 sm:p-8 bg-linear-to-b from-[#221813] to-[#17110D] border-t border-[#C9973E]/30">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#17110D] border border-[#C9973E]/40 text-xs text-[#E6C77A] uppercase tracking-wider mb-2">
                <Tag className="w-3 h-3" />
                {item.category}
              </div>
              <h3 className="font-serif text-2xl text-[#F5F0E6] font-medium">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#F5F0E6]/75 max-w-2xl leading-relaxed">
                {item.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-wider text-[#C9973E]">Materials:</span>
                {item.materialsUsed.map((mat) => (
                  <span
                    key={mat}
                    className="text-xs px-2.5 py-0.5 bg-[#17110D] border border-white/10 text-[#F5F0E6]/90"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0 pt-2 sm:pt-0">
              <a
                href={getWhatsAppLink(`${item.title} (${item.category})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Enquire This Look</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#2B1A12] border border-[#C9973E] text-[#E6C77A] hover:bg-[#C9973E] hover:text-[#17110D] text-xs font-semibold tracking-wider uppercase transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>CALL US</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
