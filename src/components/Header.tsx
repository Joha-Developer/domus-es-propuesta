import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  getDepartmentRoute,
  PRODUCTS,
} from '../data/catalog';
import { RoutePath, useRouter } from '../context/RouterContext';
import { useCart } from '../context/CartContext';
import { useLenis } from '../context/LenisContext';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { assetUrl, formatEUR } from '../utils/format';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const LEFT_COLUMN_DEPTS = DEPARTMENTS.slice(0, 5);
const RIGHT_COLUMN_DEPTS = DEPARTMENTS.slice(5, 10);

const FEATURED_PRODUCTS = (['brasa', 'amparo'] as const)
  .map((key) => PRODUCTS.find((product) => product.visualKey === key))
  .filter((product): product is NonNullable<typeof product> => Boolean(product));

export const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  const { route, isCatalog, activeCategory, navigate } = useRouter();
  const { totalItems, openDrawer } = useCart();
  const { scrollToId } = useLenis();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileMenuDialogRef = useNativeDialog(mobileMenuOpen, () => setMobileMenuOpen(false));

  const productCountByDept = useMemo(() => {
    const counts: Partial<Record<DepartmentId, number>> = {};
    for (const product of PRODUCTS) {
      counts[product.department] = (counts[product.department] ?? 0) + 1;
    }
    return counts;
  }, []);

  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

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
    }, 160);
  };

  useEffect(() => {
    return () => clearMegaMenuCloseTimeout();
  }, []);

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

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }, [route]);

  const handleRouteClick = (e: React.MouseEvent, target: RoutePath, anchor?: string) => {
    e.preventDefault();
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    if (anchor && route === target) {
      scrollToId(anchor);
      return;
    }
    navigate(target, anchor ? { anchor } : undefined);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setMobileSearchOpen(false);
    if (route !== '/catalogo') {
      navigate('/catalogo');
    }
  };

  const renderDeptRow = (dept: (typeof DEPARTMENTS)[number]) => {
    const isSelected = activeCategory?.id === dept.id;
    const count = productCountByDept[dept.id] ?? 0;
    const deptRoute = getDepartmentRoute(dept.id);

    return (
      <a
        key={dept.id}
        href={assetUrl(deptRoute)}
        onClick={(e) => handleRouteClick(e, deptRoute)}
        aria-current={isSelected ? 'page' : undefined}
        className={`group flex min-h-11 items-center justify-between gap-3 rounded-lg px-3.5 py-2 text-left transition-colors ${
          isSelected
            ? 'bg-[#EBF1F6] text-[#1B3B5A]'
            : 'text-[#1C1917] hover:bg-[#F1ECE4]'
        }`}
      >
        <div className="min-w-0 flex-1">
          <span className={`block truncate text-sm ${isSelected ? 'font-semibold' : 'font-medium'}`}>
            {dept.label}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`dm-price text-xs ${
              isSelected ? 'font-semibold text-[#1B3B5A]' : 'text-[#57534E]'
            }`}
          >
            {count}
          </span>
          <ArrowUpRight
            className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              isSelected ? 'text-[#1B3B5A]' : 'text-[#57534E] group-hover:text-[#1B3B5A]'
            }`}
            aria-hidden="true"
          />
        </div>
      </a>
    );
  };

  return (
    <>
      {megaMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMegaMenuOpen(false)}
          className="fixed inset-0 top-16 z-30 hidden bg-[#1C1917]/20 lg:block"
        />
      )}

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#E5DDD2] bg-[#FAF8F4]/95"
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Izquierda: Wordmark elegante Domus.es */}
          <a
            href={assetUrl('/')}
            onClick={(e) => {
              onSearchChange('');
              handleRouteClick(e, '/');
            }}
            className="dm-display inline-flex min-h-11 shrink-0 items-center text-2xl font-semibold tracking-[-0.02em] text-[#1C1917] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
          >
            Domus<span className="text-[#1B3B5A]">.es</span>
          </a>

          {/* Centro (desktop): ÚNICAMENTE 3 elementos (Categorías, Catálogo, Ayuda) */}
          <nav
            aria-label="Navegación principal de Domus-ES"
            className="hidden lg:flex lg:items-center lg:gap-7"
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
              className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-sm transition-colors ${
                megaMenuOpen
                  ? 'bg-[#F1ECE4] font-semibold text-[#1B3B5A]'
                  : activeCategory
                    ? 'font-semibold text-[#1B3B5A] hover:bg-[#F1ECE4]/70'
                    : 'font-medium text-[#1C1917] hover:bg-[#F1ECE4]/70 hover:text-[#1B3B5A]'
              }`}
            >
              <span>Categorías</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  megaMenuOpen ? 'rotate-180 text-[#1B3B5A]' : 'text-[#57534E]'
                }`}
                aria-hidden="true"
              />
            </button>

            <a
              href={assetUrl('/catalogo')}
              onClick={(e) => handleRouteClick(e, '/catalogo')}
              aria-current={isCatalog ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-sm underline-offset-4 transition-colors hover:text-[#1B3B5A] hover:underline ${
                isCatalog
                  ? 'font-semibold text-[#1B3B5A] underline'
                  : 'font-medium text-[#1C1917]'
              }`}
            >
              Catálogo
            </a>

            <a
              href={assetUrl('/atencion-al-cliente')}
              onClick={(e) => handleRouteClick(e, '/atencion-al-cliente')}
              aria-current={route === '/atencion-al-cliente' ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-sm underline-offset-4 transition-colors hover:text-[#1B3B5A] hover:underline ${
                route === '/atencion-al-cliente'
                  ? 'font-semibold text-[#1B3B5A] underline'
                  : 'font-medium text-[#1C1917]'
              }`}
            >
              Ayuda
            </a>
          </nav>

          {/* Derecha: lupa móvil, Cesta, hamburguesa móvil */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label={mobileSearchOpen ? 'Cerrar buscador' : 'Buscar productos'}
              aria-expanded={mobileSearchOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#1C1917] transition-colors hover:bg-[#F1ECE4] lg:hidden"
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
              aria-label={`Abrir cesta (${totalItems} productos)`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#1B3B5A] px-4 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Cesta</span>
              <span className="dm-price inline-flex min-w-5 items-center justify-center rounded-full bg-[#FAF8F4]/18 px-1.5 py-0.5 text-xs font-semibold text-[#FAF8F4]">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú y categorías"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#1C1917] transition-colors hover:bg-[#F1ECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Megamenú cálido desktop */}
        {megaMenuOpen && (
          <div
            id="desktop-megamenu"
            data-lenis-prevent
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleMegaMenuClose}
            className="absolute right-0 left-0 top-full z-50 hidden max-h-[82dvh] overflow-y-auto border-b border-[#E5DDD2] bg-[#FFFFFF] shadow-[0_20px_48px_-16px_rgba(28,25,23,0.12)] lg:block"
          >
            <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8">
              {/* Buscador inline suave */}
              <search className="mb-6">
                <form onSubmit={handleSearchSubmit}>
                  <label htmlFor="desktop-megamenu-search" className="sr-only">
                    Buscar producto en Domus-ES
                  </label>
                  <div className="flex items-center gap-2.5">
                    <div className="relative flex flex-1 items-center">
                      <Search
                        className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#57534E]"
                        aria-hidden="true"
                      />
                      <input
                        id="desktop-megamenu-search"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Buscar producto..."
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="search"
                        className="h-11 w-full rounded-lg border border-[#CFC4B4] bg-[#FAF8F4] pr-4 pl-10 text-sm text-[#1C1917] placeholder:text-[#57534E] transition-colors focus:border-[#1B3B5A] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>
                    {searchQuery.trim() !== '' && (
                      <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        className="inline-flex min-h-11 items-center rounded-lg border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#57534E] transition-colors hover:bg-[#F1ECE4] hover:text-[#1C1917]"
                      >
                        Limpiar
                      </button>
                    )}
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center rounded-lg bg-[#1B3B5A] px-5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
                    >
                      Ver en catálogo
                    </button>
                  </div>

                  {searchQuery.trim() !== '' && (
                    <div className="mt-3">
                      {liveSearchResults.length === 0 ? (
                        <p className="rounded-xl border border-[#E5DDD2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#57534E]">
                          Sin coincidencias directas para «{searchQuery}». Prueba con otro término o limpia el filtro.
                        </p>
                      ) : (
                        <div className="grid grid-cols-3 gap-3">
                          {liveSearchResults.map((product) => (
                            <a
                              key={product.id}
                              href={assetUrl(product.route)}
                              onClick={(e) => handleRouteClick(e, product.route)}
                              className="group flex min-h-11 items-center gap-3 rounded-xl border border-[#E5DDD2] bg-[#FAF8F4] p-2.5 text-left transition-colors hover:border-[#CFC4B4] hover:bg-[#F1ECE4]/60"
                            >
                              <img
                                src={assetUrl(product.image)}
                                alt={product.name}
                                className="aspect-square h-12 w-12 shrink-0 rounded-lg border border-[#E5DDD2] bg-[#FFFFFF] object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-[#1C1917] group-hover:text-[#1B3B5A]">
                                  {product.name}
                                </p>
                                <p className="dm-price mt-0.5 text-xs text-[#57534E]">
                                  {product.department} · {formatEUR(product.price)}
                                </p>
                              </div>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </form>
              </search>

              {/* 10 categorías en 2 columnas limpias + columna derecha con 2 destacados */}
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8">
                  <div className="flex items-center justify-between border-b border-[#E5DDD2] pb-2.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                      Categorías Domus-ES
                    </p>
                    <a
                      href={assetUrl('/catalogo')}
                      onClick={(e) => handleRouteClick(e, '/catalogo')}
                      aria-current={isCatalog ? 'page' : undefined}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B5A] underline-offset-4 hover:underline"
                    >
                      <span>Todo el catálogo</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1">
                    <div className="space-y-0.5">
                      {LEFT_COLUMN_DEPTS.map((dept) => renderDeptRow(dept))}
                    </div>
                    <div className="space-y-0.5">
                      {RIGHT_COLUMN_DEPTS.map((dept) => renderDeptRow(dept))}
                    </div>
                  </div>
                </div>

                <div className="col-span-4 border-l border-[#E5DDD2] pl-8">
                  <p className="border-b border-[#E5DDD2] pb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                    Destacados
                  </p>
                  <div className="mt-3 space-y-3">
                    {FEATURED_PRODUCTS.map((product) => (
                      <a
                        key={product.id}
                        href={assetUrl(product.route)}
                        onClick={(e) => handleRouteClick(e, product.route)}
                        className="group flex items-center gap-3.5 rounded-xl border border-[#E5DDD2] bg-[#FAF8F4] p-3 transition-colors hover:border-[#CFC4B4] hover:bg-[#F1ECE4]/60"
                      >
                        <img
                          src={assetUrl(product.image)}
                          alt={product.name}
                          className="aspect-square h-16 w-16 shrink-0 rounded-lg border border-[#E5DDD2] bg-[#FFFFFF] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#1C1917] group-hover:text-[#1B3B5A]">
                            {product.name}
                          </p>
                          <div className="dm-price mt-1 flex flex-wrap items-baseline gap-2">
                            <span className="text-sm font-semibold text-[#1C1917]">
                              {formatEUR(product.price)}
                            </span>
                            {product.compareAt > product.price && (
                              <span className="text-xs text-[#57534E] line-through">
                                {formatEUR(product.compareAt)}
                              </span>
                            )}
                            {product.discountPct > 0 && (
                              <span className="text-xs font-semibold text-[#C2572A]">
                                −{product.discountPct}%
                              </span>
                            )}
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Buscador inline móvil */}
        {mobileSearchOpen && (
          <div className="border-t border-[#E5DDD2] bg-[#FAF8F4] px-4 py-3 lg:hidden">
            <search>
              <form onSubmit={handleSearchSubmit}>
                <label htmlFor="mobile-inline-search" className="sr-only">
                  Buscar producto en Domus-ES
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex flex-1 items-center">
                    <Search
                      className="pointer-events-none absolute left-3 h-4 w-4 text-[#57534E]"
                      aria-hidden="true"
                    />
                    <input
                      id="mobile-inline-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Buscar producto..."
                      autoFocus
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="search"
                      className="h-11 w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] pr-3 pl-9 text-base text-[#1C1917] placeholder:text-[#57534E] focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-11 shrink-0 items-center rounded-lg bg-[#1B3B5A] px-4 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
                  >
                    Ir
                  </button>
                </div>
              </form>
            </search>

            {searchQuery.trim() !== '' && liveSearchResults.length > 0 && (
              <ul className="mt-2.5 divide-y divide-[#E5DDD2] overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFFFF]">
                {liveSearchResults.slice(0, 4).map((product) => (
                  <li key={product.id}>
                    <a
                      href={assetUrl(product.route)}
                      onClick={(e) => handleRouteClick(e, product.route)}
                      className="flex min-h-11 items-center gap-3 p-2.5 transition-colors hover:bg-[#F1ECE4]/60"
                    >
                      <img
                        src={assetUrl(product.image)}
                        alt={product.name}
                        className="aspect-square h-10 w-10 shrink-0 rounded-lg border border-[#E5DDD2] object-cover"
                      />
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#1C1917]">
                        {product.name}
                      </span>
                      <span className="dm-price shrink-0 text-xs font-semibold text-[#1C1917]">
                        {formatEUR(product.price)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </header>

      {/* Drawer móvil cálido */}
      <dialog
        ref={mobileMenuDialogRef}
        data-lenis-prevent
        aria-labelledby="mobile-drawer-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="my-0 mr-0 ml-auto h-[100dvh] max-h-[100dvh] w-[min(360px,90vw)] max-w-none rounded-none border-l border-[#E5DDD2] bg-[#FAF8F4] p-0 text-[#1C1917]"
      >
        <div className="flex h-full flex-col bg-[#FAF8F4]">
          <div className="flex shrink-0 items-center justify-between border-b border-[#E5DDD2] px-4 py-3">
            <h2
              id="mobile-drawer-title"
              className="dm-display text-xl font-semibold tracking-[-0.02em] text-[#1C1917]"
            >
              Domus<span className="text-[#1B3B5A]">.es</span>
            </h2>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Cerrar menú"
              autoFocus
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1C1917] transition-colors hover:bg-[#F1ECE4]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            data-lenis-prevent
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-5"
          >
            {/* Buscador al inicio */}
            <search className="mb-6">
              <form onSubmit={handleSearchSubmit}>
                <label
                  htmlFor="drawer-search-input"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]"
                >
                  Buscar productos
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex flex-1 items-center">
                    <Search
                      className="pointer-events-none absolute left-3 h-4 w-4 text-[#57534E]"
                      aria-hidden="true"
                    />
                    <input
                      id="drawer-search-input"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Buscar producto..."
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="search"
                      className="h-11 w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] pr-3 pl-9 text-base text-[#1C1917] placeholder:text-[#57534E] focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-11 shrink-0 items-center rounded-lg bg-[#1B3B5A] px-3.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
                  >
                    Ir
                  </button>
                </div>

                {searchQuery.trim() !== '' && liveSearchResults.length > 0 && (
                  <ul className="mt-2.5 divide-y divide-[#E5DDD2] overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFFFF]">
                    {liveSearchResults.slice(0, 4).map((product) => (
                      <li key={product.id}>
                        <a
                          href={assetUrl(product.route)}
                          onClick={(e) => handleRouteClick(e, product.route)}
                          className="flex min-h-11 items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F1ECE4]/60"
                        >
                          <span className="min-w-0 flex-1 truncate">{product.name}</span>
                          <span className="dm-price shrink-0 font-semibold">
                            {formatEUR(product.price)}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </form>
            </search>

            {/* Navegación principal móvil: ÚNICAMENTE 3 elementos (Categorías, Catálogo, Ayuda) */}
            <nav aria-label="Navegación principal móvil">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                Menú principal
              </p>
              <div className="divide-y divide-[#E5DDD2] overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFFFF]">
                <details className="dm-accordion">
                  <summary
                    className={`flex min-h-11 items-center justify-between px-3.5 text-sm font-medium transition-colors hover:bg-[#F1ECE4]/60 ${
                      activeCategory ? 'bg-[#EBF1F6] font-semibold text-[#1B3B5A]' : 'text-[#1C1917]'
                    }`}
                  >
                    <span>Categorías</span>
                  </summary>
                  <ul className="divide-y divide-[#E5DDD2] border-t border-[#E5DDD2] bg-[#FAF8F4]/70">
                    {DEPARTMENTS.map((dept) => {
                      const isSelected = activeCategory?.id === dept.id;
                      const deptRoute = getDepartmentRoute(dept.id);
                      const count = productCountByDept[dept.id] ?? 0;
                      return (
                        <li key={dept.id}>
                          <a
                            href={assetUrl(deptRoute)}
                            onClick={(e) => handleRouteClick(e, deptRoute)}
                            aria-current={isSelected ? 'page' : undefined}
                            className={`flex min-h-11 items-center justify-between px-4 text-sm transition-colors ${
                              isSelected
                                ? 'bg-[#EBF1F6] font-semibold text-[#1B3B5A]'
                                : 'font-medium text-[#1C1917] hover:bg-[#F1ECE4]/60'
                            }`}
                          >
                            <span className="truncate">{dept.label}</span>
                            <span className="dm-price text-xs text-[#57534E]">{count}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </details>

                <a
                  href={assetUrl('/catalogo')}
                  onClick={(e) => handleRouteClick(e, '/catalogo')}
                  aria-current={isCatalog ? 'page' : undefined}
                  className={`flex min-h-11 items-center justify-between px-3.5 text-sm transition-colors ${
                    isCatalog
                      ? 'bg-[#EBF1F6] font-semibold text-[#1B3B5A]'
                      : 'font-medium text-[#1C1917] hover:bg-[#F1ECE4]/60'
                  }`}
                >
                  <span>Catálogo</span>
                  <span className="dm-price text-xs text-[#57534E]">{PRODUCTS.length}</span>
                </a>

                <a
                  href={assetUrl('/atencion-al-cliente')}
                  onClick={(e) => handleRouteClick(e, '/atencion-al-cliente')}
                  aria-current={route === '/atencion-al-cliente' ? 'page' : undefined}
                  className={`flex min-h-11 items-center justify-between px-3.5 text-sm transition-colors ${
                    route === '/atencion-al-cliente'
                      ? 'bg-[#EBF1F6] font-semibold text-[#1B3B5A]'
                      : 'font-medium text-[#1C1917] hover:bg-[#F1ECE4]/60'
                  }`}
                >
                  <span>Ayuda</span>
                  <ArrowUpRight className="h-4 w-4 text-[#57534E]" aria-hidden="true" />
                </a>
              </div>
            </nav>

            {/* Enlaces secundarios de información */}
            <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]">
              Información y envíos
            </p>
            <ul className="divide-y divide-[#E5DDD2] overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFFFF]">
              {[
                { label: 'Envíos y entregas', route: '/envios-y-entregas' as RoutePath },
                {
                  label: 'Devoluciones (30 días)',
                  route: '/devoluciones-y-reembolsos' as RoutePath,
                },
                { label: 'Garantías', route: '/garantias' as RoutePath },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={assetUrl(link.route)}
                    onClick={(e) => handleRouteClick(e, link.route)}
                    className="flex min-h-11 items-center justify-between px-3.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F1ECE4]/60"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#57534E]" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faqs"
                  onClick={(e) => handleRouteClick(e, '/', 'faqs')}
                  className="flex min-h-11 items-center justify-between px-3.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F1ECE4]/60"
                >
                  <span>Preguntas frecuentes</span>
                  <ArrowUpRight className="h-4 w-4 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
};
