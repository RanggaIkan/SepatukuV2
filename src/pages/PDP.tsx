import React, { useState } from 'react';
import { ArrowRight, Heart, Star, Lock } from 'lucide-react';
import { LOCAL_IMAGES } from '../data/localImages';

interface PDPProps {
  purchaseProduct: any;
  setActiveTab: (tab: string) => void;
  addToCart: (product: any) => void;
  handleCompletePurchase: (items: any[], size: number) => void;
  favorites: number[];
  toggleFavorite: (id: number, e: React.MouseEvent) => void;
}

export default function PDP({ 
  purchaseProduct, 
  setActiveTab, 
  addToCart, 
  handleCompletePurchase, 
  favorites, 
  toggleFavorite 
}: PDPProps) {
  const [activeAngleIndex, setActiveAngleIndex] = useState<number>(0);
  const [activeAccordion, setActiveAccordion] = useState<'materials' | 'craft' | 'shipping'>('materials');
  const [selectedColorway, setSelectedColorway] = useState<string>('Sand / Sage');
  const [selectedSize, setSelectedSize] = useState<number>(42);

  if (!purchaseProduct) return null;

  return (
    <div className="w-full bg-[#f9f8f6] min-h-screen text-[#181c22]">
      {/* 1. TOP LIVE VAULT STATUS BAR */}
      <div className="w-full bg-[#181c22] text-white/90 py-2.5 px-6 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] border-b border-white/10 z-30 relative">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-amber-400" />
          <span>PRIVATE VAULT DROP</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 hidden sm:inline">HERITAGE PORTO &amp; MILAN</span>
          <span className="w-1 h-1 rounded-full bg-gray-500 hidden sm:inline" />
          <span className="flex items-center gap-1.5 text-red-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            LIVE SESSION
          </span>
        </div>
      </div>

      {/* 2. PRODUCT DETAIL & CONFIGURATOR */}
      <section className="pt-32 pb-16 px-4 sm:px-8 max-w-[1400px] mx-auto">
        {/* Breadcrumb & Quick Info Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-[#181c22]/10">
          <div className="flex items-center gap-2 sm:gap-3 text-xs font-bold uppercase tracking-widest text-[#414753]">
            <button
              onClick={() => setActiveTab('vault')}
              className="hover:text-[#005ab4] transition-colors cursor-pointer"
            >
              Vault Drop
            </button>
            <span>/</span>
            <span className="text-[#181c22] font-extrabold">{purchaseProduct.category}</span>
            <span>/</span>
            <span className="text-[#005ab4] font-extrabold">{purchaseProduct.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-[#ba1a1a] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-none shadow-xs">
              {purchaseProduct.badge || 'VAULT EXCLUSIVE — -21%'}
            </span>
            <span className="text-xs font-mono font-bold text-[#181c22] bg-[#e0e2eb] px-3 py-1.5">
              SERIES 01 — BATCH #04/500
            </span>
          </div>
        </div>

        {/* Main PDP Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Multi-Angle Image Viewer & Specs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/3] sm:aspect-[16/11] bg-white border border-[#c1c6d5]/40 overflow-hidden relative group shadow-sm">
              <img
                src={[
                  purchaseProduct.image,
                  purchaseProduct.editorialImage || purchaseProduct.image,
                  LOCAL_IMAGES.sepatuAirone,
                  LOCAL_IMAGES.boxShoes
                ][activeAngleIndex]}
                alt={purchaseProduct.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-[#181c22]/90 backdrop-blur-md text-white px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest border border-white/20">
                PORTO ATELIER — GOODYEAR WELT
              </div>
              <button
                onClick={(e) => toggleFavorite(purchaseProduct.id, e)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#181c22] hover:text-red-500 transition-all shadow-md cursor-pointer"
              >
                <Heart className={`w-5 h-5 ${favorites.includes(purchaseProduct.id) ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: 'Studio Profile', img: purchaseProduct.image },
                { label: 'On-Foot Angle', img: purchaseProduct.editorialImage || purchaseProduct.image },
                { label: 'Vibram Tread', img: LOCAL_IMAGES.sepatuAirone },
                { label: 'Craft Detail', img: LOCAL_IMAGES.boxShoes }
              ].map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveAngleIndex(idx)}
                  className={`aspect-square bg-white border overflow-hidden p-1 transition-all cursor-pointer relative ${
                    activeAngleIndex === idx ? 'border-[#005ab4] ring-2 ring-[#005ab4]/30' : 'border-[#c1c6d5]/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={thumb.img} alt={thumb.label} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[8px] font-bold uppercase tracking-widest text-center py-0.5 backdrop-blur-xs truncate block">
                    {thumb.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Accordion */}
            <div className="bg-white border border-[#c1c6d5]/40 p-6 sm:p-8 space-y-4 shadow-2xs">
              <div className="flex border-b border-[#c1c6d5]/30 gap-6 text-xs font-bold uppercase tracking-widest pb-3">
                <button
                  onClick={() => setActiveAccordion('materials')}
                  className={`pb-2 border-b-2 cursor-pointer transition-colors ${activeAccordion === 'materials' ? 'border-[#005ab4] text-[#005ab4]' : 'border-transparent text-[#414753] hover:text-[#181c22]'}`}
                >
                  Materials &amp; Specs
                </button>
                <button
                  onClick={() => setActiveAccordion('craft')}
                  className={`pb-2 border-b-2 cursor-pointer transition-colors ${activeAccordion === 'craft' ? 'border-[#005ab4] text-[#005ab4]' : 'border-transparent text-[#414753] hover:text-[#181c22]'}`}
                >
                  Porto Heritage
                </button>
              </div>
              {activeAccordion === 'materials' && (
                <div className="space-y-3 text-xs sm:text-sm text-[#414753] leading-relaxed pt-2">
                  <p><strong className="text-[#181c22]">Upper Leather:</strong> Full-grain French calfskin with hand-applied patina finish.</p>
                  <p><strong className="text-[#181c22]">Outsole Technology:</strong> Custom Vibram® rubber tread engineered for biomorphic city flexion.</p>
                </div>
              )}
              {activeAccordion === 'craft' && (
                <div className="space-y-3 text-xs sm:text-sm text-[#414753] leading-relaxed pt-2">
                  <p>Hand-assembled in Porto, Portugal in limited batches of 500 numbered pairs. Each shoe features double-stitched nylon seams.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Configurator & Instant Buy */}
          <div className="lg:col-span-5 bg-white border border-[#c1c6d5]/40 p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#005ab4] block mb-1">
                {purchaseProduct.category} — RELEASE 04
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#181c22]">
                {purchaseProduct.name}
              </h1>
              <div className="flex items-center gap-4 mt-3">
                <span className="text-3xl font-extrabold text-[#181c22]">€{purchaseProduct.price}</span>
                <span className="bg-[#bd5700]/10 text-[#bd5700] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                  21% Vault Discount
                </span>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-[#414753] leading-relaxed">
              {purchaseProduct.description}
            </p>

            {/* Colorway Selector */}
            <div className="space-y-3 pt-4 border-t border-[#c1c6d5]/30">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-[#414753]">Select Colorway:</span>
                <span className="text-[#005ab4]">{selectedColorway}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: 'Sand / Sage', bg: 'bg-[#d7dae3]' },
                  { name: 'Vatican White', bg: 'bg-white border' },
                ].map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColorway(color.name)}
                    className={`py-2.5 px-3 border text-left text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                      selectedColorway === color.name ? 'border-[#005ab4] bg-[#005ab4]/5 text-[#005ab4]' : 'border-[#c1c6d5]/40 text-[#181c22] hover:border-black'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${color.bg}`} />
                    <span className="truncate">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3 pt-4 border-t border-[#c1c6d5]/30">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                <span className="text-[#414753]">Select Size (EU):</span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {[39, 40, 41, 42, 43, 44, 45].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 text-center text-xs font-bold border transition-all cursor-pointer ${
                      selectedSize === sz ? 'bg-[#181c22] text-white border-[#181c22] shadow-sm' : 'bg-white text-[#181c22] border-[#c1c6d5]/50 hover:border-[#181c22]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => handleCompletePurchase([purchaseProduct], selectedSize)}
                className="w-full bg-[#0a73e0] hover:bg-[#005ab4] text-white py-5 font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer accent-glow flex items-center justify-center gap-3 shadow-lg active:scale-98"
              >
                <span>RESERVE SIZE {selectedSize} — €{purchaseProduct.price}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                <button
                  onClick={() => handleCompletePurchase([purchaseProduct], selectedSize)}
                  className="py-2.5 bg-black text-white hover:bg-gray-800 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span> Pay</span>
                </button>
                <button
                  onClick={() => handleCompletePurchase([purchaseProduct], selectedSize)}
                  className="py-2.5 bg-[#5a31f4] text-white hover:bg-[#4b26d8] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Shop Pay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}