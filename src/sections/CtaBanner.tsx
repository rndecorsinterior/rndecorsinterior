import { Phone, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const CtaBanner: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-[#261E19] via-[#1D1713] to-[#261E19] relative border-y border-[#C49A58]/40 overflow-hidden">
      {/* Ambient warm radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,154,88,0.15),transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C49A58]/50 bg-[#171310]/85 backdrop-blur-xs shadow-xs">
          <span className="w-1 h-1 bg-[#C49A58] rotate-45" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#C49A58] font-mono font-bold">
            SHOWROOM CONSULTATION
          </span>
          <span className="w-1 h-1 bg-[#C49A58] rotate-45" />
        </div>

        <h2
          className="text-3xl sm:text-5xl font-serif text-[#FAF8F5] font-normal tracking-tight leading-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Begin Your Architectural{' '}
          <span className="text-shining-gold italic font-normal">
            Transformation.
          </span>
        </h2>

        <p className="text-sm sm:text-base text-[#C2B8AC] max-w-2xl mx-auto font-sans leading-relaxed">
          Schedule a private consultation at our Sheohar showroom to inspect physical samples, discuss elevation measurements, and receive customized material quotations.
        </p>

        {/* Buttons: Gold Call Us, DARK GREEN WhatsApp Us, Walnut Consultation */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 btn-gold-primary font-extrabold text-xs tracking-[0.2em] uppercase shrink-0"
            aria-label="Call RN DECORS showroom"
          >
            <Phone className="w-4 h-4" />
            <span>CALL US</span>
          </a>

          {/* Strictly DARK GREEN with white text & white icon */}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-xl"
            aria-label="Chat with RN DECORS on WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
            <span>WhatsApp Us</span>
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 btn-gold-secondary hover:bg-[#171310] text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300"
          >
            <span className="text-[#F5D99A]">Consultation Suite</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#F5D99A]" />
          </a>
        </div>
      </div>
    </section>
  );
};
