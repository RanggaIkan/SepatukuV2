import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FooterProps } from '../types';

const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  vipEmail,
  setVipEmail,
  vipSubmitted,
  setVipSubmitted
}) => {
  return (
    <footer className="bg-[#F9F8F6] border-t border-[#111315]/10 pt-16">
      {/* Running Marquee Banner */}
      <div className="overflow-hidden py-10 border-y border-[#111315]/10 mb-16 bg-white/50">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="font-cabinet text-4xl sm:text-6xl uppercase tracking-tight text-[#111315] font-extrabold mx-6">
            SEPATUku — DESIGNED FOR MOVEMENT — SEPATUku — DESIGNED FOR MOVEMENT — SEPATUku — DESIGNED FOR MOVEMENT —
          </span>
          <span className="font-cabinet text-4xl sm:text-6xl uppercase tracking-tight text-[#111315] font-extrabold mx-6">
            SEPATUku — DESIGNED FOR MOVEMENT — SEPATUku — DESIGNED FOR MOVEMENT — SEPATUku — DESIGNED FOR MOVEMENT —
          </span>
        </div>
      </div>

      {/* Footer Links & Newsletter */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16">
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center font-bold text-sm tracking-tighter">
              S
            </div>
            <span className="font-bold text-lg text-[#111315] tracking-wider uppercase">
              SEPATU<span className="font-light text-[#747875]">ku</span>
            </span>
          </div>
          <p className="font-general text-xs sm:text-sm text-[#4A4E57] max-w-[240px] leading-relaxed">
            Handcrafted in Porto &amp; Milan. Global shipping available. Limited production runs.
          </p>
        </div>

        <div>
          <h5 className="font-general uppercase text-xs font-bold text-[#111315] mb-5 tracking-wider">Collections</h5>
          <ul className="space-y-3 font-general text-xs sm:text-sm text-[#4A4E57]">
            <li><button onClick={() => setActiveTab('silhouettes')} className="hover:text-[#111315] transition-colors">The Runner</button></li>
            <li><button onClick={() => setActiveTab('silhouettes')} className="hover:text-[#111315] transition-colors">Urban Low-Top</button></li>
            <li><button onClick={() => setActiveTab('vault')} className="hover:text-[#111315] transition-colors font-medium text-[#111315]">Vault Sale</button></li>
            <li><button onClick={() => setActiveTab('archive')} className="hover:text-[#111315] transition-colors">Collaborations</button></li>
          </ul>
        </div>

        <div>
          <h5 className="font-general uppercase text-xs font-bold text-[#111315] mb-5 tracking-wider">Company</h5>
          <ul className="space-y-3 font-general text-xs sm:text-sm text-[#4A4E57]">
            <li><button onClick={() => setActiveTab('craftsmanship')} className="hover:text-[#111315] transition-colors">Our Craft</button></li>
            <li><button onClick={() => alert("Journal loaded")} className="hover:text-[#111315] transition-colors">Journal</button></li>
            <li><button onClick={() => alert("Stockists map loaded")} className="hover:text-[#111315] transition-colors">Stockists</button></li>
            <li><button onClick={() => alert("Sustainability report loaded")} className="hover:text-[#111315] transition-colors">Sustainability</button></li>
          </ul>
        </div>

        <div>
          <h5 className="font-general uppercase text-xs font-bold text-[#111315] mb-5 tracking-wider">Connect</h5>
          <p className="font-general text-xs text-[#4A4E57] mb-4">Subscribe for private vault access &amp; re-edition alerts.</p>
          <div className="relative border border-[#111315]/20 rounded-full overflow-hidden p-1 bg-white">
            <input
              type="email"
              placeholder="JOIN THE LIST"
              value={vipEmail}
              onChange={(e) => setVipEmail(e.target.value)}
              className="w-full bg-transparent pl-4 pr-10 py-2 text-xs font-general uppercase tracking-wider focus:outline-none text-[#111315]"
            />
            <button
              onClick={() => {
                if (vipEmail) {
                  setVipSubmitted(true);
                  setTimeout(() => setVipSubmitted(false), 3000);
                }
              }}
              className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {vipSubmitted && (
            <p className="text-[11px] font-bold text-emerald-600 mt-2">Added to Vault VIP list!</p>
          )}
        </div>
      </div>

      {/* Copyright Sub-bar */}
      <div className="border-t border-[#111315]/10 py-6 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-general text-[#4A4E57]">
          <span>© {new Date().getFullYear()} SEPATUku. Handcrafted in Porto &amp; Milan.</span>
          <div className="flex gap-6">
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-[#111315] transition-colors">Terms of Service</a>
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-[#111315] transition-colors">Privacy Policy</a>
            <a href="#shipping" onClick={(e) => e.preventDefault()} className="hover:text-[#111315] transition-colors">Shipping</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
