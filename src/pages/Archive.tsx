import React, { useState } from 'react';
import { Archive as ArchiveIcon, RotateCcw, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ARCHIVE_ITEMS, archiveCategories, archiveYears, BRAND_FOUNDED_YEAR } from '../data/products';
import { ArchiveModalData } from '../types';
import { filterArchiveItems } from '../utils/catalog';

interface ArchivePageProps {
  setSelectedArchiveModal: (data: ArchiveModalData | null) => void;
}

const Archive: React.FC<ArchivePageProps> = ({ setSelectedArchiveModal }) => {
  const { searchQuery } = useShop();
  const [archiveYear, setArchiveYear] = useState<string>('All Years');
  const [archiveCategory, setArchiveCategory] = useState<string>('All Categories');

  const filteredItems = filterArchiveItems(
    ARCHIVE_ITEMS,
    archiveYear,
    archiveCategory,
    searchQuery
  );

  return (
    <main className="pt-32 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-16">
      {/* Archive Hero Section */}
      <section className="space-y-8 pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f1edec] border border-[#e5e2e1]">
          <Sparkles className="w-3.5 h-3.5 text-[#1c1b1b]" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#444845]">
            PERMANENT ARCHIVE · EST. {BRAND_FOUNDED_YEAR} — 2026
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1c1b1b] tracking-tight leading-[1.08]">
              SEPATUku — <br />
              <span className="editorial-italic font-normal text-3xl sm:text-4xl lg:text-5xl text-[#57605e]">
                Historical Silhouettes &amp; Milestone Drops.
              </span>
            </h1>
            <p className="font-dmsans text-sm sm:text-base text-[#444845] max-w-2xl leading-relaxed">
              A curated chronological record of sold-out bespoke runs, experimental lasts, and historic atelier releases from our Porto and Milan studios.
            </p>
          </div>

          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e5e2e1] p-6 shadow-xs flex justify-around items-center">
            <div className="text-center">
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">42</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">
                Archival Drops
              </span>
            </div>
            <div className="h-8 w-px bg-[#e5e2e1]" />
            <div className="text-center">
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">8 yrs</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">
                Atelier Legacy
              </span>
            </div>
            <div className="h-8 w-px bg-[#e5e2e1]" />
            <div className="text-center">
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">100%</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">
                Sold Out
              </span>
            </div>
          </div>
        </div>

        {/* Archive Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-[#e5e2e1]">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875] shrink-0 mr-2">
              Release Year:
            </span>
            {archiveYears.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setArchiveYear(year)}
                className={`px-4 py-2 rounded-full text-xs font-semibold font-hanken transition-all cursor-pointer whitespace-nowrap ${
                  archiveYear === year
                    ? 'bg-[#111315] text-white shadow-xs'
                    : 'bg-white hover:bg-gray-100 text-[#444845] border border-[#e5e2e1]'
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875] shrink-0 mr-2">
              Category:
            </span>
            {archiveCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setArchiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold font-hanken transition-all cursor-pointer whitespace-nowrap ${
                  archiveCategory === cat
                    ? 'bg-[#964400] text-white shadow-xs'
                    : 'bg-white hover:bg-gray-100 text-[#444845] border border-[#e5e2e1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Archive Items Grid or Styled Empty State */}
      {filteredItems.length === 0 ? (
        <section className="bg-white rounded-3xl border border-[#E8DCC4] p-10 sm:p-16 text-center space-y-5 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#F9F8F6] border border-[#E8DCC4] text-[#964400] flex items-center justify-center mx-auto">
            <ArchiveIcon className="w-5 h-5" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#964400] block">
              SEALED VAULT LEDGER
            </span>
            <h2 className="font-bold text-2xl text-[#111315]">
              No Archival Records Match Your Filter
            </h2>
            <p className="font-dmsans text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
              {archiveCategory === 'Prototypes'
                ? 'Unreleased Porto last prototypes remain sealed inside our physical study archive pending Season 05 declassification.'
                : `No public archival editions were cataloged under ${archiveCategory} for ${archiveYear}.`}
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setArchiveYear('All Years');
                setArchiveCategory('All Categories');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Archive Filters</span>
            </button>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {filteredItems.map((item) => (
            <div
              key={`${item.year}-${item.title}`}
              onClick={() => setSelectedArchiveModal(item)}
              className="bg-white rounded-3xl border border-[#e5e2e1] p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div>
                <div className="aspect-4/3 rounded-2xl overflow-hidden bg-[#f7f3f2] mb-6 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 bg-[#111315] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {item.year} · {item.pairs.split(' ')[0]} PAIRS
                  </span>
                  <span className="absolute top-3 right-3 bg-[#964400] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    SOLD OUT
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875] block mb-1">
                  {item.category}
                </span>
                <h3 className="font-bold text-lg text-[#111315] group-hover:text-[#005ab4] transition-colors">
                  {item.title}
                </h3>
                <p className="font-dmsans text-xs text-[#444845] mt-2 line-clamp-2">{item.notes}</p>
              </div>
              <div className="pt-6 mt-4 border-t border-[#e5e2e1] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#747875]">
                  {item.releaseDate} · {item.originalPrice}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#964400] group-hover:underline">
                  View Spec Sheet →
                </span>
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
};

export default Archive;
