import React, { useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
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
import { AuthProvider, useAuth } from './context/AuthContext';
import { ShopProvider, useShop } from './context/ShopContext';
import { VAULT_PRODUCTS } from './data/products';
import { ActiveTab, ArchiveModalData, CartItem, Product } from './types';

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

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, userProfile } = useAuth();
  const { completedOrder, createOrder, setPurchaseProduct } = useShop();

  const activeTab = getTabFromPath(location.pathname);
  const setActiveTab = (tab: ActiveTab) => navigate(TAB_TO_PATH[tab]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [selectedArchiveModal, setSelectedArchiveModal] = useState<ArchiveModalData | null>(null);
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);

  const buildCustomerIdentity = (guestInfo?: { name?: string; email?: string }) => {
    if (isAuthenticated) {
      return {
        customerName: userProfile.name,
        email: userProfile.email,
        shippingAddress: {
          street: userProfile.street,
          city: userProfile.city,
          country: userProfile.country,
          postalCode: userProfile.postalCode
        }
      };
    }

    return {
      customerName: guestInfo?.name?.trim() || 'Guest Collector',
      email: guestInfo?.email?.trim() || 'guest@sepatuku-vault.io'
    };
  };

  const handleCartCheckout = (
    paymentMethod?: string,
    guestInfo?: { name?: string; email?: string }
  ) => {
    const identity = buildCustomerIdentity(guestInfo);
    createOrder({
      ...identity,
      paymentMethod,
      clearReserveAfterOrder: true
    });
    setIsCartOpen(false);
    setShowSuccessNotification(true);
  };

  const handleInstantReserve = (item: CartItem, paymentMethod?: string) => {
    const identity = buildCustomerIdentity();
    createOrder({
      items: [item],
      ...identity,
      paymentMethod,
      clearReserveAfterOrder: false
    });
    setShowSuccessNotification(true);
  };

  const handleSelectProductPage = (product: Product) => {
    setPurchaseProduct(product);
    navigate('/purchase');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#111315] font-hanken antialiased selection:bg-[#111315] selection:text-white">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
        handleCartOpen={() => setIsCartOpen(true)}
        onSelectSearchProduct={handleSelectProductPage}
      />

      <Routes>
        <Route path="/" element={<Navigate to="/vault" replace />} />
        <Route
          path="/vault"
          element={
            <VaultSale
              setActiveTab={setActiveTab}
              setSelectedProductModal={setSelectedProductModal}
              onOpenCart={() => setIsCartOpen(true)}
            />
          }
        />
        <Route path="/silhouettes" element={<Silhouettes setActiveTab={setActiveTab} />} />
        <Route
          path="/new-drops"
          element={<NewDrops setActiveTab={setActiveTab} onOpenCart={() => setIsCartOpen(true)} />}
        />
        <Route path="/craftsmanship" element={<Craftsmanship setActiveTab={setActiveTab} />} />
        <Route
          path="/archive"
          element={<Archive setSelectedArchiveModal={setSelectedArchiveModal} />}
        />
        <Route
          path="/auth"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthPage setActiveTab={setActiveTab} />
            )
          }
        />
        <Route
          path="/purchase"
          element={
            <PDP
              setActiveTab={setActiveTab}
              onOpenCart={() => setIsCartOpen(true)}
              onInstantReserve={handleInstantReserve}
            />
          }
        />
        <Route
          path="/confirmation"
          element={<ConfirmationReceipt setActiveTab={setActiveTab} />}
        />
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Dashboard setActiveTab={setActiveTab} />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/vault" replace />} />
      </Routes>

      {activeTab !== 'auth' && <Footer setActiveTab={setActiveTab} />}

      <CartDrawer
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        onCheckout={handleCartCheckout}
      />

      <ProductModal
        selectedProductModal={selectedProductModal}
        setSelectedProductModal={setSelectedProductModal}
        onOpenCart={() => setIsCartOpen(true)}
        onInstantReserve={handleInstantReserve}
        onViewFullProduct={handleSelectProductPage}
      />

      <ArchiveModal
        selectedArchiveModal={selectedArchiveModal}
        setSelectedArchiveModal={setSelectedArchiveModal}
      />

      <SuccessNotification
        showSuccessNotification={showSuccessNotification}
        setShowSuccessNotification={setShowSuccessNotification}
        completedOrder={completedOrder}
        setActiveTab={setActiveTab}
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
