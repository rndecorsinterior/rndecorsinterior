import { useState } from 'react';
import { Droplets, Check, Layers } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { MATERIALS } from '../data/materials';

export const MaterialShowcase: React.FC = () => {
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(MATERIALS[0].id);

  const activeMaterial = MATERIALS.find((m) => m.id === selectedMaterialId) || MATERIALS[0];

  return (
    <section id="materials" className="py-24 bg-[#120D0A] relative border-t border-[#C9973E]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="SURFACE TEXTURES & COMPOSITES"
          title="Materials That Elevate"
          titleHighlight="Your Space"
          subtitle="Explore the tactile richness and technical resilience of our architectural surfaces. Each composite is precision-selected for maximum aesthetic and durability."
        />

        {/* Horizontal Material Selector Bar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-[#2B1A12] mb-10">
          {MATERIALS.map((mat) => (
            <button
              key={mat.id}
              type="button"
              onClick={() => setSelectedMaterialId(mat.id)}
              className={`shrink-0 flex items-center gap-3 p-2.5 sm:px-4 sm:py-3 border transition-all duration-200 cursor-pointer ${
                selectedMaterialId === mat.id
                  ? 'bg-[#2B1A12] border-[#E6C77A] text-[#E6C77A] shadow-lg'
                  : 'bg-[#17110D] border-[#C9973E]/30 text-[#F5F0E6]/70 hover:border-[#C9973E] hover:text-[#F5F0E6]'
              }`}
            >
              <div className="w-8 h-8 rounded-none overflow-hidden border border-[#C9973E]/40 shrink-0">
                <img
                  src={mat.textureImage}
                  alt={mat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <span className="block text-xs font-serif font-bold tracking-wide text-[#F5F0E6]">
                  {mat.name.split('(')[0].trim()}
                </span>
                <span className="block text-[10px] text-[#C9973E]/80 truncate max-w-[140px]">
                  {mat.catalogRef || mat.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Feature Stage for Active Material */}
        <div className="bg-[#17110D] border border-[#C9973E]/40 p-6 sm:p-10 shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Texture Close-Up */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-square max-w-md mx-auto overflow-hidden border border-[#C9973E]/50 shadow-2xl">
                <img
                  src={activeMaterial.textureImage}
                  alt={activeMaterial.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#E6C77A] bg-[#17110D]/90 p-3 border border-[#C9973E]/40">
                  <span className="uppercase tracking-widest font-mono text-[10px]">
                    Macro Texture Sample
                  </span>
                  {activeMaterial.waterproof && (
                    <span className="flex items-center gap-1 text-[11px] text-cyan-400">
                      <Droplets className="w-3.5 h-3.5" />
                      Waterproof
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Technical Characteristics & Use Cases */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2B1A12] border border-[#C9973E]/30 text-xs text-[#E6C77A] uppercase tracking-wider mb-2">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Composite Specification</span>
                </div>
                <h3 className="font-serif text-3xl text-[#F5F0E6] font-medium">
                  {activeMaterial.name}
                </h3>
                <p className="text-sm text-[#C9973E] font-sans mt-1">
                  {activeMaterial.subtitle}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#C9973E] font-medium mb-3">
                  Material Traits:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeMaterial.keyFeatures.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 p-2.5 bg-[#221813] border border-white/5 text-xs text-[#F5F0E6]/90"
                    >
                      <Check className="w-3.5 h-3.5 text-[#C9973E] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For & Durability */}
              <div className="space-y-3 pt-2 border-t border-[#2B1A12]">
                <div className="text-xs">
                  <span className="uppercase tracking-wider text-[#C9973E] font-semibold block mb-0.5">
                    Ideal Architectural Applications:
                  </span>
                  <span className="text-[#F5F0E6]/80 text-sm">
                    {activeMaterial.idealFor}
                  </span>
                </div>

                <div className="text-xs">
                  <span className="uppercase tracking-wider text-[#C9973E] font-semibold block mb-0.5">
                    Durability Performance:
                  </span>
                  <span className="text-[#F5F0E6]/80 text-sm">
                    {activeMaterial.durability}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
