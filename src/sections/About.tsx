import { MapPin, User, ShieldCheck, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { BUSINESS_INFO } from '../data/businessInfo';

export const About = () => {
  // All 16 verified business-card offerings preserved in full
  const businessOfferings = [
    'PVC Wall Panels',
    'WPC Wall Panels',
    'Charcoal Louvers',
    'Fluted Panels',
    'UV Marble Sheets',
    'PU Stone Panels',
    'Acrylic Sheets',
    'Exterior Louvers',
    'Soffit Panels',
    'LVT Vinyl Flooring',
    'Laminate Wooden Flooring',
    'Decorative Wallpaper',
    'Mosaic Glass Tiles',
    '3D Sculptured Panels',
    'Stone Veneer Sheets',
    '7D Digital Sheets',
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#FAF8F5] relative border-t border-[#E8E1D5]"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="STUDIO INTRODUCTION"
          title="About"
          titleHighlight="RN DECORS"
          subtitle="Specialized architectural surface studio showroom in Sheohar, Bihar."
        />

        {/* ── Compact Editorial 2-Column Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-12">

          {/* Left Column: Business Information & Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-7 sm:p-9 space-y-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-[#C49A58] uppercase tracking-widest font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C49A58]" />
                <span>Verified Business Establishment</span>
              </div>

              <h3
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#171310]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {BUSINESS_INFO.name}
              </h3>

              <p className="text-sm text-[#5C4E43] font-sans leading-relaxed">
                RN DECORS (also searched for as RN Decor Interior / RN Decors Interior) is a dedicated architectural materials showroom located in Sheohar, Bihar, led by Proprietor <strong className="text-[#171310] font-bold">Rahul Kumar</strong>. We supply refined interior and exterior wall panel systems — including sculpted 3D polymer slabs, high-relief PU mountain stone, wood-plastic composite louvers, and liquid-gold UV marble sheets.
              </p>

              <p className="text-sm text-[#5C4E43] font-sans leading-relaxed">
                Our physical showroom provides clients, architects, and contractors the ability to inspect true material thickness, tactile textures, and interlocking profiles before placement of custom trade or residential orders.
              </p>

              {/* Verified Metadata Strip */}
              <div className="pt-5 border-t border-[#E8E1D5] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div>
                  <span className="text-[10px] uppercase text-[#7A6E63] block font-bold">Proprietor</span>
                  <span className="text-[#171310] font-bold flex items-center gap-1.5 mt-1">
                    <User className="w-3.5 h-3.5 text-[#C49A58]" />
                    {BUSINESS_INFO.owner.name}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase text-[#7A6E63] block font-bold">Location</span>
                  <span className="text-[#171310] font-semibold flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C49A58]" />
                    Sheohar, Bihar
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase text-[#7A6E63] block font-bold">Tax ID</span>
                  <span className="text-[#C49A58] font-bold flex items-center gap-1.5 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {BUSINESS_INFO.gstin}
                  </span>
                </div>
              </div>

              {/* Consultation Link */}
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#C49A58] hover:text-[#171310] font-bold transition-colors"
                >
                  <span>Connect with Rahul Kumar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: All 16 Verified Business Offerings (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-7 sm:p-9 space-y-5 shadow-sm">
              <div className="border-b border-[#E8E1D5] pb-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C49A58] block font-bold">
                  Original Catalogue Scope
                </span>
                <h4
                  className="font-serif text-lg font-semibold text-[#171310] mt-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  16 Business Offerings
                </h4>
                <p className="text-xs text-[#5C4E43] mt-1.5 font-sans leading-relaxed">
                  All sixteen original business-card materials and surface installation services.
                </p>
              </div>

              {/* 16 Offerings Compact Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {businessOfferings.map((offering, idx) => (
                  <div
                    key={offering}
                    className="p-3 bg-[#FAF8F5] border border-[#E8E1D5] hover:border-[#C49A58] transition-colors flex items-center gap-2.5"
                  >
                    <span className="text-[9px] font-mono text-[#C49A58] font-bold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs text-[#171310] font-sans truncate font-medium">
                      {offering}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
