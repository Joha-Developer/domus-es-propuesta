import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Feather,
  Flame,
  Heart,
  Package,
  Pause,
  Play,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Wind,
} from 'lucide-react';
import {
  LandingBullet,
  ProductLandingConfig,
  ProductVariantGroup,
  ProductVariantOption,
} from '../data/landingTypes';
import { useCart } from '../context/CartContext';
import { useLenis } from '../context/LenisContext';
import { assetUrl, formatEUR, getSpainShippingTimeline } from '../utils/format';
import { CodOrderModal } from './CodOrderModal';
import { Reveal } from './Reveal';

interface ProductLandingTemplateProps {
  config: ProductLandingConfig;
  onStickyCtaChange?: (visible: boolean) => void;
}

function renderRichBody(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#0E0E10]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function getInitialVariants(variants?: ProductVariantGroup[]): Record<string, string> {
  if (!variants || variants.length === 0) return {};
  const initial: Record<string, string> = {};
  for (const group of variants) {
    if (group.options.length > 0) {
      initial[group.id] = group.options[0].id;
    }
  }
  return initial;
}

function formatVariantSummaryPart(group: ProductVariantGroup, option: ProductVariantOption): string {
  if (group.label.toLowerCase() === 'talla' && !option.label.toLowerCase().includes('talla')) {
    return `Talla ${option.label}`;
  }
  return option.label;
}

const BULLET_ICONS: Record<LandingBullet['icon'], React.ComponentType<{ className?: string }>> = {
  flame: Flame,
  wind: Wind,
  shield: ShieldCheck,
  sparkles: Sparkles,
  heart: Heart,
  feather: Feather,
  check: Check,
};

