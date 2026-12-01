import React, { useEffect, useState } from 'react';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ActiveTab } from '../types';

interface NewDropsPageProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenCart: () => void;
}

const NewDrops: React.FC<NewDropsPageProps> = ({ setActiveTab, onOpenCart }) => {
  const { products, favorites, toggleFavorite, addToCart, setPurchaseProduct } = useShop();
  const [timeLeft, setTimeLeft] = useState({ hours: 58, minutes: 12, seconds: 4 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="pt-28 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-16">
      {/* Live Countdown Timer Banner */}
      <section className="bg-[#111315] text-white rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl mt-8 border border-white/10">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8DCC4] block">
            SEASON 04 · LIVE DROP
          </span>
          <h1 className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
            The Next Vault Window
          </h1>
          <p className="font-dmsans text-xs text-gray-400">
            Porto &amp; Milan Numbered Allocation · 500 Pairs Per Silhouette
          </p>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-center">
            <span className="font-extrabold text-3xl sm:text-4xl text-white tabular-nums">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Hours
            </span>
          </div>
          <span className="text-3xl font-extralight text-gray-500">:</span>
          <div className="text-center">
            <span className="font-extrabold text-3xl sm:text-4xl text-white tabular-nums">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Minutes
            </span>
          </div>
          <span className="text-3xl font-extralight text-gray-500">:</span>
          <div className="text-center">
            <span className="font-extrabold text-3xl sm:text-4xl text-white tabular-nums">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Seconds
            </span>
          </div>
        </div>
      </section>

      {/* Season 04 Release Grid */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#964400] mb-3 block">
              Drop Calendar
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315]">
              Season 04 Release
            </h2>
          </div>
          <div className="md:text-right">
            <p className="text-[10px] font-bold text-[#414753] uppercase tracking-widest">
              Dispatch Window
            </p>
            <p className="text-lg font-bold text-[#111315]">Immediate Porto Allocation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className={`group cursor-pointer flex flex-col justify-between ${
                idx % 2 === 1 ? 'mt-0 lg:mt-10' : ''
              }`}
              onClick={() => {
                setPurchaseProduct(product);
                setActiveTab('purchase');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-5 relative bg-white border border-[#111315]/10 shadow-xs">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className={`${product.badgeColor} text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-xs`}
                  >
                    {product.badge}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => toggleFavorite(product.id, e)}
                  aria-label={`Favorite ${product.name}`}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-700 hover:text-red-500 transition-all shadow-sm z-10 cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#747875] mb-1">
                      {product.category}
                    </h3>
                    <p className="text-base font-extrabold text-[#111315] uppercase tracking-tight group-hover:text-[#005ab4] transition-colors">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#4A4E57] mt-0.5">{product.defaultColorway}</p>
                  </div>
                  <span className="text-lg font-bold text-[#111315] shrink-0">€{product.price}</span>
                </div>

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
                  className="w-full bg-[#111315] hover:bg-black text-white py-3.5 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Reserve</span>
                  <ArrowRight className="w-3.5 h-3.5" />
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
