import React, { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { LOCAL_IMAGES } from '../data/localImages';
import { BRAND_FOUNDED_YEAR, euSizes } from '../data/products';
import { ActiveTab, AnatomyTab } from '../types';

interface CraftsmanshipPageProps {
  setActiveTab: (tab: ActiveTab) => void;
}

const Craftsmanship: React.FC<CraftsmanshipPageProps> = ({ setActiveTab }) => {
  const { subscribeVip } = useShop();
  const [selectedAnatomyTab, setSelectedAnatomyTab] = useState<AnatomyTab>('calfskin');
  const [bookingModalMode, setBookingModalMode] = useState<'fitting' | 'visit' | null>(null);
  const [salonCity, setSalonCity] = useState<'Porto Atelier' | 'Milan Flagship'>('Porto Atelier');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSize, setBookingSize] = useState<number>(42);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const openBooking = (mode: 'fitting' | 'visit') => {
    setBookingConfirmed(false);
    setBookingModalMode(mode);
  };

  return (
    <main className="pt-32 pb-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-20">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f1edec] border border-[#e5e2e1]">
            <Sparkles className="w-3.5 h-3.5 text-[#1c1b1b]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#444845]">
              PORTO &amp; MILAN ATELIER · EST. {BRAND_FOUNDED_YEAR}
            </span>
          </div>
          <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1c1b1b] tracking-tight leading-[1.08]">
            Craftsmanship — <br />
            <span className="editorial-italic font-normal text-3xl sm:text-4xl lg:text-5xl text-[#57605e]">
              Hand-Stitched in Porto.
            </span>
          </h1>
          <p className="font-dmsans text-sm sm:text-base text-[#444845] max-w-lg leading-relaxed">
            Inside our northern Portugal workshop, master cordwainers unite traditional 360° Goodyear welt construction with modern European material anatomy to craft footwear built to be resoled for decades.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-[#e5e2e1]">
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">140+</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">
                Hand Steps
              </span>
            </div>
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">72 hrs</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">
                Per Single Pair
              </span>
            </div>
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">100%</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">
                European Origin
              </span>
            </div>
            <div>
              <span className="font-extrabold text-2xl text-[#1c1b1b] block">Lifetime</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747875]">
                Welt Resoling
              </span>
            </div>
          </div>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setActiveTab('vault');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center gap-3 shadow-md"
            >
              <span>Explore Vault Silhouettes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => openBooking('fitting')}
              className="px-8 py-4 rounded-full bg-white text-[#111315] border border-[#e5e2e1] text-xs font-bold uppercase tracking-widest hover:border-[#111315] transition-colors cursor-pointer"
            >
              Book Fitting Scan
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-6 sm:p-8 shadow-sm relative group overflow-hidden">
            <div className="bg-[#f7f3f2] rounded-2xl aspect-4/3 overflow-hidden relative flex items-center justify-center">
              <img
                src={LOCAL_IMAGES.craftHandStitching}
                alt="Master cordwainer hand-stitching leather welt in Porto workshop"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-[#111315] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-xs">
                HAND STITCHING · PORTO WORKSHOP
              </span>
            </div>
            <div className="mt-6 p-4 rounded-2xl bg-[#f1edec] border border-[#e5e2e1] flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center font-serif text-sm font-bold shrink-0 mt-0.5">
                &ldquo;
              </div>
              <div>
                <p className="editorial-italic text-xs text-[#1c1b1b] font-medium leading-relaxed">
                  &ldquo;Every seam is drawn by hand with heavy waxed thread and a curved steel awl. This creates a lock-stitched seal that no rapid machine can replicate.&rdquo;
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
            Engineered for structural longevity, weather resistance, and natural foot articulation.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pillar 01 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#964400]">
                  PILLAR 01
                </span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Normandy &amp; Tuscany
                </span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">
                French Calfskin &amp; Hand Cutting
              </h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                We select full-grain 1.8mm box calfskin and unlined Tuscan suede. Each hide is inspected on marble benches for fiber density, grain direction, and natural elasticity before blade cutting.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img
                src={LOCAL_IMAGES.craftLeatherBench}
                alt="SEPATUku leather rolls and cordwainer awls on marble bench"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Pillar 02 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#964400]">
                  PILLAR 02
                </span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">
                  360° Goodyear Stitch
                </span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">
                Goodyear Welt Construction
              </h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                A vegetable-tanned leather welt is lock-stitched around the upper, insole, and rib. This time-honored architecture seals out water and lets our cobblers resole your pair indefinitely.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img
                src={LOCAL_IMAGES.craftPortoWorkshop}
                alt="Master cobblers crafting footwear inside Porto studio"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Pillar 03 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#964400]">
                  PILLAR 03
                </span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Portuguese Oak Cork
                </span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">
                Biomorphic Cork &amp; Lasting
              </h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                The cavity beneath every insole is packed with natural granulated Alentejo cork. Body warmth and stride pressure gradually mold the footbed into a custom anatomical impression.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img
                src={LOCAL_IMAGES.craftPortoLasts}
                alt="Feito no Porto bench with shoe lasts, swatches, and prototypes"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Pillar 04 */}
          <div className="bg-white rounded-3xl border border-[#e5e2e1] p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#964400]">
                  PILLAR 04
                </span>
                <span className="px-3 py-1 bg-[#f1edec] text-[#1c1b1b] rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Beeswax &amp; Milano Finishing
                </span>
              </div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b] tracking-tight mb-2">
                Hand-Burnished Patina &amp; Curation
              </h3>
              <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
                Finished with twelve layers of organic beeswax and natural oils before final quality inspection across our Porto bench and Milan flagship gallery.
              </p>
            </div>
            <div className="aspect-16/9 rounded-2xl overflow-hidden bg-[#f7f3f2]">
              <img
                src={LOCAL_IMAGES.milanFlagshipSalon}
                alt="SEPATUku Milano gallery displaying finished leather footwear"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ANATOMY EXPLORER */}
      <section className="bg-[#111315] text-white rounded-3xl p-8 sm:p-12 space-y-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8DCC4] block mb-2">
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
                type="button"
                onClick={() => setSelectedAnatomyTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedAnatomyTab === tab.id
                    ? 'bg-white text-[#111315]'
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
                <span className="text-xs font-bold uppercase tracking-widest text-[#E8DCC4]">
                  Upper Leather
                </span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">
                  1.8mm French Box Calfskin
                </h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  Sourced from historic tanneries in Normandy. Tanned using vegetable extracts to preserve breathability, supple tensile strength, and rich patina maturation.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div>
                    <span className="text-gray-400 block mb-0.5">Origin Region</span>
                    <span className="font-bold text-white">Normandy, France</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">Thickness</span>
                    <span className="font-bold text-white">1.8mm Full-Grain</span>
                  </div>
                </div>
              </>
            )}

            {selectedAnatomyTab === 'cork' && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-[#E8DCC4]">
                  Footbed Core
                </span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">
                  Granulated Portuguese Oak Cork
                </h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  Harvested sustainably from cork oak forests in Alentejo. Fills the midsole cavity to regulate moisture, insulate against pavement heat, and map your arch geometry.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div>
                    <span className="text-gray-400 block mb-0.5">Origin Region</span>
                    <span className="font-bold text-white">Alentejo, Portugal</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">Adaptability</span>
                    <span className="font-bold text-white">Custom Foot Impression</span>
                  </div>
                </div>
              </>
            )}

            {selectedAnatomyTab === 'welt' && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-[#E8DCC4]">
                  Structural Perimeter
                </span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">
                  360° Double-Stitched Leather Welt
                </h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  A continuous strip of vegetable-tanned shoulder leather sewn around the perimeter, enabling complete sole renewal without disturbing the upper last.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div>
                    <span className="text-gray-400 block mb-0.5">Stitch Density</span>
                    <span className="font-bold text-white">8 Stitches Per Inch</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">Resolability</span>
                    <span className="font-bold text-white">Lifetime Serviceable</span>
                  </div>
                </div>
              </>
            )}

            {selectedAnatomyTab === 'sole' && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-[#E8DCC4]">
                  Outsole Unit
                </span>
                <h3 className="font-bold text-2xl sm:text-3xl text-white">
                  Micro-Cellular Compound Outsole
                </h3>
                <p className="font-dmsans text-sm text-gray-300 leading-relaxed">
                  Engineered between Milan and Porto with biomorphic flex channels for wet cobblestone grip and featherlight all-day cushioning.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-dmsans">
                  <div>
                    <span className="text-gray-400 block mb-0.5">Engineering Lab</span>
                    <span className="font-bold text-white">Milan Sole Lab</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">Shock Absorption</span>
                    <span className="font-bold text-white">45% Impact Dampening</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-6 bg-white/5 rounded-2xl p-4 sm:p-6 aspect-4/3 flex items-center justify-center overflow-hidden border border-white/10">
            <img
              src={
                selectedAnatomyTab === 'calfskin'
                  ? LOCAL_IMAGES.craftLeatherBench
                  : selectedAnatomyTab === 'cork'
                  ? LOCAL_IMAGES.craftPortoLasts
                  : selectedAnatomyTab === 'welt'
                  ? LOCAL_IMAGES.craftHandStitching
                  : LOCAL_IMAGES.runnerMacro
              }
              alt="Selected footwear anatomy detail"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-xl transition-all duration-500"
            />
          </div>
        </div>
      </section>

      {/* PORTO & MILAN SALON GALLERY */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#747875]">
            VISUAL ARCHIVE
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl text-[#1c1b1b] tracking-tight">
            Inside Our Porto &amp; Milan Spaces
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="aspect-4/3 rounded-3xl overflow-hidden bg-[#f7f3f2] border border-[#e5e2e1]">
            <img
              src={LOCAL_IMAGES.craftPortoWorkshop}
              alt="Porto shoemaking studio overlooking azulejo facades"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="aspect-4/3 rounded-3xl overflow-hidden bg-[#f7f3f2] border border-[#e5e2e1]">
            <img
              src={LOCAL_IMAGES.portoShowroom}
              alt="Porto showroom and archival pattern library"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="aspect-4/3 rounded-3xl overflow-hidden bg-[#f7f3f2] border border-[#e5e2e1]">
            <img
              src={LOCAL_IMAGES.portoFittingSalon}
              alt="Private fitting salon with oak bench and leather swatches"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-[#f7f3f2] rounded-3xl p-10 sm:p-16 text-center space-y-6 border border-[#e5e2e1]">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#747875] block">
          EXPERIENCE THE QUALITY
        </span>
        <h2 className="font-extrabold text-3xl sm:text-4xl text-[#1c1b1b] max-w-2xl mx-auto tracking-tight">
          Wear the Art of Porto Cordwainery
        </h2>
        <p className="font-dmsans text-xs sm:text-sm text-[#444845] max-w-lg mx-auto leading-relaxed">
          Explore our limited Archival Vault releases crafted using these exact techniques, or schedule a private salon fitting.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('vault');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-4 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer shadow-md"
          >
            Explore Vault Sale
          </button>
          <button
            type="button"
            onClick={() => openBooking('visit')}
            className="px-8 py-4 rounded-full bg-white text-[#111315] border border-[#e5e2e1] text-xs font-bold uppercase tracking-widest hover:border-[#111315] transition-colors cursor-pointer"
          >
            Schedule Atelier Visit
          </button>
        </div>
      </section>

      {/* BESPOKE ATELIER CONSULTATION MODAL (replaces native browser alert) */}
      {bookingModalMode && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-label="Bespoke Atelier Consultation"
          onClick={() => setBookingModalMode(null)}
        >
          <div
            className="bg-[#F9F8F6] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 border border-[#E8DCC4] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBookingModalMode(null)}
              aria-label="Close consultation modal"
              className="absolute top-6 right-6 p-2 rounded-full bg-white border border-[#111315]/10 hover:bg-[#e5e2e1] cursor-pointer"
            >
              <X className="w-4 h-4 text-[#111315]" />
            </button>

            {bookingConfirmed ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700 block">
                  CONSULTATION LOGGED
                </span>
                <h3 className="font-extrabold text-2xl text-[#111315]">
                  {salonCity} Appointment Requested
                </h3>
                <p className="text-xs text-[#4A4E57] max-w-sm mx-auto leading-relaxed">
                  Our head cordwainer concierge has logged your EU {bookingSize} fitting dossier and sent calendar coordinates to <strong>{bookingEmail}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingModalMode(null)}
                  className="px-8 py-3.5 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  subscribeVip(bookingEmail);
                  setBookingConfirmed(true);
                }}
                className="space-y-5"
              >
                <div className="space-y-1 pr-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#964400] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    PRIVATE SALON CONCIERGE
                  </span>
                  <h3 className="font-extrabold text-2xl text-[#111315]">
                    {bookingModalMode === 'fitting'
                      ? 'Book 3D Foot & Last Fitting Scan'
                      : 'Schedule Private Atelier Visit'}
                  </h3>
                  <p className="text-xs text-[#4A4E57]">
                    Reserve a complimentary 45-minute one-on-one session with our last specialists.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#4A4E57] block">
                    Select Salon Location
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Porto Atelier', 'Milan Flagship'] as const).map((salon) => (
                      <button
                        key={salon}
                        type="button"
                        onClick={() => setSalonCity(salon)}
                        className={`py-3 px-4 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          salonCity === salon
                            ? 'bg-[#111315] text-white border-[#111315]'
                            : 'bg-white text-[#111315] border-[#111315]/15 hover:border-[#111315]'
                        }`}
                      >
                        {salon}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#4A4E57] block">
                      Collector Email
                    </label>
                    <input
                      type="email"
                      required
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      placeholder="collector@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#111315]/15 text-xs text-[#111315] focus:outline-none focus:border-[#111315]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#4A4E57] block">
                      Reference Size
                    </label>
                    <select
                      value={bookingSize}
                      onChange={(e) => setBookingSize(Number(e.target.value))}
                      className="w-full px-3 py-3 rounded-xl bg-white border border-[#111315]/15 text-xs font-bold text-[#111315] focus:outline-none"
                    >
                      {euSizes.map((sz) => (
                        <option key={sz} value={sz}>
                          EU {sz}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer shadow-md"
                >
                  Confirm Atelier Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

export default Craftsmanship;
