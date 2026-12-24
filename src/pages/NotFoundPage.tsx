import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { RoutePath, useRouter } from '../context/RouterContext';
import { assetUrl } from '../utils/format';
import { Reveal } from '../components/Reveal';

interface NotFoundPageProps {
  setSearchQuery: (query: string) => void;
}

const QUICK_CATEGORIES: { label: string; route: RoutePath }[] = [
  { label: 'Hogar', route: '/categoria/hogar' },
  { label: 'Salud', route: '/categoria/salud' },
  { label: 'Tecnología', route: '/categoria/tecnologia' },
  { label: 'Calzado Ortopédico', route: '/categoria/calzado-ortopedico' },
];

const FEATURED_PRODUCTS: { label: string; route: RoutePath }[] = [
  { label: 'Brasa · Barbacoa portátil', route: '/brasa' },
  { label: 'Amparo™ · Zapatillas ortopédicas', route: '/amparo' },
];

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ setSearchQuery }) => {
  const { navigate } = useRouter();
  const [localQuery, setLocalQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localQuery.trim());
    navigate('/catalogo');
  };

  return (
    <main className="bg-[#FAF8F4] text-[#1C1917]">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#E5DDD2] bg-[#F1ECE4] px-6 py-10 text-left sm:px-12 sm:py-14">
          <div className="dm-hero-fade">
            <p
              aria-hidden="true"
              className="dm-display select-none text-[4rem] font-medium leading-none text-[#1B3B5A]"
            >
              404
            </p>

            <h1 className="dm-display mt-3 text-3xl font-medium text-[#1C1917] sm:text-4xl">
              Esta página no está disponible.
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Puede que el enlace haya cambiado. Busca lo que necesitas en el catálogo o vuelve a
              la tienda.
            </p>
          </div>

          <Reveal scale={false} delay={120}>
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Buscar productos en el catálogo de Domus-ES"
              className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-stretch"
            >
              <label htmlFor="not-found-search" className="sr-only">
                Buscar productos en Domus-ES
              </label>
              <div className="relative flex flex-1 items-center rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] focus-within:border-[#1B3B5A]">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#57534E]"
                  aria-hidden="true"
                />
                <input
                  id="not-found-search"
                  type="search"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="Buscar productos"
                  className="min-h-11 w-full rounded-lg bg-transparent pr-3.5 pl-10 text-sm text-[#1C1917] placeholder:text-[#57534E]/80 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1B3B5A] px-5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
              >
                <span>Buscar</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  navigate('/catalogo');
                }}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1B3B5A] px-6 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
              >
                <span>Explorar catálogo</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  navigate('/');
                }}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-6 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Volver al inicio</span>
              </button>

              <a
                href={assetUrl('/atencion-al-cliente')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/atencion-al-cliente');
                }}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-6 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A]"
              >
                Atención al cliente
              </a>
            </div>

            <div className="mt-8 border-t border-[#E5DDD2] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#57534E]">
                Accesos directos
              </p>

              <nav
                aria-label="Accesos rápidos a categorías y productos destacados"
                className="mt-3 flex flex-wrap gap-2"
              >
                {QUICK_CATEGORIES.map((item) => (
                  <a
                    key={item.route}
                    href={assetUrl(item.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.route);
                    }}
                    className="inline-flex min-h-11 items-center rounded-full border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:bg-[#EBF1F6] hover:text-[#1B3B5A]"
                  >
                    {item.label}
                  </a>
                ))}

                {FEATURED_PRODUCTS.map((item) => (
                  <a
                    key={item.route}
                    href={assetUrl(item.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.route);
                    }}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:bg-[#EBF1F6] hover:text-[#1B3B5A]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
};
