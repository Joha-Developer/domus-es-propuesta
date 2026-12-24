import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, SearchX, Star } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  getDepartmentRoute,
  HOME_FAQS,
  HOME_REVIEWS,
  PRODUCTS,
  ProductVisualKey,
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

type SortOrder = 'relevancia' | 'menor-precio' | 'mayor-precio';

const SEASON_KEYS: ProductVisualKey[] = ['brasa', 'amparo', 'coversoft', 'mandaled'];

const TRUST_PROMISES = [
  'Envío gratis 48–72 h en España',
  'Paga contra reembolso, Bizum o tarjeta',
  '30 días para probarlo en casa',
  'Garantía legal de 3 años',
];

export const HomePage: React.FC<HomePageProps> = ({ searchQuery, onClearFilters }) => {
  const { navigate } = useRouter();
  const { scrollToId } = useLenis();

  const [selectedTab, setSelectedTab] = useState<DepartmentId | 'Todos'>('Todos');
  const [sortOrder, setSortOrder] = useState<SortOrder>('relevancia');
  const [showAllCatalog, setShowAllCatalog] = useState(false);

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

  const seasonProducts = useMemo(() => {
    return SEASON_KEYS.map((key) => PRODUCTS.find((p) => p.visualKey === key)).filter(
      (p): p is (typeof PRODUCTS)[number] => Boolean(p)
    );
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
  const initialCount = 8;
  const visibleProducts =
    showAllCatalog || isFiltered ? filteredProducts : filteredProducts.slice(0, initialCount);
  const hasMoreProducts = !isFiltered && filteredProducts.length > initialCount;
  const remainingCount = Math.max(0, filteredProducts.length - initialCount);

  const handleClearAll = () => {
    setSelectedTab('Todos');
    setSortOrder('relevancia');
    onClearFilters();
  };

  return (
    <main className="bg-[#FAF8F4] text-[#1C1917]">
      {/* 1. Hero Editorial Cálido */}
      <section className="bg-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-12 lg:pb-14">
          <div className="dm-hero-fade max-w-4xl">
            <h1 className="dm-display text-[clamp(2.5rem,5.2vw,4.4rem)] font-medium text-[#1C1917]">
              Cosas bien pensadas para{' '}
              <em className="italic text-[#1B3B5A]">disfrutar tu casa</em> cada día.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-lg">
              Objetos útiles para el hogar, el bienestar y tu día a día con envío gratis desde España.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => scrollToId('catalogo')}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#1B3B5A] px-6 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
              >
                <span>Explorar catálogo</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToId('departamentos')}
                className="inline-flex min-h-12 items-center px-2 text-sm font-semibold text-[#1B3B5A] underline-offset-4 transition-colors hover:text-[#132B42] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
              >
                Ver categorías
              </button>
            </div>
          </div>

          <div className="mt-8 sm:mt-10">
            <img
              src={assetUrl('/images/hero-mediterraneo.jpg')}
              alt="Ambiente mediterráneo cálido con selección Domus-ES para el hogar"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl bg-[#F1ECE4] object-cover sm:aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      {/* 2. Tira serena de confianza */}
      <section
        aria-label="Garantías de compra en Domus-ES"
        className="border-y border-[#E5DDD2] bg-[#F1ECE4]/70 py-4"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-[#1C1917] sm:text-[13px] lg:flex lg:items-center lg:justify-between lg:gap-8">
            {TRUST_PROMISES.map((promise) => (
              <li key={promise} className="leading-snug">
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Selección de temporada */}
      <section
        aria-labelledby="season-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="season-heading"
            className="dm-display text-3xl font-medium text-[#1C1917] sm:text-4xl"
          >
            Selección de temporada
          </h2>
          <button
            type="button"
            onClick={() => scrollToId('catalogo')}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#1B3B5A] underline-offset-4 hover:underline"
          >
            <span>Ver todo el catálogo</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {seasonProducts.map((product, i) => (
            <Reveal key={product.id} delay={i * 75} className="h-full">
              <ProductCard product={product} eager />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Catálogo Completo Filtrable (#catalogo) */}
      <section
        id="catalogo"
        aria-labelledby="catalog-heading"
        className="scroll-mt-20 border-t border-[#E5DDD2] bg-[#FAF8F4] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id="catalog-heading"
                className="dm-display text-3xl font-medium text-[#1C1917] sm:text-4xl"
              >
                Catálogo
              </h2>
              <p className="text-sm font-medium text-[#57534E]">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'artículo' : 'artículos'}
              </p>
            </div>

            {/* Barra de filtros en pills suaves + selector de orden */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Filtrar catálogo por categoría"
                className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedTab === 'Todos'}
                  onClick={() => setSelectedTab('Todos')}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors ${
                    selectedTab === 'Todos'
                      ? 'bg-[#1B3B5A] text-[#FAF8F4]'
                      : 'bg-[#F1ECE4] text-[#1C1917] hover:bg-[#E5DDD2]'
                  }`}
                >
                  <span>Todos</span>
                  <span className="text-xs opacity-80">({PRODUCTS.length})</span>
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
                      className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                        selected
                          ? 'bg-[#1B3B5A] text-[#FAF8F4]'
                          : 'bg-[#F1ECE4] text-[#1C1917] hover:bg-[#E5DDD2]'
                      }`}
                    >
                      {dept.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 lg:justify-end">
                {searchQuery.trim() !== '' && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    aria-label={`Limpiar búsqueda ${searchQuery}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-[#EBF1F6] px-4 text-sm font-medium text-[#1B3B5A] transition-colors hover:bg-[#DCE6F0]"
                  >
                    «{searchQuery}» ×
                  </button>
                )}

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="catalog-sort"
                    className="text-sm font-medium text-[#57534E]"
                  >
                    Ordenar
                  </label>
                  <select
                    id="catalog-sort"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                    className="min-h-11 rounded-lg border border-[#CFC4B4] bg-white px-3.5 text-sm font-medium text-[#1C1917] transition-colors focus:border-[#1B3B5A] focus:outline-none"
                  >
                    <option value="relevancia">Destacados</option>
                    <option value="menor-precio">Menor precio</option>
                    <option value="mayor-precio">Mayor precio</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#E5DDD2] bg-[#F1ECE4] px-6 py-14 text-center">
              <SearchX className="mx-auto h-7 w-7 text-[#57534E]" aria-hidden="true" />
              <h3 className="dm-display mt-4 text-2xl font-medium text-[#1C1917]">
                No encontramos productos con ese filtro
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
                Prueba con otro término o consulta los {PRODUCTS.length} artículos disponibles en
                stock en España.
              </p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1B3B5A] px-6 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
                {visibleProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} eager={idx < 4} />
                ))}
              </div>

              {hasMoreProducts && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllCatalog((prev) => !prev)}
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-7 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A]"
                  >
                    {showAllCatalog
                      ? 'Mostrar menos'
                      : `Mostrar más (${remainingCount} más)`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 5. Explora por estancia (#departamentos, banda cálida #F1ECE4) */}
      <section
        id="departamentos"
        aria-labelledby="departments-heading"
        className="scroll-mt-20 border-t border-[#E5DDD2] bg-[#F1ECE4] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="departments-heading"
            className="dm-display text-3xl font-medium text-[#1C1917] sm:text-4xl"
          >
            Explora por departamento
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-5">
            {DEPARTMENTS.map((dept, idx) => {
              const count = productCountByDept[dept.id] ?? 0;
              const deptRoute = getDepartmentRoute(dept.id);
              const previewProduct = previewProductByDept[dept.id] ?? PRODUCTS[0];

              return (
                <Reveal key={dept.id} delay={(idx % 5) * 60}>
                  <a
                    href={assetUrl(deptRoute)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(deptRoute);
                    }}
                    className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B5A]"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#FAF8F4]">
                      <img
                        src={assetUrl(previewProduct.image)}
                        alt={dept.label}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="dm-display mt-3 text-lg font-medium text-[#1C1917] transition-colors group-hover:text-[#1B3B5A]">
                      {dept.label}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#57534E]">
                      {count} {count === 1 ? 'artículo' : 'artículos'}
                    </p>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Banda Editorial Azul Mediterráneo */}
      <section className="bg-[#1B3B5A] py-14 text-[#FAF8F4] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="dm-display max-w-2xl text-3xl font-medium text-[#FAF8F4] sm:text-4xl">
              Compra con calma. Elige cómo y cuándo pagar.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            <article className="py-7 md:py-8 md:pr-8">
              <h3 className="dm-display text-xl font-medium text-[#FAF8F4]">
                Pago al recibir en casa
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF8F4]/80">
                Paga en efectivo al mensajero al recibir tu paquete, o abona al instante con
                Bizum o tarjeta sin comisiones.
              </p>
            </article>

            <article className="py-7 md:px-8 md:py-8">
              <h3 className="dm-display text-xl font-medium text-[#FAF8F4]">
                Entrega gratuita en 48–72 h
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF8F4]/80">
                Envío gratuito en Península y Baleares desde nuestro almacén en España, con
                seguimiento por SMS y correo.
              </p>
            </article>

            <article className="py-7 md:py-8 md:pl-8">
              <h3 className="dm-display text-xl font-medium text-[#FAF8F4]">
                Devoluciones en 30 días y garantía 3 años
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF8F4]/80">
                Prueba tu compra en casa durante 30 días. Si no encaja contigo, gestionamos
                la recogida y cobertura legal de 3 años.
              </p>
            </article>
          </div>

          {/* 3 reseñas reales de clientes en España */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {HOME_REVIEWS.slice(0, 3).map((review, idx) => (
              <Reveal key={review.id} delay={idx * 75} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-xl bg-[#FAF8F4] p-6 text-[#1C1917]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-[#C2572A]"
                        aria-label={`${review.rating} de 5 estrellas`}
                      >
                        {Array.from({ length: review.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-4 w-4 fill-[#C2572A] text-[#C2572A]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-[#57534E]">
                        {review.paymentTag}
                      </span>
                    </div>

                    <p className="dm-display mt-4 text-lg italic leading-relaxed text-[#1C1917]">
                      «{review.comment}»
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E5DDD2] pt-3.5 text-xs text-[#57534E]">
                    <p className="font-semibold text-[#1C1917]">
                      {review.author} · {review.city}
                    </p>
                    <p className="mt-0.5 truncate">{review.product}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Preguntas frecuentes (#faqs) */}
      <section
        id="faqs"
        aria-labelledby="faqs-heading"
        className="scroll-mt-20 bg-[#FAF8F4] py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <h2
              id="faqs-heading"
              className="dm-display text-3xl font-medium text-[#1C1917] sm:text-4xl"
            >
              Preguntas frecuentes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              Resolvemos las dudas más habituales sobre envíos, pago contra reembolso y
              devoluciones.
            </p>
            <a
              href={assetUrl('/atencion-al-cliente')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/atencion-al-cliente');
              }}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A]"
            >
              <span>Atención al cliente</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="border-t border-[#E5DDD2] lg:col-span-8">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.id}
                className="dm-accordion border-b border-[#E5DDD2]"
              >
                <summary className="flex min-h-14 items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#1C1917] transition-colors hover:text-[#1B3B5A]">
                  <span>{faq.question}</span>
                </summary>
                <div className="pb-5 pr-8 text-sm leading-relaxed text-[#57534E]">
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
