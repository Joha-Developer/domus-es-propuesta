import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Menu,
  Search,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { DEPARTMENTS, DepartmentId, getDepartmentRoute } from '../data/catalog';
import { useRouter } from '../context/RouterContext';
import { useCart } from '../context/CartContext';
import { useLenis } from '../context/LenisContext';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { assetUrl } from '../utils/format';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const QUICK_NAV_DEPTS: DepartmentId[] = ['Hogar', 'Salud', 'Tecnología'];

const MEGAMENU_GROUPS: {
  title: string;
  items: DepartmentId[];
}[] = [
  {
    title: 'Casa y Exterior',
    items: ['Hogar', 'Semillas'],
  },
  {
    title: 'Bienestar y Estilo',
    items: ['Salud', 'Para ella', 'Cuidado Personal', 'Calzado Ortopédico'],
  },
  {
    title: 'Uso Diario y Familia',
    items: ['Tecnología', 'Para tu vehículo', 'Para tu mascota', 'Juguetes'],
  },
];

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
}) => {
  const { route, activeLanding, activeCategory, navigate } = useRouter();
  const { totalItems, openDrawer } = useCart();
  const { scrollToId } = useLenis();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileMenuDialogRef = useNativeDialog(mobileMenuOpen, () => setMobileMenuOpen(false));

  const clearMegaMenuCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMegaMenu = () => {
    clearMegaMenuCloseTimeout();
    setMegaMenuOpen(true);
  };

  const scheduleMegaMenuClose = () => {
    clearMegaMenuCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
      closeTimeoutRef.current = null;
    }, 150);
  };

  useEffect(() => {
    return () => clearMegaMenuCloseTimeout();
  }, []);

  // Close desktop megamenu on Escape or outside click
  useEffect(() => {
    if (!megaMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [megaMenuOpen]);

  // Close megamenu on route change
  useEffect(() => {
    setMegaMenuOpen(false);
  }, [route]);

  const handleDepartmentClick = (dept: DepartmentId) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    navigate(getDepartmentRoute(dept));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    if (route !== '/') {
      navigate('/', { anchor: 'catalogo' });
    } else {
      scrollToId('catalogo');
    }
  };

  const handleFaqClick = () => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    if (route === '/' || (activeLanding && document.getElementById('faqs'))) {
      scrollToId('faqs');
    } else {
      navigate('/', { anchor: 'faqs' });
    }
  };

  const isLanding = Boolean(activeLanding);

  return (
    <>
      {megaMenuOpen && !isLanding && (
        <div
          aria-hidden="true"
          onClick={() => setMegaMenuOpen(false)}
          className="fixed inset-0 z-30 hidden bg-black/15 lg:block"
        />
      )}

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-black/[0.08] bg-white/80 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_-1px_0_rgba(255,255,255,0.6),0_4px_24px_rgba(0,0,0,0.04)]"
      >
      {/* Top Announcement Bar */}
      <div className="bg-[#0E0E10] px-3 py-2 text-center text-[11px] font-medium tracking-wide text-[#FFFFFF] sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <Truck className="hidden h-3.5 w-3.5 shrink-0 text-[#A1A1AA] sm:inline-block" aria-hidden="true" />
          <p className="leading-snug">
            Envío gratis 48–72 h en España · Paga <strong>contra reembolso</strong>, con <strong>Bizum</strong> o <strong>Tarjeta</strong> · 30 días de prueba
          </p>
        </div>
      </div>

      {/* Main Nav */}
      {!isLanding ? (
        <div className="relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-2 lg:gap-4">
            {/* Mobile Hamburger (44x44px) + Brand */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Abrir menú y categorías"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#0E0E10] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setMegaMenuOpen(false);
                  navigate('/');
                }}
                className="inline-flex shrink-0 items-center text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
              >
                <span className="whitespace-nowrap text-lg font-extrabold tracking-tight text-[#0E0E10] sm:text-xl">
                  DOMUS<span className="font-semibold text-[#52525B]">-ES</span>
                </span>
              </button>
            </div>

            {/* Desktop Single-Row Nav: Categorías (Megamenu) + Quick Links */}
            <nav
              aria-label="Navegación principal de Domus-ES"
              className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7"
            >
              <button
                type="button"
                onClick={() => {
                  clearMegaMenuCloseTimeout();
                  setMegaMenuOpen((open) => !open);
                }}
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleMegaMenuClose}
                aria-expanded={megaMenuOpen}
                aria-controls="desktop-megamenu"
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b py-1 text-[13px] tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] ${
                  megaMenuOpen
                    ? 'border-[#0E0E10] font-semibold text-[#0E0E10]'
                    : 'border-transparent font-medium text-[#52525B] hover:border-[#0E0E10] hover:text-[#0E0E10]'
                }`}
              >
                <span>Categorías</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {QUICK_NAV_DEPTS.map((deptId) => {
                const isActive = activeCategory?.id === deptId;
                return (
                  <button
                    key={deptId}
                    type="button"
                    onClick={() => handleDepartmentClick(deptId)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`shrink-0 whitespace-nowrap border-b py-1 text-[13px] tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] ${
                      isActive
                        ? 'border-[#0E0E10] font-semibold text-[#0E0E10]'
                        : 'border-transparent font-medium text-[#52525B] hover:border-[#0E0E10] hover:text-[#0E0E10]'
                    }`}
                  >
                    {deptId}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleFaqClick}
                className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-[13px] font-medium tracking-wide text-[#52525B] transition-colors hover:border-[#0E0E10] hover:text-[#0E0E10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
              >
                ¿Tienes alguna duda?
              </button>
            </nav>

            {/* Right: Search + Cart (Single Row) */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
              <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
                <label htmlFor="desktop-catalog-search" className="sr-only">
                  Buscar en el catálogo de Domus-ES
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                  aria-hidden="true"
                />
                <input
                  id="desktop-catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Buscar producto..."
                  className="h-10 w-40 rounded-md border border-[#D4D4D8] bg-white/80 pr-3 pl-9 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:border-[#0E0E10] focus:outline-none xl:w-52"
                />
              </form>

              <button
                type="button"
                onClick={() => setMobileSearchOpen((v) => !v)}
                aria-label={mobileSearchOpen ? 'Cerrar buscador' : 'Buscar productos'}
                aria-expanded={mobileSearchOpen}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#0E0E10] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] md:hidden"
              >
                {mobileSearchOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Search className="h-5 w-5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Abrir carrito (${totalItems} productos)`}
                className="relative inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#D4D4D8] bg-white/80 px-3.5 text-sm font-semibold text-[#0E0E10] transition-colors hover:border-[#0E0E10] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
              >
                <ShoppingBag className="h-4 w-4 text-[#0E0E10]" aria-hidden="true" />
                <span className="hidden sm:inline">Carrito</span>
                <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0E0E10] px-1.5 text-[11px] font-bold text-[#FFFFFF]">
                  {totalItems}
                </span>
              </button>
            </div>
          </div>

          {/* Desktop Apple Glassmorphism Megamenu */}
          {megaMenuOpen && (
            <div
              id="desktop-megamenu"
              data-lenis-prevent
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleMegaMenuClose}
              className="absolute right-3 left-3 top-[calc(100%+8px)] z-50 hidden max-h-[78dvh] overflow-y-auto rounded-3xl border border-black/[0.10] bg-white/[0.97] p-6 shadow-[0_24px_64px_rgba(14,14,16,0.16)] backdrop-blur-2xl backdrop-saturate-150 lg:block sm:right-6 sm:left-6 lg:right-8 lg:left-8"
            >
              <div className="grid grid-cols-12 gap-6">
                {/* Left 8 cols: 10 Original Categories grouped cleanly */}
                <div className="col-span-8 grid grid-cols-3 gap-6 border-r border-black/[0.08] pr-6">
                  {MEGAMENU_GROUPS.map((group) => (
                    <div key={group.title}>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                        {group.title}
                      </p>
                      <ul className="mt-3 space-y-1">
                        {group.items.map((deptId) => {
                          const meta = DEPARTMENTS.find((d) => d.id === deptId);
                          const isSelected = activeCategory?.id === deptId;
                          return (
                            <li key={deptId}>
                              <button
                                type="button"
                                onClick={() => handleDepartmentClick(deptId)}
                                className={`group flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${
                                  isSelected
                                    ? 'bg-[#0E0E10] text-[#FFFFFF]'
                                    : 'text-[#0E0E10] hover:bg-black/[0.05]'
                                }`}
                              >
                                <div className="min-w-0">
                                  <p className="text-sm font-bold">{deptId}</p>
                                  {meta && (
                                    <p
                                      className={`truncate text-[11px] ${
                                        isSelected ? 'text-[#D4D4D8]' : 'text-[#71717A]'
                                      }`}
                                    >
                                      {meta.tagline}
                                    </p>
                                  )}
                                </div>
                                <ChevronRight
                                  className={`h-4 w-4 shrink-0 ${
                                    isSelected ? 'text-[#FFFFFF]' : 'text-[#71717A]'
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Right 4 cols: Featured Landings (Brasa & BabyNap) */}
                <div className="col-span-4 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                      Productos destacados con envío gratis
                    </p>
                    <div className="mt-3 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMegaMenuOpen(false);
                          navigate('/brasa');
                        }}
                        className="group flex w-full items-center gap-3 rounded-2xl border border-black/[0.08] bg-white/80 p-2.5 text-left transition-all hover:border-[#C84B28]/40 hover:bg-white"
                      >
                        <img
                          src={assetUrl('/images/original/brasa/brasa-1.webp')}
                          alt="Barbacoa Brasa sin humo"
                          className="aspect-square h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-full bg-[#FDF1ED] px-2 py-0.5 text-[10px] font-bold text-[#C84B28]">
                            Hogar · 39,99 €
                          </span>
                          <p className="mt-0.5 truncate text-sm font-bold text-[#0E0E10]">
                            Brasa — Barbacoa Antihumo
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#0E0E10]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setMegaMenuOpen(false);
                          navigate('/babynap');
                        }}
                        className="group flex w-full items-center gap-3 rounded-2xl border border-black/[0.08] bg-white/80 p-2.5 text-left transition-all hover:border-[#3F7D6B]/40 hover:bg-white"
                      >
                        <img
                          src={assetUrl('/images/original/babynap/babynap-1.jpg')}
                          alt="Cojín ergonómico BabyNap para bebés"
                          className="aspect-square h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-full bg-[#ECF5F2] px-2 py-0.5 text-[10px] font-bold text-[#3F7D6B]">
                            Salud · 36,99 €
                          </span>
                          <p className="mt-0.5 truncate text-sm font-bold text-[#0E0E10]">
                            BabyNap — Cojín para Bebés
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#0E0E10]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMegaMenuOpen(false);
                      if (route !== '/') {
                        navigate('/', { anchor: 'catalogo' });
                      } else {
                        scrollToId('catalogo');
                      }
                    }}
                    className="inline-flex min-h-10 w-full items-center justify-center rounded-xl bg-[#0E0E10] px-4 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#18181B]"
                  >
                    Ver todo el catálogo
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Expandable Search Row */}
          {mobileSearchOpen && (
            <form onSubmit={handleSearchSubmit} className="border-t border-black/[0.08] py-2.5 md:hidden">
              <label htmlFor="mobile-inline-search" className="sr-only">
                Buscar producto en Domus-ES
              </label>
              <div className="relative flex items-center gap-2">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                    aria-hidden="true"
                  />
                  <input
                    id="mobile-inline-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Buscar Brasa, BabyNap, compresor..."
                    autoFocus
                    className="h-11 w-full rounded-full border border-[#D4D4D8] bg-[#FFFFFF] pr-4 pl-10 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:border-[#0E0E10] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 shrink-0 rounded-full bg-[#0E0E10] px-4 text-xs font-semibold text-[#FFFFFF]"
                >
                  Ir
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        /* Distraction-Free Landing Header (/brasa or /babynap) */
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-[#52525B] transition-colors hover:bg-black/5 hover:text-[#0E0E10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">Volver a Domus-ES</span>
              </button>

              <span className="hidden h-4 w-px bg-[#D4D4D8] sm:inline-block" aria-hidden="true" />

              <button
                type="button"
                onClick={() => navigate('/')}
                className="hidden shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-[#0E0E10] sm:inline-flex"
              >
                DOMUS<span className="font-semibold text-[#52525B]">-ES</span>
              </button>
            </div>

            <div className="hidden items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#15803D] lg:inline-flex">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Stock en España · Entrega 48–72 h</span>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handleFaqClick}
                className="hidden min-h-11 items-center whitespace-nowrap rounded-full px-3 text-sm font-medium text-[#52525B] transition-colors hover:bg-black/5 hover:text-[#0E0E10] sm:inline-flex"
              >
                Dudas frecuentes
              </button>

              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Abrir carrito (${totalItems} productos)`}
                className="relative inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#D4D4D8] bg-white/80 px-3.5 text-sm font-semibold text-[#0E0E10] transition-colors hover:border-[#0E0E10] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
              >
                <ShoppingBag className="h-4 w-4 text-[#0E0E10]" aria-hidden="true" />
                <span className="hidden sm:inline">Carrito</span>
                <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0E0E10] px-1.5 text-[11px] font-bold text-[#FFFFFF]">
                  {totalItems}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Modal (<dialog>) */}
      <dialog
        ref={mobileMenuDialogRef}
        aria-labelledby="mobile-drawer-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-0 h-full max-h-none w-[min(340px,88vw)] max-w-none border-r border-[#E4E4E7] bg-[#FFFFFF] p-0 text-[#0E0E10] shadow-2xl"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-[#E4E4E7] px-4 py-3.5">
            <h2 id="mobile-drawer-title" className="text-base font-extrabold tracking-tight">
              DOMUS<span className="font-semibold text-[#52525B]">-ES</span> · Categorías
            </h2>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Cerrar menú"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F6F6F7] hover:text-[#0E0E10]"
              autoFocus
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div data-lenis-prevent className="flex-1 overflow-y-auto px-4 py-4">
            <form onSubmit={handleSearchSubmit} className="mb-5">
              <label
                htmlFor="drawer-search-input"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#71717A]"
              >
                Buscar producto
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                  aria-hidden="true"
                />
                <input
                  id="drawer-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Ej. Brasa, BabyNap, lámpara..."
                  className="h-11 w-full rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:border-[#0E0E10] focus:outline-none"
                />
              </div>
            </form>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              Las 10 categorías de Domus-ES
            </p>
            <ul className="space-y-1">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (route !== '/') {
                      navigate('/', { anchor: 'catalogo' });
                    } else {
                      scrollToId('catalogo');
                    }
                  }}
                  className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-semibold transition-colors ${
                    route === '/'
                      ? 'bg-[#0E0E10] text-[#FFFFFF]'
                      : 'text-[#0E0E10] hover:bg-[#F6F6F7]'
                  }`}
                >
                  <span>Todos los productos</span>
                  <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                </button>
              </li>
              {DEPARTMENTS.map((dept) => {
                const isSelected = activeCategory?.id === dept.id;
                return (
                  <li key={dept.id}>
                    <button
                      type="button"
                      onClick={() => handleDepartmentClick(dept.id)}
                      aria-current={isSelected ? 'page' : undefined}
                      className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-medium transition-colors ${
                        isSelected
                          ? 'bg-[#0E0E10] font-semibold text-[#FFFFFF]'
                          : 'text-[#0E0E10] hover:bg-[#F6F6F7]'
                      }`}
                    >
                      <span>{dept.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={handleFaqClick}
              className="mt-4 flex min-h-11 w-full items-center gap-2 rounded-xl border border-[#E4E4E7] bg-[#F6F6F7] px-3 text-left text-sm font-semibold text-[#0E0E10] hover:bg-[#E4E4E7]/60"
            >
              <HelpCircle className="h-4 w-4 text-[#52525B]" aria-hidden="true" />
              <span>¿Tienes alguna duda?</span>
            </button>

            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                Landings de producto
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/brasa');
                }}
                className="flex min-h-11 w-full items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F6F6F7] px-3.5 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#E4E4E7]/60"
              >
                <span className="flex items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#C84B28]" aria-hidden="true" />
                  <span>Brasa — Barbacoa Antihumo</span>
                </span>
                <span className="tabular-nums text-[#52525B]">39,99 €</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/babynap');
                }}
                className="flex min-h-11 w-full items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F6F6F7] px-3.5 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#E4E4E7]/60"
              >
                <span className="flex items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#3F7D6B]" aria-hidden="true" />
                  <span>BabyNap — Cojín para Bebés</span>
                </span>
                <span className="tabular-nums text-[#52525B]">36,99 €</span>
              </button>
            </div>
          </div>
        </div>
      </dialog>
      </header>
    </>
  );
};
