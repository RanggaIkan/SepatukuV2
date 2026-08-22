// ==================== PRODUCT TYPES ====================

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  editorialImage?: string;
  badge: string;
  badgeColor: string;
  description: string;
  isStaggered?: boolean;
}

export interface OrderItem {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  editorialImage?: string;
  size: number;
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

export type ActiveTab = 'vault' | 'silhouettes' | 'new-drops' | 'craftsmanship' | 'archive' | 'auth' | 'purchase' | 'confirmation' | 'dashboard';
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

// ==================== ARCHIVE TYPES ====================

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

// ==================== NAVBAR TYPES ====================

export interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartItemsCount: number;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleCartOpen: () => void;
  completedOrder: OrderDetails | null;
  handleCompletePurchase: () => void;
}

export interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  vipEmail: string;
  setVipEmail: (email: string) => void;
  vipSubmitted: boolean;
  setVipSubmitted: (submitted: boolean) => void;
}

// ==================== CART DRAWER PROPS ====================

export interface CartDrawerProps {
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartItems: Product[];
  cartTotal: number;
  removeFromCart: (index: number) => void;
  handleCompletePurchase: (customItems?: Product[], customSize?: number) => void;
  selectedSize: number;
}

// ==================== PRODUCT MODAL PROPS ====================

export interface ProductModalProps {
  selectedProductModal: Product | null;
  setSelectedProductModal: (product: Product | null) => void;
  selectedSize: number;
  setSelectedSize: (size: number) => void;
  handleCompletePurchase: (customItems: Product[], customSize: number) => void;
}

// ==================== ARCHIVE MODAL PROPS ====================

export interface ArchiveModalProps {
  selectedArchiveModal: ArchiveModalData | null;
  setSelectedArchiveModal: (data: ArchiveModalData | null) => void;
  reEditionEmail: string;
  setReEditionEmail: (email: string) => void;
  reEditionSubmitted: boolean;
  setReEditionSubmitted: (submitted: boolean) => void;
}

// ==================== SUCCESS NOTIFICATION PROPS ====================

export interface SuccessNotificationProps {
  showSuccessNotification: boolean;
  setShowSuccessNotification: (show: boolean) => void;
  completedOrder: OrderDetails | null;
  selectedSize: number;
  selectedColorway: string;
  setActiveTab: (tab: ActiveTab) => void;
  copiedCode: boolean;
  setCopiedCode: (copied: boolean) => void;
  downloadToast: boolean;
  setDownloadToast: (toast: boolean) => void;
  VAULT_PRODUCTS: Product[];
}

// ==================== PAGE VIEW PROPS ====================

export interface AuthPageProps {
  authMode: AuthMode;
  setAuthMode: (mode: AuthMode) => void;
  fullName: string;
  setFullName: (name: string) => void;
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  rememberMe: boolean;
  setRememberMe: (remember: boolean) => void;
  isAuthSubmitted: boolean;
  setIsAuthSubmitted: (submitted: boolean) => void;
  handleAuthSubmit: (e: React.FormEvent) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export interface VaultSaleProps {
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedProductModal: (product: Product | null) => void;
  setPurchaseProduct: (product: Product) => void;
  addToCart: (product: Product, e?: React.MouseEvent) => void;
  VAULT_PRODUCTS: Product[];
  favorites: number[];
  toggleFavorite: (id: number, e: React.MouseEvent) => void;
  vipEmail: string;
  setVipEmail: (email: string) => void;
  vipSubmitted: boolean;
  setVipSubmitted: (submitted: boolean) => void;
}

export interface SilhouettesProps {
  setActiveTab: (tab: ActiveTab) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  setPurchaseProduct: (product: Product) => void;
  VAULT_PRODUCTS: Product[];
}

export interface CraftsmanshipProps {
  setActiveTab: (tab: ActiveTab) => void;
  selectedAnatomyTab: AnatomyTab;
  setSelectedAnatomyTab: (tab: AnatomyTab) => void;
}

export interface ArchiveProps {
  archiveYear: string;
  setArchiveYear: (year: string) => void;
  archiveCategory: string;
  setArchiveCategory: (category: string) => void;
  setSelectedArchiveModal: (data: ArchiveModalData | null) => void;
}

export interface NewDropsProps {
  timeLeft: { hours: number; minutes: number; seconds: number };
  setActiveTab: (tab: ActiveTab) => void;
  setPurchaseProduct: (product: Product) => void;
  addToCart: (product: Product, e?: React.MouseEvent) => void;
  VAULT_PRODUCTS: Product[];
  favorites: number[];
  toggleFavorite: (id: number, e: React.MouseEvent) => void;
}

export interface PDPProps {
  purchaseProduct: Product;
  setPurchaseProduct: (product: Product) => void;
  setActiveTab: (tab: ActiveTab) => void;
  activeAngleIndex: number;
  setActiveAngleIndex: (index: number) => void;
  activeAccordion: AccordionTab;
  setActiveAccordion: (tab: AccordionTab) => void;
  selectedColorway: string;
  setSelectedColorway: (colorway: string) => void;
  selectedSize: number;
  setSelectedSize: (size: number) => void;
  handleCompletePurchase: (customItems?: Product[], customSize?: number) => void;
  favorites: number[];
  toggleFavorite: (id: number, e: React.MouseEvent) => void;
  addToCart: (product: Product, e?: React.MouseEvent) => void;
  VAULT_PRODUCTS: Product[];
  vipEmail: string;
  setVipEmail: (email: string) => void;
  vipSubmitted: boolean;
  setVipSubmitted: (submitted: boolean) => void;
  cartItems: Product[];
  setIsCartOpen: (open: boolean) => void;
}

export interface ConfirmationReceiptProps {
  completedOrder: OrderDetails | null;
  orderSubView: OrderSubView;
  setOrderSubView: (view: OrderSubView) => void;
  userProfile: UserProfile;
  VAULT_PRODUCTS: Product[];
}

export interface DashboardProps {
  dashboardTab: DashboardTab;
  setDashboardTab: (tab: DashboardTab) => void;
  orderSubView: OrderSubView;
  setOrderSubView: (view: OrderSubView) => void;
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  settingsSaveToast: boolean;
  setSettingsSaveToast: (toast: boolean) => void;
  completedOrder: OrderDetails | null;
  VAULT_PRODUCTS: Product[];
  setActiveTab: (tab: ActiveTab) => void;
  favorites: number[];
  cartItems: Product[];
}
