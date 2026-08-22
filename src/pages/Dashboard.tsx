import React, { useState } from 'react';
import { Box, Check, Download, FileText, Key, Lock, Navigation, Plane, Printer, Settings, ShieldCheck, Sliders, Sparkles, Truck } from 'lucide-react';

interface DashboardProps {
  userProfile: any;
  setUserProfile: (profile: any) => void;
  completedOrder: any;
  VAULT_PRODUCTS: any[];
  copiedCode: boolean;
  setCopiedCode: (val: boolean) => void;
  settingsSaveToast: boolean;
  setSettingsSaveToast: (val: boolean) => void;
}

export default function Dashboard({
  userProfile,
  setUserProfile,
  completedOrder,
  VAULT_PRODUCTS,
  copiedCode,
  setCopiedCode,
  settingsSaveToast,
  setSettingsSaveToast
}: DashboardProps) {
  const [dashboardTab, setDashboardTab] = useState<'overview' | 'private-vault' | 'orders' | 'settings'>('overview');
  const [orderSubView, setOrderSubView] = useState<'tracking' | 'summary'>('tracking');

  return (
    <div className="w-full bg-[#f6f5f2] min-h-screen text-[#181c22] pb-24 pt-28">
      {/* 1. TOP COLLECTOR HERO PROFILE BANNER */}
      <div className="max-w-[1280px] mx-auto px-6 mb-8">
        <div className="bg-[#181c22] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl border border-white/10">
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#005ab4]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-200 to-yellow-100 text-[#181c22] font-black text-2xl sm:text-3xl flex items-center justify-center shadow-lg ring-4 ring-white/10">
                  AV
                </div>
                <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md shadow-sm border border-emerald-400">VERIFIED</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-amber-400/30">TIER 01 MASTER COLLECTOR</span>
                  <span className="text-gray-400 text-xs font-mono">ID: SEPATU-VIP-8842</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">{userProfile.name}</h1>
                <p className="text-xs text-gray-300 font-medium">Member since <span className="text-white font-bold">2023</span> | Porto Priority: <span className="text-emerald-400 font-bold">ACTIVE</span></p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shrink-0 w-full md:w-auto flex flex-row md:flex-col justify-between items-center md:items-end gap-3 text-right">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">BESPOKE FIT PROFILE</span>
                <p className="text-sm font-extrabold text-white">EU {userProfile.euSize} | {userProfile.footWidth}</p>
              </div>
              <button onClick={() => setDashboardTab('settings')} className="px-4 py-2 rounded-xl bg-white text-[#181c22] font-bold text-xs uppercase tracking-wider hover:bg-amber-100 transition-colors cursor-pointer shadow-sm flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                <span>Edit Fit Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SUB-NAVIGATION DASHBOARD TABS */}
      <div className="max-w-[1280px] mx-auto px-6 mb-8">
        <div className="bg-white rounded-2xl p-2 border border-[#c1c6d5]/40 shadow-xs flex items-center gap-2 overflow-x-auto scrollbar-none">
          <button onClick={() => setDashboardTab('overview')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${dashboardTab === 'overview' ? 'bg-[#181c22] text-white shadow-md' : 'text-gray-600 hover:text-black hover:bg-gray-100'}`}>
            <Box className="w-4 h-4" /><span>1. Collector Overview</span>
          </button>
          <button onClick={() => setDashboardTab('private-vault')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${dashboardTab === 'private-vault' ? 'bg-[#181c22] text-white shadow-md' : 'text-gray-600 hover:text-black hover:bg-gray-100'}`}>
            <Lock className="w-4 h-4 text-amber-400" /><span>2. Private Vault</span>
          </button>
          <button onClick={() => setDashboardTab('orders')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${dashboardTab === 'orders' ? 'bg-[#181c22] text-white shadow-md' : 'text-gray-600 hover:text-black hover:bg-gray-100'}`}>
            <Truck className="w-4 h-4 text-sky-400" /><span>3. Orders &amp; Live Freight</span>
          </button>
          <button onClick={() => setDashboardTab('settings')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${dashboardTab === 'settings' ? 'bg-[#181c22] text-white shadow-md' : 'text-gray-600 hover:text-black hover:bg-gray-100'}`}>
            <Settings className="w-4 h-4" /><span>4. Atelier Settings</span>
          </button>
        </div>
      </div>

      {/* 3. DASHBOARD TAB CONTENT */}
      <div className="max-w-[1280px] mx-auto px-6">
        {dashboardTab === 'overview' && (
          <div className="space-y-10 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-[#c1c6d5]/40 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">FOOTWEAR PORTFOLIO</span>
                <p className="text-3xl font-extrabold text-[#181c22]">€1,140.00</p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full"><Sparkles className="w-3 h-3" /> 3 Pairs Owned</span>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-[#c1c6d5]/40 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">ACTIVE FREIGHT</span>
                <p className="text-3xl font-extrabold text-[#005ab4]">1 In Transit</p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full"><Truck className="w-3 h-3" /> DHL Express Air</span>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-[#c1c6d5]/40 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">RESERVED DROPS</span>
                <p className="text-3xl font-extrabold text-[#181c22]">2 Passes Active</p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full"><Lock className="w-3 h-3" /> Season 05 Access</span>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-[#c1c6d5]/40 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">SERIAL PASS KEYS</span>
                <p className="text-3xl font-extrabold text-[#181c22]">3 Passes Minted</p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full"><ShieldCheck className="w-3 h-3" /> Verified Ledger</span>
              </div>
            </div>
          </div>
        )}

        {dashboardTab === 'private-vault' && (
          <div className="space-y-10 animate-in fade-in duration-300">
            <div className="bg-[#181c22] text-white rounded-3xl p-8 sm:p-10 space-y-6 shadow-xl border border-amber-500/30">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-[0.25em] block mb-1">CRYPTOGRAPHIC VIP KEYS</span>
              <h2 className="text-2xl font-extrabold text-white">Private Collector Pass Manager</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-bold text-amber-300 uppercase tracking-widest">
                    <span>SEASON 05 VAULT ACCESS KEY</span>
                    <ShieldCheck className="w-4 h-4 text-amber-300" />
                  </div>
                  <input type="text" readOnly value="SEPATU-VAULT-2026-VIP" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-xs font-mono font-bold text-amber-300 tracking-wider text-center select-all" />
                  <div className="flex justify-between items-center pt-1 text-[11px] text-gray-400">
                    <span>Valid for 10-Minute VIP Windows</span>
                    <button onClick={() => { setCopiedCode(true); setTimeout(() => setCopiedCode(false), 3000); }} className="text-amber-300 hover:underline font-bold cursor-pointer">
                      {copiedCode ? 'Copied' : 'Copy Key'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {dashboardTab === 'orders' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl p-3 border border-[#c1c6d5]/40 shadow-xs flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button onClick={() => setOrderSubView('tracking')} className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer flex items-center gap-2 ${orderSubView === 'tracking' ? 'bg-[#005ab4] text-white shadow-md' : 'bg-gray-100 text-gray-700'}`}>
                  <Truck className="w-4 h-4" /><span>Live Freight Tracking</span>
                </button>
                <button onClick={() => setOrderSubView('summary')} className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer flex items-center gap-2 ${orderSubView === 'summary' ? 'bg-[#181c22] text-white shadow-md' : 'bg-gray-100 text-gray-700'}`}>
                  <FileText className="w-4 h-4" /><span>Financial Summary</span>
                </button>
              </div>
            </div>

            {orderSubView === 'tracking' ? (
              <div className="bg-[#181c22] text-white rounded-3xl p-6 sm:p-10 space-y-6 shadow-xl border border-white/10">
                <span className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-emerald-500/30">
                  <Plane className="w-3.5 h-3.5" /><span>DHL EXPRESS AIR FREIGHT IN TRANSIT</span>
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Order #{completedOrder?.orderId || 'SPT-894120'}</h2>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#c1c6d5]/40 shadow-lg space-y-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181c22]">Vault Order #{completedOrder?.orderId || 'SPT-894120'}</h2>
              </div>
            )}
          </div>
        )}

        {dashboardTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#c1c6d5]/40 shadow-lg space-y-10 animate-in fade-in duration-300">
            <div className="border-b border-gray-200 pb-6 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-[#005ab4] uppercase tracking-[0.25em] block mb-1">COLLECTOR PREFERENCES</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181c22]">Atelier Account &amp; Fit Settings</h2>
              </div>
              {settingsSaveToast && (
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-4 py-2 rounded-full border border-emerald-300 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Settings Saved!
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">EU Shoe Size</label>
                <select value={userProfile.euSize} onChange={(e) => setUserProfile({ ...userProfile, euSize: Number(e.target.value) })} className="w-full px-4 py-3 bg-[#f9f8f6] border border-gray-300 rounded-xl text-xs font-bold text-black focus:outline-none">
                  {[39, 40, 41, 41.5, 42, 42.5, 43, 44, 45, 46].map((sz) => (<option key={sz} value={sz}>EU {sz}</option>))}
                </select>
              </div>
            </div>
            <div className="pt-6 border-t border-gray-200 flex justify-end">
              <button onClick={() => { setSettingsSaveToast(true); setTimeout(() => setSettingsSaveToast(false), 3500); }} className="px-8 py-4 bg-[#181c22] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer shadow-md">
                Save Preference Updates
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}