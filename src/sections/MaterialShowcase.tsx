import React from 'react';
import { Layers, Droplets, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const MaterialShowcase: React.FC = () => {
  const substrates = [
    {
      title: 'High-Density Polymer Composite',
      category: '3D Wall Panels & Moulds',
      properties: ['Acoustic Diffusion', 'Zero Warping', 'Paintable & Pre-Finished', 'Impact Resistant'],
      icon: Layers,
    },
    {
      title: 'Structural Polyurethane Rock',
      category: 'PU Stone Panels',
      properties: ['Featherweight Cladding', 'Authentic Split-Face Relief', 'Water Resistant', 'Direct Screw Mount'],
      icon: Droplets,
    },
    {
      title: 'Wood-Plastic Composite (WPC)',
      category: 'WPC Louvers & Slat Profiles',
      properties: ['17mm & 23mm Deep Flutes', 'Termite & Borer Proof', 'UV Color Stability', 'Concealed Interlock'],
      icon: ShieldCheck,
    },
    {
      title: 'Calcium Core + UV Lacquer',
      category: 'UV Marble & Gold Foil Sheets',
      properties: ['High-Gloss Mirror Glaze', 'Liquid Gold Inlays', 'Grand 3-Meter & 8x4 Formats', 'Zero Sealing Required'],
      icon: Sparkles,
    },
  ];

  return (
    <section id="materials" className="py-16 sm:py-24 bg-[#FFFFFF] relative border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="MATERIAL SCIENCE"
          title="Architectural Substrate"
          titleHighlight="Composites"
          subtitle="Engineered core materials designed for structural longevity, moisture resistance, and seamless joinery in modern interiors."
        />

        {/* ── 4 Architectural Substrate Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {substrates.map((sub, idx) => {
            const Icon = sub.icon;
            return (
              <div
                key={sub.title}
                className="bg-[#FAF8F5] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 p-6 sm:p-7 transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-[#C49A58] tracking-widest uppercase font-bold">
                      SUBSTRATE 0{idx + 1}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#E8E1D5] flex items-center justify-center shadow-2xs">
                      <Icon className="w-4 h-4 text-[#C49A58]" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-[#7A6E63] uppercase tracking-wider block font-semibold">
                    {sub.category}
                  </span>

                  <h3
                    className="font-serif text-base sm:text-lg font-semibold text-[#171310] mt-1.5 leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {sub.title}
                  </h3>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E8E1D5] pt-4">
                    {sub.properties.map((prop) => (
                      <li key={prop} className="flex items-center gap-2 text-xs text-[#5C4E43] font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C49A58]" />
                        <span>{prop}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#E8E1D5] mt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#C49A58] hover:text-[#171310] transition-colors uppercase tracking-wider"
                  >
                    <span>Request Samples</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
