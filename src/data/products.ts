import { ArchiveModalData, Product, SilhouetteShowcase } from '../types';
import { LOCAL_IMAGES } from './localImages';

export const BRAND_FOUNDED_YEAR = 2018;

export const VAULT_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "RUNNER 01 'SAND / SAGE'",
    category: 'AERODYNAMIC RUNNER',
    silhouetteGroup: 'The Runner',
    price: 220,
    originalPrice: 280,
    badge: 'LIMITED: 04/500',
    badgeColor: 'bg-[#181c22] text-white',
    image: LOCAL_IMAGES.runnerStudio,
    editorialImage: LOCAL_IMAGES.runnerFloating,
    detailImage: LOCAL_IMAGES.runnerMacro,
    description:
      'Recycled Italian suede and breathable mesh runner engineered with biomorphic arch support and a lightweight micro-cellular sole.',
    defaultColorway: 'Sand / Sage',
    colorways: [
      { name: 'Sand / Sage', swatchClass: 'bg-[#8fa88a]' },
      { name: 'Alabaster Cream', swatchClass: 'bg-[#e8e6e1] border border-gray-300' },
      { name: 'Obsidian Carbon', swatchClass: 'bg-[#181c22]' }
    ],
    gallery: [
      { label: 'Studio Profile', image: LOCAL_IMAGES.runnerStudio },
      { label: 'Floating Angle', image: LOCAL_IMAGES.runnerFloating },
      { label: 'Suede & Knit Macro', image: LOCAL_IMAGES.runnerMacro },
      { label: 'Atelier Packaging', image: LOCAL_IMAGES.atelierGiftBox }
    ],
    upperSpec: 'Recycled Tuscan olive-sage suede paired with open-weave breathable organic knit.',
    soleSpec: 'Dual-density speckled micro-cellular midsole with biomorphic arch bridge.',
    craftSpec: 'Hand-lasted in Porto in numbered batches of 500 pairs with reinforced heel counter.',
    isStaggered: false
  },
  {
    id: 2,
    name: "COURT LOW 'VATICAN'",
    category: 'COURT SILHOUETTE',
    silhouetteGroup: 'Court Low',
    price: 245,
    originalPrice: 310,
    badge: 'VAULT EXCLUSIVE',
    badgeColor: 'bg-[#aec7f7] text-[#001b3d]',
    image: LOCAL_IMAGES.courtLowVatican,
    editorialImage: LOCAL_IMAGES.trainerSageSteps,
    detailImage: LOCAL_IMAGES.craftLeatherBench,
    description:
      'Full-grain Tuscan white calfskin low-top set on a stitched flat-bed comfort sole with vegetable-tanned calf lining.',
    defaultColorway: 'Vatican White',
    colorways: [
      { name: 'Vatican White', swatchClass: 'bg-[#f8f6f2] border border-gray-300' },
      { name: 'Colonnade Olive', swatchClass: 'bg-[#5f6b48]' }
    ],
    gallery: [
      { label: 'Roman Steps View', image: LOCAL_IMAGES.courtLowVatican },
      { label: 'Olive Suede Variant', image: LOCAL_IMAGES.trainerSageSteps },
      { label: 'Calfskin Hide Bench', image: LOCAL_IMAGES.craftLeatherBench },
      { label: 'Atelier Packaging', image: LOCAL_IMAGES.atelierGiftBox }
    ],
    upperSpec: '1.8mm full-grain Tuscan white calfskin with tonal waxed cotton laces.',
    soleSpec: 'Sidewall-stitched natural rubber cup sole with granulated Portuguese cork footbed.',
    craftSpec: 'Cut and lasted by hand in Porto with folded seamless collar edges.',
    isStaggered: true
  },
  {
    id: 3,
    name: 'PARISIAN BIT LOAFER',
    category: 'ATELIER LOAFER',
    silhouetteGroup: 'Atelier Loafer',
    price: 320,
    originalPrice: 405,
    badge: 'LAST 12 PAIRS',
    badgeColor: 'bg-[#ffb68c] text-[#321200]',
    image: LOCAL_IMAGES.parisianBitLoafer,
    editorialImage: LOCAL_IMAGES.milanFlagshipSalon,
    detailImage: LOCAL_IMAGES.craftHandStitching,
    description:
      'Hand-burnished espresso-cognac French box calfskin loafer finished with solid brass horsebit hardware and a 360° Goodyear welt.',
    defaultColorway: 'Cognac Espresso',
    colorways: [
      { name: 'Cognac Espresso', swatchClass: 'bg-[#4e2c1c]' },
      { name: 'Warm Saddle', swatchClass: 'bg-[#964400]' }
    ],
    gallery: [
      { label: 'Parisian Salon', image: LOCAL_IMAGES.parisianBitLoafer },
      { label: 'Hand Welt Stitch', image: LOCAL_IMAGES.craftHandStitching },
      { label: 'Milano Flagship', image: LOCAL_IMAGES.milanFlagshipSalon },
      { label: 'Atelier Packaging', image: LOCAL_IMAGES.atelierGiftBox }
    ],
    upperSpec: '1.8mm Normandy box calfskin hand-rubbed with twelve layers of organic beeswax.',
    soleSpec: 'Oak-bark tanned leather outsole with 360° Goodyear welt for lifetime resoling.',
    craftSpec: 'Includes custom SEPATUku calfskin travel dustbag and solid brass shoehorn.',
    isStaggered: false
  },
  {
    id: 4,
    name: "ATELIER MULE 'SIENNA'",
    category: 'MULE ATELIER',
    silhouetteGroup: 'Mule Atelier',
    price: 260,
    originalPrice: 330,
    badge: 'LOW STOCK',
    badgeColor: 'bg-[#964400] text-white',
    image: LOCAL_IMAGES.atelierSuedeMule,
    editorialImage: LOCAL_IMAGES.portoFittingSalon,
    detailImage: LOCAL_IMAGES.craftPortoLasts,
    description:
      'Unlined warm sienna Italian suede slip-on mule set on a stacked leather heel and visible storm-stitched Goodyear welt.',
    defaultColorway: 'Warm Sienna',
    colorways: [
      { name: 'Warm Sienna', swatchClass: 'bg-[#b38250]' },
      { name: 'Raw Umber', swatchClass: 'bg-[#6e4f35]' }
    ],
    gallery: [
      { label: 'Studio Daylight', image: LOCAL_IMAGES.atelierSuedeMule },
      { label: 'Porto Last Bench', image: LOCAL_IMAGES.craftPortoLasts },
      { label: 'Fitting Salon', image: LOCAL_IMAGES.portoFittingSalon },
      { label: 'Atelier Packaging', image: LOCAL_IMAGES.atelierGiftBox }
    ],
    upperSpec: 'Supple unlined Tuscan calf suede cut from a single vamp pattern for zero-break-in comfort.',
    soleSpec: 'Vegetable-tanned stacked leather heel with natural cork midsole cavity.',
    craftSpec: 'Hand-welted on Last No. 033 in our Porto workshop for effortless indoor-outdoor wear.',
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

export const SILHOUETTE_SHOWCASES: SilhouetteShowcase[] = [
  {
    id: 'series-01-runner',
    seriesLabel: 'SERIES 01',
    title: 'The Runner 01',
    silhouetteCategory: 'The Runner',
    material: 'Recycled Italian Suede & Knit',
    weight: '280g',
    coreTech: 'Biomorphic Arch Support',
    swatches: [
      { label: 'Sand / Sage', className: 'bg-[#8fa88a]' },
      { label: 'Alabaster Cream', className: 'bg-[#e8e6e1]' }
    ],
    image: LOCAL_IMAGES.runnerStudio,
    imageAlt: 'SEPATUku Runner 01 Studio Profile in Sand and Sage',
    productId: 1,
    reversed: false
  },
  {
    id: 'series-02-court',
    seriesLabel: 'SERIES 02',
    title: 'The Court Low',
    silhouetteCategory: 'Court Low',
    material: 'Full-Grain Tuscan Calfskin',
    weight: '310g',
    coreTech: 'Flat-Bed Cork Comfort Sole',
    swatches: [
      { label: 'Vatican White', className: 'bg-[#fdfdfd] border-gray-300' },
      { label: 'Colonnade Olive', className: 'bg-[#5f6b48]' }
    ],
    image: LOCAL_IMAGES.courtLowVatican,
    imageAlt: 'SEPATUku Court Low White Italian Calfskin Sneaker',
    productId: 2,
    reversed: true
  },
  {
    id: 'series-03-mule',
    seriesLabel: 'SERIES 03',
    title: 'The Sienna Mule',
    silhouetteCategory: 'Mule Atelier',
    material: 'Unlined Tuscan Calf Suede',
    weight: '295g',
    coreTech: '360° Storm-Welted Leather Base',
    swatches: [
      { label: 'Warm Sienna', className: 'bg-[#b38250]' },
      { label: 'Cognac Espresso', className: 'bg-[#4e2c1c]' }
    ],
    image: LOCAL_IMAGES.atelierSuedeMule,
    imageAlt: 'SEPATUku Atelier Suede Mule in Warm Sienna',
    productId: 4,
    reversed: false
  }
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

export const ARCHIVE_ITEMS: ArchiveModalData[] = [
  {
    title: "RUNNER 01 'ALABASTER SAGE'",
    year: '2026',
    category: 'AERODYNAMIC RUNNER · PORTO WORKSHOP',
    pairs: '150 Numbered Pairs',
    releaseDate: 'January 2026',
    leather: 'Recycled Tuscan Suede & Organic Mesh',
    lastNo: 'Last No. 042 (Aerodynamic)',
    originalPrice: '€280',
    image: LOCAL_IMAGES.runnerFloating,
    notes:
      'Produced in a tight numbered run of 150 pairs. Pairs unlined sage suede overlays with a dual-density biomorphic midsole.'
  },
  {
    title: "MONOLITH RUNNER 'OBSIDIAN'",
    year: '2025',
    category: 'AERODYNAMIC RUNNER',
    pairs: '300 Pairs',
    releaseDate: 'October 2025',
    leather: 'Technical Ballistic Mesh & Carbon Cage',
    lastNo: 'Last No. 018 (Performance)',
    originalPrice: '€290',
    image: LOCAL_IMAGES.carbonRunnerObsidian,
    notes:
      'High-contrast obsidian and ember technical runner engineered with a sculpted TPU heel chassis and featherweight compound sole.'
  },
  {
    title: "ATELIER MULE 'SIENNA'",
    year: '2024',
    category: 'ATELIER LOAFER',
    pairs: '200 Pairs',
    releaseDate: 'March 2024',
    leather: 'Tuscan Sienna Suede',
    lastNo: 'Last No. 033 (Mule Last)',
    originalPrice: '€330',
    image: LOCAL_IMAGES.atelierSuedeMule,
    notes:
      'First archival edition of our open-back Goodyear-welted atelier mule. Each pair underwent 14 hours of hand edge-burnishing.'
  },
  {
    title: "PARISIAN BIT LOAFER 'ESPRESSO'",
    year: '2024',
    category: 'ATELIER LOAFER',
    pairs: '180 Pairs',
    releaseDate: 'September 2024',
    leather: 'Normandy Box Calfskin',
    lastNo: 'Last No. 027 (Parisian Almond)',
    originalPrice: '€405',
    image: LOCAL_IMAGES.parisianBitLoafer,
    notes:
      'Hand-forged solid brass horsebit loafer finished with dark espresso beeswax patina and oak-bark leather soles.'
  },
  {
    title: "TRAINER 01 'COLONNADE OLIVE'",
    year: '2023',
    category: 'COURT SILHOUETTE',
    pairs: '500 Pairs',
    releaseDate: 'June 2023',
    leather: 'Olive Italian Calf Suede',
    lastNo: 'Last No. 021 (Low Trainer)',
    originalPrice: '€245',
    image: LOCAL_IMAGES.trainerSageSteps,
    notes:
      'Low-profile heritage trainer in deep olive suede set on a natural gum-crepe traction outsole.'
  },
  {
    title: "COURT LOW 'BIANCO ROMA'",
    year: '2022',
    category: 'COURT SILHOUETTE',
    pairs: '400 Pairs',
    releaseDate: 'December 2022',
    leather: 'Tuscan White Calfskin',
    lastNo: 'Last No. 015 (Slim Court)',
    originalPrice: '€250',
    image: LOCAL_IMAGES.courtLowVatican,
    notes:
      'Minimalist white full-grain calfskin court silhouette photographed on historic Roman travertine steps.'
  },
  {
    title: "DERBY BROGUE 'PORTO HERITAGE'",
    year: '2022',
    category: 'DERBIES',
    pairs: '250 Pairs',
    releaseDate: 'August 2022',
    leather: 'Hand-Welted Espresso Calfskin',
    lastNo: 'Last No. 009 (Chiseled)',
    originalPrice: '€360',
    image: LOCAL_IMAGES.craftHandStitching,
    notes:
      'Bench-made wingtip derby stitched entirely by hand with waxed linen thread and curved cordwainer awls in Porto.'
  }
];

export const euSizes = [39, 40, 41, 41.5, 42, 42.5, 43, 44, 45, 46];
export const pdpSizes = [39, 40, 41, 42, 43, 44, 45];
export const modalSizes = [40, 41, 42, 43, 44, 45];
