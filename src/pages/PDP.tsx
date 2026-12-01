import React, { useEffect, useState } from 'react';
import { ArrowRight, Heart, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { BRAND_FOUNDED_YEAR, pdpSizes } from '../data/products';
import { AccordionTab, ActiveTab, CartItem } from '../types';
import { VAULT_DISCOUNT_RATE } from '../utils/catalog';

interface PDPPageProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenCart: () => void;
  onInstantReserve: (item: CartItem, paymentMethod?: string) => void;
}

export default function PDP({ setActiveTab, onOpenCart, onInstantReserve }: PDPPageProps) {
  const { purchaseProduct, favorites, toggleFavorite, addToCart } = useShop();

  const [activeAngleIndex, setActiveAngleIndex] = useState<number>(0);
  const [activeAccordion, setActiveAccordion] = useState<AccordionTab>('materials');
  const [selectedColorway, setSelectedColorway] = useState<string>(
    purchaseProduct.defaultColorway
  );
  const [selectedSize, setSelectedSize] = useState<number>(42);

  useEffect(() => {
    setActiveAngleIndex(0);
    setSelectedColorway(purchaseProduct.defaultColorway);
  }, [purchaseProduct]);

  const gallery = purchaseProduct.gallery;
  const activeSlide = gallery[activeAngleIndex] ?? gallery[0];
  const memberNetPrice = Math.max(
    0,
    purchaseProduct.price - Math.round(purchaseProduct.price * VAULT_DISCOUNT_RATE)
  );

  const buildCurrentCartItem = (): CartItem => ({
    product: purchaseProduct,
    size: selectedSize,
    colorway: selectedColorway,
    quantity: 1
  });

  return (
    <main className="w-full bg-[#F9F8F6] min-h-screen text-[#111315]">
      <section className="pt-32 pb-20 px-4 sm:px-8 max-w-[1400px] mx-auto">
        {/* Breadcrumb & Edition Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-[#111315]/10">
          <div className="flex items-center flex-wrap gap-2 sm:gap-3 text-xs font-bold uppercase tracking-widest text-[#4A4E57]">
            <button
              type="button"
              onClick={() => setActiveTab('vault')}
              className="hover:text-[#005ab4] transition-colors cursor-pointer"
            >
              Vault Drop
            </button>
            <span>/</span>
            <span className="text-[#111315] font-extrabold">{purchaseProduct.category}</span>
            <span>/</span>
            <span className="text-[#964400] font-extrabold">{purchaseProduct.name}</span>
          </div>

          <div className="flex items-center flex-wrap gap-2.5">
            <span
              className={`${purchaseProduct.badgeColor} text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-xs`}
            >
              {purchaseProduct.badge}
            </span>
            <span className="text-[11px] font-mono font-bold text-[#111315] bg-[#E8DCC4]/60 px-3 py-1.5 rounded-full">
              PORTO &amp; MILAN · EST. {BRAND_FOUNDED_YEAR}
            </span>
          </div>
        </div>

        {/* Main PDP Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Multi-Angle Image Viewer & Specs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/3] sm:aspect-[16/11] bg-white border border-[#111315]/10 rounded-3xl overflow-hidden relative group shadow-sm">
              <img
                src={activeSlide.image}
                alt={`${purchaseProduct.name} — ${activeSlide.label}`}
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-[#111315]/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border border-white/20">
                {activeSlide.label}
              </div>
              <button
                type="button"
                onClick={(e) => toggleFavorite(purchaseProduct.id, e)}
                aria-label={`Toggle favorite for ${purchaseProduct.name}`}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#111315] hover:text-red-500 transition-all shadow-md cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favorites.includes(purchaseProduct.id) ? 'fill-red-500 text-red-500' : ''
                  }`}
                />
              </button>
            </div>

            {/* Aligned Product Angle Thumbnails */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {gallery.map((thumb, idx) => (
                <button
                  key={thumb.label}
                  type="button"
                  onClick={() => setActiveAngleIndex(idx)}
                  className={`aspect-square bg-white rounded-2xl border overflow-hidden p-1 transition-all cursor-pointer relative ${
                    activeAngleIndex === idx
                      ? 'border-[#111315] ring-2 ring-[#111315]/20'
                      : 'border-[#111315]/10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={thumb.image}
                    alt={thumb.label}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/75 text-white text-[8px] font-bold uppercase tracking-widest text-center py-0.5 rounded-md backdrop-blur-xs truncate block px-1">
                    {thumb.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Specifications Accordion Tabs */}
            <div className="bg-white rounded-3xl border border-[#111315]/10 p-6 sm:p-8 space-y-4 shadow-2xs">
              <div className="flex border-b border-[#111315]/10 gap-6 text-xs font-bold uppercase tracking-widest pb-3 overflow-x-auto">
                {[
                  { id: 'materials' as const, label: 'Materials & Specs' },
                  { id: 'craft' as const, label: 'Porto Heritage' },
                  { id: 'shipping' as const, label: 'Freight & Returns' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveAccordion(tab.id)}
                    className={`pb-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                      activeAccordion === tab.id
                        ? 'border-[#964400] text-[#964400]'
                        : 'border-transparent text-[#4A4E57] hover:text-[#111315]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeAccordion === 'materials' && (
                <div className="space-y-3 text-xs sm:text-sm text-[#4A4E57] leading-relaxed pt-2">
                  <p>
                    <strong className="text-[#111315]">Upper Architecture:</strong>{' '}
                    {purchaseProduct.upperSpec}
                  </p>
                  <p>
                    <strong className="text-[#111315]">Outsole &amp; Footbed:</strong>{' '}
                    {purchaseProduct.soleSpec}
                  </p>
                </div>
              )}

              {activeAccordion === 'craft' && (
                <div className="space-y-3 text-xs sm:text-sm text-[#4A4E57] leading-relaxed pt-2">
                  <p>{purchaseProduct.craftSpec}</p>
                </div>
              )}

              {activeAccordion === 'shipping' && (
                <div className="space-y-3 text-xs sm:text-sm text-[#4A4E57] leading-relaxed pt-2">
                  <p>
                    Complimentary insured DHL Express Air Freight from Porto with numbered serial pass verification and 30-day unworn size exchange.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Configurator & Reserve Actions */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#111315]/10 p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#964400] block mb-1">
                {purchaseProduct.category} — SEASON 04
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#111315]">
                {purchaseProduct.name}
              </h1>
              <div className="flex items-baseline flex-wrap gap-3 mt-3">
                <span className="text-3xl font-extrabold text-[#111315]">
                  €{purchaseProduct.price}
                </span>
                {purchaseProduct.originalPrice && (
                  <span className="text-sm text-[#747875] line-through">
                    €{purchaseProduct.originalPrice}
                  </span>
                )}
                <span className="bg-[#E8DCC4] text-[#964400] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  21% Checkout Allocation (€{memberNetPrice} Net)
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
              {purchaseProduct.description}
            </p>

            {/* Colorway Selector */}
            <div className="space-y-3 pt-4 border-t border-[#111315]/10">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-[#4A4E57]">Select Colorway:</span>
                <span className="text-[#964400]">{selectedColorway}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {purchaseProduct.colorways.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorway(color.name)}
                    className={`py-2.5 px-3.5 rounded-xl border text-left text-[11px] font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
                      selectedColorway === color.name
                        ? 'border-[#111315] bg-[#111315]/5 text-[#111315]'
                        : 'border-[#111315]/15 text-[#4A4E57] hover:border-[#111315]'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${color.swatchClass}`} />
                    <span className="truncate">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3 pt-4 border-t border-[#111315]/10">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                <span className="text-[#4A4E57]">Select Size (EU):</span>
                <span className="text-[#111315]">EU {selectedSize}</span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {pdpSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 rounded-xl text-center text-xs font-bold border transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#111315] text-white border-[#111315] shadow-sm'
                        : 'bg-white text-[#111315] border-[#111315]/15 hover:border-[#111315]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Unified Cart & Express Checkout Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(purchaseProduct, {
                    size: selectedSize,
                    colorway: selectedColorway,
                    quantity: 1
                  });
                  onOpenCart();
                }}
                className="w-full bg-[#111315] hover:bg-black text-white py-4.5 rounded-full font-bold text-xs uppercase tracking-[0.18em] transition-all cursor-pointer flex items-center justify-center gap-2.5 shadow-lg active:scale-98"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Add to Reserve — EU {selectedSize} (€{purchaseProduct.price})
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onInstantReserve(buildCurrentCartItem(), 'Direct Vault Allocation (•••• 8842)')
                }
                className="w-full bg-[#964400] hover:bg-[#7d3900] text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-[0.18em] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Instant Checkout — €{memberNetPrice} (-21% VIP)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {/* Cross-platform inline SVG Apple Pay badge (no missing private-use glyph) */}
                <button
                  type="button"
                  onClick={() =>
                    onInstantReserve(buildCurrentCartItem(), 'Apple Pay (•••• 8842)')
                  }
                  aria-label="Checkout with Apple Pay"
                  className="py-3 rounded-full bg-black text-white hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-xs font-semibold tracking-tight"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="w-4 h-4 fill-current shrink-0"
                  >
                    <path d="M16.365 12.633c-.022-2.263 1.847-3.35 1.931-3.402-1.053-1.539-2.69-1.75-3.271-1.774-1.389-.141-2.716.82-3.421.82-.706 0-1.794-.801-2.952-.779-1.517.022-2.919.883-3.7 2.243-1.58 2.739-.403 6.791 1.134 9.013.753 1.087 1.648 2.307 2.825 2.263 1.135-.045 1.563-.733 2.934-.733 1.37 0 1.756.733 2.954.71 1.221-.022 1.992-1.109 2.739-2.201.864-1.262 1.22-2.485 1.241-2.548-.027-.012-2.391-.918-2.414-3.612zm-2.256-6.64c.624-.756 1.045-1.807.93-2.856-.9.036-1.991.6-2.636 1.355-.578.669-1.085 1.74-.949 2.768 1.004.078 2.03-.511 2.655-1.267z" />
                  </svg>
                  <span>Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onInstantReserve(buildCurrentCartItem(), 'Shop Pay (•••• 4410)')
                  }
                  className="py-3 rounded-full bg-[#5a31f4] text-white hover:bg-[#4b26d8] transition-colors flex items-center justify-center gap-1 cursor-pointer text-xs font-bold tracking-wide"
                >
                  <span>Shop Pay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
