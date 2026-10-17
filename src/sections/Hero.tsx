import { Phone, ArrowRight, MessageSquare, Sparkles, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#120D0A]"
      aria-label="Hero - RN DECORS Wall Panels"
    >
      {/* ── Background Photography (Softer Overlay & Increased Interior Visibility) ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury modern interior featuring architectural fluted wall panels and marble accents"
          className="w-full h-full object-cover object-center"
          style={{ filter: 'brightness(0.68) contrast(1.08) saturate(1.06)' }}
          fetchPriority="high"
        />

        {/* Directional gradient: Stronger opacity behind left text, highly transparent over right interior */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120D0A]/95 via-[#17110D]/75 sm:via-[#17110D]/60 to-[#120D0A]/20" />

        {/* Subtle top and bottom blend */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#17110D] via-transparent to-[#120D0A]/50" />

        {/* Ambient warm wood glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(139,90,43,0.22),transparent_65%)] pointer-events-none" />
      </div>

      {/* ── Architectural Slat Motif Lines ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none" style={{ opacity: 0.12 }}>
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex justify-between">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-px h-full bg-gradient-to-b from-transparent via-[#C9973E] to-transparent ${
                i === 1 ? 'hidden md:block' : i === 2 ? 'hidden lg:block' : ''
              }`}
              style={{ opacity: i === 0 || i === 3 ? 1 : i === 1 ? 0.4 : 0.25 }}
            />
          ))}
        </div>
      </div>

      {/* ── Main Content Container ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Headline, Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 xl:col-span-8 space-y-5 sm:space-y-6"
          >
            {/* Category Badge */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#C9973E]/60 bg-[#2B1A12]/85 shadow-lg backdrop-blur-xs"
            >
              <span className="w-1.5 h-1.5 bg-[#E6C77A] rotate-45 shrink-0" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#E6C77A] font-semibold font-sans">
                INTERIOR &amp; EXTERIOR WALL PANELS
              </span>
              <span className="w-1.5 h-1.5 bg-[#E6C77A] rotate-45 shrink-0" />
            </motion.div>

            {/* Main Balanced Heading */}
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.6rem] font-medium text-[#F5F0E6] tracking-tight leading-[1.16]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Transform Your Space
              <br />
              <em
                className="gold-text-gradient not-italic"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                With Premium Wall Panels
              </em>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-[#F5F0E6]/85 font-sans max-w-2xl leading-relaxed">
              Interior &amp; Exterior Wall Panels for Modern Homes, Offices &amp; Commercial Spaces.
            </p>

            {/* Location & Brand divider */}
            <div className="flex items-center gap-3 pt-0.5">
              <div className="w-12 h-px bg-gradient-to-r from-[#C9973E] to-transparent" />
              <span className="text-xs tracking-widest uppercase font-serif text-[#C9973E]">
                RN DECORS · SHEOHAR, BIHAR
              </span>
            </div>

            {/* CTAs: Explore Products, WhatsApp Us, Call Now */}
            <div className="flex flex-wrap items-stretch sm:items-center gap-3 pt-2">
              {/* Primary: Explore Products */}
              <a
                href="#products"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#C9973E] via-[#E6C77A] to-[#C9973E] text-[#17110D] font-bold text-xs uppercase tracking-wider shadow-xl transition-all duration-300 hover:shadow-[0_0_24px_rgba(201,151,62,0.45)] hover:brightness-105 shrink-0"
              >
                <span>EXPLORE PRODUCTS</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              {/* Secondary: WhatsApp Us */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] shrink-0"
                aria-label="Chat with RN DECORS on WhatsApp"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>WHATSAPP US</span>
              </a>

              {/* Call Now */}
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#2B1A12]/80 border border-[#C9973E] hover:border-[#E6C77A] text-[#F5F0E6] hover:text-[#E6C77A] text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:bg-[#2B1A12] shrink-0"
                aria-label="Call RN DECORS showroom"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9973E]" />
                <span>CALL NOW</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3.5 border-t border-[#C9973E]/20 max-w-xl">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#C9973E] mb-0.5 font-medium">
                  Wall Materials
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#F5F0E6]">
                  PVC, WPC, Charcoal &amp; Stone
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#C9973E] mb-0.5 font-medium">
                  Local Showroom
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#F5F0E6]">
                  Near New Bus Stand, Sheohar
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[10px] uppercase tracking-wider text-[#C9973E] mb-0.5 font-medium">
                  Proprietor
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#F5F0E6]">
                  {BUSINESS_INFO.owner.name}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Architectural Product Showcase Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 xl:col-span-4 hidden lg:block"
          >
            <div className="relative p-3 bg-[#17110D]/95 border border-[#C9973E]/60 shadow-2xl backdrop-blur-md">
              {/* Corner Accents */}
              <div className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#E6C77A]" />
              <div className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#E6C77A]" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#E6C77A]" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#E6C77A]" />

              {/* Showcase Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
                <img
                  src="/assets/products/catalog/gliding_marble_gilded_3701.jpg"
                  alt="SHOWROOM COLLECTION: Gilded Marble Series 3701 & Fluted Louvers — RN DECORS"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17110D] via-[#17110D]/30 to-transparent" style={{ opacity: 0.9 }} />

                {/* Top Badge: SHOWROOM COLLECTION */}
                <div className="absolute top-3.5 left-3.5 z-10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#17110D]/95 border border-[#C9973E] text-[10px] text-[#E6C77A] uppercase tracking-widest font-semibold shadow-md">
                    <Sparkles className="w-3 h-3 text-[#E6C77A]" />
                    <span>SHOWROOM COLLECTION</span>
                  </div>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 space-y-2.5 z-10">
                  {/* Highlight feature pills */}
                  <div className="flex flex-wrap gap-1">
                    {['Fluted Wall', 'UV Marble', 'TV Wall', 'Modern Interior'].map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-0.5 bg-[#2B1A12]/90 border border-[#C9973E]/40 text-[9px] uppercase tracking-wider text-[#F5F0E6]/90 font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Title & Description */}
                  <div className="border-t border-[#C9973E]/30 pt-2 space-y-1">
                    <h3
                      className="text-lg font-medium text-[#F5F0E6] leading-snug"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Fluted Panels &amp; UV Marble
                    </h3>
                    <p className="text-[11px] text-[#F5F0E6]/75 leading-relaxed">
                      Premium selections for TV backdrops, living rooms &amp; modern spaces.
                    </p>
                  </div>

                  {/* Showroom Availability Tag */}
                  <div className="flex items-center justify-between text-[10px] text-[#E6C77A] pt-1">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3 h-3 text-[#C9973E]" />
                      <span>Ready Samples &amp; Textures</span>
                    </span>
                    <span className="text-[#F5F0E6]/60">Sheohar Showroom</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Scroll Indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#C9973E]/60 hidden lg:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-5 bg-gradient-to-b from-[#C9973E]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
};
