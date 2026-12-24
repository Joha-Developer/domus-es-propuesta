import React, { useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentMeta,
  getDepartmentRoute,
  PRODUCTS,
} from '../data/catalog';
import { useRouter } from '../context/RouterContext';
import { assetUrl } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

interface CategoryPageProps {
  category: DepartmentMeta;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ category }) => {
  const { navigate } = useRouter();

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((product) => product.department === category.id),
    [category.id]
  );

  const productCount = categoryProducts.length;
  const countLabel = `${productCount} ${
    productCount === 1 ? 'artículo disponible' : 'artículos disponibles'
  }`;

  return (
    <main className="bg-[#FAF8F4] text-[#1C1917]">
      {/* Cabecera cálida y navegación por categorías */}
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
              <span>Volver a la tienda</span>
            </a>

            <span className="inline-flex min-h-9 items-center rounded-full border border-[#E5DDD2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#57534E]">
              {category.group}
            </span>
          </div>

          <div className="dm-hero-fade mt-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="dm-display text-4xl font-medium text-[#1C1917] sm:text-5xl">
                {category.label}
              </h1>
              <p className="dm-body mt-3 text-base text-[#57534E] sm:text-lg">
                {category.tagline}.
              </p>
            </div>

            <p className="text-sm font-medium text-[#57534E]">{countLabel}</p>
          </div>

          {/* Pills suaves para cambiar entre las 10 categorías */}
          <Reveal scale={false}>
            <nav
              aria-label="Cambiar de categoría"
              className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
            >
              {DEPARTMENTS.map((dept) => {
                const isCurrent = dept.id === category.id;
                const deptRoute = getDepartmentRoute(dept.id);
                return (
                  <a
                    key={dept.id}
                    href={assetUrl(deptRoute)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(deptRoute);
                    }}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors ${
                      isCurrent
                        ? 'bg-[#1B3B5A] text-[#FAF8F4]'
                        : 'border border-[#E5DDD2] bg-[#FFFFFF] text-[#1C1917] hover:border-[#CFC4B4] hover:bg-[#FAF8F4]'
                    }`}
                  >
                    {dept.label}
                  </a>
                );
              })}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* Grid de productos */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {categoryProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DDD2] bg-[#F1ECE4] px-6 py-14 text-center">
            <h2 className="dm-display text-2xl font-medium text-[#1C1917]">
              Selección en preparación
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
              Estamos preparando esta selección con envío directo desde España.
            </p>
            <button
              type="button"
              onClick={() => navigate('/catalogo')}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1B3B5A] px-6 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
            >
              Ir al catálogo completo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
            {categoryProducts.map((product, idx) => (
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
