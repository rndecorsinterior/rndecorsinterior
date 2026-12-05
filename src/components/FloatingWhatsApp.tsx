import { getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp = () => {
  return (
    <aside
      aria-label="WhatsApp quick contact"
      className="hidden lg:block fixed bottom-6 right-5 z-40"
    >
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 px-4 py-3 bg-[#1E6B42] hover:bg-[#165534] text-white shadow-[0_4px_24px_rgba(30,107,66,0.4)] rounded-full transition-all duration-300 hover:scale-105 select-none"
        aria-label="Chat with RN DECORS on WhatsApp"
      >
        <WhatsAppIcon className="w-5 h-5 text-white fill-current shrink-0" />
        <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline-block">
          WhatsApp
        </span>
      </a>
    </aside>
  );
};
