import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Banknote,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Pause,
  Play,
  Quote,
  RotateCcw,
  SearchX,
  ShieldCheck,
  Smartphone,
  Star,
  Truck,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  getDepartmentRoute,
  HOME_FAQS,
  HOME_REVIEWS,
  PRODUCTS,
} from '../data/catalog';
import { useRouter } from '../context/RouterContext';
import { useLenis } from '../context/LenisContext';
import { assetUrl } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  searchQuery: string;
  onClearFilters: () => void;
}

const MARQUEE_BENEFITS: {
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { label: 'Envío gratis 48–72 h', Icon: Truck },
  { label: 'Pago contra reembolso', Icon: Banknote },
  { label: 'Tarjeta y Bizum 100% seguros', Icon: ShieldCheck },
  { label: '30 días de prueba', Icon: RotateCcw },
  { label: 'Garantía legal 3 años', Icon: Award },
];

export const HomePage: React.FC<HomePageProps> = ({
  searchQuery,
  onClearFilters,
}) => {
  const { navigate } = useRouter();
  const { scrollToId } = useLenis();

  const [selectedTab, setSelectedTab] = useState<DepartmentId | 'Todos'>('Todos');
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false,
  );
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const productCountByDept = useMemo(() => {
    const counts: Partial<Record<DepartmentId, number>> = {};
    for (const product of PRODUCTS) {
      counts[product.department] = (counts[product.department] ?? 0) + 1;
    }
    return counts;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setShowAllCatalog(false);
  }, [selectedTab, searchQuery]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesDept = selectedTab === 'Todos' || product.department === selectedTab;
      if (!matchesDept) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.department.toLowerCase().includes(query)
      );
    });
  }, [selectedTab, searchQuery]);

  const initialCount = isMobile ? 2 : 4;
  const visibleProducts = showAllCatalog ? filteredProducts : filteredProducts.slice(0, initialCount);
  const hasMoreProducts = filteredProducts.length > initialCount;
  const remainingCount = Math.max(0, filteredProducts.length - initialCount);

  const handleClearAll = () => {
    setSelectedTab('Todos');
    onClearFilters();
  };

  return (
    <main className="bg-[#FFFFFF] text-[#0E0E10]">
      {/* 1. Hero Editorial Split 7/5 (Blanco y Negro + Copy Comercial Directo) */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: 7 cols */}
          <div className="lg:col-span-7">
            <Reveal y={20} delay={0}>
              <h1 className="font-editorial font-normal text-[2.45rem] leading-[1.03] tracking-[-0.02em] text-[#0E0E10] sm:text-5xl lg:text-[3.8rem]">
                Compra en España y <em className="italic">paga al recibir</em> tu pedido en casa.
              </h1>
            </Reveal>

            <Reveal y={20} delay={80}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
                Artículos para tu hogar, salud y día a día con envío gratis en 48–72 h.
                Paga contra reembolso, con Bizum o tarjeta, siempre con 30 días de prueba.
              </p>
            </Reveal>

            <Reveal y={20} delay={160}>
              <div className="mt-7 flex items-center">
                <button
                  type="button"
                  onClick={() => scrollToId('catalogo')}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0E0E10] px-7 text-sm font-bold text-[#FFFFFF] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#18181B] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                >
                  <span>Explorar catálogo</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E4E4E7] pt-4 text-xs font-medium text-[#52525B] sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0E0E10]">
                  <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                  <span className="tabular-nums">4,8/5 valoración media</span>
                </span>
                <span className="text-[#D4D4D8]" aria-hidden="true">·</span>
                <span className="tabular-nums">
                  <strong className="font-semibold text-[#0E0E10]">+1.200</strong> pedidos en España
                </span>
                <span className="text-[#D4D4D8]" aria-hidden="true">·</span>
                <span>
                  <strong className="font-semibold text-[#0E0E10]">Pago flexible</strong> al recibir o con Bizum
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right: 5 cols */}
          <div className="relative lg:col-span-5">
            <Reveal y={24} delay={120}>
              <div className="group relative overflow-hidden rounded-sm bg-[#F6F6F7]">
                <img
                  src={assetUrl('/images/hero-home.jpg')}
                  alt="Espacio de hogar luminoso en España con productos Domus-ES"
                  className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Banner Negro Marquee en Movimiento */}
      <section
        aria-label="Ventajas de compra en Domus-ES"
        className="border-y border-[#27272A] bg-[#0E0E10] text-white"
      >
        <div
          data-paused={marqueePaused ? 'true' : 'false'}
          className="marquee-viewport relative flex items-center py-3.5 pr-12 sm:pr-14"
        >
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="marquee-track hover:[animation-play-state:paused]">
              {/* Pista 1 (visible para lectores de pantalla) */}
              <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
                {MARQUEE_BENEFITS.map(({ label, Icon }) => (
                  <div
                    key={`track-1-${label}`}
                    className="flex shrink-0 items-center gap-2.5 text-xs font-semibold tracking-wide text-white sm:text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
                    <span className="whitespace-nowrap">{label}</span>
                    <span className="ml-4 h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
                  </div>
                ))}
              </div>

              {/* Pista 2 duplicada para bucle continuo sin saltos */}
              <div
                aria-hidden="true"
                className="marquee-duplicate flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
              >
                {MARQUEE_BENEFITS.map(({ label, Icon }) => (
                  <div
                    key={`track-2-${label}`}
                    className="flex shrink-0 items-center gap-2.5 text-xs font-semibold tracking-wide text-white sm:text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
                    <span className="whitespace-nowrap">{label}</span>
                    <span className="ml-4 h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMarqueePaused((prev) => !prev)}
            aria-label={
              marqueePaused
                ? 'Reanudar movimiento de ventajas'
                : 'Pausar movimiento de ventajas'
            }
            className="absolute right-2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#18181B]/90 text-white/80 backdrop-blur-xs transition-colors hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4"
          >
            {marqueePaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </section>

      {/* 3. Índice Editorial de 10 Categorías (2 columnas) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Reveal y={20}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                Catálogo completo Domus-ES
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-normal text-[#0E0E10] sm:text-4xl">
                Explora nuestras 10 categorías
              </h2>
            </div>
            <p className="text-sm text-[#52525B]">
              Selecciona una categoría para ver su selección disponible.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 border-t border-[#E4E4E7] md:grid-cols-2 md:gap-x-10">
          {DEPARTMENTS.map((dept, idx) => {
            const deptCount = productCountByDept[dept.id] ?? 0;
            const deptIndex = String(idx + 1).padStart(2, '0');
            return (
              <Reveal key={dept.id} y={14} delay={idx * 30} className="min-w-0">
                <button
                  type="button"
                  onClick={() => navigate(getDepartmentRoute(dept.id))}
                  className="group flex w-full min-w-0 items-center justify-between gap-4 border-b border-[#E4E4E7] py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:py-5"
                >
                  <div className="flex min-w-0 items-baseline gap-3.5 sm:gap-4">
                    <span className="tabular-nums shrink-0 text-xs font-medium tracking-wider text-[#A1A1AA] transition-colors group-hover:text-[#0E0E10]">
                      {deptIndex}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-base font-semibold text-[#0E0E10] transition-transform duration-200 group-hover:translate-x-1 sm:text-lg">
                        {dept.label}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[#71717A]">
                        {dept.tagline}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs font-medium text-[#71717A]">
                    <span className="tabular-nums whitespace-nowrap">
                      {deptCount > 0
                        ? `${deptCount} ${deptCount === 1 ? 'producto' : 'productos'}`
                        : 'Ver selección'}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#0E0E10]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. Catálogo Interactivo Destacado (#catalogo) */}
      <section id="catalogo" className="scroll-mt-24 border-t border-[#E4E4E7] bg-[#F6F6F7] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal y={18}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                  Stock directo en España
                </p>
                <h2 className="font-editorial mt-1 text-3xl font-normal text-[#0E0E10] sm:text-4xl">
                  Productos destacados
                </h2>
              </div>

              {searchQuery.trim() !== '' && (
                <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs text-[#52525B]">
                  <span>
                    Búsqueda: <strong className="text-[#0E0E10]">«{searchQuery}»</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="font-bold text-[#0E0E10] underline"
                  >
                    Limpiar
                  </button>
                </div>
              )}
            </div>

            {/* Filter Pills */}
            <div
              role="tablist"
              aria-label="Filtrar catálogo por categoría"
              className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedTab === 'Todos'}
                onClick={() => setSelectedTab('Todos')}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  selectedTab === 'Todos'
                    ? 'bg-[#0E0E10] text-[#FFFFFF]'
                    : 'border border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:bg-[#FFFFFF] hover:text-[#0E0E10]'
                }`}
              >
                Todos ({PRODUCTS.length})
              </button>

              {DEPARTMENTS.map((dept) => {
                const selected = selectedTab === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedTab(dept.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      selected
                        ? 'bg-[#0E0E10] text-[#FFFFFF]'
                        : 'border border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:text-[#0E0E10]'
                    }`}
                  >
                    {dept.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Product Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <Reveal y={18}>
              <div className="mt-8 rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF] px-6 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6F6F7] text-[#71717A]">
                  <SearchX className="h-6 w-6" aria-hidden="true" />
                </div>
                {searchQuery.trim() === '' && selectedTab !== 'Todos' ? (
                  <>
                    <h3 className="mt-4 text-lg font-bold text-[#0E0E10]">
                      Selección en preparación — consulta el resto de artículos disponibles
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-[#52525B]">
                      Estamos preparando la selección de <strong className="text-[#0E0E10]">{selectedTab}</strong> con envío directo desde España.
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="mt-4 text-lg font-bold text-[#0E0E10]">
                      No encontramos productos con ese filtro
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-[#52525B]">
                      Prueba con otro término o consulta los {PRODUCTS.length} artículos disponibles actualmente en stock en España.
                    </p>
                  </>
                )}
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#0E0E10] px-6 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#18181B]"
                >
                  Ver productos disponibles
                </button>
              </div>
            </Reveal>
          ) : (
            <>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {visibleProducts.map((product, idx) => (
                  <Reveal key={product.id} y={24} delay={(idx % 4) * 60} className="h-full min-w-0">
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>

              {hasMoreProducts && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllCatalog((prev) => !prev)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#D4D4D8] bg-[#FFFFFF] px-6 text-sm font-bold text-[#0E0E10] shadow-xs transition-all duration-200 hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                  >
                    <span>
                      {showAllCatalog
                        ? 'Mostrar menos'
                        : `Mostrar más (${remainingCount})`}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        showAllCatalog ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 5. Bloque de Confianza */}
      <section className="border-t border-[#E4E4E7] bg-[#FFFFFF] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal y={20}>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                Compra con total flexibilidad
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-normal text-[#0E0E10] sm:text-4xl">
                Paga como te resulte más cómodo
              </h2>
            </div>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7] md:grid-cols-3 md:divide-x md:divide-y-0">
            <Reveal y={22} delay={0} className="h-full">
              <article className="flex h-full flex-col justify-between py-6 md:py-8 md:pr-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                      <span className="tabular-nums text-[#A1A1AA]">01</span>
                      <span>Pago al recibir</span>
                    </span>
                    <Banknote className="h-5 w-5 shrink-0 text-[#0E0E10]" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0E0E10]">Contra reembolso</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    Realiza tu pedido sin introducir tarjeta y abona el importe exacto al mensajero al recibir el paquete en casa.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal y={22} delay={90} className="h-full">
              <article className="flex h-full flex-col justify-between py-6 md:px-8 md:py-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                      <span className="tabular-nums text-[#A1A1AA]">02</span>
                      <span>Sin comisiones</span>
                    </span>
                    <Smartphone className="h-5 w-5 shrink-0 text-[#0E0E10]" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0E0E10]">Tarjeta o Bizum</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    Paga al instante con Bizum, Visa o Mastercard mediante pasarela cifrada SSL y cero comisiones adicionales.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal y={22} delay={180} className="h-full">
              <article className="flex h-full flex-col justify-between py-6 md:py-8 md:pl-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                      <span className="tabular-nums text-[#A1A1AA]">03</span>
                      <span>48–72 h laborables</span>
                    </span>
                    <MapPin className="h-5 w-5 shrink-0 text-[#0E0E10]" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0E0E10]">
                    Envío ágil desde España
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    Despacho en 48–72 h laborables, seguimiento por correo y atención directa en soporte@domus-es.com.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Reseñas Verificadas */}
      <section className="border-t border-[#E4E4E7] bg-[#F6F6F7] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal y={20}>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                  Opiniones reales de clientes
                </p>
                <h2 className="font-editorial mt-1 text-3xl font-normal text-[#0E0E10] sm:text-4xl">
                  Valoraciones verificadas en España
                </h2>
              </div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E0E10]">
                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                <span className="tabular-nums">4,8 / 5 de media en 3.100+ pedidos</span>
              </p>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_REVIEWS.map((review, idx) => (
              <Reveal key={review.id} y={22} delay={idx * 75} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-sm border border-[#E4E4E7] bg-[#FFFFFF] p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${review.rating} de 5 estrellas`}>
                        {Array.from({ length: review.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D]">
                        <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Compra verificada</span>
                      </span>
                    </div>

                    <Quote
                      className="mt-3 h-4 w-4 text-[#D4D4D8]"
                      aria-hidden="true"
                    />
                    <p className="mt-1.5 text-sm leading-relaxed text-[#0E0E10]">«{review.comment}»</p>
                  </div>

                  <div className="mt-4 border-t border-[#E4E4E7] pt-3">
                    <p className="text-xs font-bold text-[#0E0E10]">
                      {review.author} · <span className="font-normal text-[#71717A]">{review.city}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#52525B]">
                      {review.product} · {review.paymentTag}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs Generales (#faqs) */}
      <section id="faqs" className="scroll-mt-24 border-t border-[#E4E4E7] bg-[#FFFFFF] py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal y={20}>
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                ¿Tienes alguna duda?
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-normal text-[#0E0E10] sm:text-4xl">
                Preguntas frecuentes sobre Domus-ES
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 space-y-3">
            {HOME_FAQS.map((faq, idx) => (
              <Reveal key={faq.id} y={16} delay={idx * 55}>
                <details className="faq-item group rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] open:border-[#D4D4D8] open:bg-[#FFFFFF]">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0E0E10] sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-sm leading-relaxed text-[#52525B]">
                    {faq.answer}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
