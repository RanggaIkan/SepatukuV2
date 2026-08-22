import React from 'react';
import { Clock, ArrowRight, Heart } from 'lucide-react';
import { NewDropsProps } from '../types';

const NewDrops: React.FC<NewDropsProps> = ({
  timeLeft,
  setActiveTab,
  setPurchaseProduct,
  addToCart,
  VAULT_PRODUCTS,
  favorites,
  toggleFavorite
}) => {
  return (
    <main className="pt-28 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-16">
      {/* Live Countdown Timer Banner */}
      <section className="bg-[#1c1b1b] text-white rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl mt-8">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 block">
            SEASON 04 &middot; LIVE DROP
          </span>
          <h2 className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
            The Next Vault Opening
          </h2>
          <p className="font-dmsans text-xs text-gray-400">Global Release &middot; 12.04.24</p>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-center">
            <span className="font-extrabold text-3xl sm:text-4xl text-white tabular-nums">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">Hours</span>
          </div>
          <span className="text-3xl font-extralight text-gray-500">:</span>
          <div className="text-center">
            <span className="font-extrabold text-3xl sm:text-4xl text-white tabular-nums">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">Minutes</span>
          </div>
          <span className="text-3xl font-extralight text-gray-500">:</span>
          <div className="text-center">
            <span className="font-extrabold text-3xl sm:text-4xl text-white tabular-nums">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">Seconds</span>
          </div>
        </div>
      </section>

      {/* Season 04 Release Grid */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#005ab4] mb-3 block">Drop Calendar</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#181c22]">Season 04 Release</h2>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-[#414753] uppercase tracking-widest">Global Launch</p>
            <p className="text-lg font-bold text-[#181c22]">12.04.24</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VAULT_PRODUCTS.map((product, idx) => (
            <div
              key={product.id}
              className={`group cursor-pointer flex flex-col justify-between ${idx % 2 === 1 ? 'mt-0 lg:mt-12' : ''}`}
              onClick={() => { setPurchaseProduct(product); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <div className="aspect-[3/4] overflow-hidden rounded-none mb-6 relative bg-gray-100">
                <img
                  src={product.editorialImage || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className={`${product.badgeColor} text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 shadow-xs`}>
                    {product.badge}
                  </span>
                </div>
                <button
                  onClick={(e) => toggleFavorite(product.id, e)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-700 hover:text-red-500 transition-all shadow-sm z-10 cursor-pointer"
                >
                  <Heart className={`w-4.5 h-4.5 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#414753] mb-1">
                      {product.category}
                    </h3>
                    <p className="text-lg font-extrabold text-[#181c22] uppercase tracking-tight group-hover:text-[#005ab4] transition-colors">
                      {product.name}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-[#181c22]">&euro;{product.price}</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); addToCart(product, e); }}
                  className="w-full bg-[#0a73e0] hover:bg-[#005ab4] text-white py-4 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer accent-glow flex items-center justify-center gap-2"
                >
                  <span>Reserve Size</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default NewDrops;
