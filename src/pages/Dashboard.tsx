import React, { useState } from 'react';
import {
  ArrowRight,
  Box,
  Check,
  Copy,
  FileText,
  Heart,
  Lock,
  LogOut,
  Plane,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  Truck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { euSizes } from '../data/products';
import { ActiveTab, DashboardTab, OrderSubView } from '../types';

interface DashboardPageProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Dashboard({ setActiveTab }: DashboardPageProps) {
  const { userProfile, setUserProfile, logout } = useAuth();
  const { products, completedOrders, completedOrder, favorites, setPurchaseProduct } = useShop();

  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('overview');
  const [orderSubView, setOrderSubView] = useState<OrderSubView>('tracking');
  const [copiedCode, setCopiedCode] = useState(false);
  const [settingsSaveToast, setSettingsSaveToast] = useState(false);

  const initials = userProfile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'SC';

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));
  const totalPortfolioValue = completedOrders.reduce((sum, order) => sum + order.total, 0);
  const totalPairsOwned = completedOrders.reduce(
    (sum, order) => sum + order.items.reduce((s, item) => s + item.quantity, 0),
    0
  );

  const handleSignOut = () => {
    logout();
    setActiveTab('vault');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="w-full bg-[#F9F8F6] min-h-screen text-[#111315] pb-24 pt-28">
      {/* 1. TOP COLLECTOR HERO PROFILE BANNER */}
      <div className="max-w-[1280px] mx-auto px-6 mb-8">
        <div className="bg-[#111315] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl border border-white/10">
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#964400]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-5 sm:gap-6">
              <div className="relative shrink-0">
                <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-2xl bg-gradient-to-tr from-[#E8DCC4] via-amber-200 to-white text-[#111315] font-black text-2xl sm:text-3xl flex items-center justify-center shadow-lg ring-4 ring-white/10">
                  {initials}
                </div>
                <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md shadow-sm border border-emerald-400">
                  VERIFIED
                </span>
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-amber-400/30">
                    TIER 01 MASTER COLLECTOR
                  </span>
                  <span className="text-gray-400 text-xs font-mono">{userProfile.email}</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight truncate">
                  {userProfile.name}
                </h1>
                <p className="text-xs text-gray-300 font-medium">
                  Porto &amp; Milan Priority: <span className="text-emerald-400 font-bold">ACTIVE</span>
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/20 shrink-0 w-full md:w-auto flex flex-wrap sm:flex-nowrap md:flex-col justify-between items-center md:items-end gap-3 text-right">
              <div className="text-left md:text-right">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  BESPOKE FIT PROFILE
                </span>
                <p className="text-sm font-extrabold text-white">
                  EU {userProfile.euSize} · {userProfile.footWidth}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDashboardTab('settings')}
                  className="px-3.5 py-2 rounded-xl bg-white text-[#111315] font-bold text-xs uppercase tracking-wider hover:bg-[#E8DCC4] transition-colors cursor-pointer shadow-sm flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Fit Profile</span>
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-red-500/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SUB-NAVIGATION DASHBOARD TABS */}
      <div className="max-w-[1280px] mx-auto px-6 mb-8">
        <div className="bg-white rounded-2xl p-2 border border-[#111315]/10 shadow-xs flex items-center gap-2 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setDashboardTab('overview')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
              dashboardTab === 'overview'
                ? 'bg-[#111315] text-white shadow-md'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>1. Overview</span>
          </button>
          <button
            type="button"
            onClick={() => setDashboardTab('private-vault')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
              dashboardTab === 'private-vault'
                ? 'bg-[#111315] text-white shadow-md'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <Lock className="w-4 h-4 text-[#964400]" />
            <span>2. Private Vault &amp; Wishlist</span>
          </button>
          <button
            type="button"
            onClick={() => setDashboardTab('orders')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
              dashboardTab === 'orders'
                ? 'bg-[#111315] text-white shadow-md'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <Truck className="w-4 h-4 text-sky-500" />
            <span>3. Orders ({completedOrders.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setDashboardTab('settings')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
              dashboardTab === 'settings'
                ? 'bg-[#111315] text-white shadow-md'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>4. Atelier Settings</span>
          </button>
        </div>
      </div>

      {/* 3. DASHBOARD TAB CONTENT */}
      <div className="max-w-[1280px] mx-auto px-6">
        {dashboardTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-[#111315]/10 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  VAULT ALLOCATIONS
                </span>
                <p className="text-3xl font-extrabold text-[#111315]">
                  €{totalPortfolioValue.toLocaleString()}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" /> {totalPairsOwned} Pair
                  {totalPairsOwned === 1 ? '' : 's'} Minted
                </span>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#111315]/10 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  ACTIVE FREIGHT
                </span>
                <p className="text-3xl font-extrabold text-[#005ab4]">
                  {completedOrders.length} Dispatch{completedOrders.length === 1 ? '' : 'es'}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full">
                  <Truck className="w-3 h-3" /> DHL Express Air
                </span>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#111315]/10 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  SAVED WISHLIST
                </span>
                <p className="text-3xl font-extrabold text-[#111315]">
                  {favoriteProducts.length} Silhouette{favoriteProducts.length === 1 ? '' : 's'}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#964400] bg-[#E8DCC4]/50 px-2.5 py-1 rounded-full">
                  <Heart className="w-3 h-3" /> Priority Watchlist
                </span>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#111315]/10 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  SERIAL PASS LEDGER
                </span>
                <p className="text-xl font-mono font-extrabold text-[#111315] pt-1 truncate">
                  {completedOrder ? completedOrder.serialNumber : 'READY TO MINT'}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3 h-3" /> Verified Member
                </span>
              </div>
            </div>
          </div>
        )}

        {dashboardTab === 'private-vault' && (
          <div className="space-y-8">
            <div className="bg-[#111315] text-white rounded-3xl p-8 sm:p-10 space-y-6 shadow-xl border border-amber-500/30">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-[0.25em] block mb-1">
                CRYPTOGRAPHIC VIP KEYS
              </span>
              <h2 className="text-2xl font-extrabold text-white">Private Collector Pass Manager</h2>
              <div className="max-w-lg bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold text-amber-300 uppercase tracking-widest">
                  <span>SEASON 05 VAULT ACCESS KEY</span>
                  <ShieldCheck className="w-4 h-4 text-amber-300" />
                </div>
                <input
                  type="text"
                  readOnly
                  value="SEPATU-VAULT-2026-VIP"
                  aria-label="Private collector VIP token"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-xs font-mono font-bold text-amber-300 tracking-wider text-center select-all"
                />
                <div className="flex justify-between items-center pt-1 text-[11px] text-gray-400">
                  <span>Valid for 60-Minute Early Drop Windows</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (navigator.clipboard?.writeText) {
                        navigator.clipboard.writeText('SEPATU-VAULT-2026-VIP').catch(() => undefined);
                      }
                      setCopiedCode(true);
                      window.setTimeout(() => setCopiedCode(false), 3000);
                    }}
                    className="text-amber-300 hover:underline font-bold cursor-pointer inline-flex items-center gap-1"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy Key'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Persisted Favorites / Wishlist */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#111315]/10 space-y-5">
              <h3 className="font-extrabold text-xl text-[#111315]">Saved Vault Silhouettes</h3>
              {favoriteProducts.length === 0 ? (
                <p className="text-xs text-[#4A4E57]">
                  Tap the heart icon on any silhouette to save it to your collector watchlist.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {favoriteProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setPurchaseProduct(product);
                        setActiveTab('purchase');
                      }}
                      className="text-left p-3 rounded-2xl bg-[#F9F8F6] border border-[#111315]/10 hover:border-[#111315] transition-colors cursor-pointer space-y-2"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full aspect-square object-cover rounded-xl"
                      />
                      <p className="text-xs font-extrabold text-[#111315] truncate">{product.name}</p>
                      <p className="text-xs font-bold text-[#964400]">€{product.price}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {dashboardTab === 'orders' && (
          <div className="space-y-6">
            {completedOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 border border-[#111315]/10 text-center space-y-4">
                <p className="text-sm font-bold text-[#111315]">
                  No completed Vault allocations yet.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('vault')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span>Browse Private Vault</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-2xl p-3 border border-[#111315]/10 shadow-xs flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderSubView('tracking')}
                      className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer flex items-center gap-2 ${
                        orderSubView === 'tracking'
                          ? 'bg-[#005ab4] text-white shadow-md'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      <Truck className="w-4 h-4" />
                      <span>Live Freight Tracking</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderSubView('summary')}
                      className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer flex items-center gap-2 ${
                        orderSubView === 'summary'
                          ? 'bg-[#111315] text-white shadow-md'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      <span>Order History ({completedOrders.length})</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('confirmation')}
                    className="text-xs font-bold uppercase tracking-wider text-[#005ab4] hover:underline cursor-pointer"
                  >
                    Open Full Receipt →
                  </button>
                </div>

                {orderSubView === 'tracking' && completedOrder ? (
                  <div className="bg-[#111315] text-white rounded-3xl p-6 sm:p-10 space-y-4 shadow-xl border border-white/10">
                    <span className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-emerald-500/30">
                      <Plane className="w-3.5 h-3.5" />
                      <span>DHL EXPRESS AIR FREIGHT SCHEDULED</span>
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                      Order #{completedOrder.orderId}
                    </h2>
                    <p className="text-xs text-gray-300">
                      Serial Certificate:{' '}
                      <span className="font-mono font-bold text-amber-300">
                        {completedOrder.serialNumber}
                      </span>{' '}
                      · Total Paid: <span className="font-bold text-white">€{completedOrder.total}</span>
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {completedOrders.map((order) => (
                      <div
                        key={order.orderId}
                        className="bg-white rounded-3xl p-6 border border-[#111315]/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-bold text-[#964400]">
                            {order.serialNumber}
                          </span>
                          <h3 className="text-lg font-extrabold text-[#111315]">
                            Order #{order.orderId}
                          </h3>
                          <p className="text-xs text-[#4A4E57]">
                            {order.items.map((i) => `${i.name} (EU ${i.size}, ${i.colorway})`).join(' · ')}
                          </p>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-lg font-extrabold text-[#111315]">€{order.total}</p>
                          <p className="text-[11px] text-[#747875]">{order.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {dashboardTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#111315]/10 shadow-lg space-y-8">
            <div className="border-b border-gray-200 pb-6 flex flex-wrap justify-between items-center gap-4">
              <div>
                <span className="text-[10px] font-bold text-[#964400] uppercase tracking-[0.25em] block mb-1">
                  COLLECTOR PREFERENCES
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111315]">
                  Atelier Account &amp; Fit Settings
                </h2>
              </div>
              {settingsSaveToast && (
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-4 py-2 rounded-full border border-emerald-300 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Saved to Vault Profile!
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
                  Collector Name
                </label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F9F8F6] border border-gray-300 rounded-xl text-xs font-bold text-[#111315] focus:outline-none focus:border-[#111315]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
                  Email Address
                </label>
                <input
                  type="email"
                  value={userProfile.email}
                  onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F9F8F6] border border-gray-300 rounded-xl text-xs font-bold text-[#111315] focus:outline-none focus:border-[#111315]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
                  EU Shoe Size
                </label>
                <select
                  value={userProfile.euSize}
                  onChange={(e) =>
                    setUserProfile({ ...userProfile, euSize: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 bg-[#F9F8F6] border border-gray-300 rounded-xl text-xs font-bold text-[#111315] focus:outline-none"
                >
                  {euSizes.map((sz) => (
                    <option key={sz} value={sz}>
                      EU {sz}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200 flex flex-wrap justify-between items-center gap-4">
              <button
                type="button"
                onClick={handleSignOut}
                className="px-6 py-3.5 rounded-xl border border-gray-300 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out of Session</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSettingsSaveToast(true);
                  window.setTimeout(() => setSettingsSaveToast(false), 3500);
                }}
                className="px-8 py-4 bg-[#111315] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer shadow-md"
              >
                Save Preference Updates
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
