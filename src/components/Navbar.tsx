import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Lock,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { LOCAL_IMAGES } from '../data/localImages';
import { ActiveTab, NavbarProps } from '../types';
import { filterProductsByQuery } from '../utils/catalog';

const NAV_ITEMS: { tab: ActiveTab; label: string; highlight?: boolean }[] = [
  { tab: 'new-drops', label: 'New Drops' },
  { tab: 'silhouettes', label: 'Silhouettes' },
  { tab: 'vault', label: 'Vault Sale', highlight: true },
  { tab: 'craftsmanship', label: 'Craftsmanship' },
  { tab: 'archive', label: 'Archive' }
];

const QUICK_SEARCH_TERMS = ['Runner 01', 'Court Low', 'Bit Loafer', 'Sienna Mule', 'Calfskin'];

const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isSearchOpen,
  setIsSearchOpen,
  handleCartOpen,
  onSelectSearchProduct
}) => {
  const location = useLocation();
  const { isAuthenticated, userProfile, logout } = useAuth();
  const {
    products,
    cartTotals,
    completedOrder,
    searchQuery,
    setSearchQuery
  } = useShop();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);

  // Auto-close overlays and clear transient search input on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsNotificationsOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname, setIsSearchOpen, setSearchQuery]);

  // Close overlays on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  // Close overlays on outside click
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(target) &&
        (!searchPanelRef.current || !searchPanelRef.current.contains(target))
      ) {
        setIsNotificationsOpen(false);
        setIsMobileMenuOpen(false);
        if (isSearchOpen) {
          setIsSearchOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (activeTab === 'auth') {
    return null;
  }

  const matchingProducts = filterProductsByQuery(products, searchQuery);

  const handleAccountNavigation = () => {
    setIsMobileMenuOpen(false);
    setIsNotificationsOpen(false);
    if (isAuthenticated) {
      setActiveTab('dashboard');
    } else {
      setActiveTab('auth');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (tab: ActiveTab) => {
    setIsMobileMenuOpen(false);
    setIsNotificationsOpen(false);
    setIsSearchOpen(false);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header ref={navContainerRef}>
      {/* SINGLE TOP PRIVATE VAULT DROP ANNOUNCEMENT BANNER */}
      <div className="fixed top-0 left-0 w-full z-50 py-2.5 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#111315]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex justify-between items-center text-[10px] sm:text-xs font-semibold tracking-wider text-[#4A4E57]">
          <span className="flex items-center gap-1.5 sm:gap-2 uppercase truncate">
            <Lock className="w-3.5 h-3.5 text-[#111315] shrink-0" />
            <span className="truncate">PRIVATE VAULT DROP · PORTO &amp; MILAN</span>
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] sm:text-[11px] font-bold text-[#111315] uppercase tracking-wider">
              LIVE SESSION
            </span>
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* FLOATING NAVIGATION BAR */}
      <nav
        aria-label="Primary Navigation"
        className="fixed top-11 sm:top-12 left-1/2 -translate-x-1/2 w-[94%] sm:w-[92%] max-w-[1220px] z-50 bg-[#F9F8F6]/95 backdrop-blur-md border border-[#111315]/12 rounded-full px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex justify-between items-center gap-3 shadow-sm"
      >
        <div className="flex items-center gap-4 lg:gap-10 min-w-0">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('vault')}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group shrink-0"
          >
            <img
              src={LOCAL_IMAGES.sepatukuLogo}
              alt="SEPATUku Crest"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover bg-white group-hover:scale-105 transition-transform shadow-2xs"
            />
            <span className="font-bold text-sm sm:text-lg text-[#111315] tracking-wider uppercase whitespace-nowrap">
              SEPATU<span className="font-light text-[#747875]">ku</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-3.5 lg:gap-7 text-[10px] lg:text-[12px] font-semibold uppercase tracking-widest text-[#4A4E57]">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.tab}
                type="button"
                onClick={() => handleNavClick(item.tab)}
                className={`pb-0.5 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === item.tab
                    ? 'text-[#111315] border-b-2 border-[#111315] font-bold'
                    : 'hover:text-[#111315]'
                }`}
              >
                <span>{item.label}</span>
                {item.highlight && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#964400]" aria-hidden="true" />
                )}
              </button>
            ))}

            <button
              type="button"
              onClick={handleAccountNavigation}
              className={`pb-0.5 transition-colors cursor-pointer flex items-center gap-1 font-bold whitespace-nowrap ${
                activeTab === 'dashboard'
                  ? 'text-[#005ab4] border-b-2 border-[#005ab4]'
                  : 'text-[#005ab4] hover:text-[#111315]'
              }`}
            >
              <User className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">Collector Dashboard</span>
              <span className="xl:hidden">Dashboard</span>
            </button>
          </div>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-1 sm:gap-2.5 lg:gap-4 shrink-0">
          {/* Vault Notifications Popover Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsNotificationsOpen((prev) => !prev);
                setIsSearchOpen(false);
                setIsMobileMenuOpen(false);
              }}
              aria-expanded={isNotificationsOpen}
              aria-label="Vault Notifications"
              title="Vault Reservation Notifications"
              className="p-1.5 text-[#111315] hover:opacity-70 transition-opacity cursor-pointer relative rounded-full"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-[#F9F8F6]" />
            </button>

            {isNotificationsOpen && (
              <div
                role="dialog"
                aria-label="Vault Notifications Panel"
                className="fixed sm:absolute right-4 sm:right-0 top-24 sm:top-12 w-[calc(100vw-2rem)] max-w-sm bg-[#F9F8F6] border border-[#111315]/15 rounded-2xl p-4 shadow-2xl z-50 space-y-3"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-[#111315]/10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#111315] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#964400]" />
                    Vault Dispatches
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsNotificationsOpen(false)}
                    aria-label="Close notifications"
                    className="p-1 text-[#4A4E57] hover:text-[#111315] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Live Drop Alert */}
                <button
                  type="button"
                  onClick={() => handleNavClick('new-drops')}
                  className="w-full text-left p-3 rounded-xl bg-white border border-[#E8DCC4] hover:border-[#964400]/50 transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#964400]">
                      LIVE VAULT WINDOW
                    </span>
                    <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      -21% VIP
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#111315]">
                    Season 04 Porto Atelier Allocation Open
                  </p>
                  <p className="text-[11px] text-[#4A4E57]">
                    Numbered runs of 500 pairs with complimentary DHL Express freight.
                  </p>
                </button>

                {/* Latest Order Status */}
                {completedOrder ? (
                  <button
                    type="button"
                    onClick={() => handleNavClick('confirmation')}
                    className="w-full text-left p-3 rounded-xl bg-[#111315] text-white hover:bg-black transition-colors cursor-pointer space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        PASS MINTED
                      </span>
                      <span className="font-mono text-amber-300">{completedOrder.serialNumber}</span>
                    </div>
                    <p className="text-xs font-bold">
                      Order #{completedOrder.orderId} · €{completedOrder.total}
                    </p>
                    <p className="text-[11px] text-gray-300 flex items-center justify-between">
                      <span>View cryptographic receipt</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </p>
                  </button>
                ) : (
                  <div className="p-3 rounded-xl bg-white/80 border border-[#111315]/10 flex items-start gap-2.5">
                    <Package className="w-4 h-4 text-[#747875] shrink-0 mt-0.5" />
                    <p className="text-[11px] text-[#4A4E57] leading-relaxed">
                      No active allocations yet. Reserve any silhouette to mint your numbered Porto serial pass.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search Toggle */}
          <button
            type="button"
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              setIsNotificationsOpen(false);
              setIsMobileMenuOpen(false);
            }}
            aria-expanded={isSearchOpen}
            aria-label="Search"
            className="p-1.5 text-[#111315] hover:opacity-70 transition-opacity cursor-pointer"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Cart / Reserve Drawer Toggle */}
          <button
            type="button"
            onClick={() => {
              setIsNotificationsOpen(false);
              setIsMobileMenuOpen(false);
              setIsSearchOpen(false);
              handleCartOpen();
            }}
            aria-label="Cart"
            className="p-1.5 text-[#111315] hover:opacity-70 transition-opacity cursor-pointer relative"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartTotals.itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#111315] text-white text-[10px] font-bold flex items-center justify-center">
                {cartTotals.itemCount}
              </span>
            )}
          </button>

          {/* Account / Collector Profile */}
          <button
            type="button"
            onClick={handleAccountNavigation}
            aria-label={isAuthenticated ? 'Collector Dashboard' : 'Account Profile & Sign In'}
            title={isAuthenticated ? `Collector Dashboard (${userProfile.name})` : 'Sign In / Create Account'}
            className={`p-1.5 hover:opacity-70 transition-opacity cursor-pointer relative ${
              activeTab === 'dashboard' || isAuthenticated ? 'text-[#005ab4]' : 'text-[#111315]'
            }`}
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" />
            {isAuthenticated && (
              <span
                className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-[#005ab4] ring-2 ring-[#F9F8F6]"
                aria-hidden="true"
              />
            )}
          </button>

          {/* Mobile Hamburger Menu Button (< md) */}
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen((prev) => !prev);
              setIsNotificationsOpen(false);
              setIsSearchOpen(false);
            }}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden p-1.5 text-[#111315] hover:bg-[#111315]/5 rounded-full transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* MOBILE SLIDE-DOWN NAVIGATION DRAWER (< md) */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-label="Mobile Navigation Drawer"
          className="md:hidden fixed top-24 left-1/2 -translate-x-1/2 w-[94%] z-50 bg-[#F9F8F6]/98 backdrop-blur-xl border border-[#111315]/15 rounded-3xl p-5 shadow-2xl space-y-4"
        >
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.tab;
              return (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => handleNavClick(item.tab)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#111315] text-white'
                      : 'text-[#111315] hover:bg-[#111315]/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{item.label}</span>
                    {item.highlight && (
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#E8DCC4] text-[#964400] font-extrabold">
                        -21%
                      </span>
                    )}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleAccountNavigation}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#005ab4] text-white'
                  : 'bg-[#ebedf7] text-[#005ab4] hover:bg-[#dfe3f4]'
              }`}
            >
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Collector Dashboard</span>
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-wider">
                {isAuthenticated ? 'Active' : 'Sign In'}
              </span>
            </button>
          </div>

          {isAuthenticated && (
            <div className="pt-3 border-t border-[#111315]/10 flex items-center justify-between px-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#111315] truncate">{userProfile.name}</p>
                <p className="text-[10px] text-[#4A4E57] truncate">{userProfile.email}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                  setActiveTab('vault');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#111315]/20 text-[10px] font-bold uppercase tracking-wider text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* SINGLE GLOBAL SEARCH OVERLAY WITH LIVE RESULTS */}
      {isSearchOpen && (
        <div
          ref={searchPanelRef}
          role="dialog"
          aria-label="Global Catalog Search"
          className="fixed top-24 sm:top-26 left-1/2 -translate-x-1/2 w-[94%] max-w-xl z-50 bg-[#F9F8F6]/98 backdrop-blur-xl border border-[#111315]/15 rounded-3xl p-4 sm:p-5 shadow-2xl space-y-4"
        >
          <div className="relative flex items-center bg-white border border-[#111315]/15 rounded-2xl">
            <Search className="w-4 h-4 text-[#747875] absolute left-4 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Runner 01, Court Low, Loafer, Mule, Suede..."
              aria-label="Search silhouettes and materials"
              className="w-full pl-11 pr-16 py-3 text-xs font-hanken bg-transparent focus:outline-none text-[#111315]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-9 p-1.5 text-[#747875] hover:text-[#111315] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search overlay"
              className="absolute right-2.5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#4A4E57] hover:text-[#111315] cursor-pointer"
            >
              Esc
            </button>
          </div>

          {!searchQuery.trim() && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
                Popular:
              </span>
              {QUICK_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="px-3 py-1 rounded-full bg-white border border-[#111315]/10 text-[11px] font-semibold text-[#111315] hover:border-[#111315] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
            {matchingProducts.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-xs font-bold text-[#111315]">
                  No silhouettes match &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[11px] font-bold uppercase tracking-wider text-[#005ab4] hover:underline cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              matchingProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setIsSearchOpen(false);
                    onSelectSearchProduct(product);
                  }}
                  className="w-full flex items-center gap-3.5 p-2.5 rounded-2xl bg-white hover:bg-[#f2efe9] border border-[#111315]/8 transition-colors text-left cursor-pointer group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#111315]/10"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#964400] block">
                      {product.category}
                    </span>
                    <p className="text-xs font-extrabold text-[#111315] truncate group-hover:text-[#005ab4] transition-colors">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-[#4A4E57] truncate">
                      {product.defaultColorway}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-extrabold text-[#111315]">€{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-[10px] text-[#747875] line-through">
                        €{product.originalPrice}
                      </p>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
