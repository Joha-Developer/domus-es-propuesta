import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, SearchX, X } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  PRODUCTS,
} from '../data/catalog';
import { useRouter } from '../context/RouterContext';
import { assetUrl } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

interface CatalogPageProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearFilters: () => void;
}

type SortOrder = 'relevancia' | 'menor-precio' | 'mayor-precio';

export const CatalogPage: React.FC<CatalogPageProps> = ({
  searchQuery,
  onSearchChange,
  onClearFilters,
}) => {
  const { navigate } = useRouter();

  const [selectedTab, setSelectedTab] = useState<DepartmentId | 'Todos'>('Todos');
  const [sortOrder, setSortOrder] = useState<SortOrder>('relevancia');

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

  const countLabel = `${filteredProducts.length} ${
    filteredProducts.length === 1 ? 'artículo disponible' : 'artículos disponibles'
  }`;

  const handleClearAll = () => {
    setSelectedTab('Todos');
    setSortOrder('relevancia');
    onClearFilters();
  };

  return (
    <main className="bg-[#FAF8F4] text-[#1C1917]">
      {/* Cabecera cálida editorial */}
      <section className="border-b border-[#E5DDD2] bg-[#F1ECE4] pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={assetUrl('/')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Volver al inicio</span>
            </a>

            <span className="inline-flex min-h-9 items-center rounded-full border border-[#E5DDD2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#57534E]">
              Envío gratis 48–72 h · Contra reembolso
            </span>
          </div>

          <div className="dm-hero-fade mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="dm-display text-4xl font-medium text-[#1C1917] sm:text-5xl">
                Catálogo
              </h1>
              <p className="dm-body mt-3 text-base text-[#57534E] sm:text-lg">
                {countLabel} en stock desde España, con pago al recibir o tarjeta.
              </p>
            </div>

            {/* Buscador inline sincronizado con searchQuery */}
            <search className="w-full lg:max-w-sm">
              <form
                onSubmit={(e) => e.preventDefault()}
                aria-label="Buscar en el catálogo completo"
              >
                <label htmlFor="catalog-inline-search" className="sr-only">
                  Buscar productos en el catálogo
                </label>
                <div className="relative flex items-center">
                  <Search
                    className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#57534E]"
                    aria-hidden="true"
                  />
                  <input
                    id="catalog-inline-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Buscar producto o categoría..."
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="search"
                    className="min-h-11 w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] pr-11 pl-10 text-base text-[#1C1917] placeholder:text-[#57534E]/80 transition-colors focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
                  />
                  {searchQuery.trim() !== '' && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Limpiar búsqueda"
                      className="absolute right-1 inline-flex h-10 w-10 items-center justify-center rounded-md text-[#57534E] transition-colors hover:bg-[#F1ECE4] hover:text-[#1C1917]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
            </search>
          </div>
        </div>
      </section>

      {/* Barra de control + Grid de productos */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <Reveal scale={false}>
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
                  : 'border border-[#E5DDD2] bg-[#FFFFFF] text-[#1C1917] hover:border-[#CFC4B4] hover:bg-[#F1ECE4]'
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
                  className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors ${
                    selected
                      ? 'bg-[#1B3B5A] text-[#FAF8F4]'
                      : 'border border-[#E5DDD2] bg-[#FFFFFF] text-[#1C1917] hover:border-[#CFC4B4] hover:bg-[#F1ECE4]'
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
                htmlFor="catalog-page-sort"
                className="text-sm font-medium text-[#57534E]"
              >
                Ordenar
              </label>
              <select
                id="catalog-page-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="min-h-11 rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#1C1917] transition-colors focus:border-[#1B3B5A] focus:outline-none"
              >
                <option value="relevancia">Destacados</option>
                <option value="menor-precio">Menor precio</option>
                <option value="mayor-precio">Mayor precio</option>
              </select>
            </div>
          </div>
        </div>
        </Reveal>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E5DDD2] bg-[#F1ECE4] px-6 py-14 text-center">
            <SearchX className="mx-auto h-7 w-7 text-[#57534E]" aria-hidden="true" />
            <h2 className="dm-display mt-4 text-2xl font-medium text-[#1C1917]">
              No encontramos productos con ese filtro
            </h2>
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
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 4) * 75} className="h-full">
                <ProductCard product={product} eager={idx < 4} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
