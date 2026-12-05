import { Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const MobileContactBar = () => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-[#E8E1D5] shadow-[0_-4px_20px_rgba(0,0,0,0.15)] bg-[#FAF8F5]/98 backdrop-blur-lg"
    >
      <div
        className="grid grid-cols-2"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
      >
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex items-center justify-center gap-2 py-3.5 px-4 btn-gold-primary border-r border-[#C49A58]/40"
          aria-label="Call RN DECORS showroom"
        >
          <Phone className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-[0.16em]">CALL US</span>
        </a>

        {/* WhatsApp action: Strictly DARK GREEN with white text & white icon */}
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 px-4 bg-[#1E6B42] active:bg-[#165534] text-white transition-colors"
          aria-label="Chat with RN DECORS on WhatsApp"
        >
          <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
          <span className="text-xs font-bold uppercase tracking-[0.16em]">WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
