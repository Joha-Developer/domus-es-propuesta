import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, SearchX } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  getDepartmentRoute,
  HOME_FAQS,
  HOME_REVIEWS,
  PRODUCTS,
} from '../data/catalog';
import { PRODUCT_LANDINGS_MAP } from '../data/landings';
import { useRouter } from '../context/RouterContext';
import { useLenis } from '../context/LenisContext';
import { useCart } from '../context/CartContext';
import { assetUrl, formatEUR } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  searchQuery: string;
  onClearFilters: () => void;
}

type SortOrder = 'relevancia' | 'menor-precio' | 'mayor-precio';

export const HomePage: React.FC<HomePageProps> = ({ searchQuery, onClearFilters }) => {
  const { navigate } = useRouter();
  const { scrollToId } = useLenis();
  const { addItem } = useCart();

  const [selectedTab, setSelectedTab] = useState<DepartmentId | 'Todos'>('Todos');
  const [sortOrder, setSortOrder] = useState<SortOrder>('relevancia');
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [hoveredDept, setHoveredDept] = useState<DepartmentId>(DEPARTMENTS[0].id);

  const productCountByDept = useMemo(() => {
    const counts: Partial<Record<DepartmentId, number>> = {};
    for (const product of PRODUCTS) {
      counts[product.department] = (counts[product.department] ?? 0) + 1;
    }
    return counts;
  }, []);

  const previewProductByDept = useMemo(() => {
    const map: Partial<Record<DepartmentId, (typeof PRODUCTS)[number]>> = {};
    for (const product of PRODUCTS) {
      if (!map[product.department]) {
        map[product.department] = product;
      }
    }
    return map;
  }, []);

  const diptychProducts = useMemo(() => {
    const brasa = PRODUCTS.find((p) => p.visualKey === 'brasa');
    const amparo = PRODUCTS.find((p) => p.visualKey === 'amparo');
    return [brasa, amparo].filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));
  }, []);

  useEffect(() => {
    setShowAllCatalog(false);
  }, [selectedTab, searchQuery]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const base = PRODUCTS.filter((product) => {
      const matchesDept = selectedTab === 'Todos' || product.department === selectedTab;
      if (!matchesDept) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.department.toLowerCase().includes(query)
      );
    });

    if (sortOrder === 'menor-precio') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'mayor-precio') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [selectedTab, searchQuery, sortOrder]);

  const isFiltered = selectedTab !== 'Todos' || searchQuery.trim() !== '';
  const initialCount = 4;
  const visibleProducts =
    showAllCatalog || isFiltered ? filteredProducts : filteredProducts.slice(0, initialCount);
  const hasMoreProducts = !isFiltered && filteredProducts.length > initialCount;
  const remainingCount = Math.max(0, filteredProducts.length - initialCount);

  const handleClearAll = () => {
    setSelectedTab('Todos');
    setSortOrder('relevancia');
    onClearFilters();
  };

  const activePreviewDept =
    DEPARTMENTS.find((d) => d.id === hoveredDept) ?? DEPARTMENTS[0];
  const activePreviewProduct =
    previewProductByDept[activePreviewDept.id] ?? PRODUCTS[0];

  return (
    <main className="bg-[#FAFAFA] text-[#0C0C0C]">
      {/* 1. Hero de Retícula Suiza Expuesta */}
      <section className="border-b border-[#0C0C0C] bg-[#FAFAFA]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          {/* Izquierda: 5 cols */}
          <div className="flex flex-col justify-between border-b border-[#0C0C0C] lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
              <h1 className="dm-display text-[clamp(2.5rem,4.8vw,4.5rem)] font-bold text-[#0C0C0C]">
                Objetos útiles para el hogar y el día a día.
              </h1>

              <p className="dm-body mt-6 text-base text-[#52524E] sm:text-lg">
                Artículos funcionales para casa, descanso y uso cotidiano en España. Envío
                directo desde almacén nacional con 30 días de prueba.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => scrollToId('catalogo')}
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-none bg-[#0C0C0C] px-7 text-xs font-semibold uppercase tracking-[0.08em] text-[#FAFAFA] transition-colors hover:bg-[#262624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C]"
                >
                  <span>Explorar catálogo</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="border-t border-[#0C0C0C] px-4 py-4 sm:px-6 lg:px-8">
              <p className="dm-mono text-xs leading-relaxed text-[#0C0C0C]">
                Pago contra reembolso · Envío 48–72 h en España · Garantía 3 años
              </p>
            </div>
          </div>

          {/* Derecha: 7 cols fotografía a filo vivo sin overlays */}
          <div className="bg-[#F2F2F0] lg:col-span-7">
            <img
              src={assetUrl('/images/hero-swiss-3x4.jpg')}
              alt="Selección editorial de objetos Domus-ES para el hogar"
              loading="eager"
              decoding="async"
              className="aspect-[3/4] max-h-[680px] w-full rounded-none object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Díptico Editorial "Dos piezas insignia" */}
      <section aria-labelledby="diptych-heading" className="border-b border-[#0C0C0C] bg-[#FAFAFA]">
        <div className="border-b border-[#D4D4CE]">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <h2
              id="diptych-heading"
              className="dm-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0C0C0C]"
            >
              Dos piezas insignia
            </h2>
            <span className="dm-mono text-xs text-[#52524E]">01 — 02</span>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-2">
          {diptychProducts.map((product, index) => {
            const landing = PRODUCT_LANDINGS_MAP[product.visualKey];
            const secondSrc = landing?.gallerySlides?.[1]?.src;
            const hoverImage =
              secondSrc && secondSrc !== product.image ? secondSrc : undefined;
            const hasDiscount = product.compareAt > product.price && product.discountPct > 0;

            return (
              <article
                key={product.id}
                className={`dm-card flex flex-col justify-between p-5 sm:p-8 lg:p-10 ${
                  index === 0 ? 'border-b border-[#0C0C0C] md:border-r md:border-b-0' : ''
                }`}
              >
                <div>
                  <a
                    href={assetUrl(product.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(product.route);
                    }}
                    className="dm-card-media relative block aspect-square w-full overflow-hidden border border-[#D4D4CE] bg-[#F2F2F0]"
                  >
                    <img
                      src={assetUrl(product.image)}
                      alt={product.name}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    {hoverImage && (
                      <img
                        src={assetUrl(hoverImage)}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="dm-card-secondary absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </a>

                  <div className="mt-5">
                    <div className="dm-mono flex items-center justify-between text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
                      <span>{product.department}</span>
                      <span>[{String(index + 1).padStart(2, '0')}]</span>
                    </div>
                    <h3 className="dm-display mt-2 text-2xl font-bold text-[#0C0C0C] sm:text-3xl">
                      <a
                        href={assetUrl(product.route)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(product.route);
                        }}
                        className="hover:underline underline-offset-4"
                      >
                        {product.name}
                      </a>
                    </h3>
                    <p className="dm-body mt-2.5 text-sm leading-relaxed text-[#52524E] sm:text-base">
                      {product.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#D4D4CE] pt-4">
                  <div className="dm-mono flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="text-lg font-bold text-[#0C0C0C]">
                      {formatEUR(product.price)}
                    </span>
                    {hasDiscount && (
                      <>
                        <span className="text-sm text-[#52524E] line-through">
                          {formatEUR(product.compareAt)}
                        </span>
                        <span className="text-sm font-semibold text-[#9E2A2B]">
                          −{product.discountPct}%
                        </span>
                      </>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: product.id,
                          name: product.name,
                          subtitle: product.subtitle,
                          price: product.price,
                          compareAt: product.compareAt,
                          image: product.image,
                          visualKey: product.visualKey,
                        })
                      }
                      className="inline-flex min-h-11 items-center justify-center rounded-none bg-[#0C0C0C] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624]"
                    >
                      Añadir a la cesta
                    </button>
                    <a
                      href={assetUrl(product.route)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(product.route);
                      }}
                      className="inline-flex min-h-11 items-center justify-center rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C0C0C] transition-colors hover:bg-[#F2F2F0]"
                    >
                      Ver ficha
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Catálogo Modular con Barra de Control Superior sticky (#catalogo) */}
      <section id="catalogo" className="scroll-mt-16 bg-[#FAFAFA]">
        <div className="sticky top-16 z-20 border-b border-[#0C0C0C] bg-[#FAFAFA]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            {/* Pills rectangulares de filtro */}
            <div
              role="tablist"
              aria-label="Filtrar catálogo por categoría"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedTab === 'Todos'}
                onClick={() => setSelectedTab('Todos')}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-none border px-3.5 text-xs font-semibold transition-colors ${
                  selectedTab === 'Todos'
                    ? 'border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]'
                    : 'border-[#D4D4CE] bg-[#FAFAFA] text-[#0C0C0C] hover:border-[#0C0C0C]'
                }`}
              >
                <span>Todos</span>
                <span className="dm-mono text-[11px]">[{PRODUCTS.length}]</span>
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
                    className={`inline-flex min-h-11 shrink-0 items-center rounded-none border px-3.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[#0C0C0C] bg-[#0C0C0C] font-semibold text-[#FAFAFA]'
                        : 'border-[#D4D4CE] bg-[#FAFAFA] text-[#0C0C0C] hover:border-[#0C0C0C]'
                    }`}
                  >
                    {dept.label}
                  </button>
                );
              })}
            </div>

            {/* Select de orden + limpiar búsqueda */}
            <div className="flex shrink-0 items-center justify-between gap-2 lg:justify-end">
              {searchQuery.trim() !== '' && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="dm-mono inline-flex min-h-11 items-center border border-[#0C0C0C] bg-[#F2F2F0] px-3 text-xs text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
                >
                  «{searchQuery}» ×
                </button>
              )}

              <div className="flex items-center gap-2">
                <label
                  htmlFor="catalog-sort"
                  className="dm-mono text-[11px] uppercase tracking-[0.08em] text-[#52524E]"
                >
                  Orden
                </label>
                <select
                  id="catalog-sort"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="min-h-11 rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-3 text-xs font-semibold text-[#0C0C0C] focus:outline-none"
                >
                  <option value="relevancia">Relevancia</option>
                  <option value="menor-precio">Menor precio</option>
                  <option value="mayor-precio">Mayor precio</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0C0C0C] pb-3">
            <h2 className="dm-display text-2xl font-bold text-[#0C0C0C] sm:text-3xl">
              {selectedTab === 'Todos' ? 'Archivo de catálogo' : selectedTab}
            </h2>
            <span className="dm-mono text-xs text-[#52524E]">
              [{String(filteredProducts.length).padStart(2, '0')} piezas]
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="border border-[#0C0C0C] bg-[#F2F2F0] px-6 py-14 text-center">
              <SearchX className="mx-auto h-6 w-6 text-[#52524E]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#0C0C0C]">
                No encontramos productos con ese filtro
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-[#52524E]">
                Prueba con otro término o consulta los {PRODUCTS.length} artículos disponibles en
                stock en España.
              </p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-none bg-[#0C0C0C] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] hover:bg-[#262624]"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 border-t border-l border-[#D4D4CE] lg:grid-cols-4">
                {visibleProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} eager={idx < 4} />
                ))}
              </div>

              {hasMoreProducts && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllCatalog((prev) => !prev)}
                    className="inline-flex min-h-11 items-center justify-center rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-7 text-xs font-semibold uppercase tracking-[0.08em] text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
                  >
                    {showAllCatalog
                      ? 'Mostrar menos'
                      : `Mostrar más [${remainingCount}]`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 4. Índice de Archivo de 10 Categorías (#departamentos, Tabla Invertida B/N) */}
      <section
        id="departamentos"
        className="scroll-mt-20 border-t border-[#0C0C0C] bg-[#FAFAFA] py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                Archivo por departamentos
              </p>
              <h2 className="dm-display mt-1 text-3xl font-bold text-[#0C0C0C] sm:text-4xl">
                Índice de 10 categorías
              </h2>
            </div>
            <p className="dm-mono text-xs text-[#52524E]">01 — 10</p>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Tabla B/N invertida */}
            <div className="border-t border-[#0C0C0C] lg:col-span-8">
              {DEPARTMENTS.map((dept, idx) => {
                const count = productCountByDept[dept.id] ?? 0;
                const deptIndex = String(idx + 1).padStart(2, '0');
                const deptRoute = getDepartmentRoute(dept.id);

                return (
                  <a
                    key={dept.id}
                    href={assetUrl(deptRoute)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(deptRoute);
                    }}
                    onMouseEnter={() => setHoveredDept(dept.id)}
                    onFocus={() => setHoveredDept(dept.id)}
                    className="group flex min-h-16 w-full items-center justify-between gap-4 border-b border-[#0C0C0C] px-3 py-4 text-left transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA] focus-visible:bg-[#0C0C0C] focus-visible:text-[#FAFAFA] sm:px-4"
                  >
                    <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                      <span className="dm-mono shrink-0 text-xs text-[#52524E] group-hover:text-[#A3A39E] group-focus-visible:text-[#A3A39E]">
                        {deptIndex}
                      </span>
                      <span className="dm-display truncate text-2xl font-bold sm:text-3xl">
                        {dept.label}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                      <span className="dm-mono text-xs text-[#52524E] group-hover:text-[#A3A39E] group-focus-visible:text-[#A3A39E]">
                        {String(count).padStart(2, '0')} {count === 1 ? 'pieza' : 'piezas'}
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Miniatura 1:1 fija lateral de vista previa en desktop */}
            <aside className="hidden lg:sticky lg:top-36 lg:col-span-4 lg:block">
              <div className="border border-[#0C0C0C] bg-[#FAFAFA]">
                <div className="aspect-square w-full overflow-hidden border-b border-[#0C0C0C] bg-[#F2F2F0]">
                  <img
                    src={assetUrl(activePreviewProduct.image)}
                    alt={`${activePreviewDept.label}: ${activePreviewProduct.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
                    Vista previa · {activePreviewDept.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0C0C0C]">
                    {activePreviewDept.tagline}
                  </p>
                  <p className="dm-mono mt-2 text-xs text-[#52524E]">
                    {activePreviewProduct.name} · {formatEUR(activePreviewProduct.price)}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. Bloque de Confianza Arquitectónico (#0C0C0C) + Reseñas en Columnas de Periódico */}
      <section className="border-t border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]">
        {/* 3 Bloques Operativos */}
        <div className="border-b border-[#2E2E2A]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-3">
            <article className="border-b border-[#2E2E2A] px-4 py-8 sm:px-6 md:border-r md:border-b-0 lg:px-8 lg:py-10">
              <p className="dm-mono text-xs text-[#A3A39E]">01</p>
              <h2 className="dm-display mt-3 text-xl font-bold text-[#FAFAFA]">
                Contra reembolso al mensajero
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A39E]">
                Confirma tu pedido sin tarjeta previa y abona el importe exacto en efectivo al
                recibirlo en tu domicilio. También disponible Bizum y tarjeta.
              </p>
            </article>

            <article className="border-b border-[#2E2E2A] px-4 py-8 sm:px-6 md:border-r md:border-b-0 lg:px-8 lg:py-10">
              <p className="dm-mono text-xs text-[#A3A39E]">02</p>
              <h2 className="dm-display mt-3 text-xl font-bold text-[#FAFAFA]">
                Entrega peninsular 48–72 h
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A39E]">
                Salida directa desde almacén en España en 24 horas laborables, envío estándar
                gratuito y código de seguimiento por SMS y correo.
              </p>
            </article>

            <article className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
              <p className="dm-mono text-xs text-[#A3A39E]">03</p>
              <h2 className="dm-display mt-3 text-xl font-bold text-[#FAFAFA]">
                Cambios y devoluciones 30 días
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A39E]">
                Prueba tu pedido durante 30 días naturales. Si no encaja contigo, gestionamos la
                recogida en España y el reembolso junto a 3 años de garantía legal.
              </p>
            </article>
          </div>
        </div>

        {/* Reseñas en 3 columnas de periódico */}
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A39E]">
                Archivo de opiniones en España
              </p>
              <h2 className="dm-display mt-1 text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
                Valoraciones verificadas
              </h2>
            </div>
            <p className="dm-mono text-xs text-[#A3A39E]">
              4,8 / 5 de media · +3.100 entregas
            </p>
          </div>

          <div className="grid grid-cols-1 border-y border-[#2E2E2A] md:grid-cols-3">
            {HOME_REVIEWS.slice(0, 3).map((review, idx) => (
              <article
                key={review.id}
                className={`flex flex-col justify-between py-6 ${
                  idx < 2 ? 'border-b border-[#2E2E2A] md:border-r md:border-b-0' : ''
                } ${idx === 0 ? 'md:pr-6' : idx === 1 ? 'md:px-6' : 'md:pl-6'}`}
              >
                <div>
                  <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A39E]">
                    {review.city} · {review.paymentTag}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#FAFAFA]">
                    «{review.comment}»
                  </p>
                </div>
                <p className="dm-mono mt-5 text-xs text-[#A3A39E]">
                  {review.author} — {review.product}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs (details.dm-accordion) */}
      <section
        id="faqs"
        className="scroll-mt-20 border-t border-[#0C0C0C] bg-[#FAFAFA] py-12 lg:py-16"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
              Dudas frecuentes
            </p>
            <h2 className="dm-display mt-1 text-3xl font-bold text-[#0C0C0C] sm:text-4xl">
              Preguntas frecuentes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
              Envíos, pagos contra reembolso, devoluciones en 30 días y garantía legal de 3 años.
            </p>
            <a
              href={assetUrl('/atencion-al-cliente')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/atencion-al-cliente');
              }}
              className="mt-5 inline-flex min-h-11 items-center border border-[#0C0C0C] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
            >
              Atención al cliente ↗
            </a>
          </div>

          <div className="border-t border-[#0C0C0C] lg:col-span-8">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.id}
                className="dm-accordion border-b border-[#0C0C0C]"
              >
                <summary className="flex min-h-14 items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#0C0C0C] sm:text-base">
                  <span>{faq.question}</span>
                </summary>
                <div className="pb-5 pr-8 text-sm leading-relaxed text-[#52524E]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
