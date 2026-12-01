import React, { useState } from 'react';
import { ArrowRight, Heart, Lock, Sparkles, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { LOCAL_IMAGES } from '../data/localImages';
import { ActiveTab, Product } from '../types';

interface VaultSalePageProps {
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedProductModal: (product: Product | null) => void;
  onOpenCart: () => void;
}

const VaultSale: React.FC<VaultSalePageProps> = ({
  setActiveTab,
  setSelectedProductModal,
  onOpenCart
}) => {
  const {
    products,
    favorites,
    toggleFavorite,
    addToCart,
    setPurchaseProduct,
    subscribeVip
  } = useShop();

  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);
  const [showJournalModal, setShowJournalModal] = useState(false);

  const heroProduct = products[0];
  const courtProduct = products[1] ?? products[0];
  const muleProduct = products[3] ?? products[0];

  return (
    <main className="w-full">
      {/* 1. HERO SECTION */}
      <section className="min-h-[85vh] pt-34 sm:pt-36 pb-20 bg-[#F9F8F6] flex items-center border-b border-[#111315]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ebedf7] border border-[#111315]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#111315]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#4A4E57]">
                PRIVATE VAULT DROP · ARCHIVAL RELEASE
              </span>
            </div>
            <h1 className="font-cabinet text-4xl sm:text-5xl lg:text-[64px] leading-[0.96] text-[#111315] tracking-tight font-extrabold">
              SEPATUku — <br />
              <span className="editorial-italic font-normal text-[#111315]">Elevate</span> Every Step.
            </h1>
            <p className="font-general text-[#4A4E57] max-w-lg text-sm sm:text-base leading-relaxed">
              Handcrafted in Porto &amp; Milan using full-grain European leathers, recycled Italian suedes, and biomorphic sole geometry. Experience the intersection of heritage cordwainery and modern movement.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setPurchaseProduct(heroProduct);
                  setActiveTab('purchase');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#111315] text-[#F9F8F6] px-9 py-4.5 rounded-full font-general uppercase text-[13px] font-semibold tracking-wider hover:scale-105 transition-all duration-300 shadow-md cursor-pointer accent-glow"
              >
                Explore Silhouette — €{heroProduct.price}
              </button>
              <span className="font-general uppercase text-[12px] font-semibold tracking-[0.1em] text-[#4A4E57]">
                {heroProduct.name} · 01 SERIES
              </span>
            </div>
          </div>

          <div className="md:col-span-5 relative">
            <div className="relative w-full aspect-square group flex items-center justify-center">
              <div className="absolute inset-0 bg-[#ebedf7]/60 rounded-full scale-90 blur-3xl opacity-60 group-hover:scale-100 transition-transform duration-1000" />
              <img
                src={LOCAL_IMAGES.runnerFloating}
                alt={heroProduct.name}
                decoding="async"
                className="w-full h-full object-cover rounded-3xl relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-500 border border-[#111315]/10"
              />
              <div className="absolute -bottom-6 -left-2 sm:-left-6 glass p-5 sm:p-6 rounded-2xl shadow-xl border border-[#111315]/10 z-20 max-w-[230px]">
                <p className="font-general uppercase text-[10px] font-semibold text-[#964400] mb-1 tracking-wider">
                  JOURNAL 04 · RUNNER 01
                </p>
                <p className="font-general text-xs sm:text-[13px] leading-snug text-[#111315] font-medium">
                  &ldquo;The most balanced luxury runner we have tested on cobblestone.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES: ASYMMETRIC BENTO GRID */}
      <section className="py-24 sm:py-32 bg-[#F9F8F6]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8">
          <div className="mb-12 sm:mb-16 flex flex-col sm:flex-row justify-between sm:items-end gap-6 border-b border-[#111315]/10 pb-8">
            <div>
              <h2 className="font-cabinet text-3xl sm:text-4xl text-[#111315] mb-2 font-bold">
                The Collection
              </h2>
              <p className="font-general text-[#4A4E57] text-sm sm:text-base">
                Three pillars of movement, curated for the modern wardrobe.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveTab('silhouettes');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="border border-[#111315]/20 px-8 py-3 rounded-full font-general uppercase text-[13px] font-semibold tracking-wider text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer w-fit"
            >
              View All Silhouettes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            {/* Runner (Wide - 8 cols) */}
            <div
              onClick={() => setSelectedProductModal(heroProduct)}
              className="md:col-span-8 group cursor-pointer overflow-hidden rounded-2xl h-[440px] sm:h-[560px] relative border border-[#111315]/10 shadow-sm"
            >
              <img
                src={LOCAL_IMAGES.runnerStudio}
                alt="The Runner 01 in Sand and Sage"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 sm:bottom-10 sm:left-10 text-white z-10">
                <h3 className="font-cabinet text-3xl sm:text-4xl mb-2 text-white font-bold">
                  The Runner
                </h3>
                <p className="font-general uppercase text-[11px] sm:text-[12px] font-semibold tracking-wider text-white/90">
                  Biomorphic Arch / €{heroProduct.price}
                </p>
              </div>
            </div>

            {/* Court Low (4 cols) */}
            <div
              onClick={() => setSelectedProductModal(courtProduct)}
              className="md:col-span-4 group cursor-pointer overflow-hidden rounded-2xl h-[440px] sm:h-[560px] relative border border-[#111315]/10 shadow-sm"
            >
              <img
                src={LOCAL_IMAGES.courtLowVatican}
                alt="Court Low Vatican White Calfskin"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-8 left-8 z-10 p-4 sm:p-5 glass rounded-xl border border-white/40 max-w-[85%]">
                <h3 className="font-cabinet text-2xl sm:text-3xl mb-1 text-[#111315] font-bold">
                  Court Low
                </h3>
                <p className="font-general uppercase text-[10px] sm:text-[11px] font-semibold text-[#4A4E57] tracking-wider">
                  Tuscan Calfskin / €{courtProduct.price}
                </p>
              </div>
            </div>

            {/* Minimalist Mule (4 cols) */}
            <div
              onClick={() => setSelectedProductModal(muleProduct)}
              className="md:col-span-4 group cursor-pointer overflow-hidden rounded-2xl h-[400px] sm:h-[480px] relative border border-[#111315]/10 shadow-sm"
            >
              <img
                src={LOCAL_IMAGES.atelierSuedeMule}
                alt="Atelier Suede Mule in Warm Sienna"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-8 left-8 z-10 p-4 sm:p-5 glass rounded-xl border border-white/40 max-w-[85%]">
                <h3 className="font-cabinet text-2xl sm:text-3xl mb-1 text-[#111315] font-bold">
                  Atelier Mule
                </h3>
                <p className="font-general uppercase text-[10px] sm:text-[11px] font-semibold text-[#4A4E57] tracking-wider">
                  Storm-Welted Suede / €{muleProduct.price}
                </p>
              </div>
            </div>

            {/* Editorial Quote & Hand-Stitching Detail (8 cols) */}
            <div className="md:col-span-8 overflow-hidden rounded-2xl bg-white h-auto sm:h-[480px] flex items-center p-8 sm:p-12 border border-[#111315]/10 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center w-full">
                <div>
                  <blockquote className="editorial-italic text-xl sm:text-2xl lg:text-[26px] leading-[1.35] mb-6 text-[#111315]">
                    &ldquo;A study in motion and materiality. We strip away the noise to find the essence of the step.&rdquo;
                  </blockquote>
                  <button
                    type="button"
                    onClick={() => setShowJournalModal(true)}
                    className="font-general uppercase text-[12px] font-semibold tracking-wider text-[#111315] border-b-2 border-[#111315] pb-1 hover:opacity-75 transition-opacity cursor-pointer inline-flex items-center gap-1"
                  >
                    Read Journal Issue #04 <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#111315]/10 shadow-xs">
                  <img
                    src={LOCAL_IMAGES.craftHandStitching}
                    alt="Master cordwainer hand-stitching leather upper in Porto workshop"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED GRID: THE VAULT CURATION */}
      <section className="py-24 sm:py-32 bg-[#F9F8F6] border-t border-[#111315]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8">
          <div className="flex items-center gap-4 mb-12 sm:mb-16">
            <span className="h-px flex-1 bg-[#111315]/10" />
            <h2 className="font-general uppercase text-xs font-bold tracking-[0.15em] text-[#4A4E57] px-4">
              THE VAULT CURATION
            </h2>
            <span className="h-px flex-1 bg-[#111315]/10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative cursor-pointer"
                onClick={() => setSelectedProductModal(product)}
              >
                <div className="aspect-[3/4] bg-white rounded-2xl mb-5 overflow-hidden relative border border-[#111315]/10 shadow-xs">
                  {product.originalPrice && (
                    <span className="absolute top-4 left-4 bg-[#964400] text-white font-general uppercase text-[10px] font-bold tracking-wider px-3 py-1 rounded-full z-10">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}% VAULT
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(product.id, e)}
                    aria-label={`Toggle favorite for ${product.name}`}
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#111315] hover:text-red-600 transition-colors shadow-xs z-10 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''
                      }`}
                    />
                  </button>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 glass sm:opacity-0 sm:group-hover:opacity-100 transition-opacity border-t border-[#111315]/10">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product, {
                          size: 42,
                          colorway: product.defaultColorway,
                          quantity: 1
                        });
                        onOpenCart();
                      }}
                      className="w-full bg-[#111315] text-white py-3 rounded-full font-general uppercase text-[11px] font-bold tracking-wider hover:bg-black transition-colors cursor-pointer"
                    >
                      QUICK ADD TO RESERVE
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="font-cabinet text-base font-bold text-[#111315]">
                      {product.name}
                    </h4>
                    <p className="font-general text-xs text-[#4A4E57]">{product.defaultColorway}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-general text-sm font-bold text-[#111315]">€{product.price}</p>
                    {product.originalPrice && (
                      <p className="font-general text-xs text-[#4A4E57] line-through">
                        €{product.originalPrice}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COLLECTOR VIP EARLY ACCESS SECTION */}
      <section className="py-24 container mx-auto px-6">
        <div className="glass-champagne border border-[#E8DCC4] rounded-3xl p-10 md:p-20 flex flex-col items-center text-center relative overflow-hidden shadow-sm">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#ffdbc9]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="w-12 h-12 rounded-full bg-[#964400]/10 text-[#964400] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#181c22]">
              Collector VIP Access
            </h2>
            <p className="text-base sm:text-lg text-[#414753] leading-relaxed font-medium">
              Skip the general queue. Secure your pair 60 minutes before the public release with SEPATUku Private Keys. Join the priority list for the next vault opening.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (subscribeVip(vipEmail)) {
                  setVipSubmitted(true);
                  setVipEmail('');
                  window.setTimeout(() => setVipSubmitted(false), 4000);
                }
              }}
              className="flex flex-col sm:flex-row gap-3 justify-center pt-2"
            >
              <input
                type="email"
                required
                value={vipEmail}
                onChange={(e) => setVipEmail(e.target.value)}
                placeholder="ENTER EMAIL ADDRESS"
                className="bg-white/80 border border-[#E8DCC4] rounded-full px-6 py-4 w-full sm:w-80 focus:outline-none focus:ring-1 focus:ring-[#964400] placeholder-[#414753]/60 uppercase text-[11px] tracking-[0.2em] font-bold text-[#181c22]"
              />
              <button
                type="submit"
                className="bg-[#181c22] text-white rounded-full px-10 py-4 font-bold uppercase text-xs tracking-widest hover:bg-[#964400] transition-colors cursor-pointer shrink-0"
              >
                {vipSubmitted ? 'Key Granted!' : 'Get Key Access'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL QUOTE / THE PHILOSOPHY SECTION */}
      <section className="py-28 sm:py-32 bg-[#f7f3f2] border-y border-[#c1c6d5]/30">
        <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-16 md:gap-20">
          <div className="relative max-w-md mx-auto w-full">
            <div className="aspect-square bg-[#ddd9d8] rotate-3 absolute inset-0 rounded-2xl shadow-xs" />
            <img
              src={LOCAL_IMAGES.craftPortoWorkshop}
              alt="Master cordwainers inside the Porto workshop"
              loading="lazy"
              decoding="async"
              className="aspect-square object-cover relative -rotate-3 hover:rotate-0 transition-transform duration-700 w-full rounded-2xl shadow-lg"
            />
          </div>
          <div className="space-y-8">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#964400] block">
              The Philosophy
            </span>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif-italic italic text-[#181c22] leading-[1.25]">
              &ldquo;We don&apos;t just drop silhouettes; we release moments in time. Each pair represents a dialogue between Porto&apos;s bench-made craft and Milan&apos;s quiet restraint.&rdquo;
            </blockquote>
            <p className="text-[#414753] font-bold uppercase text-[10px] tracking-widest border-b border-[#414753]/20 pb-4 inline-block">
              — ALESSANDRO ROSSI, HEAD OF DESIGN
            </p>
          </div>
        </div>
      </section>

      {/* EDITORIAL JOURNAL MODAL (replaces native browser alert) */}
      {showJournalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowJournalModal(false)}
        >
          <div
            className="bg-[#F9F8F6] rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 border border-[#E8DCC4] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowJournalModal(false)}
              aria-label="Close journal modal"
              className="absolute top-6 right-6 p-2 rounded-full bg-white border border-[#111315]/10 hover:bg-[#e5e2e1] cursor-pointer"
            >
              <X className="w-4 h-4 text-[#111315]" />
            </button>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#964400] block">
              SEPATUku JOURNAL · ISSUE #04
            </span>
            <h3 className="font-cabinet text-2xl sm:text-3xl font-bold text-[#111315]">
              Architecture of the Step: From Porto Bench to Cobblestone
            </h3>
            <p className="font-dmsans text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
              Every SEPATUku silhouette begins on hand-turned hornbeam lasts in northern Portugal. By pairing Alentejo granulated cork cavities with recycled Tuscan suedes and Normandy box calfskin, each pair conforms naturally to its wearer&apos;s gait within 14 days of wear.
            </p>
            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowJournalModal(false);
                  setActiveTab('craftsmanship');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer"
              >
                Explore Porto Craftsmanship
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default VaultSale;
