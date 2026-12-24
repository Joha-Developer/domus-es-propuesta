import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ShoppingBag, Star, Truck } from 'lucide-react';
import { getDepartmentRoute, PRODUCTS } from '../data/catalog';
import {
  ProductLandingConfig,
  ProductVariantGroup,
  ProductVariantOption,
} from '../data/landingTypes';
import { useCart } from '../context/CartContext';
import { useLenis } from '../context/LenisContext';
import { useRouter } from '../context/RouterContext';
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
        <strong key={idx} className="font-semibold text-[#1C1917]">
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

export const ProductLandingTemplate: React.FC<ProductLandingTemplateProps> = ({
  config,
  onStickyCtaChange,
}) => {
  const { addItem } = useCart();
  const { scrollToId } = useLenis();
  const { navigate } = useRouter();

  const packs = config.packs ?? [];
  const hasPacks = packs.length > 0;

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [selectedPackId, setSelectedPackId] = useState(packs[0]?.id ?? '');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() =>
    getInitialVariants(config.variants)
  );
  const [codModalOpen, setCodModalOpen] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [reviewFilter, setReviewFilter] = useState(
    config.reviewsSection.categories[0] ?? 'Todas'
  );
  const [showStickyMobile, setShowStickyMobile] = useState(false);

  const mainCtaRef = useRef<HTMLButtonElement | null>(null);
  const mobileCarouselRef = useRef<HTMLDivElement | null>(null);
  const timeline = useMemo(() => getSpainShippingTimeline(), []);

  const catalogProduct = useMemo(
    () =>
      PRODUCTS.find(
        (item) => item.visualKey === config.visualKey || item.id === config.id
      ) ?? null,
    [config.id, config.visualKey]
  );

  const categoryLabel = catalogProduct?.department ?? 'Catálogo';
  const categoryRoute = catalogProduct ? getDepartmentRoute(catalogProduct.department) : '/';

  useEffect(() => {
    setActiveSlideIdx(0);
    setSelectedPackId(config.packs?.[0]?.id ?? '');
    setSelectedVariants(getInitialVariants(config.variants));
    setActiveChapterIdx(0);
    setReviewFilter(config.reviewsSection.categories[0] ?? 'Todas');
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
        ? `${config.productLabel} · ${parts.join(' · ')} · ${selectedPack.title}`
        : `${config.productLabel} · ${selectedPack.title}`;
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
    const total = config.gallerySlides.length;
    if (total === 0) return;
    const boundedIdx = Math.max(0, Math.min(index, total - 1));
    setActiveSlideIdx(boundedIdx);
    const el = mobileCarouselRef.current;
    if (el) {
      el.scrollTo({ left: boundedIdx * el.clientWidth, behavior: 'smooth' });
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

  const totalSlides = config.gallerySlides.length;
  const activeSlide = config.gallerySlides[activeSlideIdx] ?? config.gallerySlides[0];
  const slideCounter = `${String(activeSlideIdx + 1).padStart(2, '0')} / ${String(
    totalSlides
  ).padStart(2, '0')}`;

  return (
    <main className="bg-[#FAF8F4] pb-24 text-[#1C1917] md:pb-0">
      {/* Zona 1 — Galería 1:1 + Buy Box cálido (#FAF8F4) */}
      <section className="bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1440px] px-4 pt-4 pb-12 sm:px-6 lg:px-8 lg:pt-6 lg:pb-16">
          {/* Breadcrumb limpio arriba (Inicio / Categoría) */}
          <nav
            aria-label="Ruta de navegación"
            className="mb-4 flex flex-wrap items-center gap-1 text-xs font-medium text-[#57534E] sm:mb-6"
          >
            <a
              href={assetUrl('/')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex min-h-11 items-center rounded-md px-1.5 transition-colors hover:text-[#1C1917]"
            >
              Inicio
            </a>
            <span aria-hidden="true" className="text-[#CFC4B4]">
              /
            </span>
            <a
              href={assetUrl(categoryRoute)}
              onClick={(e) => {
                e.preventDefault();
                navigate(categoryRoute);
              }}
              className="inline-flex min-h-11 items-center rounded-md px-1.5 text-[#1C1917] transition-colors hover:text-[#1B3B5A]"
            >
              {categoryLabel}
            </a>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Izquierda: Galería 1:1 (lg:col-span-7) */}
            <div className="lg:col-span-7">
              <div className="lg:sticky lg:top-24">
                <div className="dm-hero-fade">
                {/* Móvil: carrusel horizontal táctil scroll-snap-type: x mandatory */}
                <div
                  className="md:hidden"
                  role="region"
                  aria-roledescription="carrusel"
                  aria-label={`Galería de ${config.productLabel}`}
                >
                  <div
                    ref={mobileCarouselRef}
                    onScroll={handleMobileCarouselScroll}
                    style={{ scrollSnapType: 'x mandatory' }}
                    className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-2xl bg-[#F1ECE4]"
                  >
                    {config.gallerySlides.map((slide, idx) => (
                      <div
                        key={slide.id}
                        className="aspect-square w-full shrink-0 snap-center overflow-hidden bg-[#F1ECE4]"
                      >
                        <img
                          src={assetUrl(slide.src)}
                          alt={slide.alt}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  {totalSlides > 1 && (
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleSelectSlide(activeSlideIdx - 1)}
                        disabled={activeSlideIdx === 0}
                        aria-label="Imagen anterior"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5DDD2] bg-[#FFFFFF] text-[#1C1917] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          {config.gallerySlides.map((slide, index) => {
                            const active = index === activeSlideIdx;
                            return (
                              <span
                                key={slide.id}
                                className={`block h-2 rounded-full transition-all ${
                                  active ? 'w-5 bg-[#1B3B5A]' : 'w-2 bg-[#CFC4B4]'
                                }`}
                              />
                            );
                          })}
                        </div>
                        <span
                          aria-live="polite"
                          className="dm-price text-xs font-medium text-[#57534E]"
                        >
                          {slideCounter}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectSlide(activeSlideIdx + 1)}
                        disabled={activeSlideIdx >= totalSlides - 1}
                        aria-label="Imagen siguiente"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5DDD2] bg-[#FFFFFF] text-[#1C1917] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Desktop: foto 1:1 sticky sin badges estampados + tira de miniaturas */}
                <div className="hidden md:block">
                  <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#F1ECE4]">
                    {activeSlide && (
                      <img
                        key={activeSlide.id}
                        src={assetUrl(activeSlide.src)}
                        alt={activeSlide.alt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  {totalSlides > 1 && (
                    <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1">
                      {config.gallerySlides.map((slide, index) => {
                        const active = index === activeSlideIdx;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => handleSelectSlide(index)}
                            aria-label={`Ver ${slide.label}`}
                            aria-pressed={active}
                            className={`aspect-square h-[68px] w-[68px] shrink-0 overflow-hidden rounded-lg bg-[#F1ECE4] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] ${
                              active
                                ? 'border-2 border-[#1B3B5A]'
                                : 'border border-[#E5DDD2] opacity-80 hover:border-[#CFC4B4] hover:opacity-100'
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
                  )}
                </div>
                </div>
              </div>
            </div>

            {/* Derecha: Buy Box cálido (lg:col-span-5) en orden estricto */}
            <div className="dm-hero-fade lg:col-span-5">
              {/* 1. <h1> único */}
              <h1 className="dm-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                {config.headline}
              </h1>

              {/* 2. Valoración cálida: estrellas en #C2572A + enlace reseñas (min-h-11) */}
              <div className="mt-2">
                <button
                  type="button"
                  onClick={() => scrollToId('resenas')}
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-[#57534E] transition-colors hover:text-[#1C1917]"
                >
                  <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C2572A] text-[#C2572A]"
                      />
                    ))}
                  </span>
                  <span className="font-semibold text-[#1C1917]">{config.rating}</span>
                  <span className="underline decoration-[#CFC4B4] underline-offset-4">
                    ({config.reviewsCount} reseñas)
                  </span>
                </button>
              </div>

              {/* 3. Precio claro */}
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#E5DDD2] pb-5">
                <span className="dm-price text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {formatEUR(activePrice)}
                </span>
                {activeCompareAt > activePrice && (
                  <span className="dm-price text-base text-[#57534E] line-through">
                    {formatEUR(activeCompareAt)}
                  </span>
                )}
                {directDiscountPct > 0 && (
                  <span className="rounded-full bg-[#FDF1EC] px-2.5 py-1 text-xs font-semibold text-[#C2572A]">
                    −{directDiscountPct}% · Ahorra {formatEUR(directSavings)}
                  </span>
                )}
              </div>

              {/* 4. Variantes y Packs reales */}
              {hasPacks && (
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                    {config.packsSectionTitle ?? 'Cantidad'}
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {packs.map((pack) => {
                      const selected = pack.id === selectedPack?.id;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => setSelectedPackId(pack.id)}
                          aria-pressed={selected}
                          className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                            selected
                              ? 'border-2 border-[#1B3B5A] bg-[#EBF1F6]'
                              : 'border-[#E5DDD2] bg-[#FFFFFF] hover:border-[#CFC4B4]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-[#1C1917]">
                              {pack.title}
                            </span>
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                selected
                                  ? 'border-[#1B3B5A] bg-[#1B3B5A] text-[#FAF8F4]'
                                  : 'border-[#CFC4B4] bg-[#FFFFFF]'
                              }`}
                              aria-hidden="true"
                            >
                              {selected && <Check className="h-3 w-3" />}
                            </span>
                          </div>

                          <div className="mt-3 border-t border-[#E5DDD2] pt-2.5">
                            <div className="dm-price flex items-baseline gap-2">
                              <span className="text-lg font-bold text-[#1C1917]">
                                {formatEUR(pack.price)}
                              </span>
                              {pack.compareAt > pack.price && (
                                <span className="text-xs text-[#57534E] line-through">
                                  {formatEUR(pack.compareAt)}
                                </span>
                              )}
                            </div>
                            {pack.savingsText && (
                              <p className="mt-1 text-xs font-semibold text-[#C2572A]">
                                {pack.savingsText}
                              </p>
                            )}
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
                        <p className="text-xs text-[#57534E]">
                          <span className="font-semibold uppercase tracking-[0.08em]">
                            {group.label}:
                          </span>{' '}
                          <strong className="font-semibold text-[#1C1917]">
                            {activeOption?.label}
                          </strong>
                        </p>

                        {group.type === 'swatch' ? (
                          <div
                            role="radiogroup"
                            aria-label={group.label}
                            className="mt-2.5 flex flex-wrap items-center gap-2.5"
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
                                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] p-1 transition-all ${
                                    selected
                                      ? 'border-2 border-[#1B3B5A] ring-2 ring-[#1B3B5A] ring-offset-2 ring-offset-[#FAF8F4]'
                                      : 'border border-[#E5DDD2] hover:border-[#CFC4B4]'
                                  }`}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{ backgroundColor: option.swatchHex ?? '#1C1917' }}
                                    className="block h-full w-full rounded-full border border-[#1C1917]/15"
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
                            className="mt-2.5 flex flex-wrap items-center gap-2"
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
                                  className={`inline-flex min-h-11 min-w-[44px] items-center justify-center rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
                                    selected
                                      ? 'border-[#1B3B5A] bg-[#EBF1F6] text-[#1B3B5A]'
                                      : 'border-[#E5DDD2] bg-[#FFFFFF] text-[#1C1917] hover:border-[#CFC4B4]'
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

              {/* 5. CTAs cálidos y claros */}
              <div className="mt-6 space-y-2.5">
                <button
                  ref={mainCtaRef}
                  id="main-cta"
                  type="button"
                  onClick={() => setCodModalOpen(true)}
                  className="dm-price inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#1B3B5A] px-6 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
                >
                  <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Pedir contra reembolso — {formatEUR(activePrice)}</span>
                </button>

                <button
                  type="button"
                  onClick={handleAddPackToCart}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#1C1917] bg-transparent px-6 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F1ECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Añadir a la cesta</span>
                </button>
              </div>

              {/* 6. Ventajas clave + 1 sola línea compacta de entrega estimada en España */}
              <p className="dm-body mt-6 text-sm text-[#57534E] sm:text-base">
                {config.subtitleSegments.map((seg, idx) =>
                  seg.bold ? (
                    <strong key={idx} className="font-semibold text-[#1C1917]">
                      {seg.text}
                    </strong>
                  ) : (
                    <React.Fragment key={idx}>{seg.text}</React.Fragment>
                  )
                )}
              </p>

              <ul className="mt-4 space-y-2.5 border-t border-[#E5DDD2] pt-4">
                {config.bullets.map((bullet) => (
                  <li
                    key={bullet.lead}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#57534E]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B3B5A]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#1C1917]">{bullet.lead}</strong>{' '}
                      {bullet.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-y border-[#E5DDD2] py-3 text-xs text-[#57534E]">
                <span>
                  Entrega estimada en España:{' '}
                  <strong className="font-semibold text-[#1C1917]">
                    {timeline.deliveryRangeLabel}
                  </strong>
                </span>
                <span className="font-semibold text-[#1C1917]">Envío gratis</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zona 2 — Banda Cálida Arena (bg-[#F1ECE4]): Cómo usar + Ficha técnica y Contenido de la caja */}
      <section className="border-y border-[#E5DDD2] bg-[#F1ECE4] text-[#1C1917]">
        {/* Cómo usar (3 pasos) */}
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Reveal scale={false}>
            <h2 className="dm-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              {config.demoSection.heading}
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal delay={75} className="lg:col-span-5">
              <div className="aspect-square w-full overflow-hidden rounded-2xl border border-[#E5DDD2] bg-[#FFFFFF]">
                {activeChapter && (
                  <img
                    key={activeChapter.id}
                    src={assetUrl(activeChapter.image)}
                    alt={activeChapter.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              {activeChapter?.caption && (
                <p className="mt-3 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                  {activeChapter.caption}
                </p>
              )}
            </Reveal>

            <Reveal delay={150} scale={false} className="flex flex-col gap-3 lg:col-span-7">
              {config.demoSection.chapters.map((chapter, idx) => {
                const active = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    aria-pressed={active}
                    className={`flex min-h-11 w-full flex-col gap-1.5 rounded-2xl border p-5 text-left transition-colors sm:p-6 ${
                      active
                        ? 'border-2 border-[#1B3B5A] bg-[#FFFFFF]'
                        : 'border-[#E5DDD2] bg-[#FAF8F4]/70 hover:border-[#CFC4B4] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.08em] ${
                        active ? 'text-[#1B3B5A]' : 'text-[#57534E]'
                      }`}
                    >
                      Paso {idx + 1}
                    </span>
                    <p className="dm-display text-xl font-semibold text-[#1C1917]">
                      {chapter.title}
                    </p>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {chapter.subtitle}
                    </p>
                  </button>
                );
              })}
            </Reveal>
          </div>
        </div>

        {/* Ficha técnica y Contenido de la caja */}
        <div className="border-t border-[#E5DDD2]">
          <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <Reveal>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <h2 className="dm-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                    {config.specsSection.heading}
                  </h2>

                  <dl className="mt-6 divide-y divide-[#E5DDD2] overflow-hidden rounded-2xl border border-[#E5DDD2] bg-[#FFFFFF] px-5 sm:px-6">
                    {config.specsSection.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#57534E] sm:col-span-5">
                          {spec.label}
                        </dt>
                        <dd className="text-sm font-medium text-[#1C1917] sm:col-span-7">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-full rounded-2xl border border-[#E5DDD2] bg-[#FFFFFF] p-6 sm:p-8">
                    <h3 className="dm-display text-2xl font-semibold text-[#1C1917]">
                      {config.specsSection.boxTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {config.specsSection.boxSubtitle}
                    </p>

                    <ul className="mt-5 space-y-3 border-t border-[#E5DDD2] pt-5">
                      {config.specsSection.boxItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#1C1917]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B3B5A]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Zona 3 — 3 Bloques editoriales 1:1 (#FAF8F4) alternados en patrón Z */}
      <div className="bg-[#FAF8F4]">
        {config.storyBlocks.map((block, index) => {
          const isImageLeftDesktop = index % 2 === 1;
          return (
            <section
              key={block.id}
              className="border-b border-[#E5DDD2] bg-[#FAF8F4] py-14 lg:py-20"
            >
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <Reveal
                    delay={75}
                    scale={false}
                    className={`order-2 lg:col-span-6 ${
                      isImageLeftDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <h2 className="dm-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                      {block.title}
                    </h2>
                    <p className="dm-body mt-4 text-base text-[#57534E]">
                      {renderRichBody(block.body)}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-[#E5DDD2] pt-5">
                      {block.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm font-medium text-[#1C1917] sm:text-base"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B3B5A]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal
                    delay={0}
                    className={`order-1 lg:col-span-6 ${
                      isImageLeftDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#E5DDD2] bg-[#F1ECE4]">
                      <img
                        src={assetUrl(block.image)}
                        alt={block.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Zona 4 — Reseñas ES-ES (#F1ECE4) */}
      <section
        id="resenas"
        className="scroll-mt-20 border-b border-[#E5DDD2] bg-[#F1ECE4] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Resumen numérico */}
            <Reveal className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E5DDD2] bg-[#FFFFFF] p-6">
                <div className="flex items-baseline gap-3">
                  <span className="dm-display text-5xl font-bold text-[#1C1917]">
                    {config.rating}
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#C2572A] text-[#C2572A]"
                        />
                      ))}
                    </span>
                    <span className="text-xs text-[#57534E]">
                      Sobre 5 · {config.reviewsCount} reseñas
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#E5DDD2] pt-5">
                  {config.ratingBars.map((bar) => (
                    <div key={bar.stars} className="dm-price flex items-center gap-3 text-xs">
                      <span className="w-8 font-medium text-[#57534E]">{bar.stars} ★</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F1ECE4]">
                        <div
                          className="h-full rounded-full bg-[#C2572A]"
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                      <span className="w-9 text-right font-semibold text-[#1C1917]">
                        {bar.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Lista de reseñas y filtros */}
            <div className="lg:col-span-8">
              <Reveal scale={false}>
                <h2 className="dm-display text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                  {config.reviewsSection.heading}
                </h2>

                <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1">
                  {config.reviewsSection.categories.map((cat) => {
                    const active = cat === reviewFilter;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setReviewFilter(cat)}
                        aria-pressed={active}
                        className={`inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#1B3B5A] bg-[#1B3B5A] text-[#FAF8F4]'
                            : 'border-[#E5DDD2] bg-[#FFFFFF] text-[#1C1917] hover:border-[#1B3B5A]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </Reveal>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredReviews.map((review, idx) => (
                  <Reveal key={review.id} delay={(idx % 3) * 75} className="h-full">
                    <article className="flex h-full flex-col justify-between rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#57534E]">
                            {review.category}
                          </span>
                          <span
                            className="inline-flex items-center gap-0.5"
                            aria-label={`${review.rating} de 5 estrellas`}
                          >
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star
                                key={i}
                                className="h-3.5 w-3.5 fill-[#C2572A] text-[#C2572A]"
                                aria-hidden="true"
                              />
                            ))}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-semibold text-[#1C1917]">
                          {review.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                          «{review.comment}»
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E5DDD2] pt-3 text-xs text-[#57534E]">
                        <span className="font-medium text-[#1C1917]">
                          {review.author} · {review.city}
                        </span>
                        <span>{review.date}</span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zona 4 — FAQs (#FAF8F4, details.dm-accordion) */}
      <section id="faqs" className="scroll-mt-20 bg-[#FAF8F4] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Reveal scale={false}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h2 className="dm-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                  {config.faqsSection.heading}
                </h2>
              </div>

              <div className="border-t border-[#E5DDD2] lg:col-span-8">
                {config.faqsSection.faqs.map((faq) => (
                  <details key={faq.id} className="dm-accordion border-b border-[#E5DDD2]">
                    <summary className="flex min-h-14 items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#1C1917] transition-colors hover:text-[#1B3B5A]">
                      <span>{faq.question}</span>
                    </summary>
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#57534E] sm:text-base">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky CTA Móvil (< 768px) */}
      {showStickyMobile && (
        <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E5DDD2] bg-[#FAF8F4]/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#1C1917]">{variantSummary}</p>
              <p className="dm-price text-xs text-[#57534E]">
                <strong className="font-semibold text-[#1C1917]">
                  {formatEUR(activePrice)}
                </strong>{' '}
                · Envío gratis
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCodModalOpen(true)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#1B3B5A] px-4 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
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
