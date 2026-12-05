import React from 'react';
import { Layers, PackageCheck, UserCheck, Calculator } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const WhyChooseUs: React.FC = () => {
  const points = [
    {
      number: '01',
      title: 'Physical Showroom Stock',
      description:
        'Inspect genuine panel thicknesses, tactile surface reliefs, and authentic finishes in person at our Sheohar showroom before ordering.',
      icon: Layers,
    },
    {
      number: '02',
      title: 'Verified 12 Categories',
      description:
        'Complete catalogue of 23 verified products sourced directly from authorized manufacturers across 12 distinct surface portfolios.',
      icon: PackageCheck,
    },
    {
      number: '03',
      title: 'Proprietor Consultation',
      description:
        'Receive personalized material selection and installation guidance directly from Proprietor Rahul Kumar for your project space.',
      icon: UserCheck,
    },
    {
      number: '04',
      title: 'Architectural BOQ Estimates',
      description:
        'Transparent per-square-foot trade quotations with direct telephone and WhatsApp consultation for homeowners and contractors.',
      icon: Calculator,
    },
  ];

  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-24 bg-[#F7F4EE] relative border-t border-[#E8E1D5]"
      aria-labelledby="why-choose-us-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="THE RN DECORS STANDARD"
          title="Architectural Precision &"
          titleHighlight="Material Integrity"
          subtitle="Four core principles guiding our showroom service and architectural surface supply in Sheohar, Bihar."
        />

        {/* ── 4 Clean Information Points ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.number}
                className="bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 p-7 transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-sm font-mono text-[#C49A58] tracking-widest font-black">
                      {point.number}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E8E1D5] flex items-center justify-center shadow-2xs">
                      <Icon className="w-4 h-4 text-[#C49A58] stroke-[1.5]" />
                    </div>
                  </div>
                  <h3
                    className="font-serif text-lg font-semibold text-[#171310] leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {point.title}
                  </h3>
                  <p className="text-xs text-[#5C4E43] mt-3 font-sans leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
