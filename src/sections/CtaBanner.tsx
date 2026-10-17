import { Phone, MessageSquare, Navigation } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';

export const CtaBanner: React.FC = () => {
  return (
    <section className="py-20 bg-linear-to-b from-[#17110D] via-[#2B1A12] to-[#17110D] relative border-y border-[#C9973E]/30 overflow-hidden">
      {/* Decorative background flare */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,151,62,0.12),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#C9973E]/40 bg-[#17110D]/80 backdrop-blur-md">
          <span className="w-1.5 h-1.5 bg-[#C9973E] rotate-45" />
          <span className="text-xs uppercase tracking-[0.25em] text-[#E6C77A] font-medium font-sans">
            CONSULT WITH RN DECORS
          </span>
          <span className="w-1.5 h-1.5 bg-[#C9973E] rotate-45" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F0E6] font-normal tracking-tight">
          Ready to Transform{' '}
          <span className="gold-text-gradient italic font-normal">
            Your Space?
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[#F5F0E6]/80 max-w-2xl mx-auto font-sans leading-relaxed">
          Explore our range of premium interior and exterior wall-panel solutions. Visit our showroom or get in touch for personalized material consultations.
        </p>

        {/* Buttons: Call Us, WhatsApp Us, Get Directions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-linear-to-r from-[#C9973E] via-[#E6C77A] to-[#C9973E] text-[#17110D] font-medium text-sm tracking-wider uppercase transition-all duration-300 shadow-xl hover:shadow-[0_0_25px_rgba(201,151,62,0.35)] hover:scale-102"
          >
            <Phone className="w-4 h-4" />
            <span>CALL US</span>
          </a>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-medium text-sm tracking-wider uppercase transition-all duration-300 shadow-xl hover:scale-102"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>WhatsApp Us</span>
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#17110D] border border-[#C9973E] hover:border-[#E6C77A] text-[#E6C77A] font-medium text-sm tracking-wider uppercase transition-all duration-300 hover:bg-[#221813]"
          >
            <Navigation className="w-4 h-4 text-[#C9973E]" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>
    </section>
  );
};
