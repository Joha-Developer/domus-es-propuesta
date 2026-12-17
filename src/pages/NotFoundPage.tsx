import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  LifeBuoy,
  Search,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { RoutePath, useRouter } from '../context/RouterContext';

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
  { label: 'Brasa · Barbacoa sin humo', route: '/brasa' },
  { label: 'BabyNap · Cojín ergonómico', route: '/babynap' },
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
    <main className="bg-[#FFFFFF] text-[#0E0E10]">
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal y={20} delay={0}>
          <div className="mx-auto max-w-3xl rounded-3xl border border-[#E4E4E7] bg-[#FAF8F5] px-6 py-10 text-center shadow-[0_12px_40px_rgba(14,14,16,0.04)] sm:px-12 sm:py-14">
            <Reveal y={14} delay={40}>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#52525B]">
                <Compass className="h-3.5 w-3.5 shrink-0 text-[#0E0E10]" aria-hidden="true" />
                <span>Error 404 · Enlace no encontrado</span>
              </p>
            </Reveal>

            <Reveal y={16} delay={90}>
              <p
                aria-hidden="true"
                className="font-editorial mt-5 select-none text-[5.5rem] leading-none tracking-[-0.03em] text-[#0E0E10] sm:text-[7.5rem]"
              >
                404
              </p>
              <h1 className="font-editorial mt-2 text-[2rem] leading-[1.08] tracking-[-0.015em] text-[#0E0E10] sm:text-[2.85rem]">
                Esta página se ha movido o ya no está disponible.
              </h1>
            </Reveal>

            <Reveal y={16} delay={140}>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                Puede que el enlace haya caducado o tenga una errata. Usa el buscador o vuelve al
                catálogo principal para encontrar lo que necesitas.
              </p>
            </Reveal>

            <Reveal y={16} delay={190}>
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                aria-label="Buscar productos en el catálogo de Domus-ES"
                className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full border border-[#D4D4D8] bg-[#FFFFFF] p-1.5 pl-4 shadow-2xs transition-all focus-within:border-[#0E0E10] focus-within:ring-2 focus-within:ring-[#0E0E10]/10"
              >
                <label htmlFor="not-found-search" className="sr-only">
                  Buscar productos en Domus-ES
                </label>
                <Search className="h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
                <input
                  id="not-found-search"
                  type="search"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="Buscar parrilla, cojín, calzado, cargador..."
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0E0E10] px-5 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:text-sm"
                >
                  <span>Buscar</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </form>
            </Reveal>

            <Reveal y={16} delay={240}>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    navigate('/');
                  }}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0E10] px-7 text-sm font-bold text-[#FFFFFF] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#18181B] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:w-auto"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Volver a la tienda</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/atencion-al-cliente')}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#D4D4D8] bg-[#FFFFFF] px-6 text-sm font-semibold text-[#0E0E10] transition-colors hover:border-[#0E0E10] hover:bg-[#F6F6F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:w-auto"
                >
                  <LifeBuoy className="h-4 w-4 shrink-0 text-[#52525B]" aria-hidden="true" />
                  <span>Atención al cliente</span>
                </button>
              </div>
            </Reveal>

            <Reveal y={16} delay={290}>
              <div className="mt-9 border-t border-[#E4E4E7] pt-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#71717A]">
                  Categorías y destacados
                </p>

                <nav
                  aria-label="Accesos rápidos a categorías y productos destacados"
                  className="mt-4 flex flex-wrap items-center justify-center gap-2"
                >
                  {QUICK_CATEGORIES.map((item) => (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="inline-flex min-h-10 items-center rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#0E0E10] transition-colors hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                    >
                      {item.label}
                    </button>
                  ))}

                  {FEATURED_PRODUCTS.map((item) => (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="inline-flex min-h-10 items-center gap-1 rounded-full border border-[#D4D4D8] bg-[#FFFFFF] px-4 py-1.5 text-xs font-bold text-[#0E0E10] transition-colors hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  ))}
                </nav>
              </div>
            </Reveal>
          </div>
        </Reveal>
      </section>
    </main>
  );
};
