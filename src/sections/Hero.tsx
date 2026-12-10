import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[82vh] sm:min-h-[88vh] lg:h-screen lg:min-h-[820px] lg:max-h-[980px] flex items-center justify-center pt-20 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#171310]"
      aria-label="RN DECORS — Architectural Interiors & Wall Panels"
    >
      {/* ── Dominant Luxury Architectural Interior Visual (Responsive Mobile & Desktop) ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="w-full h-full bg-cover bg-no-repeat bg-center bg-[url('/assets/hero_stitch_desktop.jpg')]"
          style={{
            filter: 'brightness(0.88) contrast(1.05) saturate(1.02)',
          }}
          role="img"
          aria-label="Grand architectural interior salon with dark walnut fluted wall panels and warm linear cove illumination"
        />

        {/* Directional Luxury Vignette: High text contrast while keeping room, marble & wooden louvers clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#171310]/95 via-[#171310]/80 md:via-[#171310]/55 to-[#171310]/20 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-transparent to-[#171310]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(196,154,88,0.22),transparent_65%)] pointer-events-none" />
      </div>

      {/* ── Hairline Architectural Grid Lines ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-25">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex justify-between">
          <div className="w-px h-full bg-gradient-to-b from-transparent via-[#C49A58] to-transparent" />
          <div className="hidden md:block w-px h-full bg-gradient-to-b from-transparent via-[#C49A58]/40 to-transparent" />
          <div className="hidden lg:block w-px h-full bg-gradient-to-b from-transparent via-[#C49A58]/40 to-transparent" />
          <div className="w-px h-full bg-gradient-to-b from-transparent via-[#C49A58] to-transparent" />
        </div>
      </div>

      {/* ── Main Editorial Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">

          {/* Small Brand Introduction / Metadata Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#C49A58]/60 bg-[#171310]/90 backdrop-blur-md mb-6 shadow-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C49A58] animate-pulse" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-[#C49A58] font-mono font-bold">
              ARCHITECTURAL SURFACES · SHEOHAR, BIHAR · GST COMPLIANT
            </span>
          </motion.div>

          {/* Monumental Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-serif font-normal text-[#FAF8F5] tracking-tight leading-[1.1] sm:leading-[1.08] mb-4 sm:mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            DESIGN YOUR DREAM
            <br />
            <span className="text-shining-gold italic font-normal drop-shadow-[0_2px_14px_rgba(245,217,154,0.35)]">
              INTO REALITY.
            </span>
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm sm:text-lg text-[#E9E1D3] font-sans max-w-2xl leading-relaxed mb-6 sm:mb-8 font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]"
          >
            RN DECORS (RN Decor Interior) in Sheohar, Bihar — architectural interior &amp; exterior wall panel systems including sculpted 3D polymer slabs, exterior WPC louvers, liquid-gold UV marble sheets, and lightweight high-relief PU stone panels.
          </motion.p>

          {/* Action Buttons: Gold CTA + Dark Green WhatsApp CTA + Walnut Consultation */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1"
          >
            {/* Primary CTA: Explore Collections (Shining Champagne Gold) */}
            <a
              href="#categories"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 min-h-[46px] btn-gold-primary font-extrabold text-xs tracking-[0.2em] uppercase shrink-0"
            >
              <span>EXPLORE COLLECTIONS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {/* Hero WhatsApp action: Strictly DARK GREEN with white text & white icon */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 min-h-[46px] bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-xl shrink-0"
              aria-label="Enquire with RN DECORS on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
              <span>WHATSAPP ENQUIRY</span>
            </a>

            {/* Secondary CTA: Showroom Consultation (Walnut with Golden Label & Sheen) */}
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 min-h-[46px] btn-gold-secondary text-xs font-bold tracking-[0.2em] uppercase shrink-0"
            >
              <span className="text-[#F5D99A]">SHOWROOM CONSULTATION</span>
            </a>
          </motion.div>

          {/* Bottom Architectural Verification Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 sm:mt-12 pt-5 sm:pt-7 border-t border-[#C49A58]/35 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 font-mono text-xs text-[#A49A8D]"
          >
            <div>
              <span className="block text-[10px] tracking-widest text-[#C49A58] uppercase mb-0.5 font-bold">
                Showroom
              </span>
              <span className="text-xs text-[#E9E1D3]">
                Contact RN DECORS for showroom information
              </span>
            </div>

            <div>
              <span className="block text-[10px] tracking-widest text-[#C49A58] uppercase mb-0.5 font-bold">
                Physical Displays
              </span>
              <span className="text-xs text-[#E9E1D3]">
                Ward No. 2, Sheohar
              </span>
            </div>

            <div>
              <span className="block text-[10px] tracking-widest text-[#C49A58] uppercase mb-0.5 font-bold">
                Proprietor
              </span>
              <span className="text-xs text-[#E9E1D3]">
                Rahul Kumar
              </span>
            </div>

            <div>
              <span className="block text-[10px] tracking-widest text-[#C49A58] uppercase mb-0.5 font-bold">
                Tax Identification
              </span>
              <span className="text-xs text-[#C49A58] font-bold">
                GSTIN: 10JYKPK7574N1ZO
              </span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div
        className="absolute bottom-6 right-8 z-10 hidden lg:flex items-center gap-3 text-[#A49A8D]"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] font-mono">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#C49A58]" />
        </motion.div>
      </div>
    </section>
  );
};
