import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SilhouettesProps } from '../types';
import { silhouetteCategories } from '../data/products';
import { LOCAL_IMAGES } from '../data/localImages';

const Silhouettes: React.FC<SilhouettesProps> = ({
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  setPurchaseProduct,
  VAULT_PRODUCTS
}) => {
  return (
    <main className="pt-32 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-16">
      {/* Header Title Section */}
      <section className="space-y-6">
        <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1c1b1b] tracking-tight uppercase leading-none">
          ARCHITECTURAL SILHOUETTES
        </h1>
        <p className="editorial-italic font-normal text-lg sm:text-xl text-[#57605e] max-w-2xl leading-relaxed">
          A study in motion, sole geometry, and European material anatomy.
        </p>
        <div className="flex items-center gap-3 overflow-x-auto pt-2 pb-1 scrollbar-none">
          {silhouetteCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold font-hanken transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#1c1b1b] text-white shadow-xs'
                  : 'bg-white hover:bg-gray-100 text-[#444845] border border-[#e5e2e1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Showcase Card 1: SERIES 01 - The Runner 01 */}
      <section className="bg-white rounded-3xl border border-[#e5e2e1] p-6 sm:p-10 lg:p-12 shadow-xs overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#747875] block mb-1">
                SERIES 01
              </span>
              <h2 className="font-bold text-3xl sm:text-4xl text-[#1c1b1b] tracking-tight">
                The Runner 01
              </h2>
            </div>
            <div className="divide-y divide-[#e5e2e1] text-xs font-dmsans">
              <div className="py-3 flex justify-between items-center">
                <span className="text-[#747875]">Material</span>
                <span className="font-semibold text-[#1c1b1b]">Recycled Italian Suede</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-[#747875]">Weight</span>
                <span className="font-semibold text-[#1c1b1b]">280g</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-[#747875]">Core Tech</span>
                <span className="font-semibold text-[#1c1b1b]">Biomorphic Arch Support</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <span className="w-5 h-5 rounded-full bg-[#8fa88a] border-2 border-white shadow-xs cursor-pointer" title="Sage Green" />
              <span className="w-5 h-5 rounded-full bg-[#e8e6e1] border-2 border-white shadow-xs cursor-pointer" title="Off White" />
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  setPurchaseProduct(VAULT_PRODUCTS[0]);
                  setActiveTab('purchase');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-xs font-bold font-hanken uppercase tracking-wider text-[#1c1b1b] hover:text-[#005ab4] transition-colors cursor-pointer group"
              >
                <span>Explore Silhouette Line</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-7 aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[#f1edec] relative">
            <img
              src={LOCAL_IMAGES.sepatuAirone}
              alt="The Runner 01 Floating Shoe"
              className="w-full h-full object-cover drop-shadow-2xl hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* Featured Showcase Card 2: SERIES 02 - The Court Low */}
      <section className="bg-white rounded-3xl border border-[#e5e2e1] p-6 sm:p-10 lg:p-12 shadow-xs overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[#f7f3f2] relative order-2 lg:order-1">
            <img
              src={LOCAL_IMAGES.sepatu1}
              alt="The Court Low Leather Sneaker"
              className="w-full h-full object-cover drop-shadow-2xl hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#747875] block mb-1">
                SERIES 02
              </span>
              <h2 className="font-bold text-3xl sm:text-4xl text-[#1c1b1b] tracking-tight">
                The Court Low
              </h2>
            </div>
            <div className="divide-y divide-[#e5e2e1] text-xs font-dmsans">
              <div className="py-3 flex justify-between items-center">
                <span className="text-[#747875]">Material</span>
                <span className="font-semibold text-[#1c1b1b]">Full-Grain Italian Calfskin</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-[#747875]">Weight</span>
                <span className="font-semibold text-[#1c1b1b]">310g</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-[#747875]">Core Tech</span>
                <span className="font-semibold text-[#1c1b1b]">Flat-Bed Comfort Sole</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <span className="w-5 h-5 rounded-full bg-[#fdfdfd] border-2 border-gray-300 shadow-xs cursor-pointer" title="Minimal White" />
              <span className="w-5 h-5 rounded-full bg-[#e0e5ff] border-2 border-white shadow-xs cursor-pointer" title="Soft Periwinkle" />
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  setPurchaseProduct(VAULT_PRODUCTS[0]);
                  setActiveTab('purchase');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-xs font-bold font-hanken uppercase tracking-wider text-[#1c1b1b] hover:text-[#005ab4] transition-colors cursor-pointer group"
              >
                <span>Explore Silhouette Line</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship & Anatomy Collage (2-Column Grid) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-[#e5e2e1] overflow-hidden p-6 sm:p-8 flex flex-col justify-between shadow-xs">
          <div className="bg-[#f1edec] rounded-2xl aspect-[3/4] w-full overflow-hidden mb-6 relative">
            <img
              src={LOCAL_IMAGES.screen10}
              alt="High-Traction Biomorphic Sole"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
              Anatomy 01
            </span>
            <h3 className="font-bold text-xl text-[#1c1b1b]">Biomorphic Tread Pattern</h3>
            <p className="font-dmsans text-xs sm:text-sm text-[#444845] leading-relaxed">
              Engineered for high-traction city commutes. The biomorphic tread pattern mimics natural foot flexion while providing 40% more durability than standard rubbers.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#e5e2e1] overflow-hidden p-6 sm:p-8 flex flex-col justify-between shadow-xs">
          <div className="bg-[#f1edec] rounded-2xl aspect-[3/4] w-full overflow-hidden mb-6 relative">
            <img
              src={LOCAL_IMAGES.boxShoes}
              alt="Porto Shoemaker Hand-Stitching Leather"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
              Anatomy 02
            </span>
            <h3 className="font-bold text-xl text-[#1c1b1b]">Hand-Stitched Structural Seams</h3>
            <p className="font-dmsans text-xs sm:text-sm text-[#444845] leading-relaxed">
              Every silhouette is reinforced with double-stitched bonded nylon thread at high-stress points. Crafted in our Porto atelier by second-generation master cobblers.
            </p>
          </div>
        </div>
      </section>

      {/* Atelier Philosophy Quote Banner */}
      <section className="bg-[#f7f3f2] rounded-3xl p-10 sm:p-16 text-center space-y-6 border border-[#e5e2e1]">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#747875] block">
          THE ATELIER PHILOSOPHY
        </span>
        <blockquote className="editorial-italic font-normal text-2xl sm:text-3xl md:text-4xl text-[#1c1b1b] max-w-3xl mx-auto leading-snug">
          "We don't design footwear; we architect motion. Every millimeter is a calculated response to the human gait."
        </blockquote>
        <div className="pt-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#444845]">
            LUCAS V. — HEAD OF DESIGN, PORTO
          </span>
        </div>
      </section>
    </main>
  );
};

export default Silhouettes;
