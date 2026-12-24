import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { RoutePath, useRouter } from '../context/RouterContext';
import { assetUrl } from '../utils/format';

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
    navigate('/', { anchor: 'catalogo' });
  };

  return (
    <main className="bg-[#FAFAFA] text-[#0C0C0C]">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl border border-[#0C0C0C] bg-[#F2F2F0] px-6 py-10 text-left sm:px-12 sm:py-14">
          <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
            Error 404 · Ruta no disponible
          </p>

          <p
            aria-hidden="true"
            className="dm-display mt-4 select-none text-[64px] font-bold leading-none text-[#0C0C0C]"
          >
            404
          </p>

          <h1 className="dm-display mt-3 text-3xl font-bold text-[#0C0C0C] sm:text-4xl">
            Esta página se ha movido o ya no está disponible.
          </h1>

          <p className="dm-body mt-4 text-sm text-[#52524E] sm:text-base">
            Puede que el enlace haya caducado o contenga una errata. Usa el buscador o vuelve al
            catálogo principal para encontrar lo que necesitas.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Buscar productos en el catálogo de Domus-ES"
            className="mt-8 flex items-stretch border border-[#0C0C0C] bg-[#FAFAFA]"
          >
            <label htmlFor="not-found-search" className="sr-only">
              Buscar productos en Domus-ES
            </label>
            <div className="relative flex flex-1 items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#52524E]"
                aria-hidden="true"
              />
              <input
                id="not-found-search"
                type="search"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Buscar productos"
                className="min-h-12 w-full rounded-none bg-transparent pr-3 pl-10 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border-l border-[#0C0C0C] bg-[#0C0C0C] px-5 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624]"
            >
              <span>Buscar</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                navigate('/');
              }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-none bg-[#0C0C0C] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Volver a la tienda</span>
            </button>

            <a
              href={assetUrl('/atencion-al-cliente')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/atencion-al-cliente');
              }}
              className="inline-flex min-h-11 items-center justify-center rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
            >
              Atención al cliente
            </a>
          </div>

          <div className="mt-8 border-t border-[#0C0C0C] pt-6">
            <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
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
                  className="inline-flex min-h-11 items-center rounded-none border border-[#D4D4CE] bg-[#FAFAFA] px-4 text-xs font-semibold text-[#0C0C0C] transition-colors hover:border-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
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
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-4 text-xs font-semibold text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
};