export const ProductLandingTemplate: React.FC<ProductLandingTemplateProps> = ({
  config,
  onStickyCtaChange,
}) => {
  const { addItem } = useCart();
  const { scrollToId } = useLenis();

  const packs = config.packs ?? [];
  const hasPacks = packs.length > 0;

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [selectedPackId, setSelectedPackId] = useState(packs[0]?.id ?? '');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() =>
    getInitialVariants(config.variants)
  );
  const [codModalOpen, setCodModalOpen] = useState(false);

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  const [reviewFilter, setReviewFilter] = useState(config.reviewsSection.categories[0]);
  const [showStickyMobile, setShowStickyMobile] = useState(false);

  const mainCtaRef = useRef<HTMLButtonElement | null>(null);
  const timeline = useMemo(() => getSpainShippingTimeline(), []);

  useEffect(() => {
    setActiveSlideIdx(0);
    setSelectedPackId(config.packs?.[0]?.id ?? '');
    setSelectedVariants(getInitialVariants(config.variants));
    setActiveChapterIdx(0);
    setIsPlayingDemo(false);
    setReviewFilter(config.reviewsSection.categories[0]);
  }, [config]);

  const selectedPack = useMemo(
    () => packs.find((p) => p.id === selectedPackId) ?? packs[0],
    [packs, selectedPackId]
  );

  const activePrice = hasPacks && selectedPack ? selectedPack.price : (config.price ?? 0);
  const activeCompareAt =
    hasPacks && selectedPack ? selectedPack.compareAt : (config.compareAt ?? activePrice);
  const directSavings = Math.max(0, activeCompareAt - activePrice);
  const directDiscountPct =
    activeCompareAt > activePrice
      ? Math.round((directSavings / activeCompareAt) * 100)
      : 0;

  const resolvedVariants = useMemo(() => {
    if (!config.variants || config.variants.length === 0) return [];
    return config.variants
      .map((group) => {
        const selectedId = selectedVariants[group.id];
        const option = group.options.find((opt) => opt.id === selectedId) ?? group.options[0];
        if (!option) return null;
        return { group, option };
      })
      .filter(
        (entry): entry is { group: ProductVariantGroup; option: ProductVariantOption } =>
          entry !== null
      );
  }, [config.variants, selectedVariants]);

  const variantIds = useMemo(
    () => resolvedVariants.map(({ option }) => option.id).join('-'),
    [resolvedVariants]
  );

  const variantSummary = useMemo(() => {
    const parts = resolvedVariants.map(({ group, option }) =>
      formatVariantSummaryPart(group, option)
    );
    if (hasPacks && selectedPack) {
      return parts.length > 0
        ? `${parts.join(' · ')} · ${selectedPack.title}`
        : selectedPack.title;
    }
    return parts.length > 0
      ? `${parts.join(' · ')} · ${config.productLabel}`
      : config.productLabel;
  }, [resolvedVariants, hasPacks, selectedPack, config.productLabel]);

  const codPack = useMemo(() => {
    if (hasPacks && selectedPack) return selectedPack;
    return {
      id: `${config.id}-single`,
      cartProductId: `${config.id}-single`,
      title: config.productLabel,
      price: activePrice,
      compareAt: activeCompareAt,
      savingsText:
        directSavings > 0
          ? `-${directDiscountPct}% · Ahorra ${formatEUR(directSavings)}`
          : '',
      units: 1,
    };
  }, [
    hasPacks,
    selectedPack,
    config.id,
    config.productLabel,
    activePrice,
    activeCompareAt,
    directSavings,
    directDiscountPct,
  ]);

  const activeChapter =
    config.demoSection.chapters[activeChapterIdx] ?? config.demoSection.chapters[0];

  const filteredReviews = useMemo(() => {
    if (reviewFilter === 'Todas') return config.reviewsSection.reviews;
    return config.reviewsSection.reviews.filter((r) => r.category === reviewFilter);
  }, [config.reviewsSection.reviews, reviewFilter]);

  useEffect(() => {
    const target = mainCtaRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const shouldShow = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setShowStickyMobile(shouldShow);
        onStickyCtaChange?.(shouldShow);
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
      onStickyCtaChange?.(false);
    };
  }, [onStickyCtaChange]);

  useEffect(() => {
    if (!isPlayingDemo) return;
    const timer = window.setInterval(() => {
      setActiveChapterIdx((prev) => (prev + 1) % config.demoSection.chapters.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlayingDemo, config.demoSection.chapters.length]);

  const handleAddPackToCart = () => {
    if (hasPacks && selectedPack) {
      addItem({
        id: variantIds ? `${config.id}-${selectedPack.id}` : selectedPack.cartProductId,
        variantKey: variantIds || undefined,
        name: variantSummary,
        subtitle: `${selectedPack.units === 1 ? '1 unidad' : `${selectedPack.units} unidades`} · Envío gratis`,
        price: selectedPack.price,
        compareAt: selectedPack.compareAt,
        image: config.cartImage,
        visualKey: config.visualKey,
      });
      return;
    }

    addItem({
      id: `${config.id}-single`,
      variantKey: variantIds || undefined,
      name: variantSummary,
      subtitle: '1 unidad · Envío gratis',
      price: activePrice,
      compareAt: activeCompareAt,
      image: config.cartImage,
      visualKey: config.visualKey,
    });
  };

  const cssVars = {
    '--lp-accent': config.theme.accent,
    '--lp-accent-hover': config.theme.accentHover,
    '--lp-accent-soft': config.theme.accentSoft,
    '--lp-pastel-bg': config.theme.pastelBg,
    '--lp-bg-tint': config.theme.bgTint,
    '--lp-bg-subtle': config.theme.bgSubtle,
    '--lp-dark-bg': config.theme.darkBg,
    '--lp-dark-surface': config.theme.darkSurface,
  } as React.CSSProperties;

  const activeSlide = config.gallerySlides[activeSlideIdx] ?? config.gallerySlides[0];

  return (
    <main style={cssVars} className="bg-[#FFFFFF] pb-24 text-[#0E0E10] md:pb-0">
      {/* 1. Above the Fold (#FFFFFF) */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-8 lg:pb-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Original Product Gallery */}
            <Reveal y={22} delay={0} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF] shadow-xs">
                <div className="relative aspect-square w-full bg-[#FFFFFF]">
                  <img
                    key={activeSlide.id}
                    src={assetUrl(activeSlide.src)}
                    alt={activeSlide.alt}
                    className="animate-media-in h-full w-full object-cover"
                  />

                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#0E0E10]/88 px-3 py-1 text-xs font-bold text-[#FFFFFF] backdrop-blur-xs">
                    {config.galleryBadge}
                  </span>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto scroll-smooth pb-1 lg:grid lg:grid-cols-6 lg:gap-2.5 lg:overflow-visible lg:pb-0">
                {config.gallerySlides.map((slide, index) => {
                  const active = index === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIdx(index)}
                      aria-label={`Ver ${slide.label}`}
                      aria-pressed={active}
                      style={
                        active
                          ? { borderColor: 'var(--lp-accent)', boxShadow: '0 0 0 2px var(--lp-accent-soft)' }
                          : undefined
                      }
                      className={`group h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FFFFFF] text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] lg:h-auto lg:w-auto ${
                        active ? '' : 'border-[#E4E4E7] hover:border-[#D4D4D8]'
                      }`}
                    >
                      <div className="aspect-square w-full overflow-hidden">
                        <img
                          src={assetUrl(slide.src)}
                          alt={slide.label}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Right: Offer, Clean Pack Selector, Dual CTAs & Spain Shipping Timeline */}
            <Reveal y={22} delay={100} className="lg:col-span-6">
              <h1 className="font-editorial text-[2.2rem] leading-[1.06] tracking-[-0.015em] text-[#0E0E10] sm:text-5xl">
                {config.headline}
              </h1>

              <button
                type="button"
                onClick={() => scrollToId('resenas')}
                className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7]"
              >
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                  ))}
                </span>
                <span className="tabular-nums">
                  {config.rating}/5 · {config.reviewsCount} opiniones verificadas
                </span>
              </button>

              <p className="mt-3.5 text-base leading-relaxed text-[#52525B] sm:text-lg">
                {config.subtitleSegments.map((seg, idx) =>
                  seg.bold ? (
                    <strong key={idx} className="font-bold text-[#0E0E10]">
                      {seg.text}
                    </strong>
                  ) : (
                    <React.Fragment key={idx}>{seg.text}</React.Fragment>
                  )
                )}
              </p>

              {/* Direct Price Block (when product has no packs) */}
              {!hasPacks && (
                <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7]/70 px-4 py-3.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="tabular-nums text-3xl font-extrabold text-[#0E0E10]">
                      {formatEUR(activePrice)}
                    </span>
                    {activeCompareAt > activePrice && (
                      <span className="tabular-nums text-base text-[#71717A] line-through">
                        {formatEUR(activeCompareAt)}
                      </span>
                    )}
                  </div>
                  {directSavings > 0 && (
                    <span className="tabular-nums inline-flex items-center rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                      -{directDiscountPct}% · Ahorra {formatEUR(directSavings)}
                    </span>
                  )}
                </div>
              )}

              {/* Clean & Uniform Pack Selector */}
              {hasPacks && (
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                    {config.packsSectionTitle ?? 'Selecciona tu pack con envío gratis en España'}
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {packs.map((pack) => {
                      const selected = pack.id === selectedPackId;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => setSelectedPackId(pack.id)}
                          aria-pressed={selected}
                          style={
                            selected
                              ? {
                                  borderColor: 'var(--lp-accent)',
                                  backgroundColor: 'var(--lp-accent-soft)',
                                }
                              : undefined
                          }
                          className={`flex flex-col justify-between rounded-2xl border-2 p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] ${
                            selected ? '' : 'border-[#E4E4E7] bg-[#FFFFFF] hover:border-[#D4D4D8]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-extrabold text-[#0E0E10] sm:text-base">
                              {pack.title}
                            </span>
                            <span
                              style={
                                selected
                                  ? {
                                      borderColor: 'var(--lp-accent)',
                                      backgroundColor: 'var(--lp-accent)',
                                    }
                                  : undefined
                              }
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                selected
                                  ? 'text-[#FFFFFF]'
                                  : 'border-[#D4D4D8] bg-[#FFFFFF]'
                              }`}
                              aria-hidden="true"
                            >
                              {selected && <Check className="h-3 w-3" />}
                            </span>
                          </div>

                          <div className="mt-3 border-t border-[#E4E4E7]/80 pt-2.5">
                            <div className="flex items-baseline gap-2">
                              <span className="tabular-nums text-2xl font-extrabold text-[#0E0E10]">
                                {formatEUR(pack.price)}
                              </span>
                              <span className="tabular-nums text-xs text-[#71717A] line-through">
                                {formatEUR(pack.compareAt)}
                              </span>
                            </div>
                            <span className="tabular-nums mt-1.5 inline-flex items-center rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                              {pack.savingsText}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Multi-Attribute Product Variants */}
              {config.variants && config.variants.length > 0 && (
                <div className="mt-5 space-y-4">
                  {config.variants.map((group) => {
                    const activeId = selectedVariants[group.id] ?? group.options[0]?.id;
                    const activeOption =
                      group.options.find((opt) => opt.id === activeId) ?? group.options[0];

                    return (
                      <div key={group.id}>
                        <p className="text-xs font-bold text-[#52525B]">
                          <span className="uppercase tracking-wider">{group.label}:</span>{' '}
                          <span className="font-extrabold text-[#0E0E10]">
                            {activeOption?.label}
                          </span>
                        </p>

                        {group.type === 'swatch' ? (
                          <div
                            role="radiogroup"
                            aria-label={group.label}
                            className="mt-2 flex flex-wrap items-center gap-2.5"
                          >
                            {group.options.map((option) => {
                              const selected = option.id === activeOption?.id;
                              return (
                                <button
                                  key={option.id}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  aria-label={`${group.label}: ${option.label}`}
                                  title={option.label}
                                  onClick={() =>
                                    setSelectedVariants((prev) => ({
                                      ...prev,
                                      [group.id]: option.id,
                                    }))
                                  }
                                  style={{
                                    backgroundColor: option.swatchHex ?? '#18181B',
                                    boxShadow: selected
                                      ? '0 0 0 2px #FFFFFF, 0 0 0 4px var(--lp-accent)'
                                      : 'inset 0 0 0 1px rgba(14, 14, 16, 0.16)',
                                  }}
                                  className="h-8 w-8 rounded-full transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E0E10]"
                                >
                                  <span className="sr-only">{option.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div
                            role="radiogroup"
                            aria-label={group.label}
                            className="mt-2 flex flex-wrap items-center gap-2"
                          >
                            {group.options.map((option) => {
                              const selected = option.id === activeOption?.id;
                              return (
                                <button
                                  key={option.id}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  onClick={() =>
                                    setSelectedVariants((prev) => ({
                                      ...prev,
                                      [group.id]: option.id,
                                    }))
                                  }
                                  style={
                                    selected
                                      ? {
                                          borderColor: 'var(--lp-accent)',
                                          backgroundColor: 'var(--lp-accent)',
                                          color: '#FFFFFF',
                                        }
                                      : undefined
                                  }
                                  className={`tabular-nums inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] ${
                                    selected
                                      ? ''
                                      : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#0E0E10] hover:border-[#D4D4D8]'
                                  }`}
                                >
                                  {option.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Dual CTAs */}
              <div className="mt-5 space-y-2.5">
                <button
                  ref={mainCtaRef}
                  id="main-cta"
                  type="button"
                  onClick={() => setCodModalOpen(true)}
                  className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--lp-accent)] px-6 text-sm font-extrabold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[var(--lp-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:text-base"
                >
                  <Truck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    Pedir ahora contra reembolso — {formatEUR(activePrice)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleAddPackToCart}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#0E0E10] bg-[#FFFFFF] px-6 text-sm font-bold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Añadir al carrito</span>
                </button>
              </div>

              {/* Bullets de ventajas */}
              <ul className="mt-5 space-y-2.5">
                {config.bullets.map((bullet) => {
                  const Icon = BULLET_ICONS[bullet.icon];
                  return (
                    <li key={bullet.lead} className="flex items-start gap-3 text-sm text-[#0E0E10] sm:text-base">
                      <Icon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--lp-accent)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-bold">{bullet.lead}</strong> {bullet.text}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Dynamic Real Spain Shipping Timeline */}
              <div className="mt-5 border-y border-[#E4E4E7] py-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <p className="font-semibold text-[#0E0E10]">
                    Previsión real de entrega en España
                  </p>
                  <span className="font-bold text-[#15803D]">Envío 0,00 €</span>
                </div>

                <div className="mt-2.5 grid grid-cols-3 divide-x divide-[#E4E4E7] text-center">
                  <div className="px-1.5 first:pl-0">
                    <p className="text-[11px] font-semibold text-[var(--lp-accent)]">1. Pedido</p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0E0E10]">
                      {timeline.orderedLabel}
                    </p>
                  </div>
                  <div className="px-1.5">
                    <p className="text-[11px] font-semibold text-[#52525B]">2. Salida (24 h lab.)</p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0E0E10]">
                      {timeline.shippedLabel}
                    </p>
                  </div>
                  <div className="px-1.5 last:pr-0">
                    <p className="text-[11px] font-semibold text-[#15803D]">3. Entrega (2–3 d. lab.)</p>
                    <p className="mt-0.5 text-xs font-bold text-[#0E0E10]">
                      {timeline.deliveryRangeLabel}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Bloques alternados en patrón Z (var(--lp-pastel-bg) / #FFFFFF / var(--lp-pastel-bg)) */}
      {config.storyBlocks.map((block, index) => {
        const isImageLeftDesktop = index % 2 === 1;
        const bandBg = index % 2 === 0 ? 'bg-[var(--lp-pastel-bg)]' : 'bg-[#FFFFFF]';
        return (
          <section
            key={block.id}
            className={`border-t border-[#E4E4E7]/80 py-12 lg:py-16 ${bandBg}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <Reveal
                  y={22}
                  delay={0}
                  className={`order-2 lg:col-span-6 ${
                    isImageLeftDesktop ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--lp-accent)]">
                    {block.eyebrow}
                  </p>
                  <h2 className="font-editorial mt-2 text-3xl leading-[1.1] tracking-[-0.01em] text-[#0E0E10] sm:text-4xl lg:text-[2.75rem]">
                    {block.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
                    {renderRichBody(block.body)}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {block.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-base font-semibold text-[#0E0E10]"
                      >
                        <Check
                          className="mt-1 h-[18px] w-[18px] shrink-0 text-[var(--lp-accent)]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal
                  y={24}
                  delay={110}
                  className={`order-1 lg:col-span-6 ${
                    isImageLeftDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="group mx-auto aspect-square w-full max-w-[500px] overflow-hidden rounded-2xl border border-black/[0.06] bg-[#FFFFFF] shadow-sm transition-shadow duration-300 hover:shadow-md">
                    <img
                      src={assetUrl(block.image)}
                      alt={block.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* 3. Demostración paso a paso (#FFFFFF) */}
      <section className="border-t border-[#E4E4E7]/80 bg-[#FFFFFF] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal y={20}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--lp-accent)]">
                  {config.demoSection.eyebrow}
                </p>
                <h2 className="font-editorial mt-1.5 text-3xl leading-[1.1] tracking-[-0.01em] text-[#0E0E10] sm:text-4xl lg:text-[2.75rem]">
                  {config.demoSection.heading}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingDemo((p) => !p)}
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-[#D4D4D8] bg-[#FFFFFF] px-4 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7]"
              >
                {isPlayingDemo ? (
                  <>
                    <Pause className="h-4 w-4 text-[var(--lp-accent)]" aria-hidden="true" />
                    <span>Pausar secuencia</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-[var(--lp-accent)]" aria-hidden="true" />
                    <span>Reproducir demostración</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>

          <Reveal y={24} delay={80}>
            <div className="mt-7 overflow-hidden rounded-3xl border border-[#E4E4E7] bg-[var(--lp-dark-bg)] text-[#FFFFFF]">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,500px)_1fr]">
                <div className="relative mx-auto aspect-square w-full max-w-[500px] overflow-hidden">
                  <img
                    key={activeChapter.id}
                    src={assetUrl(activeChapter.image)}
                    alt={activeChapter.title}
                    className="animate-media-in h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/30 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute right-4 bottom-4 left-4 space-y-3 sm:right-6 sm:bottom-6 sm:left-6">
                    <div className="inline-block rounded-xl bg-[#0E0E10]/85 px-3.5 py-2 text-sm leading-relaxed text-[#FFFFFF] backdrop-blur-md">
                      {activeChapter.caption}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlayingDemo((p) => !p)}
                        aria-label={isPlayingDemo ? 'Pausar demostración' : 'Reproducir demostración'}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--lp-accent)] text-[#FFFFFF] hover:bg-[var(--lp-accent-hover)]"
                      >
                        {isPlayingDemo ? (
                          <Pause className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full bg-[var(--lp-accent)] transition-all duration-500"
                          style={{ width: `${activeChapter.progressPct}%` }}
                        />
                      </div>
                      <span className="tabular-nums text-xs font-bold text-[#FFFFFF]">
                        {activeChapter.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-3 border-t border-white/10 bg-[var(--lp-dark-surface)] p-4 sm:p-6 lg:border-t-0 lg:border-l">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">
                    Momentos interactivos
                  </p>
                  {config.demoSection.chapters.map((chapter, idx) => {
                    const active = idx === activeChapterIdx;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => {
                          setActiveChapterIdx(idx);
                          setIsPlayingDemo(false);
                        }}
                        style={
                          active
                            ? { borderColor: 'var(--lp-accent)', backgroundColor: 'var(--lp-dark-bg)' }
                            : undefined
                        }
                        className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                          active ? '' : 'border-white/10 bg-white/5 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="tabular-nums rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-[var(--lp-accent)]">
                            {chapter.time}
                          </span>
                          {active && (
                            <span className="text-[11px] font-semibold text-[#4ADE80]">Activo</span>
                          )}
                        </div>
                        <p className="mt-2 text-base font-bold text-[#FFFFFF]">{chapter.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#D4D4D8]">
                          {chapter.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Ficha Técnica y Contenido de la Caja (var(--lp-pastel-bg)) */}
      <section className="border-t border-[#E4E4E7]/80 bg-[var(--lp-pastel-bg)] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal y={22} delay={0} className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--lp-accent)]">
                {config.specsSection.eyebrow}
              </p>
              <h2 className="font-editorial mt-1.5 text-3xl leading-[1.1] tracking-[-0.01em] text-[#0E0E10] sm:text-4xl lg:text-[2.75rem]">
                {config.specsSection.heading}
              </h2>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF]">
                <dl className="divide-y divide-[#E4E4E7]">
                  {config.specsSection.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-sm font-bold text-[#52525B] sm:col-span-5">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#0E0E10] sm:col-span-7 sm:text-base">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal y={22} delay={100} className="lg:col-span-5">
              <div className="h-full rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--lp-accent-soft)] px-3 py-1 text-xs font-bold text-[var(--lp-accent)]">
                  <Package className="h-4 w-4" aria-hidden="true" />
                  <span>Todo incluido en tu caja</span>
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-[#0E0E10] sm:text-2xl">
                  {config.specsSection.boxTitle}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#52525B]">
                  {config.specsSection.boxSubtitle}
                </p>

                <ul className="mt-5 space-y-3">
                  {config.specsSection.boxItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#0E0E10] sm:text-base">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#15803D]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Reseñas Verificadas (#FFFFFF) */}
      <section
        id="resenas"
        className="scroll-mt-24 border-t border-[#E4E4E7]/80 bg-[#FFFFFF] py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal y={22} delay={0} className="lg:col-span-4">
              <div className="h-full rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF] p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--lp-accent)]">
                  Opiniones verificadas
                </p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="tabular-nums text-5xl font-extrabold text-[#0E0E10]">
                    {config.rating}
                  </span>
                  <div>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${config.rating} de 5 estrellas`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#D97706] text-[#D97706]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="tabular-nums mt-1 text-xs font-medium text-[#52525B]">
                      Basado en {config.reviewsCount} valoraciones
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  {config.ratingBars.map((bar) => (
                    <div key={bar.stars} className="flex items-center gap-3 text-xs">
                      <span className="tabular-nums w-8 font-bold text-[#52525B]">{bar.stars} ★</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F6F6F7]">
                        <div
                          className="h-full rounded-full bg-[#D97706]"
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                      <span className="tabular-nums w-9 text-right font-semibold text-[#52525B]">
                        {bar.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <Reveal y={20}>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <h2 className="font-editorial text-3xl leading-[1.1] tracking-[-0.01em] text-[#0E0E10] sm:text-4xl lg:text-[2.75rem]">
                    {config.reviewsSection.heading}
                  </h2>
                </div>

                <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1">
                  {config.reviewsSection.categories.map((cat) => {
                    const active = cat === reviewFilter;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setReviewFilter(cat)}
                        className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                          active
                            ? 'bg-[#0E0E10] text-[#FFFFFF]'
                            : 'border border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:bg-[#F6F6F7]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </Reveal>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredReviews.map((review, idx) => (
                  <Reveal key={review.id} y={20} delay={idx * 70} className="h-full">
                    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: review.rating }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="rounded-full bg-[#F6F6F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#52525B]">
                            {review.category}
                          </span>
                        </div>

                        <h3 className="mt-3 text-base font-extrabold text-[#0E0E10]">{review.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] sm:text-base">
                          «{review.comment}»
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#E4E4E7] pt-3 text-xs">
                        <div>
                          <p className="font-bold text-[#0E0E10]">
                            {review.author} · <span className="font-normal text-[#71717A]">{review.city}</span>
                          </p>
                          <p className="text-[#71717A]">{review.packBought}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#15803D]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{review.date}</span>
                        </span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs Específicas (var(--lp-pastel-bg)) */}
      <section
        id="faqs"
        className="scroll-mt-24 border-t border-[#E4E4E7]/80 bg-[var(--lp-pastel-bg)] py-12 lg:py-16"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal y={20}>
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--lp-accent)]">
                {config.faqsSection.eyebrow}
              </p>
              <h2 className="font-editorial mt-1.5 text-3xl leading-[1.1] tracking-[-0.01em] text-[#0E0E10] sm:text-4xl lg:text-[2.75rem]">
                {config.faqsSection.heading}
              </h2>
            </div>
          </Reveal>

          <div className="mt-7 space-y-3">
            {config.faqsSection.faqs.map((faq, idx) => (
              <Reveal key={faq.id} y={16} delay={idx * 55}>
                <details className="faq-item group rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] open:border-[#D4D4D8]">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-[#0E0E10] sm:text-lg">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
                    {faq.answer}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Sticky CTA Móvil (< 768px) */}
      {showStickyMobile && (
        <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E4E4E7] bg-[#FFFFFF]/95 px-3 py-2.5 shadow-2xl backdrop-blur-md md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#0E0E10]">{variantSummary}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="tabular-nums text-sm font-extrabold text-[#0E0E10]">
                  {formatEUR(activePrice)}
                </span>
                <span className="text-[11px] font-semibold text-[#15803D]">Envío gratis</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCodModalOpen(true)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[var(--lp-accent)] px-4 text-xs font-extrabold text-[#FFFFFF] shadow-xs hover:bg-[var(--lp-accent-hover)]"
            >
              Pedir contra reembolso
            </button>
          </div>
        </div>
      )}

      {/* Modal Pedido Rápido COD */}
      <CodOrderModal
        isOpen={codModalOpen}
        onClose={() => setCodModalOpen(false)}
        selectedPack={codPack}
        packLabel={variantSummary}
        productLabel={config.productLabel}
        theme={config.theme}
      />
    </main>
  );
};
