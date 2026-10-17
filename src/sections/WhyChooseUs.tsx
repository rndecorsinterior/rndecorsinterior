import React from 'react';
import {
  Award,
  Sparkles,
  Layers,
  Shield,
  Compass,
  UserCheck,
  Wrench,
  Tag,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      title: "Premium Quality",
      description: "Tested decorative panels and sheets that retain their color, luster, and structural rigidity for years.",
      icon: Award,
    },
    {
      title: "Modern Designs",
      description: "Contemporary architectural trends including fluted profiles, charcoal slats, and high-sheen marble slabs.",
      icon: Sparkles,
    },
    {
      title: "Wide Product Range",
      description: "From PVC, WPC, and charcoal louvers to PU rock and resilient flooring, find every material under one roof.",
      icon: Layers,
    },
    {
      title: "Durable Materials",
      description: "Formulated to withstand moisture, termites, household scuffs, and regional climate variations.",
      icon: Shield,
    },
    {
      title: "Interior & Exterior Solutions",
      description: "Versatile systems engineered for both cozy indoor luxury walls and UV-resistant outdoor building facades.",
      icon: Compass,
    },
    {
      title: "Professional Guidance",
      description: "Personalized recommendations from proprietor Rahul Kumar to select the ideal paneling for your requirements.",
      icon: UserCheck,
    },
    {
      title: "Easy Installation",
      description: "Concealed tongue-and-groove joints and interlocking profiles engineered for clean, rapid installation.",
      icon: Wrench,
    },
    {
      title: "Competitive Pricing",
      description: "Direct showroom rates ensuring optimal value for homeowners, interior designers, and contractors.",
      icon: Tag,
    },
  ];

  return (
    <section className="py-24 bg-[#120D0A] relative border-t border-[#C9973E]/20 overflow-hidden">
      {/* Subtle background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9973E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="OUR ADVANTAGE"
          title="Why Choose"
          titleHighlight="RN DECORS?"
          subtitle="Delivering excellence in interior and exterior architectural materials with unwavering focus on quality, design innovation, and customer satisfaction."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative p-6 bg-[#17110D] border border-[#C9973E]/30 hover:border-[#E6C77A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
              >
                {/* Decorative subtle numbering */}
                <div className="absolute top-4 right-4 text-xs font-mono text-[#C9973E]/40 group-hover:text-[#E6C77A] transition-colors">
                  0{idx + 1}
                </div>

                {/* Elegant Gold Line Icon */}
                <div className="w-12 h-12 bg-[#2B1A12]/80 border border-[#C9973E]/50 flex items-center justify-center text-[#E6C77A] group-hover:border-[#E6C77A] group-hover:bg-[#C9973E]/20 transition-all duration-300 mb-5">
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>

                <h3 className="font-serif text-lg font-semibold text-[#F5F0E6] group-hover:text-[#E6C77A] transition-colors mb-2">
                  {feature.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#F5F0E6]/70 leading-relaxed font-sans">
                  {feature.description}
                </p>

                {/* Bottom line accent */}
                <div className="mt-5 w-8 h-0.5 bg-[#C9973E]/40 group-hover:w-full group-hover:bg-[#C9973E] transition-all duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
