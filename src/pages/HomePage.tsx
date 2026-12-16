import React, { useMemo } from 'react';
import {
  ArrowRight,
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
  PawPrint,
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

export const HomePage: React.FC<HomePageProps> = ({
  activeDepartment,
  onSelectDepartment,
  searchQuery,
  onClearFilters,
}) => {
  const { navigate } = useRouter();
  const { addItem } = useCart();
  const { scrollToId } = useLenis();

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
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E10]/50 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </Reveal>

            {/* Clean Floating Featured Products Card */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:absolute sm:right-4 sm:bottom-4 sm:left-4 sm:mt-0">
              <Reveal y={16} delay={220}>
                <button
                  type="button"
                  onClick={() => navigate('/brasa')}
                  className="group flex w-full items-center gap-3 rounded-2xl border border-black/[0.08] bg-white/92 p-3 text-left shadow-lg backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#E4E4E7]">
                    <img
                      src={assetUrl('/images/original/brasa/brasa-1.webp')}
                      alt="Barbacoa Brasa Antihumo"
                      className="aspect-square h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#C84B28]" aria-hidden="true" />
                      <span className="text-[11px] font-bold text-[#52525B]">Hogar</span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#52525B]">
                        · <Star className="h-3 w-3 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                        <span className="tabular-nums">4,8</span>
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-bold text-[#0E0E10]">
                      Brasa · Barbacoa Antihumo
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <span className="tabular-nums text-sm font-extrabold text-[#0E0E10]">39,99 €</span>
                      <span className="tabular-nums text-xs text-[#71717A] line-through">59,99 €</span>
                      <span className="tabular-nums rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-bold text-[#15803D]">
                        -33%
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F6F6F7] text-[#0E0E10] transition-colors group-hover:bg-[#0E0E10] group-hover:text-[#FFFFFF]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>

              <Reveal y={16} delay={290}>
                <button
                  type="button"
                  onClick={() => navigate('/babynap')}
                  className="group flex w-full items-center gap-3 rounded-2xl border border-black/[0.08] bg-white/92 p-3 text-left shadow-lg backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#E4E4E7]">
                    <img
                      src={assetUrl('/images/original/babynap/babynap-1.jpg')}
                      alt="BabyNap Cojín para Bebés"
                      className="aspect-square h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#3F7D6B]" aria-hidden="true" />
                      <span className="text-[11px] font-bold text-[#52525B]">Salud</span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#52525B]">
                        · <Star className="h-3 w-3 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                        <span className="tabular-nums">4,9</span>
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-bold text-[#0E0E10]">
                      BabyNap · Cojín para Bebés
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <span className="tabular-nums text-sm font-extrabold text-[#0E0E10]">36,99 €</span>
                      <span className="tabular-nums text-xs text-[#71717A] line-through">56,99 €</span>
                      <span className="tabular-nums rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-bold text-[#15803D]">
                        -35%
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F6F6F7] text-[#0E0E10] transition-colors group-hover:bg-[#0E0E10] group-hover:text-[#FFFFFF]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Barra de Beneficios Logísticos */}
      <section aria-label="Ventajas de compra en Domus-ES" className="border-y border-[#E4E4E7] bg-[#F6F6F7]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
          <Reveal y={18} delay={0}>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] text-[#0E0E10]">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0E0E10]">Envío gratis 48–72 h</p>
                <p className="mt-0.5 text-xs text-[#52525B]">Desde almacén en España</p>
              </div>
            </div>
          </Reveal>

          <Reveal y={18} delay={70}>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] text-[#15803D]">
                <Banknote className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0E0E10]">Pago contra reembolso</p>
                <p className="mt-0.5 text-xs text-[#52525B]">Paga en mano al mensajero</p>
              </div>
            </div>
          </Reveal>

          <Reveal y={18} delay={140}>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] text-[#0E0E10]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0E0E10]">Tarjeta y Bizum seguros</p>
                <p className="mt-0.5 text-xs text-[#52525B]">Pasarela cifrada sin recargos</p>
              </div>
            </div>
          </Reveal>

          <Reveal y={18} delay={210}>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] text-[#0E0E10]">
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0E0E10]">30 días de prueba</p>
                <p className="mt-0.5 text-xs text-[#52525B]">Devolución sencilla en España</p>
              </div>
            </div>
          </Reveal>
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
            return (
              <Reveal key={dept.id} y={18} delay={idx * 40} className="h-full">
                <button
                  type="button"
                  onClick={() => handleDepartmentSelectAndScroll(dept.id)}
                  className={`group flex h-full w-full flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] ${
                    isSelected
                      ? 'border-[#0E0E10] bg-[#0E0E10] text-[#FFFFFF]'
                      : 'border-[#E4E4E7] bg-[#FFFFFF] hover:border-[#0E0E10]/40 hover:bg-[#F6F6F7]'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-[#FFFFFF]'
                        : 'bg-[#F6F6F7] text-[#0E0E10] group-hover:bg-[#0E0E10] group-hover:text-[#FFFFFF]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="mt-4">
                    <p className={`text-sm font-bold ${isSelected ? 'text-[#FFFFFF]' : 'text-[#0E0E10]'}`}>
                      {dept.label}
                    </p>
                    <p
                      className={`mt-1 line-clamp-2 text-xs ${
                        isSelected ? 'text-[#D4D4D8]' : 'text-[#71717A]'
                      }`}
                    >
                      {dept.tagline}
                    </p>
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
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product, idx) => (
                <Reveal key={product.id} y={24} delay={idx * 80} className="h-full">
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
                    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E10] focus-visible:ring-offset-2"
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
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#52525B]">
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: product.accentHex }}
                              aria-hidden="true"
                            />
                            {product.department}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#52525B]">
                            <Star
                              className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                              aria-hidden="true"
                            />
                            <span className="tabular-nums">
                              {product.rating} ({product.reviewsCount})
                            </span>
                          </span>
                        </div>

                        <h3 className="mt-2 text-base font-bold leading-snug text-[#0E0E10] transition-colors group-hover:text-[#52525B]">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                          {product.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[#E4E4E7] pt-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="tabular-nums text-lg font-extrabold text-[#0E0E10]">
                            {formatEUR(product.price)}
                          </span>
                          <span className="tabular-nums text-xs text-[#71717A] line-through">
                            {formatEUR(product.compareAt)}
                          </span>
                          <span className="tabular-nums rounded-full border border-[#E4E4E7] bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-bold text-[#0E0E10]">
                            -{product.discountPct}%
                          </span>
                        </div>

                        <div className="mt-3 flex gap-2">
                          <span className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0E0E10] px-3 text-xs font-bold text-[#FFFFFF] transition-colors group-hover:bg-[#18181B]">
                            <span>Ver producto</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                            className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-3 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7]"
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
              <article className="h-full rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#15803D]">
                  <Banknote className="h-5 w-5" aria-hidden="true" />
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
              <article className="h-full rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#0E0E10]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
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
              <article className="h-full rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#0E0E10]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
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
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        <span>Verificada</span>
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#0E0E10]">«{review.comment}»</p>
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
