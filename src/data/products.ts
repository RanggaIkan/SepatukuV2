import { Product } from '../types';
import { LOCAL_IMAGES } from './localImages';

export const VAULT_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'COURT LOW ARCHIVE',
    category: 'ARCHIVAL SILHOUETTE',
    price: 280,
    originalPrice: 350,
    badge: 'LIMITED: 04/500',
    badgeColor: 'bg-[#181c22] text-white',
    image: LOCAL_IMAGES.sepatu1,
    editorialImage: LOCAL_IMAGES.sepatu1,
    description: 'Full-grain French calfskin with hand-dyed patina and Goodyear welt construction.',
    isStaggered: false
  },
  {
    id: 2,
    name: "TRAINER 01 'VATICAN'",
    category: 'URBAN CORE',
    price: 245,
    originalPrice: 295,
    badge: 'VAULT EXCLUSIVE',
    badgeColor: 'bg-[#aec7f7] text-[#001b3d]',
    image: LOCAL_IMAGES.sepatu2,
    editorialImage: LOCAL_IMAGES.sepatu2,
    description: 'Tuscan white leather with lightweight micro-cellular ergonomic lug sole.',
    isStaggered: true
  },
  {
    id: 3,
    name: 'PARISIAN BIT LOAFER',
    category: 'ATELIER LOAFER',
    price: 320,
    originalPrice: 390,
    badge: 'LAST 12 PAIRS',
    badgeColor: 'bg-[#ffb68c] text-[#321200]',
    image: LOCAL_IMAGES.sepatu3,
    editorialImage: LOCAL_IMAGES.sepatu3,
    description: 'Organic cognac leather with solid brass hand-forged bit detailing.',
    isStaggered: false
  },
  {
    id: 4,
    name: 'CARBON RUNNER 04',
    category: 'AERODYNAMIC RUNNER',
    price: 210,
    originalPrice: 260,
    badge: 'LOW STOCK',
    badgeColor: 'bg-[#ba1a1a] text-white',
    image: LOCAL_IMAGES.sepatu4,
    editorialImage: LOCAL_IMAGES.sepatuAirone,
    description: 'Unlined suede with flexible pebble rubber driving pods and carbon heel insert.',
    isStaggered: true
  }
];

export const silhouetteCategories = [
  'All Silhouettes',
  'The Runner',
  'Court Low',
  'Mule Atelier',
  'Derby Tech'
];

export const archiveYears = ['All Years', '2026', '2025', '2024', '2023', '2022'];
export const archiveCategories = [
  'All Categories',
  'Court Low',
  'Runners',
  'Loafers',
  'Derbies',
  'Prototypes'
];

export const colorways = [
  { name: 'Sand / Sage', bg: 'bg-[#d7dae3]' },
  { name: 'Vatican White', bg: 'bg-white border' },
  { name: 'Cognac Leather', bg: 'bg-[#964400]' },
  { name: 'Carbon Burgundy', bg: 'bg-[#ba1a1a]' }
];

export const euSizes = [39, 40, 41, 41.5, 42, 42.5, 43, 44, 45, 46];
export const pdpSizes = [39, 40, 41, 42, 43, 44, 45];
export const modalSizes = [40, 41, 42, 43, 44, 45];

export const angleThumbnails = [
  { label: 'Studio Profile', imgIndex: 0 },
  { label: 'On-Foot Angle', imgIndex: 1 },
  { label: 'Vibram Tread', imgIndex: 2 },
  { label: 'Craft Detail', imgIndex: 3 }
];

export const angleImages = [
  LOCAL_IMAGES.sepatuAirone,
  LOCAL_IMAGES.boxShoes
];
