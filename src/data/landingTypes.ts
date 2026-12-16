import { FaqItem, ProductVisualKey } from './catalog';

export interface LandingTheme {
  accent: string;
  accentHover: string;
  accentSoft: string;
  pastelBg: string;
  bgTint: string;
  bgSubtle: string;
  darkBg: string;
  darkSurface: string;
}

export interface LandingGallerySlide {
  id: string;
  src: string;
  label: string;
  alt: string;
}

export interface SubtitleSegment {
  text: string;
  bold?: boolean;
}

export interface LandingBullet {
  icon: 'flame' | 'wind' | 'shield' | 'sparkles' | 'heart' | 'feather' | 'check';
  lead: string;
  text: string;
}

export interface ProductVariantOption {
  id: string;
  label: string;
  swatchHex?: string; // si tiene color, se muestra círculo swatch
}

export interface ProductVariantGroup {
  id: string;
  label: string; // ej. "Color", "Talla", "Diseño", "Medida"
  type: 'swatch' | 'pills';
  options: ProductVariantOption[];
}

export interface LandingPack {
  id: string;
  cartProductId: string;
  title: string;
  price: number;
  compareAt: number;
  savingsText: string;
  units: number;
}

export interface ProductStoryBlock {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface LandingVideoChapter {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  progressPct: number;
}

export interface LandingReview {
  id: string;
  author: string;
  city: string;
  category: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  packBought: string;
}

export interface ProductLandingConfig {
  id: string;
  seoTitle?: string;
  productLabel: string;
  visualKey: ProductVisualKey;
  cartImage: string;
  theme: LandingTheme;
  galleryBadge: string;
  gallerySlides: LandingGallerySlide[];
  rating: string;
  reviewsCount: string;
  ratingBars: { stars: number; pct: number }[];
  headline: string;
  subtitleSegments: SubtitleSegment[];
  bullets: LandingBullet[];
  variants?: ProductVariantGroup[];
  price?: number;
  compareAt?: number;
  packsSectionTitle?: string;
  packs?: LandingPack[];
  storyBlocks: ProductStoryBlock[];
  demoSection: {
    eyebrow: string;
    heading: string;
    chapters: LandingVideoChapter[];
  };
  specsSection: {
    eyebrow: string;
    heading: string;
    specs: { label: string; value: string }[];
    boxTitle: string;
    boxSubtitle: string;
    boxItems: string[];
  };
  reviewsSection: {
    heading: string;
    categories: string[];
    reviews: LandingReview[];
  };
  faqsSection: {
    eyebrow: string;
    heading: string;
    faqs: FaqItem[];
  };
}
