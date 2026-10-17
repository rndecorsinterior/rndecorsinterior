import { Layers, Palette, Users, ShieldCheck, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { BUSINESS_INFO } from '../data/businessInfo';

export const About = () => {
  const materialsList = [
    'PVC Panels',
    'WPC Panels',
    'Charcoal Panels',
    'Louvers',
    'Fluted Panels',
    'UV Marble Sheets',
    'PU Stone',
    'Acrylic Sheets',
    'Flooring Materials',
    'Soffit Panels',
    'Wallpaper',
    'Mosaic & PVC Tiles',
  ];

  const highlightCards = [
    {
      title: 'Premium Quality',
      desc: 'Carefully sourced decorative surfaces built for durability, moisture resistance, and architectural finesse.',
      icon: ShieldCheck,
    },
    {
      title: 'Modern Designs',
      desc: 'Contemporary textures from fluted slats to high-gloss marble and natural mountain stone reliefs.',
      icon: Palette,
    },
    {
      title: 'Wide Product Range',
      desc: 'Complete interior and exterior material coverage under one roof for comprehensive space transformations.',
      icon: Layers,
    },
    {
      title: 'Customer Focused',
      desc: 'Direct personalized guidance from Proprietor Rahul Kumar for homes, offices, and commercial projects.',
      icon: Users,
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-[#17110D] relative border-t border-[#C9973E]/20"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="ABOUT RN DECORS"
          title="Design Your Dream"
          titleHighlight="Into Reality"
          subtitle="Your trusted destination for cutting-edge interior and exterior wall panel materials in Sheohar, Bihar."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative p-2.5 bg-[#221813] border border-[#C9973E]/45 shadow-2xl">
              {/* Corner Accents */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#C9973E]" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#C9973E]" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#C9973E]" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#C9973E]" />

              <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80"
                  alt="RN DECORS showroom interior materials showcase"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17110D] via-transparent to-black/10" />

                <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#17110D]/95 border border-[#C9973E]/40">
                  <div className="text-[11px] uppercase tracking-widest text-[#C9973E] font-medium">
                    Showroom & Supply
                  </div>
                  <div className="font-serif text-xl font-bold text-[#F5F0E6] mt-0.5">RN DECORS</div>
                  <div className="text-xs text-[#ECE4D4]/90 mt-1.5 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C9973E] shrink-0 mt-0.5" />
                    <span>Near New Bus Stand, Ward No. 2, Sheohar, Bihar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-[#F5F0E6]/85 font-sans leading-relaxed text-[15px]">
              <p>
                <strong
                  className="text-[#E6C77A] text-lg"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  RN DECORS
                </strong>{' '}
                is an established supplier of modern interior and exterior decorative materials based in Sheohar, Bihar. Founded with a vision to bring high-end architectural wall solutions to homes, offices, and commercial establishments, we help translate visionary designs into tangible, lasting reality.
              </p>
              <p>
                Whether you are redesigning a living room TV wall, renovating a corporate office, or constructing a striking all-weather commercial facade, RN DECORS provides top-tier decorative paneling engineered for long-term aesthetic beauty and structural durability.
              </p>
            </div>

            {/* Materials Grid */}
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#C9973E] font-semibold mb-3">
                Comprehensive Decorative Materials We Supply:
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {materialsList.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 p-2.5 bg-[#221813] border border-[#C9973E]/20 hover:border-[#C9973E]/60 transition-colors duration-200"
                  >
                    <span className="w-1.5 h-1.5 bg-[#C9973E] rotate-45 shrink-0" />
                    <span className="text-xs text-[#F5F0E6] font-medium leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlightCards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-4 bg-[#2B1A12]/40 border border-[#C9973E]/25 hover:border-[#E6C77A]/55 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-7 h-7 bg-[#2B1A12] border border-[#C9973E]/50 flex items-center justify-center text-[#E6C77A] group-hover:bg-[#C9973E]/20 transition-colors">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="font-serif text-[15px] font-semibold text-[#E6C77A]">{card.title}</h4>
                    </div>
                    <p className="text-xs text-[#F5F0E6]/70 leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Proprietor Note */}
            <div className="p-4 bg-[#221813] border-l-2 border-[#C9973E] flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#C9973E] block">Proprietorship</span>
                <span
                  className="text-lg font-bold text-[#F5F0E6]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {BUSINESS_INFO.owner.name}
                </span>
                <span className="text-xs text-[#F5F0E6]/60 ml-2">({BUSINESS_INFO.owner.designation})</span>
              </div>
              <div className="text-xs text-[#F5F0E6]/70 font-mono">
                GSTIN: <span className="text-[#E6C77A]">{BUSINESS_INFO.gstin}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
