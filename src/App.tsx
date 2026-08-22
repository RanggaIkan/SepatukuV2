import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Lock, Search, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import ArchiveModal from './components/ArchiveModal';
import SuccessNotification from './components/SuccessNotification';
import AuthPage from './pages/AuthPage';
import VaultSale from './pages/VaultSale';
import Silhouettes from './pages/Silhouettes';
import NewDrops from './pages/NewDrops';
import Craftsmanship from './pages/Craftsmanship';
import Archive from './pages/Archive';
import PDP from './pages/PDP';
import ConfirmationReceipt from './pages/ConfirmationReceipt';
import Dashboard from './pages/Dashboard';
import { ShopProvider, useShop } from './context/ShopContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { VAULT_PRODUCTS } from './data/products';
import { ActiveTab, AnatomyTab, ArchiveModalData, AuthMode, ImageViewMode, Product } from './types';

const TAB_TO_PATH: Record<ActiveTab, string> = {
  vault: '/vault',
  silhouettes: '/silhouettes',
  'new-drops': '/new-drops',
  craftsmanship: '/craftsmanship',
  archive: '/archive',
  auth: '/auth',
  purchase: '/purchase',
  confirmation: '/confirmation',
  dashboard: '/dashboard'
};

const getTabFromPath = (pathname: string): ActiveTab => {
  if (pathname === '/' || pathname === '/vault') return 'vault';
  if (pathname.startsWith('/silhouettes')) return 'silhouettes';
  if (pathname.startsWith('/new-drops')) return 'new-drops';
  if (pathname.startsWith('/craftsmanship')) return 'craftsmanship';
  if (pathname.startsWith('/archive')) return 'archive';
  if (pathname.startsWith('/auth')) return 'auth';
  if (pathname.startsWith('/purchase')) return 'purchase';
  if (pathname.startsWith('/confirmation')) return 'confirmation';
  if (pathname.startsWith('/dashboard')) return 'dashboard';
  return 'vault';
};

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, login, userProfile, setUserProfile } = useAuth();
  const {
    cartItems,
    purchaseProduct,
    setPurchaseProduct,
    favorites,
    toggleFavorite,
    completedOrder,
    setCompletedOrder,
    setCartItems,
    removeFromCart,
    clearCart
  } = useShop();

  const activeTab = getTabFromPath(location.pathname);
  const setActiveTab = (tab: ActiveTab) => navigate(TAB_TO_PATH[tab]);

  const [dashboardTab, setDashboardTab] = useState<'overview' | 'private-vault' | 'orders' | 'settings'>('overview');
  const [orderSubView, setOrderSubView] = useState<'tracking' | 'summary'>('tracking');
  const [settingsSaveToast, setSettingsSaveToast] = useState(false);
  const [selectedAnatomyTab, setSelectedAnatomyTab] = useState<AnatomyTab>('calfskin');
  const [authMode, setAuthMode] = useState<AuthMode>('signup');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Silhouettes');
  const [activeAngleIndex, setActiveAngleIndex] = useState<number>(0);
  const [activeAccordion, setActiveAccordion] = useState<'materials' | 'craft' | 'shipping'>('materials');
  const [selectedColorway, setSelectedColorway] = useState<string>('Sand / Sage');
  const [completedOrderLocal, setCompletedOrderLocal] = useState(completedOrder);
  const [showSuccessNotification, setShowSuccessNotification] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);
  const [archiveYear, setArchiveYear] = useState<string>('All Years');
  const [archiveCategory, setArchiveCategory] = useState<string>('All Categories');
  const [selectedArchiveModal, setSelectedArchiveModal] = useState<ArchiveModalData | null>(null);
  const [reEditionEmail, setReEditionEmail] = useState('');
  const [reEditionSubmitted, setReEditionSubmitted] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<number>(42);
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);
  const [imageViewMode, setImageViewMode] = useState<ImageViewMode>('studio');
  const [timeLeft, setTimeLeft] = useState({ hours: 58, minutes: 12, seconds: 4 });
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isAuthSubmitted, setIsAuthSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setCompletedOrderLocal(completedOrder);
  }, [completedOrder]);

  const handleCartOpen = () => setIsCartOpen(true);

  const addToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCartItems((prev) => [...prev, product]);
    setIsCartOpen(true);
  };

  const handleCompletePurchase = (customItems?: Product[], customSize?: number) => {
    const itemsToBuy = customItems && customItems.length > 0 ? customItems : (cartItems.length > 0 ? cartItems : [purchaseProduct]);
    const size = customSize || selectedSize;
    const subtotal = itemsToBuy.reduce((sum, item) => sum + item.price, 0);
    const discount = Math.round(subtotal * 0.21);
    const total = Math.max(0, subtotal - discount);

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const formattedTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const nextOrder = {
      orderId: `SPT-${Math.floor(100000 + Math.random() * 900000)}`,
      date: formattedDate,
      time: formattedTime,
      items: itemsToBuy.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        price: item.price,
        image: item.image,
        editorialImage: item.editorialImage,
        size,
        quantity: 1
      })),
      subtotal,
      discount,
      shipping: 0,
      total,
      customerName: fullName || 'Alessandro Vance',
      email: email || 'collector@sepatuku.com',
      shippingAddress: {
        street: 'Via Montenapoleone 27, Apt 4B',
        city: 'Milan',
        country: 'Italy',
        postalCode: '20121'
      },
      serialNumber: `PORTO-042-${Math.floor(100 + Math.random() * 900)}/500`,
      paymentMethod: 'Apple Pay (•••• 8842)'
    };

    setCompletedOrder(nextOrder as typeof completedOrder);
    setCompletedOrderLocal(nextOrder as typeof completedOrder);
    clearCart();
    setIsCartOpen(false);
    setSelectedProductModal(null);
    setShowSuccessNotification(true);
    setDashboardTab('overview');
    setActiveTab('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'signup' && !fullName) return;
    if (!email || !password) return;
    setUserProfile((prev) => ({
      ...prev,
      name: fullName || prev.name,
      email: email || prev.email
    }));
    login();
    setIsAuthSubmitted(true);
    window.setTimeout(() => {
      setDashboardTab('overview');
      setActiveTab('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 900);
  };

  const requireAuth = (element: React.ReactNode) => {
    if (!isAuthenticated) {
      return <Navigate to="/auth" replace />;
    }

    return element;
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#111315] font-hanken antialiased selection:bg-[#111315] selection:text-white">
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

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItemsCount={cartItems.length}
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleCartOpen={handleCartOpen}
        completedOrder={completedOrderLocal}
        handleCompletePurchase={() => handleCompletePurchase([VAULT_PRODUCTS[0]], selectedSize)}
      />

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

      <Routes>
        <Route path="/" element={<Navigate to="/vault" replace />} />
        <Route
          path="/vault"
          element={
            <VaultSale
              setActiveTab={setActiveTab}
              setSelectedProductModal={setSelectedProductModal}
              setPurchaseProduct={setPurchaseProduct}
              addToCart={addToCart}
              VAULT_PRODUCTS={VAULT_PRODUCTS}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              vipEmail={vipEmail}
              setVipEmail={setVipEmail}
              vipSubmitted={vipSubmitted}
              setVipSubmitted={setVipSubmitted}
            />
          }
        />
        <Route
          path="/silhouettes"
          element={
            <Silhouettes
              setActiveTab={setActiveTab}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              setPurchaseProduct={setPurchaseProduct}
              VAULT_PRODUCTS={VAULT_PRODUCTS}
            />
          }
        />
        <Route
          path="/new-drops"
          element={
            <NewDrops
              timeLeft={timeLeft}
              setActiveTab={setActiveTab}
              setPurchaseProduct={setPurchaseProduct}
              addToCart={addToCart}
              VAULT_PRODUCTS={VAULT_PRODUCTS}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/craftsmanship"
          element={
            <Craftsmanship
              setActiveTab={setActiveTab}
              selectedAnatomyTab={selectedAnatomyTab}
              setSelectedAnatomyTab={setSelectedAnatomyTab}
            />
          }
        />
        <Route
          path="/archive"
          element={
            <Archive
              archiveYear={archiveYear}
              setArchiveYear={setArchiveYear}
              archiveCategory={archiveCategory}
              setArchiveCategory={setArchiveCategory}
              setSelectedArchiveModal={setSelectedArchiveModal}
            />
          }
        />
        <Route
          path="/auth"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
            <AuthPage
              authMode={authMode}
              setAuthMode={setAuthMode}
              fullName={fullName}
              setFullName={setFullName}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              rememberMe={rememberMe}
              setRememberMe={setRememberMe}
              isAuthSubmitted={isAuthSubmitted}
              setIsAuthSubmitted={setIsAuthSubmitted}
              handleAuthSubmit={handleAuthSubmit}
              setActiveTab={setActiveTab}
            />
            )
          }
        />
        <Route
          path="/purchase"
          element={
            <PDP
              purchaseProduct={purchaseProduct}
              setActiveTab={setActiveTab}
              handleCompletePurchase={handleCompletePurchase}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              addToCart={addToCart}
            />
          }
        />
        <Route
          path="/confirmation"
          element={requireAuth(
            <ConfirmationReceipt
              completedOrder={completedOrderLocal}
              setActiveTab={setActiveTab}
              selectedSize={selectedSize}
              imageViewMode={imageViewMode}
              setImageViewMode={setImageViewMode}
              setDownloadToast={setDownloadToast}
              downloadToast={downloadToast}
              copiedCode={copiedCode}
              setCopiedCode={setCopiedCode}
              VAULT_PRODUCTS={VAULT_PRODUCTS}
            />
          )}
        />
        <Route
          path="/dashboard"
          element={requireAuth(
            <Dashboard
              userProfile={userProfile}
              setUserProfile={setUserProfile}
              completedOrder={completedOrderLocal}
              VAULT_PRODUCTS={VAULT_PRODUCTS}
              copiedCode={copiedCode}
              setCopiedCode={setCopiedCode}
              settingsSaveToast={settingsSaveToast}
              setSettingsSaveToast={setSettingsSaveToast}
            />
          )}
        />
        <Route path="*" element={<Navigate to="/vault" replace />} />
      </Routes>

      {activeTab !== 'auth' && (
        <Footer
          setActiveTab={setActiveTab}
          vipEmail={vipEmail}
          setVipEmail={setVipEmail}
          vipSubmitted={vipSubmitted}
          setVipSubmitted={setVipSubmitted}
        />
      )}

      <CartDrawer
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cartItems={cartItems}
        cartTotal={cartItems.reduce((sum, item) => sum + item.price, 0)}
        removeFromCart={removeFromCart}
        handleCompletePurchase={handleCompletePurchase}
        selectedSize={selectedSize}
      />

      <ProductModal
        selectedProductModal={selectedProductModal}
        setSelectedProductModal={setSelectedProductModal}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        handleCompletePurchase={handleCompletePurchase}
      />

      <ArchiveModal
        selectedArchiveModal={selectedArchiveModal}
        setSelectedArchiveModal={setSelectedArchiveModal}
        reEditionEmail={reEditionEmail}
        setReEditionEmail={setReEditionEmail}
        reEditionSubmitted={reEditionSubmitted}
        setReEditionSubmitted={setReEditionSubmitted}
      />

      <SuccessNotification
        showSuccessNotification={showSuccessNotification}
        setShowSuccessNotification={setShowSuccessNotification}
        completedOrder={completedOrderLocal}
        selectedSize={selectedSize}
        selectedColorway={selectedColorway}
        setActiveTab={setActiveTab}
        copiedCode={copiedCode}
        setCopiedCode={setCopiedCode}
        downloadToast={downloadToast}
        setDownloadToast={setDownloadToast}
        VAULT_PRODUCTS={VAULT_PRODUCTS}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ShopProvider initialPurchaseProduct={VAULT_PRODUCTS[0]}>
        <AppShell />
      </ShopProvider>
    </AuthProvider>
  );
}