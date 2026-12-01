import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  FileText,
  Key,
  MapPin,
  PackageCheck,
  Printer,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { ActiveTab, ImageViewMode } from '../types';

interface ConfirmationReceiptPageProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function ConfirmationReceipt({ setActiveTab }: ConfirmationReceiptPageProps) {
  const { isAuthenticated } = useAuth();
  const { completedOrder, products } = useShop();

  const [imageViewMode, setImageViewMode] = useState<ImageViewMode>('studio');
  const [downloadToast, setDownloadToast] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!completedOrder) {
    return (
      <main className="w-full bg-[#F9F8F6] min-h-screen text-[#111315] pt-36 pb-24 px-6">
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-[#E8DCC4] p-10 sm:p-14 text-center space-y-5 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#F9F8F6] border border-[#E8DCC4] text-[#964400] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#964400] block">
            VAULT RECEIPT LEDGER
          </span>
          <h1 className="font-extrabold text-2xl sm:text-3xl text-[#111315]">
            No Active Allocation Receipt Yet
          </h1>
          <p className="text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
            Reserve a silhouette from the Private Vault to mint your numbered Porto Atelier serial certificate and official receipt.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('vault')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer"
          >
            <span>Explore Vault Silhouettes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>
    );
  }

  const primaryItem = completedOrder.items[0];
  const fallbackImage = products[0].image;

  return (
    <main className="w-full bg-[#F9F8F6] min-h-screen text-[#111315] pb-24 pt-28">
      {/* Top Status Header Bar */}
      <div className="max-w-[1280px] mx-auto px-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#111315]/10 pb-6">
        <button
          type="button"
          onClick={() => {
            setActiveTab('vault');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#111315] hover:text-[#005ab4] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Return to Private Vault</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 bg-[#111315] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>CRYPTOGRAPHIC RECEIPT VERIFIED</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setDownloadToast(true);
              window.setTimeout(() => setDownloadToast(false), 3500);
              window.print();
            }}
            aria-label="Print Official Vault Receipt"
            title="Print Official Vault Receipt"
            className="p-2.5 rounded-full bg-white border border-[#111315]/15 hover:bg-[#111315] hover:text-white transition-all cursor-pointer text-gray-700 shadow-2xs"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1280px] mx-auto px-6 space-y-10">
        {downloadToast && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
            <span>Authenticated serial pass ({completedOrder.serialNumber}) prepared for export.</span>
            <Check className="w-4 h-4" />
          </div>
        )}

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
                Vault Order #{completedOrder.orderId}
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed">
                Issued on{' '}
                <span className="font-bold text-white">
                  {completedOrder.date} at {completedOrder.time}
                </span>{' '}
                for <span className="font-bold text-white">{completedOrder.customerName}</span> (
                {completedOrder.email}). Your serial ownership pass has been minted to the Porto Atelier Registry.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shrink-0 w-full md:w-80 space-y-3 text-center sm:text-left">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-amber-300">
                <span>SERIAL NO.</span>
                <ShieldCheck className="w-4 h-4 text-amber-300" />
              </div>
              <p className="font-mono text-lg font-bold text-white tracking-widest">
                {completedOrder.serialNumber}
              </p>
              <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                <span>COLLECTOR ALLOCATION PASS</span>
                <span className="text-emerald-400">AUTHENTICATED</span>
              </div>
            </div>
          </div>
        </div>

        {/* TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#111315]/10 shadow-sm space-y-6">
              <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#e5e2e1] pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#964400] block">
                    ALLOCATED SILHOUETTE
                  </span>
                  <h2 className="text-xl font-extrabold uppercase text-[#111315]">
                    {primaryItem?.name}
                  </h2>
                </div>
                <div className="flex bg-[#f1edec] p-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={() => setImageViewMode('studio')}
                    className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      imageViewMode === 'studio'
                        ? 'bg-[#111315] text-white shadow-xs'
                        : 'text-[#747875]'
                    }`}
                  >
                    Primary View
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageViewMode('editorial')}
                    className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      imageViewMode === 'editorial'
                        ? 'bg-[#111315] text-white shadow-xs'
                        : 'text-[#747875]'
                    }`}
                  >
                    Alternate Angle
                  </button>
                </div>
              </div>

              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-[#f9f8f6] border border-gray-200 group">
                <img
                  src={
                    imageViewMode === 'editorial' && primaryItem?.editorialImage
                      ? primaryItem.editorialImage
                      : primaryItem?.image || fallbackImage
                  }
                  alt={primaryItem?.name || 'Reserved Silhouette'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 bg-[#111315]/90 backdrop-blur-md text-white px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 border border-white/20 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{primaryItem?.colorway}</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-white/95 text-[#111315] px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest border border-gray-300 shadow-sm">
                  SIZE EU {primaryItem?.size}
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-[#181c22] to-[#111315] text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-amber-500/30">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <QrCode className="w-5 h-5 text-amber-400" />
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                      Digital Serial Pass
                    </span>
                  </div>
                  <p className="text-xs text-gray-300">
                    Save your authenticated ownership pass directly to your mobile wallet.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDownloadToast(true);
                    window.setTimeout(() => setDownloadToast(false), 3500);
                  }}
                  className="px-6 py-3 rounded-xl bg-white text-[#111315] font-bold text-xs uppercase tracking-wider hover:bg-amber-100 transition-colors cursor-pointer shrink-0 shadow-sm flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Save Serial Pass</span>
                </button>
              </div>
            </div>

            {/* LOGISTICS TIMELINE */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#111315]/10 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-[#e5e2e1] pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#964400] block">
                    LIVE LOGISTICS FREIGHT
                  </span>
                  <h3 className="text-lg font-extrabold text-[#111315]">Fulfillment Pipeline</h3>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  ON SCHEDULE
                </span>
              </div>
              <div className="relative pt-2 pb-4">
                <div className="absolute top-7 left-6 right-6 h-1 bg-gray-200" />
                <div className="absolute top-7 left-6 w-1/2 h-1 bg-[#111315]" />
                <div className="grid grid-cols-4 gap-2 relative z-10 text-center">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[#111315] text-white flex items-center justify-center mx-auto ring-4 ring-white shadow-md">
                      <Check className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#111315]">
                      1. Allocated
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[#964400] text-white flex items-center justify-center mx-auto ring-4 ring-white shadow-md animate-pulse">
                      <Clock className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#964400]">
                      2. Waxing
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-white text-gray-400 border-2 border-gray-300 flex items-center justify-center mx-auto">
                      <Truck className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      3. DHL Air
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-white text-gray-400 border-2 border-gray-300 flex items-center justify-center mx-auto">
                      <PackageCheck className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      4. Delivered
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FINANCIAL SUMMARY */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#111315]/10 shadow-md space-y-6">
              <div className="flex justify-between items-center border-b border-[#e5e2e1] pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                    ITEMIZED BREAKDOWN
                  </span>
                  <h2 className="text-xl font-extrabold uppercase text-[#111315]">
                    Official Receipt
                  </h2>
                </div>
                <FileText className="w-6 h-6 text-[#964400]" />
              </div>

              <div className="space-y-3.5">
                {completedOrder.items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}-${item.colorway}`}
                    className="flex gap-4 p-3 rounded-2xl bg-[#F9F8F6] border border-gray-200 items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] font-bold text-[#964400] uppercase tracking-wider block">
                        {item.category}
                      </span>
                      <p className="font-extrabold text-xs text-[#111315] uppercase truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        EU {item.size} · {item.colorway} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="font-extrabold text-sm text-[#111315] shrink-0">
                      €{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-[#e5e2e1] text-xs font-semibold text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#111315]">€{completedOrder.subtotal}.00</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Vault Member Discount (21%)</span>
                  <span>-€{completedOrder.discount}.00</span>
                </div>
                <div className="flex justify-between">
                  <span>DHL Express Air Freight</span>
                  <span className="font-bold text-emerald-700">COMPLIMENTARY</span>
                </div>
                <div className="pt-4 border-t-2 border-[#111315] flex justify-between items-center text-base font-extrabold text-[#111315]">
                  <span>Total Amount Paid</span>
                  <span className="text-xl text-[#111315]">€{completedOrder.total}.00</span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-between text-xs font-bold text-gray-700">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-gray-500" />
                  <span>{completedOrder.paymentMethod}</span>
                </div>
                <span className="text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider">
                  Approved
                </span>
              </div>

              <div className="p-4 bg-[#F9F8F6] rounded-2xl border border-gray-200 space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  <MapPin className="w-3.5 h-3.5 text-[#964400]" />
                  <span>Delivery Destination</span>
                </div>
                <p className="text-xs font-extrabold text-[#111315]">
                  {completedOrder.customerName}
                </p>
                <p className="text-xs text-gray-600">
                  {completedOrder.shippingAddress.street}, {completedOrder.shippingAddress.city},{' '}
                  {completedOrder.shippingAddress.country}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab(isAuthenticated ? 'dashboard' : 'auth')}
                className="w-full py-3.5 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>
                  {isAuthenticated
                    ? 'Open Collector Dashboard'
                    : 'Sign In to Sync Collector Dashboard'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#111315] text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl border border-amber-500/30">
              <div className="flex items-center gap-2 text-amber-300 text-[10px] font-bold uppercase tracking-[0.2em]">
                <Key className="w-4 h-4" />
                <span>PRIVATE COLLECTOR TOKEN</span>
              </div>
              <h3 className="text-lg font-extrabold text-white">Access Season 05 Secret Vault</h3>
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  readOnly
                  value="SEPATU-VAULT-2026-VIP"
                  aria-label="Season 05 VIP Access Code"
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-xs font-mono font-bold text-amber-300 tracking-wider text-center select-all"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard?.writeText) {
                      navigator.clipboard.writeText('SEPATU-VAULT-2026-VIP').catch(() => undefined);
                    }
                    setCopiedCode(true);
                    window.setTimeout(() => setCopiedCode(false), 3000);
                  }}
                  className="px-5 py-3 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-300 transition-colors cursor-pointer shrink-0 flex items-center gap-1.5"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Copied!' : 'Copy Key'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
