import { Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';

export const MobileContactBar = () => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-[#C9973E]/30 shadow-[0_-4px_24px_rgba(0,0,0,0.5)]"
      style={{ background: 'rgba(23,17,13,0.97)', backdropFilter: 'blur(12px)' }}
    >
      <div
        className="grid grid-cols-2"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
      >
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex items-center justify-center gap-2 py-3.5 px-4 border-r border-[#C9973E]/25 text-[#E6C77A] active:bg-[#2B1A12] transition-colors"
          aria-label="Call RN DECORS showroom"
        >
          <Phone className="w-4 h-4 text-[#C9973E]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#F5F0E6]">CALL</span>
        </a>

        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 px-4 bg-[#25D366] text-white active:bg-[#20ba59] transition-colors"
          aria-label="Chat with RN DECORS on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <div className="text-left">
            <span className="block text-[10px] uppercase tracking-widest text-white/80 leading-none">Chat</span>
            <span className="block text-xs font-bold mt-0.5">WhatsApp</span>
          </div>
        </a>
      </div>
    </div>
  );
};
