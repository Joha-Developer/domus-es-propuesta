import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Banknote,
  PackageOpen,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentMeta,
  getDepartmentRoute,
  PRODUCTS,
} from '../data/catalog';
import { useRouter } from '../context/RouterContext';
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
    productCount === 1 ? 'producto disponible' : 'productos disponibles'
  }`;

  return (
    <main className="bg-[#FFFFFF] text-[#0E0E10]">
      {/* Editorial Header + Quick Category Strip */}
      <section className="border-b border-[#E4E4E7] bg-[#F6F6F7] pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Breadcrumb & Group Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-4 text-xs font-bold text-[#0E0E10] transition-colors hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Volver a Domus-ES</span>
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#52525B]">
              <span>{category.group}</span>
            </span>
          </div>

          {/* Editorial Title, Description & Live Counter */}
          <div className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                Categoría Domus-ES · Stock en España
              </p>
              <h1 className="font-editorial mt-1.5 text-4xl leading-[1.06] tracking-[-0.015em] text-[#0E0E10] sm:text-5xl">
                {category.label}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#52525B] sm:text-lg">
                {category.tagline}. Envío estándar gratuito en 48–72 h laborables y pago flexible
                contra reembolso, con Bizum o tarjeta.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#0E0E10] shadow-2xs lg:self-auto">
              <span className="h-2 w-2 rounded-full bg-[#15803D]" aria-hidden="true" />
              <span className="tabular-nums">{countLabel}</span>
            </div>
          </div>

          {/* Quick Navigation Across All 10 Categories */}
          <nav
            aria-label="Cambiar de categoría"
            className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {DEPARTMENTS.map((dept) => {
              const isCurrent = dept.id === category.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => navigate(getDepartmentRoute(dept.id))}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:text-sm ${
                    isCurrent
                      ? 'bg-[#0E0E10] font-bold text-[#FFFFFF]'
                      : 'border border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:border-[#D4D4D8] hover:text-[#0E0E10]'
                  }`}
                >
                  {dept.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Category Products Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {categoryProducts.length === 0 ? (
          <div className="rounded-3xl border border-[#E4E4E7] bg-[#F6F6F7] px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#71717A]">
              <PackageOpen className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#0E0E10]">
              Selección en preparación — consulta el resto de artículos disponibles
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#52525B]">
              Estamos preparando esta selección con envío directo desde España. Mientras tanto,
              puedes explorar todo el catálogo disponible.
            </p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#0E0E10] px-6 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#18181B]"
            >
              Ir al catálogo completo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {categoryProducts.map((product, idx) => (
              <Reveal key={product.id} y={20} delay={(idx % 4) * 55} className="h-full min-w-0">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Trust Bar + Direct Access to Full Catalog */}
      <section className="border-t border-[#E4E4E7] bg-[#F6F6F7] py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                  Garantía de compra Domus-ES
                </p>
                <h2 className="font-editorial mt-1 text-2xl text-[#0E0E10] sm:text-3xl">
                  Envío gratis en 48–72 h y pago al recibir
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-[#52525B] sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-[#0E0E10]">
                  <Truck className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>Envío 48–72 h laborables</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0E0E10]">
                  <Banknote className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>Contra reembolso sin recargos</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0E0E10]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>Bizum y tarjeta cifrada SSL</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0E0E10]">
                  <RotateCcw className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>30 días de prueba</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0E0E10]">
                  <Award className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>Garantía legal 3 años</span>
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0E10] px-6 text-sm font-bold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] lg:w-auto"
              >
                <span>Ver catálogo completo</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
