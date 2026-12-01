import React, { useState } from 'react';
import { ArrowRight, Compass, RotateCcw } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { LOCAL_IMAGES } from '../data/localImages';
import { SILHOUETTE_SHOWCASES, silhouetteCategories } from '../data/products';
import { ActiveTab } from '../types';
import { filterSilhouetteShowcases } from '../utils/catalog';

interface SilhouettesPageProps {
  setActiveTab: (tab: ActiveTab) => void;
}

const Silhouettes: React.FC<SilhouettesPageProps> = ({ setActiveTab }) => {
  const { products, setPurchaseProduct, searchQuery, setSearchQuery } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Silhouettes');

  const visibleShowcases = filterSilhouetteShowcases(
    SILHOUETTE_SHOWCASES,
    selectedCategory,
    searchQuery
  );

  return (
    <main className="pt-32 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-16">
      {/* Header Title & Category Filter Pills */}
      <section className="space-y-6">
        <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#111315] tracking-tight uppercase leading-none">
          ARCHITECTURAL SILHOUETTES
        </h1>
        <p className="editorial-italic font-normal text-lg sm:text-xl text-[#57605e] max-w-2xl leading-relaxed">
          A study in motion, sole geometry, and European material anatomy.
        </p>

        <div
          role="tablist"
          aria-label="Filter silhouettes by category"
          className="flex items-center gap-2.5 overflow-x-auto pt-2 pb-1 scrollbar-none"
        >
          {silhouetteCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold font-hanken transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#111315] text-white shadow-xs'
                    : 'bg-white hover:bg-gray-100 text-[#444845] border border-[#e5e2e1]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Silhouette Showcase Cards or Styled Empty State */}
      {visibleShowcases.length === 0 ? (
        <section className="bg-white rounded-3xl border border-[#E8DCC4] p-10 sm:p-16 text-center space-y-5 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#F9F8F6] border border-[#E8DCC4] text-[#964400] flex items-center justify-center mx-auto">
            <Compass className="w-5 h-5" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#964400] block">
              ARCHIVAL ALLOCATION STATUS
            </span>
            <h2 className="font-bold text-2xl text-[#111315]">
              No Active Vault Pairs in &ldquo;{selectedCategory}&rdquo;
            </h2>
            <p className="font-dmsans text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
              Our bench-made {selectedCategory} editions are currently sold out in the live Vault window. Reset the filter to browse available Season 04 silhouettes or inspect historical specs in the Permanent Archive.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Silhouettes');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Show All Silhouettes</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('archive');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#111315]/20 text-[#111315] text-xs font-bold uppercase tracking-wider hover:border-[#111315] transition-colors cursor-pointer"
            >
              <span>Inspect Permanent Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      ) : (
        <div className="space-y-12">
          {visibleShowcases.map((showcase) => {
            const targetProduct =
              products.find((p) => p.id === showcase.productId) ?? products[0];

            return (
              <section
                key={showcase.id}
                className="bg-white rounded-3xl border border-[#e5e2e1] p-6 sm:p-10 lg:p-12 shadow-xs overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      showcase.reversed ? 'order-1 lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#964400] block mb-1">
                        {showcase.seriesLabel} · {showcase.silhouetteCategory}
                      </span>
                      <h2 className="font-bold text-3xl sm:text-4xl text-[#111315] tracking-tight">
                        {showcase.title}
                      </h2>
                    </div>

                    <div className="divide-y divide-[#e5e2e1] text-xs font-dmsans">
                      <div className="py-3 flex justify-between items-center">
                        <span className="text-[#747875]">Material</span>
                        <span className="font-semibold text-[#111315]">{showcase.material}</span>
                      </div>
                      <div className="py-3 flex justify-between items-center">
                        <span className="text-[#747875]">Weight</span>
                        <span className="font-semibold text-[#111315]">{showcase.weight}</span>
                      </div>
                      <div className="py-3 flex justify-between items-center">
                        <span className="text-[#747875]">Core Tech</span>
                        <span className="font-semibold text-[#111315]">{showcase.coreTech}</span>
                      </div>
                      <div className="py-3 flex justify-between items-center">
                        <span className="text-[#747875]">Vault Allocation</span>
                        <span className="font-bold text-[#111315]">€{targetProduct.price}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      {showcase.swatches.map((swatch) => (
                        <span
                          key={swatch.label}
                          title={swatch.label}
                          className={`w-5 h-5 rounded-full border-2 border-white shadow-xs ${swatch.className}`}
                        />
                      ))}
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPurchaseProduct(targetProduct);
                          setActiveTab('purchase');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 text-xs font-bold font-hanken uppercase tracking-wider text-[#111315] hover:text-[#005ab4] transition-colors cursor-pointer group"
                      >
                        <span>Explore Silhouette — €{targetProduct.price}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-[#f1edec] relative ${
                      showcase.reversed ? 'order-2 lg:order-1' : ''
                    }`}
                  >
                    <img
                      src={showcase.image}
                      alt={showcase.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Craftsmanship & Anatomy Collage (2-Column Grid) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-[#e5e2e1] overflow-hidden p-6 sm:p-8 flex flex-col justify-between shadow-xs">
          <div className="bg-[#f1edec] rounded-2xl aspect-[4/3] w-full overflow-hidden mb-6 relative">
            <img
              src={LOCAL_IMAGES.runnerMacro}
              alt="Macro detail of SEPATUku Runner 01 recycled suede and speckled midsole"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
              Anatomy 01
            </span>
            <h3 className="font-bold text-xl text-[#111315]">Biomorphic Midsole &amp; Knit</h3>
            <p className="font-dmsans text-xs sm:text-sm text-[#444845] leading-relaxed">
              Engineered for high-traction city commutes. Our dual-density speckled midsole mimics natural foot flexion while pairing breathable organic knit with Tuscan suede overlays.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#e5e2e1] overflow-hidden p-6 sm:p-8 flex flex-col justify-between shadow-xs">
          <div className="bg-[#f1edec] rounded-2xl aspect-[4/3] w-full overflow-hidden mb-6 relative">
            <img
              src={LOCAL_IMAGES.craftHandStitching}
              alt="Porto master cordwainer hand-stitching leather seams"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
              Anatomy 02
            </span>
            <h3 className="font-bold text-xl text-[#111315]">Hand-Stitched Structural Seams</h3>
            <p className="font-dmsans text-xs sm:text-sm text-[#444845] leading-relaxed">
              Every silhouette is reinforced with double-stitched waxed thread at high-stress points, crafted in our Porto atelier by master cordwainers.
            </p>
          </div>
        </div>
      </section>

      {/* Atelier Philosophy Quote Banner */}
      <section className="bg-[#f7f3f2] rounded-3xl p-10 sm:p-16 text-center space-y-6 border border-[#e5e2e1]">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#747875] block">
          THE ATELIER PHILOSOPHY
        </span>
        <blockquote className="editorial-italic font-normal text-2xl sm:text-3xl md:text-4xl text-[#111315] max-w-3xl mx-auto leading-snug">
          &ldquo;We don&apos;t design footwear; we architect motion. Every millimeter is a calculated response to the human gait.&rdquo;
        </blockquote>
        <div className="pt-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#444845]">
            LUCAS V. — HEAD OF LAST ARCHITECTURE, PORTO
          </span>
        </div>
      </section>
    </main>
  );
};

export default Silhouettes;
