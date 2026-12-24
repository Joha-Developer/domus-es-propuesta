import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Feather,
  Flame,
  Heart,
  Package,
  Pause,
  Play,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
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

interface ProductLandingTemplateProps {
  config: ProductLandingConfig;
  onStickyCtaChange?: (visible: boolean) => void;
}

function renderRichBody(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0C0C0C]">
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
  const mobileCarouselRef = useRef<HTMLDivElement | null>(null);
  const timeline = useMemo(() => getSpainShippingTimeline(), []);

  useEffect(() => {
    setActiveSlideIdx(0);
    setSelectedPackId(config.packs?.[0]?.id ?? '');
    setSelectedVariants(getInitialVariants(config.variants));
    setActiveChapterIdx(0);
    setIsPlayingDemo(false);
    setReviewFilter(config.reviewsSection.categories[0]);
    if (mobileCarouselRef.current) {
      mobileCarouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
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
          ? `−${directDiscountPct}% · Ahorra ${formatEUR(directSavings)}`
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

  const handleSelectSlide = (index: number) => {
    setActiveSlideIdx(index);
    const el = mobileCarouselRef.current;
    if (el) {
      el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
    }
  };

  const handleMobileCarouselScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (
      nextIdx !== activeSlideIdx &&
      nextIdx >= 0 &&
      nextIdx < config.gallerySlides.length
    ) {
      setActiveSlideIdx(nextIdx);
    }
  };

  const cssVars = {
    '--lp-accent': config.theme.accent,
  } as React.CSSProperties;

  const activeSlide = config.gallerySlides[activeSlideIdx] ?? config.gallerySlides[0];
  const slideCounter = `${String(activeSlideIdx + 1).padStart(2, '0')} / ${String(
    config.gallerySlides.length
  ).padStart(2, '0')}`;

  return (
    <main style={cssVars} className="bg-[#FAFAFA] pb-24 text-[#0C0C0C] md:pb-0">
      {/* 1. Above the Fold — Retícula Suiza */}
      <section className="border-b border-[#0C0C0C] bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Izquierda: Galería 1:1 sticky en desktop + scroll-snap con contador en móvil */}
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-20">
                {/* Carrusel móvil scroll-snap 1:1 */}
                <div className="md:hidden">
                  <div className="relative border border-[#0C0C0C] bg-[#F2F2F0]">
                    <div
                      ref={mobileCarouselRef}
                      onScroll={handleMobileCarouselScroll}
                      className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
                    >
                      {config.gallerySlides.map((slide) => (
                        <div key={slide.id} className="aspect-square w-full shrink-0 snap-center">
                          <img
                            src={assetUrl(slide.src)}
                            alt={slide.alt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <span className="dm-mono absolute right-3 bottom-3 border border-[#0C0C0C] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#0C0C0C]">
                      {slideCounter}
                    </span>
                  </div>
                </div>

                {/* Galería principal desktop 1:1 */}
                <div className="hidden md:block">
                  <div className="relative aspect-square w-full overflow-hidden border border-[#0C0C0C] bg-[#F2F2F0]">
                    <img
                      key={activeSlide.id}
                      src={assetUrl(activeSlide.src)}
                      alt={activeSlide.alt}
                      className="h-full w-full object-cover"
                    />
                    <span className="dm-mono absolute top-3 left-3 border border-[#0C0C0C] bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-medium text-[#0C0C0C]">
                      {config.galleryBadge}
                    </span>
                    <span className="dm-mono absolute right-3 bottom-3 border border-[#0C0C0C] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#0C0C0C]">
                      {slideCounter}
                    </span>
                  </div>
                </div>

                {/* Miniaturas 68x68px 1:1 */}
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                  {config.gallerySlides.map((slide, index) => {
                    const active = index === activeSlideIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => handleSelectSlide(index)}
                        aria-label={`Ver ${slide.label}`}
                        aria-pressed={active}
                        style={
                          active
                            ? { borderColor: 'var(--lp-accent)' }
                            : undefined
                        }
                        className={`h-[68px] w-[68px] shrink-0 overflow-hidden rounded-none border bg-[#F2F2F0] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C] ${
                          active ? 'border-2' : 'border-[#D4D4CE] hover:border-[#0C0C0C]'
                        }`}
                      >
                        <img
                          src={assetUrl(slide.src)}
                          alt={slide.label}
                          className="aspect-square h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Derecha: Buy Box con orden estricto */}
            <div className="lg:col-span-6">
              {/* 1. Título <h1> */}
              <h1 className="dm-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold text-[#0C0C0C]">
                {config.headline}
              </h1>

              {/* 2. Precio .dm-mono + referencia discreta de valoración */}
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-y border-[#0C0C0C] py-3.5">
                <div className="dm-mono flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-2xl font-bold text-[#0C0C0C] sm:text-3xl">
                    {formatEUR(activePrice)}
                  </span>
                  {activeCompareAt > activePrice && (
                    <span className="text-sm text-[#52524E] line-through">
                      {formatEUR(activeCompareAt)}
                    </span>
                  )}
                  {directDiscountPct > 0 && (
                    <span className="text-sm font-semibold text-[#9E2A2B]">
                      −{directDiscountPct}% · Ahorra {formatEUR(directSavings)}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => scrollToId('resenas')}
                  className="dm-mono inline-flex min-h-11 items-center text-xs text-[#52524E] underline underline-offset-4 hover:text-[#0C0C0C]"
                >
                  {config.rating}/5 · {config.reviewsCount} opiniones
                </button>
              </div>

              {/* 3. Variantes / Packs reales */}
              {hasPacks && (
                <div className="mt-5">
                  <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
                    {config.packsSectionTitle ?? 'Selecciona tu pack con envío gratis'}
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {packs.map((pack) => {
                      const selected = pack.id === selectedPackId;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => setSelectedPackId(pack.id)}
                          aria-pressed={selected}
                          className={`flex flex-col justify-between rounded-none border p-4 text-left transition-colors ${
                            selected
                              ? 'border-[#0C0C0C] bg-[#F2F2F0]'
                              : 'border-[#D4D4CE] bg-[#FAFAFA] hover:border-[#0C0C0C]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#0C0C0C]">
                              {pack.title}
                            </span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                                selected
                                  ? 'border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]'
                                  : 'border-[#52524E] bg-[#FAFAFA]'
                              }`}
                              aria-hidden="true"
                            >
                              {selected && <Check className="h-3 w-3" />}
                            </span>
                          </div>

                          <div className="dm-mono mt-3 border-t border-[#D4D4CE] pt-2.5">
                            <div className="flex items-baseline gap-2">
                              <span className="text-xl font-bold text-[#0C0C0C]">
                                {formatEUR(pack.price)}
                              </span>
                              <span className="text-xs text-[#52524E] line-through">
                                {formatEUR(pack.compareAt)}
                              </span>
                            </div>
                            <p className="mt-1 text-xs font-semibold text-[#9E2A2B]">
                              {pack.savingsText}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {config.variants && config.variants.length > 0 && (
                <div className="mt-5 space-y-4">
                  {config.variants.map((group) => {
                    const activeId = selectedVariants[group.id] ?? group.options[0]?.id;
                    const activeOption =
                      group.options.find((opt) => opt.id === activeId) ?? group.options[0];

                    return (
                      <div key={group.id}>
                        <p className="dm-mono text-xs text-[#52524E]">
                          <span className="uppercase tracking-[0.08em]">{group.label}:</span>{' '}
                          <strong className="font-semibold text-[#0C0C0C]">
                            {activeOption?.label}
                          </strong>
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
                                  className={`inline-flex h-11 w-11 items-center justify-center rounded-none border bg-[#FAFAFA] p-1 transition-all ${
                                    selected
                                      ? 'border-2 border-[#0C0C0C] ring-2 ring-[#0C0C0C] ring-offset-2 ring-offset-[#FAFAFA]'
                                      : 'border-[#D4D4CE] hover:border-[#0C0C0C]'
                                  }`}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{ backgroundColor: option.swatchHex ?? '#0C0C0C' }}
                                    className="block h-full w-full border border-[#0C0C0C]/15"
                                  />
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
                                  className={`dm-mono inline-flex min-h-11 min-w-[44px] items-center justify-center rounded-none border px-3.5 text-sm font-semibold transition-colors ${
                                    selected
                                      ? 'border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]'
                                      : 'border-[#D4D4CE] bg-[#FAFAFA] text-[#0C0C0C] hover:border-[#0C0C0C]'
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

              {/* 4. Botones #0C0C0C */}
              <div className="mt-6 space-y-2.5">
                <button
                  ref={mainCtaRef}
                  id="main-cta"
                  type="button"
                  onClick={() => setCodModalOpen(true)}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-none bg-[#0C0C0C] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C] sm:text-sm"
                >
                  <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="dm-mono">
                    Pedir ahora contra reembolso — {formatEUR(activePrice)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleAddPackToCart}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C0C0C] transition-colors hover:bg-[#F2F2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C] sm:text-sm"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Añadir a la cesta</span>
                </button>
              </div>

              {/* 5. Descripción + Bullets debajo */}
              <p className="dm-body mt-6 text-sm leading-relaxed text-[#52524E] sm:text-base">
                {config.subtitleSegments.map((seg, idx) =>
                  seg.bold ? (
                    <strong key={idx} className="font-semibold text-[#0C0C0C]">
                      {seg.text}
                    </strong>
                  ) : (
                    <React.Fragment key={idx}>{seg.text}</React.Fragment>
                  )
                )}
              </p>

              <ul className="mt-4 space-y-2.5 border-t border-[#D4D4CE] pt-4">
                {config.bullets.map((bullet) => {
                  const Icon = BULLET_ICONS[bullet.icon];
                  return (
                    <li
                      key={bullet.lead}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#0C0C0C]"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#0C0C0C]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold">{bullet.lead}</strong> {bullet.text}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* 6. Timeline compacto border-y */}
              <div className="mt-6 border-y border-[#0C0C0C] py-3.5">
                <div className="dm-mono flex items-center justify-between gap-2 text-xs">
                  <span className="uppercase tracking-[0.08em] text-[#52524E]">
                    Previsión de entrega en España
                  </span>
                  <span className="font-semibold text-[#0C0C0C]">Envío 0,00 €</span>
                </div>

                <div className="mt-3 grid grid-cols-3 divide-x divide-[#D4D4CE] text-left">
                  <div className="pr-2">
                    <p className="dm-mono text-[11px] uppercase text-[#52524E]">01 · Pedido</p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0C0C0C]">
                      {timeline.orderedLabel}
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="dm-mono text-[11px] uppercase text-[#52524E]">02 · Salida</p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0C0C0C]">
                      {timeline.shippedLabel}
                    </p>
                  </div>
                  <div className="pl-2">
                    <p className="dm-mono text-[11px] uppercase text-[#52524E]">03 · Entrega</p>
                    <p className="mt-0.5 text-xs font-bold text-[#0C0C0C]">
                      {timeline.deliveryRangeLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Banda oscura #0C0C0C de Características (Ficha Técnica) y Paso a Paso */}
      <section className="border-b border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]">
        {/* Demostración Paso a Paso */}
        <div className="border-b border-[#2E2E2A]">
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A39E]">
                  {config.demoSection.eyebrow}
                </p>
                <h2 className="dm-display mt-1.5 text-3xl font-bold text-[#FAFAFA] sm:text-4xl">
                  {config.demoSection.heading}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsPlayingDemo((p) => !p)}
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-none border border-[#FAFAFA] bg-[#0C0C0C] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#FAFAFA] hover:text-[#0C0C0C]"
              >
                {isPlayingDemo ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pausar secuencia</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Reproducir secuencia</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 border border-[#2E2E2A] lg:grid-cols-12">
              <div className="relative aspect-square w-full overflow-hidden border-b border-[#2E2E2A] bg-[#161614] lg:col-span-5 lg:border-r lg:border-b-0">
                <img
                  key={activeChapter.id}
                  src={assetUrl(activeChapter.image)}
                  alt={activeChapter.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <div className="divide-y divide-[#2E2E2A]">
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
                        className={`flex w-full flex-col gap-1.5 px-5 py-5 text-left transition-colors sm:px-6 ${
                          active
                            ? 'bg-[#FAFAFA] text-[#0C0C0C]'
                            : 'bg-[#0C0C0C] text-[#FAFAFA] hover:bg-[#171715]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`dm-mono text-xs font-semibold ${
                              active ? 'text-[#0C0C0C]' : 'text-[#A3A39E]'
                            }`}
                          >
                            {chapter.time}
                          </span>
                          <span className="dm-mono text-[11px] uppercase">
                            {active ? 'Activo' : `Paso 0${idx + 1}`}
                          </span>
                        </div>
                        <p className="dm-display text-lg font-bold sm:text-xl">{chapter.title}</p>
                        <p
                          className={`text-sm leading-relaxed ${
                            active ? 'text-[#52524E]' : 'text-[#A3A39E]'
                          }`}
                        >
                          {chapter.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-[#2E2E2A] px-5 py-4 sm:px-6">
                  <p className="text-xs text-[#A3A39E]">{activeChapter.caption}</p>
                  <div className="mt-2.5 flex items-center gap-3">
                    <div className="h-1 flex-1 bg-[#2E2E2A]">
                      <div
                        className="h-full bg-[#FAFAFA] transition-all duration-300"
                        style={{ width: `${activeChapter.progressPct}%` }}
                      />
                    </div>
                    <span className="dm-mono text-xs text-[#FAFAFA]">{activeChapter.time}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ficha Técnica y Contenido de la Caja */}
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A39E]">
                {config.specsSection.eyebrow}
              </p>
              <h2 className="dm-display mt-1.5 text-3xl font-bold text-[#FAFAFA] sm:text-4xl">
                {config.specsSection.heading}
              </h2>

              <dl className="mt-6 border-t border-[#2E2E2A]">
                {config.specsSection.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 border-b border-[#2E2E2A] py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="dm-mono text-xs uppercase tracking-[0.06em] text-[#A3A39E] sm:col-span-5">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#FAFAFA] sm:col-span-7">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full border border-[#2E2E2A] p-6 sm:p-8">
                <p className="dm-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#A3A39E]">
                  <Package className="h-4 w-4" aria-hidden="true" />
                  <span>Contenido de la caja</span>
                </p>
                <h3 className="dm-display mt-3 text-xl font-bold text-[#FAFAFA] sm:text-2xl">
                  {config.specsSection.boxTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3A39E]">
                  {config.specsSection.boxSubtitle}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#2E2E2A] pt-5">
                  {config.specsSection.boxItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#FAFAFA]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A39E]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tres bloques editoriales 1:1 */}
      {config.storyBlocks.map((block, index) => {
        const isImageLeftDesktop = index % 2 === 1;
        return (
          <section key={block.id} className="border-b border-[#0C0C0C] bg-[#FAFAFA] py-12 lg:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
              <div
                className={`order-2 lg:col-span-6 ${
                  isImageLeftDesktop ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                  0{index + 1} · {block.eyebrow}
                </p>
                <h2 className="dm-display mt-2 text-3xl font-bold text-[#0C0C0C] sm:text-4xl">
                  {block.title}
                </h2>
                <p className="dm-body mt-4 text-base text-[#52524E]">
                  {renderRichBody(block.body)}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-[#D4D4CE] pt-4">
                  {block.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-semibold text-[#0C0C0C] sm:text-base"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0C0C0C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`order-1 lg:col-span-6 ${
                  isImageLeftDesktop ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden border border-[#0C0C0C] bg-[#F2F2F0]">
                  <img
                    src={assetUrl(block.image)}
                    alt={block.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 4. Reseñas en columnas de periódico */}
      <section id="resenas" className="scroll-mt-20 border-b border-[#0C0C0C] bg-[#FAFAFA] py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Resumen numérico */}
            <div className="border-b border-[#0C0C0C] pb-6 lg:col-span-4 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
              <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                Valoraciones verificadas
              </p>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="dm-mono text-5xl font-bold text-[#0C0C0C]">{config.rating}</span>
                <span className="dm-mono text-xs text-[#52524E]">
                  / 5 · {config.reviewsCount} reseñas
                </span>
              </div>

              <div className="mt-6 space-y-2.5">
                {config.ratingBars.map((bar) => (
                  <div key={bar.stars} className="dm-mono flex items-center gap-3 text-xs">
                    <span className="w-8 text-[#52524E]">{bar.stars} ★</span>
                    <div className="h-1.5 flex-1 bg-[#F2F2F0]">
                      <div
                        className="h-full bg-[#0C0C0C]"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-[#0C0C0C]">{bar.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Columnas de periódico */}
            <div className="lg:col-span-8">
              <h2 className="dm-display text-2xl font-bold text-[#0C0C0C] sm:text-3xl">
                {config.reviewsSection.heading}
              </h2>

              <div className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto pb-1">
                {config.reviewsSection.categories.map((cat) => {
                  const active = cat === reviewFilter;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setReviewFilter(cat)}
                      className={`inline-flex min-h-11 shrink-0 items-center rounded-none border px-4 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]'
                          : 'border-[#D4D4CE] bg-[#FAFAFA] text-[#0C0C0C] hover:border-[#0C0C0C]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-1 border-t border-l border-[#D4D4CE] sm:grid-cols-2">
                {filteredReviews.map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-col justify-between border-r border-b border-[#D4D4CE] bg-[#FAFAFA] p-5"
                  >
                    <div>
                      <div className="dm-mono flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.08em] text-[#52524E]">
                        <span>{review.category}</span>
                        <span>{review.rating}/5</span>
                      </div>
                      <h3 className="mt-2.5 text-base font-bold text-[#0C0C0C]">{review.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#52524E]">
                        «{review.comment}»
                      </p>
                    </div>

                    <div className="dm-mono mt-4 flex items-center justify-between border-t border-[#D4D4CE] pt-3 text-xs text-[#52524E]">
                      <span>
                        {review.author} · {review.city}
                      </span>
                      <span>{review.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQs (details.dm-accordion) */}
      <section id="faqs" className="scroll-mt-20 bg-[#FAFAFA] py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
              {config.faqsSection.eyebrow}
            </p>
            <h2 className="dm-display mt-1.5 text-3xl font-bold text-[#0C0C0C] sm:text-4xl">
              {config.faqsSection.heading}
            </h2>
          </div>

          <div className="border-t border-[#0C0C0C] lg:col-span-8">
            {config.faqsSection.faqs.map((faq) => (
              <details key={faq.id} className="dm-accordion border-b border-[#0C0C0C]">
                <summary className="flex min-h-14 items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#0C0C0C] sm:text-base">
                  <span>{faq.question}</span>
                </summary>
                <div className="pb-5 pr-8 text-sm leading-relaxed text-[#52524E] sm:text-base">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sticky CTA Móvil (< 768px) */}
      {showStickyMobile && (
        <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#0C0C0C] bg-[#FAFAFA] px-4 py-2.5 md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#0C0C0C]">{variantSummary}</p>
              <p className="dm-mono text-xs text-[#52524E]">
                <strong className="text-[#0C0C0C]">{formatEUR(activePrice)}</strong> · Envío gratis
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCodModalOpen(true)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-none bg-[#0C0C0C] px-4 text-xs font-semibold uppercase tracking-[0.04em] text-[#FAFAFA] hover:bg-[#262624]"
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
