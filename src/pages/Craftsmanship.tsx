import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { CraftsmanshipProps } from '../types';
import { LOCAL_IMAGES } from '../data/localImages';

const Craftsmanship: React.FC<CraftsmanshipProps> = ({
  setActiveTab,
  selectedAnatomyTab,
  setSelectedAnatomyTab
}) => {
  return (
    <main className="pt-32 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-20">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f1edec] border border-[#e5e2e1]">
            <Sparkles className="w-3.5 h-3.5 text-[#1c1b1b]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#444845]">
              PORTO ATELIER · EST. 1984
            </span>
          </div>
          <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1c1b1b] tracking-tight leading-[1.08]">
            Craftsmanship — <br />
            <span className="editorial-italic font-normal text-3xl sm:text-4xl lg:text-5xl text-[#57605e]">
              Hand-Stitched in Porto.
            </span>
          </h1>
          <p className="font-dmsans text-sm sm:text-base text-[#444845] max-w-lg leading-relaxed">
            Inside our Porto workshop, master cordwainers combine centuries-old Goodyear welt construction with European material anatomy to craft architectural footwear that lasts a lifetime.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-[#e5e2e1]">
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">140+</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">Hand Steps</span>
            </div>
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">72 hrs</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">Per Single Pair</span>
            </div>
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">100%</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">European Origin</span>
            </div>
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">Lifetime</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">Welt Resoling</span>
            </div>
          </div>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setActiveTab('vault')}
              className="px-8 py-4 rounded-full bg-[#1c1b1b] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center gap-3 shadow-md"
            >
              <span>Explore Vault Silhouettes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => alert("Bespoke Atelier Consultation request logged.")}
              className="px-8 py-4 rounded-full bg-white text-[#1c1b1b] border border-[#e5e2e1] text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Book Fitting Scan
            </button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-6 sm:p-8 shadow-sm relative group overflow-hidden">
            <div className="bg-[#f7f3f2] rounded-2xl aspect-4/3 overflow-hidden relative flex items-center justify-center">
              <img
                src={LOCAL_IMAGES.bgKerajinan1}
                alt="Porto Shoemaker Stitching Shoe in Workshop"
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-[#1c1b1b] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-xs">
                HAND STITCHING · PORTO WORKSHOP
              </span>
            </div>
            <div className="mt-6 p-4 rounded-2xl bg-[#f1edec] border border-[#e5e2e1] flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#1c1b1b] text-white flex items-center justify-center font-serif text-sm font-bold shrink-0 mt-0.5">
                "
              </div>
              <div>
                <p className="editorial-italic text-xs text-[#1c1b1b] font-medium leading-relaxed">
                  "Every seam is drawn by hand with heavy waxed thread and a hand-forged steel awl. This creates an airtight seal that no machine can replicate."
                </p>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875] mt-1.5 block">
                  Manuel Silva · Master Cordwainer
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 PILLARS OF CRAFTSMANSHIP GRID */}
      <section className="space-y-10 pt-6">
        <div className="border-b border-[#e5e2e1] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#747875] block mb-1">
              OUR METHODOLOGY
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl text-[#1c1b1b] tracking-tight">
              The Four Pillars of Construction
            </h2>
          </div>
          <span className="text-xs text-[#747875] font-dmsans max-w-xs text-right hidden sm:block">
            Engineered for maximum structural integrity, weather resistance, and natural foot articulation.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pillar 01 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#005ab4]">PILLAR 01</span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">Normandy &amp; Tuscany</span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">French Calfskin &amp; Hand Cutting</h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                We select full-grain 1.8mm box calfskin and unlined European suede. Each skin is inspected manually by master cutters for fiber density, grain direction, and organic elasticity before blade cutting.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img src={LOCAL_IMAGES.bgKerajinan2} alt="Hand cutting calfskin leather" className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>

          {/* Pillar 02 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#005ab4]">PILLAR 02</span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">360° Goodyear Stitch</span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">Goodyear Welt Construction</h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                A thick leather ribbon is sewn through upper, insole, and canvas rib. This centuries-old technique guarantees complete water resistance and allows the shoe to be resoled repeatedly over decades.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img src={LOCAL_IMAGES.bgKerajinan3} alt="Goodyear Welt Stitching Detail" className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>

          {/* Pillar 03 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#005ab4]">PILLAR 03</span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">Portuguese Oak Cork</span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">Biomorphic Cork Midsole</h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                The cavity between welt and sole is packed with natural granulated Portuguese cork paste. As you wear the shoe, body heat and weight mold the cork into a custom anatomical orthotic bed.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img src={LOCAL_IMAGES.bgKerajinan4} alt="Natural Cork Midsole Insole Layer" className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>

          {/* Pillar 04 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#005ab4]">PILLAR 04</span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">Beeswax &amp; Organic Dye</span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">Hand-Burnished Patina &amp; Waxing</h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                Finished with 12 layers of hand-rubbed organic waxes, natural oils, and heated brass irons. This creates a deep, luminescent surface gloss that matures with rich character over time.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img src={LOCAL_IMAGES.bgKerajinan5} alt="Hand Burnished Leather Polishing" className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ANATOMY EXPLORER */}
      <section className="bg-[#1c1b1b] text-white rounded-3xl p-8 sm:p-12 space-y-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200 block mb-2">
              EXPLORE THE ANATOMY
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Material &amp; Structural Anatomy
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'calfskin' as const, label: 'French Calfskin' },
              { id: 'cork' as const, label: 'Portuguese Cork' },
              { id: 'welt' as const, label: 'Goodyear Welt' },
              { id: 'sole' as const, label: 'Micro-Cellular Sole' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedAnatomyTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedAnatomyTab === tab.id
                    ? 'bg-white text-[#1c1b1b]'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
          <div className="lg:col-span-6 space-y-6">
            {selectedAnatomyTab === 'calfskin' && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-200">Upper Leather</span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">1.8mm French Box Calfskin</h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  Sourced from historic tanneries along the Seine. Tanned using natural vegetable tannins to maintain maximum breathability, rich tensile elasticity, and rich natural patina development.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div><span className="text-gray-400 block mb-0.5">Origin Region</span><span className="font-bold text-white">Normandy, France</span></div>
                  <div><span className="text-gray-400 block mb-0.5">Thickness</span><span className="font-bold text-white">1.8mm Full-Grain</span></div>
                </div>
              </>
            )}
            {selectedAnatomyTab === 'cork' && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-200">Footbed Core</span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">Granulated Portuguese Oak Cork</h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  Harvested sustainably from ancient cork oak forests in Alentejo. Fills the central cavity to absorb moisture, dissipate foot heat, and conform precisely to individual arch geometry.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div><span className="text-gray-400 block mb-0.5">Origin Region</span><span className="font-bold text-white">Alentejo, Portugal</span></div>
                  <div><span className="text-gray-400 block mb-0.5">Ergonomic Adaptability</span><span className="font-bold text-white">Custom Foot Footprint</span></div>
                </div>
              </>
            )}
            {selectedAnatomyTab === 'welt' && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-200">Structural Perimeter</span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">360° Double-Stitched Leather Welt</h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  A continuous strip of vegetable-tanned shoulder leather sewn around the entire base. Enables infinite sole replacement without compromising upper leather structure or shape.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div><span className="text-gray-400 block mb-0.5">Stitch Density</span><span className="font-bold text-white">8 Stitches Per Inch</span></div>
                  <div><span className="text-gray-400 block mb-0.5">Resolability</span><span className="font-bold text-white">Lifetime Guaranteed</span></div>
                </div>
              </>
            )}
            {selectedAnatomyTab === 'sole' && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-200">Outsole Unit</span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">Micro-Cellular Rubber Lug Sole</h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  Custom compound rubber developed in Milan. Features biomorphic grip channels for traction on cobblestone and urban asphalt while maintaining a feather-light weight profile.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div><span className="text-gray-400 block mb-0.5">Developer</span><span className="font-bold text-white">Milan Sole Lab</span></div>
                  <div><span className="text-gray-400 block mb-0.5">Shock Absorption</span><span className="font-bold text-white">45% Impact Dampening</span></div>
                </div>
              </>
            )}
          </div>
          <div className="lg:col-span-6 bg-[#2a2a2a] rounded-2xl p-6 aspect-4/3 flex items-center justify-center overflow-hidden">
            <img
              src={
                selectedAnatomyTab === 'calfskin'
                  ? LOCAL_IMAGES.bgKerajinan2
                  : selectedAnatomyTab === 'cork'
                  ? LOCAL_IMAGES.bgKerajinan4
                  : selectedAnatomyTab === 'welt'
                  ? LOCAL_IMAGES.bgKerajinan3
                  : LOCAL_IMAGES.bgKerajinan1
              }
              alt="Anatomy Material Close-Up"
              className="w-full h-full object-cover rounded-xl transition-all duration-500"
            />
          </div>
        </div>
      </section>

      {/* PORTO WORKSHOP GALLERY */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#747875]">VISUAL ARCHIVE</span>
          <h2 className="font-extrabold text-3xl sm:text-4xl text-[#1c1b1b] tracking-tight">Inside the Porto Workshop</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="aspect-4/3 rounded-3xl overflow-hidden bg-[#f7f3f2] border border-[#e5e2e1]">
            <img src={LOCAL_IMAGES.bgKerajinan1} alt="Master shoemaker hand stitching" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="aspect-4/3 rounded-3xl overflow-hidden bg-[#f7f3f2] border border-[#e5e2e1]">
            <img src={LOCAL_IMAGES.bgKerajinan3} alt="Carved beechwood shoe lasts" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="aspect-4/3 rounded-3xl overflow-hidden bg-[#f7f3f2] border border-[#e5e2e1]">
            <img src={LOCAL_IMAGES.bgKerajinan4} alt="Organic leather dye and wax bench" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-[#f7f3f2] rounded-3xl p-10 sm:p-16 text-center space-y-6 border border-[#e5e2e1]">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#747875] block">EXPERIENCE THE QUALITY</span>
        <h2 className="font-extrabold text-3xl sm:text-4xl text-[#1c1b1b] max-w-2xl mx-auto tracking-tight">Wear the Art of Porto Cordwainery</h2>
        <p className="font-dmsans text-xs sm:text-sm text-[#444845] max-w-lg mx-auto leading-relaxed">
          Explore our limited Archival Vault releases crafted using these exact techniques, or book a bespoke fitting.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <button onClick={() => setActiveTab('vault')} className="px-8 py-4 rounded-full bg-[#1c1b1b] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer shadow-md">
            Explore Vault Sale
          </button>
          <button onClick={() => alert("Porto Atelier appointment calendar opened.")} className="px-8 py-4 rounded-full bg-white text-[#1c1b1b] border border-[#e5e2e1] text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors cursor-pointer">
            Schedule Atelier Visit
          </button>
        </div>
      </section>
    </main>
  );
};

export default Craftsmanship;
