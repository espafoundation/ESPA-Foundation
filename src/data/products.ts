import robeImg from '../assets/images/product_traditional_robe_1795661512046.jpg';
import pakolImg from '../assets/images/product_pakol_male_cap.jpg';
import khoiImg from '../assets/images/product_khoi_female_cap.jpg';
import walletImg from '../assets/images/product_artisan_wallet_1795661512349.jpg';
import sweaterImg from '../assets/images/product_wool_sweater_1795661512811.jpg';
import decorativesImg from '../assets/images/product_traditional_decoratives_1795661514243.jpg';

export type ProductCategory = 'Robes' | 'Caps' | 'Wallets' | 'Sweaters' | 'Decoratives';

export const PRODUCT_CATEGORIES: ReadonlyArray<'All' | ProductCategory> = [
  'All',
  'Robes',
  'Caps',
  'Wallets',
  'Sweaters',
  'Decoratives',
];

export interface ArtisanProduct {
  id: string;
  category: ProductCategory;
  title: string;
  pricePkr: number;
  artisanSharePercent: number;
  educationSharePercent: number;
  shortDesc: string;
  craftStory: string;
  materials: string;
  variants: string[];
  image: string;
}

export function formatPkr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-US')}`;
}

export const ARTISAN_PRODUCTS: ArtisanProduct[] = [
  {
    id: 'himalayan-wool-robe',
    category: 'Robes',
    title: 'Shoqa',
    pricePkr: 11999,
    artisanSharePercent: 60,
    educationSharePercent: 30,
    shortDesc:
      'Pure mountain wool outer robe finished with hand-stitched geometric embroidery along the lapels and cuffs.',
    craftStory:
      'Handwoven on traditional wooden shuttle looms by mountain weavers, the Shoqa takes several days of careful spinning and embroidery, supporting artisan households directly while dedicating 30% of proceeds to student scholarships.',
    materials: '100% highland sheep wool, natural dye trim, cotton-silk geometric embroidery',
    variants: ['Medium', 'Large', 'Extra Large'],
    image: robeImg,
  },
  {
    id: 'heritage-pakol-cap',
    category: 'Caps',
    title: 'Pakol',
    pricePkr: 2499,
    artisanSharePercent: 60,
    educationSharePercent: 30,
    shortDesc:
      'Authentic hand-rolled natural wool Pakol crafted by mountain artisans for warmth, heritage style, and everyday comfort.',
    craftStory:
      'Shaped and stitched using centuries-old northern mountain headgear techniques. Crafted in small family workshops where every purchase ensures fair artisan wages and funds rural library book drives.',
    materials: '100% natural spun highland wool felt',
    variants: ['Natural Wool', 'Charcoal Grey', 'Camel Brown'],
    image: pakolImg,
  },
  {
    id: 'heritage-khoi-cap',
    category: 'Caps',
    title: 'Khoi',
    pricePkr: 1999,
    artisanSharePercent: 60,
    educationSharePercent: 30,
    shortDesc:
      'Finely hand-embroidered traditional female cap featuring intricate geometric motifs in deep crimson, teal, and gold thread.',
    craftStory:
      'Hand-stitched by women artisans in Gilgit-Baltistan preserving generations of needlework heritage. Every Khoi purchase compensates its maker directly while supporting education for underserved children.',
    materials: 'Hand-embroidered cotton-wool weave with traditional threadwork',
    variants: ['Crimson & Teal Embroidery', 'Classic Multi-Motif'],
    image: khoiImg,
  },
  {
    id: 'woven-inlay-wallet',
    category: 'Wallets',
    title: 'Khalta',
    pricePkr: 749,
    artisanSharePercent: 60,
    educationSharePercent: 30,
    shortDesc:
      'Full-grain vegetable-tanned leather bifold wallet inlaid with a traditional hand-loomed geometric textile panel.',
    craftStory:
      'The Khalta combines durable saddle-stitched leathercraft with vibrant handwoven motif panels produced by women-led weaving circles. Directly compensates makers while contributing toward digital library equipment.',
    materials: 'Full-grain leather, hand-loomed wool textile inlay, waxed linen thread',
    variants: ['Chestnut Brown / Crimson Motifs', 'Deep Walnut / Teal Motifs'],
    image: walletImg,
  },
  {
    id: 'mountain-knit-sweater',
    category: 'Sweaters',
    title: 'Banain',
    pricePkr: 4499,
    artisanSharePercent: 60,
    educationSharePercent: 30,
    shortDesc:
      'Heavyweight ivory mountain wool cable-knit pullover woven with crimson and deep teal geometric border patterns.',
    craftStory:
      'Handwoven and knitted using warm, breathable local fleece to withstand high-altitude winters. Each Banain pays its maker directly and funds school tuition and textbooks for underserved children.',
    materials: '100% pure local mountain wool, natural cream & mineral-dyed yarns',
    variants: ['Small', 'Medium', 'Large', 'Extra Large'],
    image: sweaterImg,
  },
  {
    id: 'heritage-decoratives-set',
    category: 'Decoratives',
    title: 'Lae',
    pricePkr: 499,
    artisanSharePercent: 60,
    educationSharePercent: 30,
    shortDesc:
      'Hand-carved geometric walnut wood accents and artisanal embroidered textile pieces crafted for cultural home decor.',
    craftStory:
      'Lae pieces are created by master woodcarvers and traditional textile embroiderers preserving regional floral and star motifs. Every piece sustains rural craftspeople and channels 30% of revenue straight into ESPA education programs.',
    materials: 'Seasoned walnut wood with natural oil finish; hand-embroidered woven cotton-wool',
    variants: ['Embroidered Motif Piece', 'Carved Walnut Accent'],
    image: decorativesImg,
  },
];
