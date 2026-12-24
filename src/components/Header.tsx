import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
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

export const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  const { route, activeCategory, navigate } = useRouter();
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
    if (route !== '/') {
      navigate('/', { anchor: 'catalogo' });
    } else {
      scrollToId('catalogo');
    }
  };

  const renderDeptRow = (dept: (typeof DEPARTMENTS)[number], idx: number) => {
    const isSelected = activeCategory?.id === dept.id;
    const count = productCountByDept[dept.id] ?? 0;
    const num = String(idx + 1).padStart(2, '0');
    const deptRoute = getDepartmentRoute(dept.id);

    return (
      <a
        key={dept.id}
        href={assetUrl(deptRoute)}
        onClick={(e) => handleRouteClick(e, deptRoute)}
        aria-current={isSelected ? 'page' : undefined}
        className={`group flex min-h-11 items-center justify-between gap-4 border-b border-[#D4D4CE] px-4 py-3 text-left transition-colors ${
          isSelected
            ? 'bg-[#0C0C0C] text-[#FAFAFA]'
            : 'bg-[#FAFAFA] text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-[#FAFAFA]'
        }`}
      >
        <div className="flex min-w-0 items-baseline gap-3">
          <span
            className={`dm-mono shrink-0 text-xs ${
              isSelected
                ? 'text-[#A3A39E]'
                : 'text-[#52524E] group-hover:text-[#A3A39E]'
            }`}
          >
            {num}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{dept.label}</p>
            <p
              className={`truncate text-xs ${
                isSelected
                  ? 'text-[#A3A39E]'
                  : 'text-[#52524E] group-hover:text-[#A3A39E]'
              }`}
            >
              {dept.tagline}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <span
            className={`dm-mono text-xs ${
              isSelected
                ? 'text-[#A3A39E]'
                : 'text-[#52524E] group-hover:text-[#A3A39E]'
            }`}
          >
            [{String(count).padStart(2, '0')}]
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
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
          className="fixed inset-0 top-16 z-30 hidden bg-[#0C0C0C]/20 lg:block"
        />
      )}

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#0C0C0C] bg-[#FAFAFA]"
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Izquierda: Hamburguesa móvil + Wordmark DOMUS */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú y categorías"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-none text-[#0C0C0C] transition-colors hover:bg-[#F2F2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <a
              href={assetUrl('/')}
              onClick={(e) => {
                onSearchChange('');
                handleRouteClick(e, '/');
              }}
              className="dm-display inline-flex min-h-11 items-center text-xl font-bold uppercase tracking-[0.06em] text-[#0C0C0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C]"
            >
              DOMUS
            </a>
          </div>

          {/* Centro (desktop): 4 accesos tipográficos planos + botón Índice [10] */}
          <nav
            aria-label="Navegación principal de Domus-ES"
            className="hidden lg:flex lg:items-center lg:gap-7"
          >
            <a
              href="#catalogo"
              onClick={(e) => handleRouteClick(e, '/', 'catalogo')}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-[13px] font-medium tracking-[0.04em] text-[#0C0C0C] underline-offset-4 hover:underline"
            >
              Catálogo
            </a>

            <a
              href={assetUrl('/categoria/hogar')}
              onClick={(e) => handleRouteClick(e, '/categoria/hogar')}
              aria-current={activeCategory?.slug === 'hogar' ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-[13px] tracking-[0.04em] text-[#0C0C0C] underline-offset-4 hover:underline ${
                activeCategory?.slug === 'hogar' ? 'font-bold underline' : 'font-medium'
              }`}
            >
              Hogar
            </a>

            <a
              href={assetUrl('/categoria/salud')}
              onClick={(e) => handleRouteClick(e, '/categoria/salud')}
              aria-current={activeCategory?.slug === 'salud' ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-[13px] tracking-[0.04em] text-[#0C0C0C] underline-offset-4 hover:underline ${
                activeCategory?.slug === 'salud' ? 'font-bold underline' : 'font-medium'
              }`}
            >
              Salud
            </a>

            <a
              href={assetUrl('/atencion-al-cliente')}
              onClick={(e) => handleRouteClick(e, '/atencion-al-cliente')}
              aria-current={route === '/atencion-al-cliente' ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-[13px] tracking-[0.04em] text-[#0C0C0C] underline-offset-4 hover:underline ${
                route === '/atencion-al-cliente' ? 'font-bold underline' : 'font-medium'
              }`}
            >
              Ayuda
            </a>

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
              className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                megaMenuOpen
                  ? 'bg-[#0C0C0C] text-[#FAFAFA]'
                  : 'text-[#0C0C0C] hover:bg-[#F2F2F0]'
              }`}
            >
              <span>Índice</span>
              <span className="dm-mono text-xs">[10]</span>
            </button>
          </nav>

          {/* Derecha: lupa móvil + Cesta [N] */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label={mobileSearchOpen ? 'Cerrar buscador' : 'Buscar productos'}
              aria-expanded={mobileSearchOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-none text-[#0C0C0C] transition-colors hover:bg-[#F2F2F0] lg:hidden"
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
              className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-3.5 text-[13px] font-semibold tracking-[0.04em] text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
            >
              <span>Cesta</span>
              <span className="dm-mono text-xs">[{totalItems}]</span>
            </button>
          </div>
        </div>

        {/* Mega-Índice Arquitectónico Desktop a ancho completo */}
        {megaMenuOpen && (
          <div
            id="desktop-megamenu"
            data-lenis-prevent
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleMegaMenuClose}
            className="absolute right-0 left-0 top-full z-50 hidden max-h-[82dvh] overflow-y-auto border-b border-[#0C0C0C] bg-[#FAFAFA] lg:block"
          >
            <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
              {/* Buscador instantáneo inline */}
              <form onSubmit={handleSearchSubmit} className="mb-6">
                <label htmlFor="desktop-megamenu-search" className="sr-only">
                  Buscar en los 18 productos de Domus-ES
                </label>
                <div className="flex items-stretch border border-[#0C0C0C] bg-[#FAFAFA]">
                  <div className="relative flex flex-1 items-center">
                    <Search
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#52524E]"
                      aria-hidden="true"
                    />
                    <input
                      id="desktop-megamenu-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Buscar en el catálogo (ej. Brasa, Amparo, BabyNap, lámpara...)"
                      className="h-11 w-full rounded-none bg-transparent pr-4 pl-10 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none"
                    />
                  </div>
                  {searchQuery.trim() !== '' && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      className="dm-mono inline-flex min-h-11 items-center border-l border-[#D4D4CE] px-4 text-xs uppercase text-[#52524E] hover:bg-[#F2F2F0] hover:text-[#0C0C0C]"
                    >
                      Limpiar
                    </button>
                  )}
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center border-l border-[#0C0C0C] bg-[#0C0C0C] px-5 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] hover:bg-[#262624]"
                  >
                    Ver en catálogo
                  </button>
                </div>

                {/* Resultados en vivo de los 18 productos */}
                {searchQuery.trim() !== '' && (
                  <div className="mt-3">
                    {liveSearchResults.length === 0 ? (
                      <p className="border border-[#D4D4CE] bg-[#F2F2F0] px-4 py-3 text-xs text-[#52524E]">
                        Sin coincidencias directas para «{searchQuery}». Prueba con otro término o limpia el filtro.
                      </p>
                    ) : (
                      <div className="grid grid-cols-3 border-t border-l border-[#D4D4CE]">
                        {liveSearchResults.map((product) => (
                          <a
                            key={product.id}
                            href={assetUrl(product.route)}
                            onClick={(e) => handleRouteClick(e, product.route)}
                            className="flex min-h-11 items-center gap-3 border-r border-b border-[#D4D4CE] bg-[#FAFAFA] p-3 text-left transition-colors hover:bg-[#F2F2F0]"
                          >
                            <img
                              src={assetUrl(product.image)}
                              alt={product.name}
                              className="aspect-square h-12 w-12 shrink-0 border border-[#D4D4CE] bg-[#F2F2F0] object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-semibold text-[#0C0C0C]">
                                {product.name}
                              </p>
                              <p className="dm-mono mt-0.5 text-[11px] text-[#52524E]">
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

              {/* Tabla 2 columnas (5 + 5) separadas por filetes 1px */}
              <div className="flex items-center justify-between border-b border-[#0C0C0C] pb-2">
                <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                  Índice de archivo · 10 categorías Domus-ES
                </p>
                <a
                  href="#catalogo"
                  onClick={(e) => handleRouteClick(e, '/', 'catalogo')}
                  className="dm-mono text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C] underline-offset-4 hover:underline"
                >
                  Ver 18 piezas ↗
                </a>
              </div>

              <div className="grid grid-cols-2 border-l border-[#D4D4CE]">
                <div className="border-r border-[#0C0C0C]">
                  {LEFT_COLUMN_DEPTS.map((dept, i) => renderDeptRow(dept, i))}
                </div>
                <div className="border-r border-[#D4D4CE]">
                  {RIGHT_COLUMN_DEPTS.map((dept, i) => renderDeptRow(dept, i + 5))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Buscador inline móvil */}
        {mobileSearchOpen && (
          <div className="border-t border-[#0C0C0C] bg-[#FAFAFA] px-4 py-3 lg:hidden">
            <form onSubmit={handleSearchSubmit}>
              <label htmlFor="mobile-inline-search" className="sr-only">
                Buscar producto en Domus-ES
              </label>
              <div className="flex items-stretch border border-[#0C0C0C] bg-[#FAFAFA]">
                <div className="relative flex flex-1 items-center">
                  <Search
                    className="pointer-events-none absolute left-3 h-4 w-4 text-[#52524E]"
                    aria-hidden="true"
                  />
                  <input
                    id="mobile-inline-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Buscar producto..."
                    autoFocus
                    className="h-11 w-full rounded-none bg-transparent pr-3 pl-9 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-11 shrink-0 items-center border-l border-[#0C0C0C] bg-[#0C0C0C] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA]"
                >
                  Ir
                </button>
              </div>
            </form>

            {searchQuery.trim() !== '' && liveSearchResults.length > 0 && (
              <ul className="mt-2 border-t border-l border-[#D4D4CE]">
                {liveSearchResults.slice(0, 4).map((product) => (
                  <li key={product.id}>
                    <a
                      href={assetUrl(product.route)}
                      onClick={(e) => handleRouteClick(e, product.route)}
                      className="flex min-h-11 items-center gap-3 border-r border-b border-[#D4D4CE] bg-[#FAFAFA] p-2.5"
                    >
                      <img
                        src={assetUrl(product.image)}
                        alt={product.name}
                        className="aspect-square h-10 w-10 shrink-0 border border-[#D4D4CE] object-cover"
                      />
                      <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[#0C0C0C]">
                        {product.name}
                      </span>
                      <span className="dm-mono shrink-0 text-xs text-[#0C0C0C]">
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

      {/* Drawer móvil arquitectónico */}
      <dialog
        ref={mobileMenuDialogRef}
        data-lenis-prevent
        aria-labelledby="mobile-drawer-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-0 h-full max-h-none w-[min(360px,90vw)] max-w-none rounded-none border-r border-[#0C0C0C] bg-[#FAFAFA] p-0 text-[#0C0C0C]"
      >
        <div className="flex h-full flex-col bg-[#FAFAFA]">
          <div className="flex shrink-0 items-center justify-between border-b border-[#0C0C0C] px-4 py-3">
            <h2
              id="mobile-drawer-title"
              className="dm-display text-lg font-bold uppercase tracking-[0.06em]"
            >
              DOMUS <span className="dm-mono text-xs font-normal text-[#52524E]">[10]</span>
            </h2>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Cerrar menú"
              autoFocus
              className="inline-flex h-11 w-11 items-center justify-center rounded-none text-[#0C0C0C] hover:bg-[#F2F2F0]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            data-lenis-prevent
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-4"
          >
            {/* Buscador al inicio */}
            <form onSubmit={handleSearchSubmit} className="mb-5">
              <label
                htmlFor="drawer-search-input"
                className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-[#52524E]"
              >
                Buscar productos
              </label>
              <div className="flex items-stretch border border-[#0C0C0C] bg-[#FAFAFA]">
                <div className="relative flex flex-1 items-center">
                  <Search
                    className="pointer-events-none absolute left-3 h-4 w-4 text-[#52524E]"
                    aria-hidden="true"
                  />
                  <input
                    id="drawer-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Ej. Brasa, BabyNap, Amparo..."
                    className="h-11 w-full rounded-none bg-transparent pr-3 pl-9 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-11 shrink-0 items-center border-l border-[#0C0C0C] bg-[#0C0C0C] px-3.5 text-xs font-semibold uppercase text-[#FAFAFA]"
                >
                  Ir
                </button>
              </div>

              {searchQuery.trim() !== '' && liveSearchResults.length > 0 && (
                <ul className="mt-2 border-t border-l border-[#D4D4CE]">
                  {liveSearchResults.slice(0, 4).map((product) => (
                    <li key={product.id}>
                      <a
                        href={assetUrl(product.route)}
                        onClick={(e) => handleRouteClick(e, product.route)}
                        className="flex min-h-11 items-center gap-2.5 border-r border-b border-[#D4D4CE] bg-[#F2F2F0] px-3 py-2 text-xs font-medium text-[#0C0C0C]"
                      >
                        <span className="min-w-0 flex-1 truncate">{product.name}</span>
                        <span className="dm-mono shrink-0">{formatEUR(product.price)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </form>

            {/* Las 10 categorías con filetes 1px */}
            <p className="dm-mono mb-2 text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
              Categorías
            </p>
            <ul className="border-t border-[#D4D4CE]">
              <li>
                <a
                  href="#catalogo"
                  onClick={(e) => handleRouteClick(e, '/', 'catalogo')}
                  className={`flex min-h-11 items-center justify-between border-b border-[#D4D4CE] px-2 text-sm font-semibold ${
                    route === '/'
                      ? 'bg-[#0C0C0C] text-[#FAFAFA]'
                      : 'text-[#0C0C0C] hover:bg-[#F2F2F0]'
                  }`}
                >
                  <span>Todo el catálogo</span>
                  <span className="dm-mono text-xs">[18]</span>
                </a>
              </li>
              {DEPARTMENTS.map((dept, idx) => {
                const isSelected = activeCategory?.id === dept.id;
                const deptRoute = getDepartmentRoute(dept.id);
                const count = productCountByDept[dept.id] ?? 0;
                return (
                  <li key={dept.id}>
                    <a
                      href={assetUrl(deptRoute)}
                      onClick={(e) => handleRouteClick(e, deptRoute)}
                      aria-current={isSelected ? 'page' : undefined}
                      className={`flex min-h-11 items-center justify-between border-b border-[#D4D4CE] px-2 text-sm ${
                        isSelected
                          ? 'bg-[#0C0C0C] font-semibold text-[#FAFAFA]'
                          : 'font-medium text-[#0C0C0C] hover:bg-[#F2F2F0]'
                      }`}
                    >
                      <span className="flex items-baseline gap-2.5 truncate">
                        <span className="dm-mono text-xs text-[#52524E]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{dept.label}</span>
                      </span>
                      <span className="dm-mono text-xs text-[#52524E]">
                        [{String(count).padStart(2, '0')}]
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Enlaces de ayuda */}
            <p className="dm-mono mt-6 mb-2 text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
              Ayuda al cliente
            </p>
            <ul className="border-t border-[#D4D4CE]">
              {[
                { label: 'Atención al cliente', route: '/atencion-al-cliente' as RoutePath },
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
                    className="flex min-h-11 items-center justify-between border-b border-[#D4D4CE] px-2 text-sm font-medium text-[#0C0C0C] hover:bg-[#F2F2F0]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#52524E]" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faqs"
                  onClick={(e) => handleRouteClick(e, '/', 'faqs')}
                  className="flex min-h-11 items-center justify-between border-b border-[#D4D4CE] px-2 text-sm font-medium text-[#0C0C0C] hover:bg-[#F2F2F0]"
                >
                  <span>Preguntas frecuentes</span>
                  <ArrowUpRight className="h-4 w-4 text-[#52524E]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
};
