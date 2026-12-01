import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { LOCAL_IMAGES } from '../data/localImages';
import { BRAND_FOUNDED_YEAR } from '../data/products';
import { FooterProps } from '../types';

const EDITORIAL_NOTES: Record<string, { title: string; body: string }> = {
  journal: {
    title: 'Editorial Journal · Issue #04',
    body: 'Exploring biomorphic sole geometry, Normandy box calfskin patinas, and slow small-batch shoemaking between our Porto workshop and Milan design studio.'
  },
  stockists: {
    title: 'Global Salons & Stockists',
    body: 'Private fitting appointments available at Rua das Flores 42 (Porto), Via Montenapoleone 27 (Milan), and Rue Saint-Honoré (Paris).'
  },
  sustainability: {
    title: 'Material Traceability & Repair',
    body: '100% European vegetable-tanned leathers, Alentejo oak cork footbeds, and lifetime 360° Goodyear welt resoling to eliminate disposable footwear.'
  }
};

const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const { subscribeVip } = useShop();
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);
  const [activeEditorialKey, setActiveEditorialKey] = useState<string | null>(null);

  const handleNav = (tab: Parameters<typeof setActiveTab>[0]) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F9F8F6] border-t border-[#111315]/10 pt-16">
      {/* Running Marquee Banner */}
      <div className="overflow-hidden py-10 border-y border-[#111315]/10 mb-16 bg-white/50">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="font-cabinet text-4xl sm:text-6xl uppercase tracking-tight text-[#111315] font-extrabold mx-6">
            SEPATUku — DESIGNED FOR MOVEMENT — PORTO &amp; MILAN EST. {BRAND_FOUNDED_YEAR} — SEPATUku — DESIGNED FOR MOVEMENT —
          </span>
          <span className="font-cabinet text-4xl sm:text-6xl uppercase tracking-tight text-[#111315] font-extrabold mx-6">
            SEPATUku — DESIGNED FOR MOVEMENT — PORTO &amp; MILAN EST. {BRAND_FOUNDED_YEAR} — SEPATUku — DESIGNED FOR MOVEMENT —
          </span>
        </div>
      </div>

      {/* Inline Editorial Info Card (replaces native browser alerts) */}
      {activeEditorialKey && EDITORIAL_NOTES[activeEditorialKey] && (
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 mb-10">
          <div className="p-6 rounded-2xl bg-white border border-[#E8DCC4] shadow-sm flex items-start justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#964400] block">
                SEPATUku Maison Dossier
              </span>
              <h4 className="font-bold text-sm text-[#111315]">
                {EDITORIAL_NOTES[activeEditorialKey].title}
              </h4>
              <p className="text-xs text-[#4A4E57] leading-relaxed">
                {EDITORIAL_NOTES[activeEditorialKey].body}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveEditorialKey(null)}
              aria-label="Close info note"
              className="p-1.5 rounded-full hover:bg-[#F9F8F6] text-[#4A4E57] hover:text-[#111315] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Footer Links & Newsletter */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16">
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <img
              src={LOCAL_IMAGES.sepatukuLogo}
              alt="SEPATUku Crest"
              className="w-9 h-9 rounded-full object-cover bg-white shadow-2xs"
            />
            <span className="font-bold text-lg text-[#111315] tracking-wider uppercase">
              SEPATU<span className="font-light text-[#747875]">ku</span>
            </span>
          </div>
          <p className="font-general text-xs sm:text-sm text-[#4A4E57] max-w-[250px] leading-relaxed">
            Est. {BRAND_FOUNDED_YEAR} in Porto &amp; Milan. Handcrafted small-batch footwear with complimentary global express freight.
          </p>
        </div>

        <div>
          <h5 className="font-general uppercase text-xs font-bold text-[#111315] mb-5 tracking-wider">
            Collections
          </h5>
          <ul className="space-y-3 font-general text-xs sm:text-sm text-[#4A4E57]">
            <li>
              <button
                type="button"
                onClick={() => handleNav('silhouettes')}
                className="hover:text-[#111315] transition-colors cursor-pointer"
              >
                The Runner 01
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('silhouettes')}
                className="hover:text-[#111315] transition-colors cursor-pointer"
              >
                Court Low &amp; Mules
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('vault')}
                className="hover:text-[#111315] transition-colors font-medium text-[#111315] cursor-pointer"
              >
                Private Vault Sale
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('archive')}
                className="hover:text-[#111315] transition-colors cursor-pointer"
              >
                Permanent Archive
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-general uppercase text-xs font-bold text-[#111315] mb-5 tracking-wider">
            Maison
          </h5>
          <ul className="space-y-3 font-general text-xs sm:text-sm text-[#4A4E57]">
            <li>
              <button
                type="button"
                onClick={() => handleNav('craftsmanship')}
                className="hover:text-[#111315] transition-colors cursor-pointer"
              >
                Porto Cordwainery
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveEditorialKey('journal')}
                className="hover:text-[#111315] transition-colors cursor-pointer"
              >
                Editorial Journal
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveEditorialKey('stockists')}
                className="hover:text-[#111315] transition-colors cursor-pointer"
              >
                Salons &amp; Stockists
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveEditorialKey('sustainability')}
                className="hover:text-[#111315] transition-colors cursor-pointer"
              >
                Traceability &amp; Repair
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-general uppercase text-xs font-bold text-[#111315] mb-5 tracking-wider">
            Connect
          </h5>
          <p className="font-general text-xs text-[#4A4E57] mb-4">
            Subscribe for private vault keys &amp; archival re-edition alerts.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (subscribeVip(vipEmail)) {
                setVipSubmitted(true);
                setVipEmail('');
                window.setTimeout(() => setVipSubmitted(false), 3500);
              }
            }}
            className="relative border border-[#111315]/20 rounded-full overflow-hidden p-1 bg-white"
          >
            <input
              type="email"
              required
              placeholder="JOIN THE LIST"
              value={vipEmail}
              onChange={(e) => setVipEmail(e.target.value)}
              aria-label="Subscribe for VIP Vault access"
              className="w-full bg-transparent pl-4 pr-10 py-2 text-xs font-general uppercase tracking-wider focus:outline-none text-[#111315]"
            />
            <button
              type="submit"
              aria-label="Submit VIP email"
              className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {vipSubmitted && (
            <p className="text-[11px] font-bold text-emerald-700 mt-2">
              Added to Private Vault VIP ledger!
            </p>
          )}
        </div>
      </div>

      {/* Copyright Sub-bar */}
      <div className="border-t border-[#111315]/10 py-6 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-general text-[#4A4E57]">
          <span>
            © {new Date().getFullYear()} SEPATUku · Est. {BRAND_FOUNDED_YEAR} in Porto &amp; Milan.
          </span>
          <div className="flex gap-6">
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="hover:text-[#111315] transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="hover:text-[#111315] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#shipping"
              onClick={(e) => {
                e.preventDefault();
                setActiveEditorialKey('sustainability');
              }}
              className="hover:text-[#111315] transition-colors"
            >
              Shipping &amp; Care
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
