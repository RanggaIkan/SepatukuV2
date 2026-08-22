import React from 'react';
import { Sparkles } from 'lucide-react';
import { ArchiveProps } from '../types';
import { LOCAL_IMAGES } from '../data/localImages';

const ARCHIVE_ITEMS = [
  {
    title: "COURT LOW 'FRENCH OAK'",
    year: "2026",
    category: "COURT SILHOUETTE · PORTO WORKSHOP",
    pairs: "150 Numbered Pairs",
    releaseDate: "January 2026",
    leather: "French Box Calfskin (Oak Tanned)",
    lastNo: "Last No. 042 (Slim Profile)",
    originalPrice: "€350",
    image: LOCAL_IMAGES.sepatu4,
    notes: "Produced in a tight limited run of 150 pairs. Features vegetable-tanned French calfskin with hand-rubbed wax finish and a 360° Goodyear welt."
  },
  {
    title: "MONOLITH RUNNER 'OBSIDIAN'",
    year: "2025",
    category: "AERODYNAMIC RUNNER",
    pairs: "300 Pairs",
    releaseDate: "October 2025",
    leather: "Italian Heavy Suede & Carbon Arch",
    lastNo: "Last No. 018 (Aerodynamic)",
    originalPrice: "€290",
    image: LOCAL_IMAGES.sepatuAirone,
    notes: "Hand-cut Italian suede paired with biomorphic carbon arch support and custom Vibram compound lug sole for extreme weight reduction."
  },
  {
    title: "ATELIER MULE 'COGNAC'",
    year: "2024",
    category: "ATELIER LOAFER",
    pairs: "200 Pairs",
    releaseDate: "March 2024",
    leather: "Cognac French Calfskin",
    lastNo: "Last No. 033 (Mule Last)",
    originalPrice: "€390",
    image: LOCAL_IMAGES.sepatu3,
    notes: "Solid brass bit loafer with hand-burnished patina. Each pair required 14 hours of hand finishing."
  },
  {
    title: "CARBON RUNNER 'SAGE'",
    year: "2023",
    category: "AERODYNAMIC RUNNER",
    pairs: "500 Pairs",
    releaseDate: "June 2023",
    leather: "Recycled Italian Suede",
    lastNo: "Last No. 021 (Performance)",
    originalPrice: "€220",
    image: LOCAL_IMAGES.sepatu2,
    notes: "First generation carbon runner with biomorphic arch support and recycled suede upper."
  },
  {
    title: "URBAN LOW 'BIANCO'",
    year: "2022",
    category: "COURT SILHOUETTE",
    pairs: "400 Pairs",
    releaseDate: "December 2022",
    leather: "Italian White Calfskin",
    lastNo: "Last No. 015 (Slim Court)",
    originalPrice: "€250",
    image: LOCAL_IMAGES.sepatu1,
    notes: "Minimalist court low in Italian white calfskin with flat-bed comfort sole."
  },
  {
    title: "DERBY TECH 'MILAN'",
    year: "2022",
    category: "DERBIES",
    pairs: "250 Pairs",
    releaseDate: "August 2022",
    leather: "Black Box Calfskin",
    lastNo: "Last No. 009 (Chiseled)",
    originalPrice: "€320",
    image: LOCAL_IMAGES.sepatu5,
    notes: "Technical derby with hidden Goodyear welt and micro-cellular rubber sole."
  }
];

const Archive: React.FC<ArchiveProps> = ({
  archiveYear,
  setArchiveYear,
  archiveCategory,
  setArchiveCategory,
  setSelectedArchiveModal
}) => {
  const filteredItems = ARCHIVE_ITEMS.filter(item => {
    const matchesYear = archiveYear === 'All Years' || item.year === archiveYear;
    const categoryMap: Record<string, string> = {
      'Court Low': 'COURT SILHOUETTE',
      'Runners': 'AERODYNAMIC RUNNER',
      'Loafers': 'ATELIER LOAFER',
      'Derbies': 'DERBIES',
      'Prototypes': 'PROTOTYPE'
    };
    const mappedCategory = categoryMap[archiveCategory] || '';
    const matchesCategory = archiveCategory === 'All Categories' || item.category.includes(mappedCategory);
    return matchesYear && matchesCategory;
  });

  return (
    <main className="pt-32 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-16">
      {/* Archive Hero Section */}
      <section className="space-y-8 pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f1edec] border border-[#e5e2e1]">
          <Sparkles className="w-3.5 h-3.5 text-[#1c1b1b]" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#444845]">
            PERMANENT ARCHIVE · EST. 2018 — 2026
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
              A curated chronological record of sold-out bespoke runs, experimental prototypes, and historic atelier collaborations from our Porto workshop.
            </p>
          </div>
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e5e2e1] p-6 shadow-xs flex justify-around items-center">
            <div className="text-center">
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">42</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">Archival Drops</span>
            </div>
            <div className="h-8 w-px bg-[#e5e2e1]" />
            <div className="text-center">
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">8 yrs</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">Atelier Legacy</span>
            </div>
            <div className="h-8 w-px bg-[#e5e2e1]" />
            <div className="text-center">
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">100%</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">Sold Out</span>
            </div>
          </div>
        </div>

        {/* Archive Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-[#e5e2e1]">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875] shrink-0 mr-2">Release Year:</span>
            {['All Years', '2026', '2025', '2024', '2023', '2022'].map((year) => (
              <button
                key={year}
                onClick={() => setArchiveYear(year)}
                className={`px-4 py-2 rounded-full text-xs font-semibold font-hanken transition-all cursor-pointer whitespace-nowrap ${
                  archiveYear === year
                    ? 'bg-[#1c1b1b] text-white shadow-xs'
                    : 'bg-white hover:bg-gray-100 text-[#444845] border border-[#e5e2e1]'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875] shrink-0 mr-2">Category:</span>
            {['All Categories', 'Court Low', 'Runners', 'Loafers', 'Derbies', 'Prototypes'].map((cat) => (
              <button
                key={cat}
                onClick={() => setArchiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold font-hanken transition-all cursor-pointer whitespace-nowrap ${
                  archiveCategory === cat
                    ? 'bg-[#005ab4] text-white shadow-xs'
                    : 'bg-white hover:bg-gray-100 text-[#444845] border border-[#e5e2e1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Archive Items Asymmetrical Editorial Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
        {filteredItems.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedArchiveModal(item)}
            className="bg-white rounded-3xl border border-[#e5e2e1] p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div>
              <div className="aspect-4/3 rounded-2xl overflow-hidden bg-[#f7f3f2] mb-6 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 bg-[#1c1b1b] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {item.year} · {item.pairs.split(' ')[0]} PAIRS
                </span>
                <span className="absolute top-3 right-3 bg-red-600 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                  SOLD OUT
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875] block mb-1">
                {item.category}
              </span>
              <h3 className="font-bold text-lg text-[#1c1b1b] group-hover:text-[#005ab4] transition-colors">
                {item.title}
              </h3>
              <p className="font-dmsans text-xs text-[#444845] mt-2 line-clamp-2">{item.notes}</p>
            </div>
            <div className="pt-6 mt-4 border-t border-[#e5e2e1] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#747875]">{item.releaseDate} · {item.originalPrice}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#005ab4] group-hover:underline">
                View Spec Sheet →
              </span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Archive;
