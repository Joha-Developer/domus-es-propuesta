import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentMeta,
  getDepartmentRoute,
  PRODUCTS,
} from '../data/catalog';
import { useRouter } from '../context/RouterContext';
import { assetUrl } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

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
  const countLabel = `[${String(productCount).padStart(2, '0')} ${
    productCount === 1 ? 'pieza disponible' : 'piezas disponibles'
  }]`;

  return (
    <main className="bg-[#FAFAFA] text-[#0C0C0C]">
      {/* Cabecera suiza y navegación de categorías */}
      <section className="border-b border-[#0C0C0C] bg-[#FAFAFA] pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={assetUrl('/')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Volver a Domus-ES</span>
            </a>

            <span className="dm-mono inline-flex min-h-11 items-center border border-[#D4D4CE] bg-[#F2F2F0] px-3.5 text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
              {category.group}
            </span>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#0C0C0C] pt-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                Categoría Domus-ES · Stock en España
              </p>
              <h1 className="dm-display mt-2 text-4xl font-bold text-[#0C0C0C] sm:text-5xl">
                {category.label}
              </h1>
              <p className="dm-body mt-3 text-base text-[#52524E] sm:text-lg">
                {category.tagline}. Envío estándar gratuito en 48–72 h laborables y pago flexible
                contra reembolso, con Bizum o tarjeta.
              </p>
            </div>

            <div className="dm-mono inline-flex min-h-11 shrink-0 items-center self-start border border-[#0C0C0C] bg-[#F2F2F0] px-4 text-xs font-semibold text-[#0C0C0C] lg:self-auto">
              {countLabel}
            </div>
          </div>

          {/* Navegación rápida por las 10 categorías */}
          <nav
            aria-label="Cambiar de categoría"
            className="no-scrollbar mt-8 flex items-center gap-1.5 overflow-x-auto pb-1"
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
                  className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-none border px-3.5 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]'
                      : 'border-[#D4D4CE] bg-[#FAFAFA] text-[#0C0C0C] hover:border-[#0C0C0C]'
                  }`}
                >
                  {dept.label}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Grid de productos */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {categoryProducts.length === 0 ? (
          <div className="border border-[#0C0C0C] bg-[#F2F2F0] px-6 py-14 text-center">
            <h2 className="dm-display text-xl font-bold text-[#0C0C0C]">
              Selección en preparación — consulta el resto de artículos disponibles
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#52524E]">
              Estamos preparando esta selección con envío directo desde España.
            </p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-none bg-[#0C0C0C] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] hover:bg-[#262624]"
            >
              Ir al catálogo completo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 border-t border-l border-[#D4D4CE] lg:grid-cols-4">
            {categoryProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} eager={idx < 4} />
            ))}
          </div>
        )}
      </section>

      {/* Franja inferior de garantías */}
      <section className="border-t border-[#0C0C0C] bg-[#F2F2F0] py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border border-[#0C0C0C] bg-[#FAFAFA] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="space-y-3">
              <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                Garantía operativa Domus-ES
              </p>
              <h2 className="dm-display text-2xl font-bold text-[#0C0C0C] sm:text-3xl">
                Envío gratis en 48–72 h y pago al recibir
              </h2>
              <p className="dm-mono text-xs text-[#52524E]">
                Contra reembolso · Bizum / Tarjeta SSL · 30 días de prueba · Garantía legal 3 años
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-none bg-[#0C0C0C] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624]"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
