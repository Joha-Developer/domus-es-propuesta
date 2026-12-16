import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Banknote,
  Car,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Footprints,
  Gamepad2,
  HeartPulse,
  Home,
  MapPin,
  Pause,
  PawPrint,
  Play,
  Quote,
  RotateCcw,
  SearchX,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Sprout,
  Star,
  Truck,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  HOME_FAQS,
  HOME_REVIEWS,
  PRODUCTS,
} from '../data/catalog';
import { useRouter } from '../context/RouterContext';
import { useCart } from '../context/CartContext';
import { useLenis } from '../context/LenisContext';
import { assetUrl, formatEUR } from '../utils/format';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  activeDepartment: DepartmentId | 'Todos';
  onSelectDepartment: (dept: DepartmentId | 'Todos') => void;
  searchQuery: string;
  onClearFilters: () => void;
}

const DEPARTMENT_ICONS: Record<DepartmentId, React.ComponentType<{ className?: string }>> = {
  Hogar: Home,
  Salud: HeartPulse,
  'Para ella': Sparkles,
  Semillas: Sprout,
  Tecnología: Cpu,
  'Para tu vehículo': Car,
  'Cuidado Personal': Sparkles,
  'Calzado Ortopédico': Footprints,
  'Para tu mascota': PawPrint,
  Juguetes: Gamepad2,
};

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
  activeDepartment,
  onSelectDepartment,
  searchQuery,
  onClearFilters,
}) => {
  const { navigate } = useRouter();
  const { addItem } = useCart();
  const { scrollToId } = useLenis();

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
  }, [activeDepartment, searchQuery]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesDept = activeDepartment === 'Todos' || product.department === activeDepartment;
      if (!matchesDept) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.department.toLowerCase().includes(query)
      );
    });
  }, [activeDepartment, searchQuery]);

  const initialCount = isMobile ? 2 : 4;
  const visibleProducts = showAllCatalog ? filteredProducts : filteredProducts.slice(0, initialCount);
  const hasMoreProducts = filteredProducts.length > initialCount;
  const remainingCount = Math.max(0, filteredProducts.length - initialCount);

  const handleDepartmentSelectAndScroll = (dept: DepartmentId) => {
    onSelectDepartment(dept);
    scrollToId('catalogo');
  };

  return (
    <main className="bg-[#FFFFFF] text-[#0E0E10]">
      {/* 1. Hero Editorial Split 7/5 (Blanco y Negro + Copy Comercial Directo) */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: 7 cols */}
          <div className="lg:col-span-7">
            <Reveal y={20} delay={0}>
              <h1 className="font-editorial text-[2.45rem] leading-[1.06] tracking-[-0.015em] text-[#0E0E10] sm:text-5xl lg:text-[3.8rem]">
                Compra en España y{' '}
                <strong className="font-normal italic underline decoration-[#0E0E10]/25 decoration-2 underline-offset-8">
                  paga al recibir
                </strong>{' '}
                tu pedido en casa.
              </h1>
            </Reveal>

            <Reveal y={20} delay={80}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
                Artículos seleccionados para tu hogar, salud y día a día con{' '}
                <strong className="font-bold text-[#0E0E10]">envío gratis en 48–72 horas</strong>.
                Elige pagar <strong className="font-bold text-[#0E0E10]">contra reembolso</strong>,
                con <strong className="font-bold text-[#0E0E10]">Bizum</strong> o{' '}
                <strong className="font-bold text-[#0E0E10]">tarjeta</strong>, siempre con 30 días de
                prueba.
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
              <div className="group relative overflow-hidden rounded-3xl border border-[#E4E4E7] bg-[#F6F6F7] shadow-sm">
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
          className="marquee-viewport relative flex items-center overflow-hidden py-3.5"
        >
          <div className="marquee-track hover:[animation-play-state:paused]">
            {/* Pista 1 (visible para lectores de pantalla) */}
            <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
              {MARQUEE_BENEFITS.map(({ label, Icon }) => (
                <div
                  key={`track-1-${label}`}
                  className="flex shrink-0 items-center gap-2.5 text-xs font-semibold tracking-wide text-white sm:text-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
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
                  <Icon className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <span className="whitespace-nowrap">{label}</span>
                  <span className="ml-4 h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
                </div>
              ))}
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

      {/* 3. Grid de 10 Categorías Originales (5 cols desktop / 2 móvil) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Reveal y={20}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                Catálogo completo Domus-ES
              </p>
              <h2 className="font-editorial mt-1 text-3xl text-[#0E0E10] sm:text-4xl">
                Explora nuestras <strong>10 categorías</strong>
              </h2>
            </div>
            <p className="text-sm text-[#52525B]">
              Pulsa cualquier categoría para <strong className="font-semibold text-[#0E0E10]">filtrar al instante</strong>.
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
          {DEPARTMENTS.map((dept, idx) => {
            const Icon = DEPARTMENT_ICONS[dept.id];
            const isSelected = activeDepartment === dept.id;
            const deptCount = productCountByDept[dept.id] ?? 0;
            const deptIndex = String(idx + 1).padStart(2, '0');
            return (
              <Reveal key={dept.id} y={18} delay={idx * 40} className="h-full min-w-0">
                <button
                  type="button"
                  onClick={() => handleDepartmentSelectAndScroll(dept.id)}
                  className={`group flex h-full w-full min-w-0 flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:p-4 ${
                    isSelected
                      ? 'border-[#0E0E10] bg-[#0E0E10] text-[#FFFFFF]'
                      : 'border-[#E4E4E7] bg-[#FFFFFF] hover:border-[#0E0E10]/40 hover:bg-[#F6F6F7]'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-white/15 text-[#FFFFFF]'
                          : 'bg-[#F4F4F5] text-[#0E0E10] group-hover:bg-[#0E0E10] group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`tabular-nums text-[11px] font-bold tracking-wider ${
                        isSelected ? 'text-[#A1A1AA]' : 'text-[#A1A1AA] group-hover:text-[#0E0E10]'
                      }`}
                    >
                      {deptIndex}
                    </span>
                  </div>
                  <div className="mt-4 w-full min-w-0">
                    <p className={`truncate text-sm font-bold ${isSelected ? 'text-[#FFFFFF]' : 'text-[#0E0E10]'}`}>
                      {dept.label}
                    </p>
                    <p
                      className={`mt-1 line-clamp-2 text-xs ${
                        isSelected ? 'text-[#D4D4D8]' : 'text-[#71717A]'
                      }`}
                    >
                      {dept.tagline}
                    </p>
                    <div
                      className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] font-semibold ${
                        isSelected
                          ? 'border-white/15 text-[#D4D4D8]'
                          : 'border-[#E4E4E7] text-[#52525B]'
                      }`}
                    >
                      <span className="tabular-nums">
                        {deptCount > 0
                          ? `${deptCount} ${deptCount === 1 ? 'producto' : 'productos'}`
                          : 'Ver selección'}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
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
                <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                  Stock directo en España
                </p>
                <h2 className="font-editorial mt-1 text-3xl text-[#0E0E10] sm:text-4xl">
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
                    onClick={onClearFilters}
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
                aria-selected={activeDepartment === 'Todos'}
                onClick={() => onSelectDepartment('Todos')}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  activeDepartment === 'Todos'
                    ? 'bg-[#0E0E10] text-[#FFFFFF]'
                    : 'border border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:bg-[#FFFFFF] hover:text-[#0E0E10]'
                }`}
              >
                Todos ({PRODUCTS.length})
              </button>

              {DEPARTMENTS.map((dept) => {
                const selected = activeDepartment === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectDepartment(dept.id)}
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
                {searchQuery.trim() === '' && activeDepartment !== 'Todos' ? (
                  <>
                    <h3 className="mt-4 text-lg font-bold text-[#0E0E10]">
                      Próximamente incorporaremos el producto destacado de esta categoría
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-[#52525B]">
                      Estamos preparando la selección de <strong className="text-[#0E0E10]">{activeDepartment}</strong> con envío directo desde España.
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
                  onClick={onClearFilters}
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
                    <article
                      role="link"
                      tabIndex={0}
                      aria-label={`Ver ${product.name}`}
                      onClick={() => product.route && navigate(product.route)}
                      onKeyDown={(e) => {
                        if (
                          (e.key === 'Enter' || e.key === ' ') &&
                          e.target === e.currentTarget
                        ) {
                          e.preventDefault();
                          if (product.route) navigate(product.route);
                        }
                      }}
                      className="group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E10] focus-visible:ring-offset-2"
                    >
                      {/* Visual (1/1) */}
                      <div className="relative block aspect-square w-full overflow-hidden border-b border-[#E4E4E7] bg-[#F6F6F7]">
                        <img
                          src={assetUrl(product.image)}
                          alt={product.name}
                          loading="lazy"
                          className="aspect-square h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-5">
                        <div className="min-w-0">
                          <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] sm:text-xs">
                            <span className="inline-flex min-w-0 items-center gap-1.5 font-semibold text-[#52525B]">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: product.accentHex }}
                                aria-hidden="true"
                              />
                              <span className="truncate">{product.department}</span>
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#52525B]">
                              <Star
                                className="h-3 w-3 fill-[#D97706] text-[#D97706] sm:h-3.5 sm:w-3.5"
                                aria-hidden="true"
                              />
                              <span className="tabular-nums">
                                {product.rating} ({product.reviewsCount})
                              </span>
                            </span>
                          </div>

                          <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-[#0E0E10] transition-colors group-hover:text-[#52525B] sm:mt-2 sm:text-base">
                            {product.name}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#52525B] sm:mt-1.5 sm:text-xs">
                            {product.subtitle}
                          </p>
                        </div>

                        <div className="mt-3 min-w-0 border-t border-[#E4E4E7] pt-2.5 sm:mt-4 sm:pt-3">
                          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-1 sm:gap-2">
                            <span className="tabular-nums text-base font-extrabold text-[#0E0E10] sm:text-lg">
                              {formatEUR(product.price)}
                            </span>
                            <span className="tabular-nums text-[11px] text-[#71717A] line-through sm:text-xs">
                              {formatEUR(product.compareAt)}
                            </span>
                            <span className="tabular-nums rounded-full border border-[#E4E4E7] bg-[#F4F4F5] px-1.5 py-0.5 text-[10px] font-bold text-[#0E0E10] sm:px-2 sm:text-[11px]">
                              -{product.discountPct}%
                            </span>
                          </div>

                          <div className="mt-2.5 flex min-w-0 items-center gap-1.5 sm:mt-3 sm:gap-2">
                            <span className="inline-flex min-h-9 min-w-0 flex-1 items-center justify-center gap-1 rounded-xl bg-[#0E0E10] px-2 text-[11px] font-bold text-[#FFFFFF] transition-colors group-hover:bg-[#18181B] sm:min-h-10 sm:gap-1.5 sm:px-3 sm:text-xs">
                              <span className="truncate">Ver producto</span>
                              <ArrowRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                addItem({
                                  id: product.id,
                                  name: product.name,
                                  subtitle: product.subtitle,
                                  price: product.price,
                                  compareAt: product.compareAt,
                                  image: product.image,
                                  visualKey: product.visualKey,
                                });
                              }}
                              aria-label={`Añadir ${product.name} al carrito`}
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7] sm:h-10 sm:w-auto sm:px-3"
                            >
                              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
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
              <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                Compra con total flexibilidad
              </p>
              <h2 className="font-editorial mt-1 text-3xl text-[#0E0E10] sm:text-4xl">
                Paga como te resulte <strong>más cómodo</strong>
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <Reveal y={22} delay={0} className="h-full">
              <article className="h-full rounded-2xl border border-[#E4E4E7] border-t-[3px] border-t-[#0E0E10] bg-[#F6F6F7] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E0E10] text-[#FFFFFF]">
                    <Banknote className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#0E0E10]">
                    Pago al recibir
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0E0E10]">Contra reembolso</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Realiza tu pedido{' '}
                  <strong className="font-semibold text-[#0E0E10]">sin introducir tarjeta</strong> y
                  abona el importe exacto al mensajero al recibir el paquete en casa.
                </p>
              </article>
            </Reveal>

            <Reveal y={22} delay={90} className="h-full">
              <article className="h-full rounded-2xl border border-[#E4E4E7] border-t-[3px] border-t-[#0E0E10] bg-[#F6F6F7] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E0E10] text-[#FFFFFF]">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#0E0E10]">
                    Sin comisiones
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0E0E10]">Tarjeta o Bizum</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Paga al instante con{' '}
                  <strong className="font-semibold text-[#0E0E10]">Bizum, Visa o Mastercard</strong>{' '}
                  mediante pasarela cifrada SSL y cero comisiones adicionales.
                </p>
              </article>
            </Reveal>

            <Reveal y={22} delay={180} className="h-full">
              <article className="h-full rounded-2xl border border-[#E4E4E7] border-t-[3px] border-t-[#0E0E10] bg-[#F6F6F7] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E0E10] text-[#FFFFFF]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#0E0E10]">
                    24 h laborables
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0E0E10]">
                  Envío ágil desde España
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Despacho en <strong className="font-semibold text-[#0E0E10]">48–72 h laborables</strong>,
                  seguimiento por correo y atención directa en soporte@domus-es.com.
                </p>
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
                <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                  Opiniones reales de clientes
                </p>
                <h2 className="font-editorial mt-1 text-3xl text-[#0E0E10] sm:text-4xl">
                  Valoraciones verificadas en España
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold text-[#0E0E10]">
                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                <span className="tabular-nums">4,8 / 5 de media en 3.100+ pedidos</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_REVIEWS.map((review, idx) => (
              <Reveal key={review.id} y={22} delay={idx * 75} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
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
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#15803D]/20 bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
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
              <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                ¿Tienes alguna duda?
              </p>
              <h2 className="font-editorial mt-1 text-3xl text-[#0E0E10] sm:text-4xl">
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
