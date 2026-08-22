import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, Bell, X, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { NavbarProps } from '../types';

const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartItemsCount,
  isSearchOpen,
  setIsSearchOpen,
  searchQuery,
  setSearchQuery,
  handleCartOpen,
  completedOrder,
  handleCompletePurchase
}) => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  return (
    <>
      {/* TOP PRIVATE VAULT DROP ANNOUNCEMENT BANNER */}
      {activeTab !== 'auth' && (
        <div className="fixed top-0 left-0 w-full z-50 py-3 glass border-b border-[#111315]/10">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-8 flex justify-between items-center text-xs font-semibold tracking-wider text-[#4A4E57]">
            <span className="flex items-center gap-2 uppercase">
              <Lock className="w-3.5 h-3.5 text-[#111315]" />
              PRIVATE VAULT DROP
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#111315] uppercase tracking-wider">LIVE SESSION</span>
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      )}

      {/* FLOATING NAVIGATION BAR */}
      {activeTab !== 'auth' && (
        <nav className="fixed top-12 left-1/2 -translate-x-1/2 w-[92%] max-w-[1200px] z-50 glass border border-[#111315]/10 rounded-full px-6 sm:px-8 py-3.5 flex justify-between items-center shadow-xs">
          <div className="flex items-center gap-8 lg:gap-12">
            {/* Logo */}
            <button
              onClick={() => setActiveTab('vault')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center font-bold text-sm tracking-tighter group-hover:scale-105 transition-transform">
                S
              </div>
              <span className="font-bold text-lg text-[#111315] tracking-wider uppercase">
                SEPATU<span className="font-light text-[#747875]">ku</span>
              </span>
            </button>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8 text-[12px] font-semibold uppercase tracking-widest text-[#4A4E57]">
              <button
                onClick={() => setActiveTab('new-drops')}
                className={`pb-0.5 transition-colors cursor-pointer ${
                  activeTab === 'new-drops'
                    ? 'text-[#111315] border-b-2 border-[#111315]'
                    : 'hover:text-[#111315]'
                }`}
              >
                New Drops
              </button>
              <button
                onClick={() => setActiveTab('silhouettes')}
                className={`pb-0.5 transition-colors cursor-pointer ${
                  activeTab === 'silhouettes'
                    ? 'text-[#111315] border-b-2 border-[#111315]'
                    : 'hover:text-[#111315]'
                }`}
              >
                Silhouettes
              </button>
              <button
                onClick={() => setActiveTab('vault')}
                className={`pb-0.5 transition-colors cursor-pointer flex items-center gap-1 ${
                  activeTab === 'vault'
                    ? 'text-[#111315] border-b-2 border-[#111315] font-bold'
                    : 'hover:text-[#111315]'
                }`}
              >
                Vault Sale 🔥
              </button>
              <button
                onClick={() => setActiveTab('craftsmanship')}
                className={`pb-0.5 transition-colors cursor-pointer ${
                  activeTab === 'craftsmanship'
                    ? 'text-[#111315] border-b-2 border-[#111315]'
                    : 'hover:text-[#111315]'
                }`}
              >
                Craftsmanship
              </button>
              <button
                onClick={() => setActiveTab('archive')}
                className={`pb-0.5 transition-colors cursor-pointer ${
                  activeTab === 'archive'
                    ? 'text-[#111315] border-b-2 border-[#111315]'
                    : 'hover:text-[#111315]'
                }`}
              >
                Archive
              </button>
              <button
                onClick={() => {
                  if (isAuthenticated) {
                    logout();
                    navigate('/auth');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    return;
                  }

                  setActiveTab('dashboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`pb-0.5 transition-colors cursor-pointer flex items-center gap-1 font-bold ${
                  activeTab === 'dashboard'
                    ? 'text-[#005ab4] border-b-2 border-[#005ab4]'
                    : 'text-[#005ab4] hover:text-[#111315]'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Collector Dashboard</span>
              </button>
            </div>
          </div>

          {/* Right Nav Icons */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => {
                if (completedOrder) {
                  // Show notification logic - will be handled by parent
                } else {
                  handleCompletePurchase();
                }
              }}
              className="p-1.5 text-[#111315] hover:opacity-70 transition-opacity cursor-pointer relative"
              aria-label="Vault Notifications"
              title="Vault Reservation Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white animate-pulse" />
            </button>

            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-1.5 text-[#111315] hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={handleCartOpen}
              className="p-1.5 text-[#111315] hover:opacity-70 transition-opacity cursor-pointer relative"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#111315] text-white text-[10px] font-bold flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => {
                if (isAuthenticated) {
                  logout();
                }
                navigate('/auth');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`p-1.5 text-[#111315] hover:opacity-70 transition-opacity cursor-pointer ${
                activeTab === 'dashboard' ? 'text-[#005ab4]' : ''
              }`}
              aria-label="Account Profile & Sign In"
              title="Collector Profile & Sign In"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </nav>
      )}

      {/* Search Bar Overlay */}
      {isSearchOpen && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] max-w-xl z-50 glass border border-white/50 rounded-2xl p-4 shadow-xl animate-in fade-in zoom-in duration-200">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-gray-400 absolute left-4" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Runner 01, Court Low, Italian Calfskin..."
              className="w-full pl-11 pr-10 py-2.5 text-xs font-hanken bg-transparent focus:outline-none text-[#1c1b1b]"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 p-1 text-gray-400 hover:text-black">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
