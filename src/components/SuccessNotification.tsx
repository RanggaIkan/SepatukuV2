import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Key,
  Sparkles,
  X
} from 'lucide-react';
import { VAULT_PRODUCTS } from '../data/products';
import { SuccessNotificationProps } from '../types';

const SuccessNotification: React.FC<SuccessNotificationProps> = ({
  showSuccessNotification,
  setShowSuccessNotification,
  completedOrder,
  setActiveTab
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);

  if (!showSuccessNotification || !completedOrder) return null;

  const primaryItem = completedOrder.items[0];
  const additionalItemsCount = completedOrder.items.reduce((sum, i) => sum + i.quantity, 0) - (primaryItem?.quantity ?? 0);

  const handleCopyKey = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText('SEPATU-VAULT-2026-VIP').catch(() => undefined);
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-label="Allocation Pass Minted"
    >
      <div className="bg-[#181c22] text-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 space-y-7 shadow-2xl relative border border-emerald-500/30 overflow-hidden">
        {/* Background Glow Overlay */}
        <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#005ab4]/20 blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={() => setShowSuccessNotification(false)}
          aria-label="Close confirmation modal"
          className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Glowing Success Seal Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping opacity-75" />
            <div className="relative w-18 h-18 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-xl ring-8 ring-emerald-500/20">
              <CheckCircle2 className="w-9 h-9 text-white" />
            </div>
          </div>

          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>VAULT RESERVATION SUCCESSFUL</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white pt-2">
              Allocation Pass Minted
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-medium max-w-md mx-auto">
              Reserved for <span className="text-white font-semibold">{completedOrder.customerName}</span>. Serial pass key has been recorded in your vault ledger.
            </p>
          </div>
        </div>

        {/* Itemized Specs Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-center gap-5 pb-4 border-b border-white/10">
            <img
              src={primaryItem?.image || VAULT_PRODUCTS[0].image}
              alt={primaryItem?.name || 'Reserved Silhouette'}
              className="w-24 h-24 object-cover rounded-xl border border-white/20 shrink-0"
            />
            <div className="flex-1 text-center sm:text-left space-y-1">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">
                PORTO ATELIER RELEASE
              </span>
              <p className="font-extrabold text-lg text-white uppercase tracking-wide">
                {primaryItem?.name}
                {additionalItemsCount > 0 && (
                  <span className="ml-2 text-xs font-semibold text-amber-300">
                    +{additionalItemsCount} more
                  </span>
                )}
              </p>
              <p className="text-xs text-gray-300">
                Size: <span className="font-bold text-white">EU {primaryItem?.size}</span> · Colorway:{' '}
                <span className="font-bold text-white">{primaryItem?.colorway}</span> · Qty:{' '}
                <span className="font-bold text-white">{primaryItem?.quantity}</span>
              </p>
              <div className="pt-1 flex flex-wrap gap-2 justify-center sm:justify-start">
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-mono font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                  ORDER #{completedOrder.orderId}
                </span>
                <span className="text-[9px] bg-amber-500/20 text-amber-300 font-mono font-bold px-2 py-0.5 rounded border border-amber-500/30">
                  {completedOrder.serialNumber}
                </span>
                <span className="text-[9px] bg-white/10 text-white font-mono font-bold px-2 py-0.5 rounded border border-white/20">
                  PAID €{completedOrder.total}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center text-xs">
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">
                STATUS
              </span>
              <span className="font-bold text-emerald-400">Allocated &amp; Polished</span>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">
                DISPATCH ORIGIN
              </span>
              <span className="font-bold text-white">Porto Atelier</span>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10 col-span-2 sm:col-span-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">
                CARRIER
              </span>
              <span className="font-bold text-sky-400">DHL Express Air</span>
            </div>
          </div>
        </div>

        {/* Cryptographic Key Quick Copy Bar */}
        <div className="p-4 bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 rounded-2xl border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-0.5 text-center sm:text-left">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start text-amber-300 text-[10px] font-bold uppercase tracking-wider">
              <Key className="w-3.5 h-3.5" />
              <span>Private Collector Access Key</span>
            </div>
            <p className="text-xs font-mono font-bold text-white tracking-wider">
              SEPATU-VAULT-2026-VIP
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyKey}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 shadow-sm"
          >
            {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedCode ? 'Copied!' : 'Copy Key'}</span>
          </button>
        </div>

        {downloadToast && (
          <div className="px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold text-center">
            Serial certificate pass prepared for your mobile wallet ({completedOrder.serialNumber}).
          </div>
        )}

        {/* Primary Call to Action Buttons */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setShowSuccessNotification(false);
              setActiveTab('confirmation');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full bg-[#005ab4] hover:bg-[#004890] text-white py-4 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
          >
            <FileText className="w-4 h-4" />
            <span>View Cryptographic Receipt</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 gap-3 text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => {
                setDownloadToast(true);
                window.setTimeout(() => setDownloadToast(false), 3500);
              }}
              className="py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-white/10"
            >
              <Download className="w-4 h-4" />
              <span>Wallet Pass</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSuccessNotification(false)}
              className="py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-white/10"
            >
              <span>Continue Browsing</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessNotification;
