import React from 'react';

// ==================== PRODUCT & CART TYPES ====================

export interface ProductGalleryAngle {
  label: string;
  image: string;
}

export interface ColorwayOption {
  name: string;
  swatchClass: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  silhouetteGroup: 'The Runner' | 'Court Low' | 'Mule Atelier' | 'Derby Tech' | 'Atelier Loafer';
  price: number;
  originalPrice?: number;
  image: string;
  editorialImage: string;
  detailImage: string;
  badge: string;
  badgeColor: string;
  description: string;
  defaultColorway: string;
  colorways: ColorwayOption[];
  gallery: ProductGalleryAngle[];
  upperSpec: string;
  soleSpec: string;
  craftSpec: string;
  isStaggered?: boolean;
}

export interface CartItem {
  product: Product;
  size: number;
  colorway: string;
  quantity: number;
}

export interface OrderItem {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  editorialImage?: string;
  size: number;
  colorway: string;
  quantity: number;
}

export interface ShippingAddress {
  street: string;
  city: string;
  country: string;
  postalCode: string;
}

export interface OrderDetails {
  orderId: string;
  date: string;
  time: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  customerName: string;
  email: string;
  shippingAddress: ShippingAddress;
  serialNumber: string;
  paymentMethod: string;
}

// ==================== UI & STATE TYPES ====================

export type ActiveTab =
  | 'vault'
  | 'silhouettes'
  | 'new-drops'
  | 'craftsmanship'
  | 'archive'
  | 'auth'
  | 'purchase'
  | 'confirmation'
  | 'dashboard';

export type DashboardTab = 'overview' | 'private-vault' | 'orders' | 'settings';
export type OrderSubView = 'tracking' | 'summary';
export type AuthMode = 'signin' | 'signup';
export type ImageViewMode = 'studio' | 'editorial';
export type AnatomyTab = 'calfskin' | 'cork' | 'welt' | 'sole';
export type AccordionTab = 'materials' | 'craft' | 'shipping';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  euSize: number;
  footWidth: string;
  archSupport: string;
  lastPreference: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  smsAlerts: boolean;
  emailDigest: boolean;
  twoFactor: boolean;
}

// ==================== SILHOUETTES & ARCHIVE TYPES ====================

export interface SilhouetteShowcase {
  id: string;
  seriesLabel: string;
  title: string;
  silhouetteCategory: 'The Runner' | 'Court Low' | 'Mule Atelier' | 'Derby Tech';
  material: string;
  weight: string;
  coreTech: string;
  swatches: { label: string; className: string }[];
  image: string;
  imageAlt: string;
  productId: number;
  reversed?: boolean;
}

export interface ArchiveModalData {
  title: string;
  year: string;
  category: string;
  pairs: string;
  releaseDate: string;
  leather: string;
  lastNo: string;
  originalPrice: string;
  image: string;
  notes: string;
}

// ==================== COMPONENT PROPS ====================

export interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  handleCartOpen: () => void;
  onSelectSearchProduct: (product: Product) => void;
}

export interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export interface CartDrawerProps {
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  onCheckout: (paymentMethod?: string, guestInfo?: { name?: string; email?: string }) => void;
}

export interface ProductModalProps {
  selectedProductModal: Product | null;
  setSelectedProductModal: (product: Product | null) => void;
  onOpenCart: () => void;
  onInstantReserve: (item: CartItem, paymentMethod?: string) => void;
  onViewFullProduct: (product: Product) => void;
}

export interface ArchiveModalProps {
  selectedArchiveModal: ArchiveModalData | null;
  setSelectedArchiveModal: (data: ArchiveModalData | null) => void;
}

export interface SuccessNotificationProps {
  showSuccessNotification: boolean;
  setShowSuccessNotification: (show: boolean) => void;
  completedOrder: OrderDetails | null;
  setActiveTab: (tab: ActiveTab) => void;
}
