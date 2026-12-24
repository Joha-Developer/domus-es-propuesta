import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEPARTMENTS, DepartmentMeta, getDepartmentBySlug } from '../data/catalog';
import { getInfoPageByRoute, INFO_PAGES_MAP, InfoPageConfig } from '../data/infoPages';
import { extractLandingSlug, getLandingByRoute, PRODUCT_LANDINGS_MAP } from '../data/landings';
import { ProductLandingConfig } from '../data/landingTypes';
import { useLenis } from './LenisContext';

export type RoutePath = '/' | `/${string}` | `/producto/${string}` | `/categoria/${string}`;
export type AppRoute = RoutePath;

interface RouterContextValue {
  route: RoutePath;
  isNotFound: boolean;
  isCatalog: boolean;
  activeLanding: ProductLandingConfig | null;
  activeInfoPage: InfoPageConfig | null;
  activeCategory: DepartmentMeta | null;
  navigate: (to: RoutePath, options?: { anchor?: string }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(rawPath: string): string {
  const path = rawPath.split('?')[0];
  if (BASE_PREFIX && (path === BASE_PREFIX || path.startsWith(`${BASE_PREFIX}/`))) {
    return path.slice(BASE_PREFIX.length) || '/';
  }
  return path || '/';
}

function withBase(routePath: RoutePath): string {
  return BASE_PREFIX ? `${BASE_PREFIX}${routePath}` : routePath;
}

function cleanPath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].trim();
  if (!withoutQuery) return '/';
  const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

function extractCategorySlug(rawPath: string): string | null {
  const clean = cleanPath(rawPath);
  if (!clean.startsWith('/categoria/')) return null;
  const slug = clean.slice('/categoria/'.length);
  if (!slug || slug.includes('/')) return null;
  const normalized = slug.toLowerCase();
  return DEPARTMENTS.find((dept) => dept.slug === normalized)?.slug ?? null;
}

export interface ResolvedRoute {
  route: RoutePath;
  isNotFound: boolean;
}

export function resolveRoute(rawPath: string): ResolvedRoute {
  const clean = cleanPath(rawPath);
  if (clean === '/') {
    return { route: '/', isNotFound: false };
  }

  if (clean === '/catalogo') {
    return { route: '/catalogo', isNotFound: false };
  }

  const infoPageSlug = clean.startsWith('/') ? clean.slice(1) : clean;
  if (infoPageSlug && !infoPageSlug.includes('/') && INFO_PAGES_MAP[infoPageSlug]) {
    return { route: INFO_PAGES_MAP[infoPageSlug].route, isNotFound: false };
  }

  const categorySlug = extractCategorySlug(clean);
  if (categorySlug) {
    return { route: `/categoria/${categorySlug}`, isNotFound: false };
  }

  const slug = extractLandingSlug(clean);
  if (slug && PRODUCT_LANDINGS_MAP[slug]) {
    const landingRoute: RoutePath = clean.startsWith('/producto/')
      ? `/producto/${slug}`
      : `/${slug}`;
    return { route: landingRoute, isNotFound: false };
  }

  return { route: clean as RoutePath, isNotFound: true };
}

function resolveInitialRoute(): RoutePath {
  const hash = window.location.hash;
  if (hash.startsWith('#/')) {
    return resolveRoute(hash.slice(1)).route;
  }

  return resolveRoute(stripBase(window.location.pathname)).route;
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RoutePath>(() => resolveInitialRoute());
  const { scrollToTop, scrollToId } = useLenis();

  const { isNotFound } = useMemo(() => resolveRoute(route), [route]);
  const isCatalog = !isNotFound && route === '/catalogo';
  const activeLanding = useMemo(() => (isNotFound ? null : getLandingByRoute(route)), [isNotFound, route]);
  const activeInfoPage = useMemo(() => (isNotFound ? null : getInfoPageByRoute(route)), [isNotFound, route]);
  const activeCategory = useMemo(() => {
    if (isNotFound) return null;
    const categorySlug = extractCategorySlug(route);
    return categorySlug ? getDepartmentBySlug(categorySlug) : null;
  }, [isNotFound, route]);

  const scrollToAnchorOrTop = useCallback(
    (anchor?: string) => {
      if (anchor) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            scrollToId(anchor);
          }, 70);
        });
      } else {
        scrollToTop(true);
      }
    },
    [scrollToId, scrollToTop]
  );

  const navigate = useCallback(
    (to: RoutePath, options?: { anchor?: string }) => {
      const targetRoute = resolveRoute(to).route;
      const targetUrl = withBase(targetRoute);
      if (window.location.pathname !== targetUrl || window.location.hash.startsWith('#/')) {
        try {
          window.history.pushState({ route: targetRoute }, '', targetUrl);
        } catch {
          window.location.hash = `#${targetRoute}`;
        }
      }
      setRoute(targetRoute);
      scrollToAnchorOrTop(options?.anchor);
    },
    [scrollToAnchorOrTop]
  );

  useEffect(() => {
    if (isNotFound) {
      document.title = 'Página no encontrada (404) — Domus-ES';
    } else if (isCatalog) {
      document.title = 'Catálogo completo — Domus-ES';
    } else if (activeLanding) {
      document.title = activeLanding.seoTitle ?? `${activeLanding.productLabel} | Domus-ES`;
    } else if (activeCategory) {
      document.title = `${activeCategory.label} — Domus-ES`;
    } else if (activeInfoPage) {
      document.title = activeInfoPage.seoTitle;
    } else {
      document.title = 'Domus-ES · Tienda online en España con pago contra reembolso';
    }
  }, [isNotFound, isCatalog, activeLanding, activeCategory, activeInfoPage]);

  useEffect(() => {
    const handlePopOrHash = () => {
      const next = resolveInitialRoute();
      setRoute(next);
      scrollToTop(true);
    };

    window.addEventListener('popstate', handlePopOrHash);
    window.addEventListener('hashchange', handlePopOrHash);
    return () => {
      window.removeEventListener('popstate', handlePopOrHash);
      window.removeEventListener('hashchange', handlePopOrHash);
    };
  }, [scrollToTop]);

  return (
    <RouterContext.Provider
      value={{
        route,
        isNotFound,
        isCatalog,
        activeLanding,
        activeInfoPage,
        activeCategory,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter debe usarse dentro de RouterProvider');
  }
  return ctx;
}
