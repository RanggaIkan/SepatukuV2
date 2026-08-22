import React from 'react';
import { ArrowLeft, Check, CheckCircle2, Clock, CreditCard, Download, FileText, Key, MapPin, PackageCheck, Printer, QrCode, ShieldCheck, Sparkles, Truck } from 'lucide-react';

interface ConfirmationReceiptProps {
  completedOrder: any;
  setActiveTab: (tab: string) => void;
  selectedSize: number;
  imageViewMode: 'studio' | 'editorial';
  setImageViewMode: (mode: 'studio' | 'editorial') => void;
  setDownloadToast: (val: boolean) => void;
  downloadToast: boolean;
  copiedCode: boolean;
  setCopiedCode: (val: boolean) => void;
  VAULT_PRODUCTS: any[];
}

export default function ConfirmationReceipt({
  completedOrder,
  setActiveTab,
  selectedSize,
  imageViewMode,
  setImageViewMode,
  setDownloadToast,
  downloadToast,
  copiedCode,
  setCopiedCode,
  VAULT_PRODUCTS
}: ConfirmationReceiptProps) {
  return (
    <div className="w-full bg-[#f6f5f2] min-h-screen text-[#181c22] pb-24 pt-28">
      {/* Top Status Header Bar */}
      <div className="max-w-[1280px] mx-auto px-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#c1c6d5]/30 pb-6">
        <button
          onClick={() => { setActiveTab('vault'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#005ab4] hover:text-[#181c22] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Return to Private Vault</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 bg-[#181c22] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>CRYPTOGRAPHIC RECEIPT VERIFIED</span>
          </span>
          <button
            onClick={() => {
              setDownloadToast(true);
              setTimeout(() => setDownloadToast(false), 3500);
              window.print();
            }}
            className="p-2.5 rounded-full bg-white border border-[#c1c6d5]/40 hover:bg-[#181c22] hover:text-white transition-all cursor-pointer text-gray-700 shadow-2xs"
            title="Print Official Vault Receipt"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        {/* HERO RECEIPT CARD HEADER */}
        <div className="relative bg-gradient-to-br from-[#181c22] via-[#242930] to-[#111315] text-white rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl border border-white/10">
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-[#005ab4]/20 blur-3xl pointer-events-none" />
          <div className="absolute right-12 bottom-6 opacity-5 font-serif-italic text-8xl font-black text-white pointer-events-none select-none">
            SEPATUku
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-[0.25em] px-3.5 py-1.5 rounded-full border border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>RESERVATION CONFIRMED — ALLOCATED FROM PORTO ATELIER</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Vault Order #{completedOrder?.orderId || 'SPT-894120'}
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed">
                Issued on <span className="font-bold text-white">{completedOrder?.date || 'July 28, 2026'} at {completedOrder?.time || '11:25 AM'}</span> for <span className="font-bold text-white">{completedOrder?.customerName || 'Alessandro Vance'}</span>. Your serial ownership pass has been minted to the Porto Atelier Registry.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shrink-0 w-full md:w-80 space-y-3 text-center sm:text-left">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-amber-300">
                <span>SERIAL NO.</span>
                <ShieldCheck className="w-4 h-4 text-amber-300" />
              </div>
              <p className="font-mono text-lg font-bold text-white tracking-widest">
                {completedOrder?.serialNumber || 'PORTO-042-819/500'}
              </p>
              <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                <span>TIER 01 COLLECTOR PASS</span>
                <span className="text-emerald-400">AUTHENTICATED</span>
              </div>
            </div>
          </div>
        </div>

        {/* TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#c1c6d5]/40 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-[#e5e2e1] pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#005ab4] block">ARCHITECTURAL DECONSTRUCTION</span>
                  <h2 className="text-xl font-extrabold uppercase text-[#181c22]">
                    {completedOrder?.items[0]?.name || 'COURT LOW ARCHIVE'}
                  </h2>
                </div>
                <div className="flex bg-[#f1edec] p-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  <button
                    onClick={() => setImageViewMode('studio')}
                    className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${imageViewMode === 'studio' ? 'bg-[#181c22] text-white shadow-xs' : 'text-[#747875]'}`}
                  >
                    Studio Angle
                  </button>
                  <button
                    onClick={() => setImageViewMode('editorial')}
                    className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${imageViewMode === 'editorial' ? 'bg-[#181c22] text-white shadow-xs' : 'text-[#747875]'}`}
                  >
                    On-Foot View
                  </button>
                </div>
              </div>

              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-[#f9f8f6] border border-gray-200 group">
                <img
                  src={
                    imageViewMode === 'editorial' && completedOrder?.items[0]?.editorialImage
                      ? completedOrder.items[0].editorialImage
                      : (completedOrder?.items[0]?.image || VAULT_PRODUCTS[0].image)
                  }
                  alt={completedOrder?.items[0]?.name || 'Purchased Sneaker'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-6 left-6 bg-[#181c22]/90 backdrop-blur-md text-white px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 border border-white/20 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>360° Hand-Stitched Goodyear Welt</span>
                </div>
                <div className="absolute top-6 right-6 bg-[#181c22]/90 backdrop-blur-md text-white px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 border border-white/20 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Tanneries de Puy French Calfskin</span>
                </div>
                <div className="absolute bottom-6 right-6 bg-white/95 text-[#181c22] px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest border border-gray-300 shadow-sm">
                  SIZE EU {completedOrder?.items[0]?.size || selectedSize}
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-gray-900 to-black text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-amber-500/30">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <QrCode className="w-5 h-5 text-amber-400" />
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-300">Apple Wallet Pass</span>
                  </div>
                  <p className="text-xs text-gray-300">Add your authenticated serial certificate directly to Apple Wallet.</p>
                </div>
                <button
                  onClick={() => {
                    setDownloadToast(true);
                    setTimeout(() => setDownloadToast(false), 3500);
                  }}
                  className="px-6 py-3 rounded-xl bg-white text-[#181c22] font-bold text-xs uppercase tracking-wider hover:bg-amber-100 transition-colors cursor-pointer shrink-0 shadow-sm flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Add to Apple Wallet</span>
                </button>
              </div>
            </div>

            {/* LOGISTICS TIMELINE */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#c1c6d5]/40 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-[#e5e2e1] pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#005ab4] block">LIVE LOGISTICS FREIGHT</span>
                  <h3 className="text-lg font-extrabold text-[#181c22]">Fulfillment Pipeline</h3>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">ON SCHEDULE</span>
              </div>
              <div className="relative pt-2 pb-4">
                <div className="absolute top-7 left-6 right-6 h-1 bg-gray-200 -z-0" />
                <div className="absolute top-7 left-6 w-1/2 h-1 bg-[#005ab4] -z-0" />
                <div className="grid grid-cols-4 gap-2 relative z-10 text-center">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[#005ab4] text-white flex items-center justify-center mx-auto ring-4 ring-white shadow-md"><Check className="w-5 h-5" /></div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#181c22]">1. Vault Allocated</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[#005ab4] text-white flex items-center justify-center mx-auto ring-4 ring-white shadow-md animate-pulse"><Clock className="w-5 h-5" /></div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#005ab4]">2. Hand Polishing</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-white text-gray-400 border-2 border-gray-300 flex items-center justify-center mx-auto"><Truck className="w-5 h-5" /></div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">3. DHL Air Freight</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-white text-gray-400 border-2 border-gray-300 flex items-center justify-center mx-auto"><PackageCheck className="w-5 h-5" /></div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">4. Delivered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FINANCIAL SUMMARY */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#c1c6d5]/40 shadow-md space-y-6">
              <div className="flex justify-between items-center border-b border-[#e5e2e1] pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">ITEMIZED BREAKDOWN</span>
                  <h2 className="text-xl font-extrabold uppercase text-[#181c22]">Official Receipt</h2>
                </div>
                <FileText className="w-6 h-6 text-[#005ab4]" />
              </div>
              <div className="space-y-4">
                {(completedOrder?.items || [{ id: 1, name: 'COURT LOW ARCHIVE', category: 'ARCHIVAL SILHOUETTE', price: 280, image: VAULT_PRODUCTS[0].image, size: 42, quantity: 1 }]).map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-4 p-3 rounded-2xl bg-[#f9f8f6] border border-gray-200 items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                    <div className="flex-1">
                      <span className="text-[9px] font-bold text-[#005ab4] uppercase tracking-wider block">{item.category}</span>
                      <p className="font-extrabold text-xs text-[#181c22] uppercase">{item.name}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5">Size: EU {item.size} | Qty: {item.quantity}</p>
                    </div>
                    <span className="font-extrabold text-sm text-[#181c22]">€{item.price}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3 pt-4 border-t border-[#e5e2e1] text-xs font-semibold text-gray-600">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-bold text-[#181c22]">€{completedOrder?.subtotal || 280}.00</span></div>
                <div className="flex justify-between text-emerald-600 font-bold"><span>Vault VIP Discount (21%)</span><span>-€{completedOrder?.discount || 58}.80</span></div>
                <div className="flex justify-between"><span>DHL Express Air Freight</span><span className="font-bold text-emerald-600">COMPLIMENTARY</span></div>
                <div className="pt-4 border-t-2 border-[#181c22] flex justify-between items-center text-base font-extrabold text-[#181c22]">
                  <span>Total Amount Paid</span>
                  <span className="text-xl text-[#005ab4]">€{completedOrder?.total || 222}.00</span>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-between text-xs font-bold text-gray-700">
                <div className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-gray-500" /><span>{completedOrder?.paymentMethod || 'Apple Pay (•••• 8842)'}</span></div>
                <span className="text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider">Approved</span>
              </div>
              <div className="p-4 bg-[#f9f8f6] rounded-2xl border border-gray-200 space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  <MapPin className="w-3.5 h-3.5 text-[#005ab4]" />
                  <span>Delivery Address</span>
                </div>
                <p className="text-xs font-extrabold text-[#181c22]">{completedOrder?.customerName || 'Alessandro Vance'}</p>
                <p className="text-xs text-gray-600">
                  {completedOrder?.shippingAddress.street || 'Via Montenapoleone 27, Apt 4B'}, {completedOrder?.shippingAddress.city || 'Milan'}, {completedOrder?.shippingAddress.country || 'Italy'}
                </p>
              </div>
            </div>

            <div className="bg-[#181c22] text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl border border-amber-500/30">
              <div className="flex items-center gap-2 text-amber-300 text-[10px] font-bold uppercase tracking-[0.2em]">
                <Key className="w-4 h-4" />
                <span>PRIVATE DISCORD &amp; VIP TOKEN</span>
              </div>
              <h3 className="text-lg font-extrabold text-white">Access Season 05 Secret Vault</h3>
              <div className="flex gap-2 pt-2">
                <input type="text" readOnly value="SEPATU-VAULT-2026-VIP" className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-xs font-mono font-bold text-amber-300 tracking-wider text-center select-all" />
                <button
                  onClick={() => { setCopiedCode(true); setTimeout(() => setCopiedCode(false), 3000); }}
                  className="px-5 py-3 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-300 transition-colors cursor-pointer shrink-0 flex items-center gap-1.5"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                  <span>{copiedCode ? 'Copied!' : 'Copy Key'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}