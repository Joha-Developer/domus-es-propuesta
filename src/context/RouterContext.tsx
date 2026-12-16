import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DepartmentMeta, getDepartmentBySlug } from '../data/catalog';
import { getInfoPageByRoute, InfoPageConfig } from '../data/infoPages';
import { extractLandingSlug, getLandingByRoute } from '../data/landings';
import { ProductLandingConfig } from '../data/landingTypes';
import { useLenis } from './LenisContext';

export type RoutePath = '/' | `/${string}` | `/producto/${string}` | `/categoria/${string}`;
export type AppRoute = RoutePath;

interface RouterContextValue {
  route: RoutePath;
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

function extractCategorySlug(rawPath: string): string | null {
  const clean = rawPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (!clean.startsWith('/categoria/')) return null;
  const slug = clean.slice('/categoria/'.length);
  if (!slug || slug.includes('/')) return null;
  return getDepartmentBySlug(slug)?.slug ?? null;
}

function normalizeRoute(rawPath: string): RoutePath {
  const clean = rawPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') return '/';

  if (getInfoPageByRoute(clean)) {
    return clean as RoutePath;
  }

  const categorySlug = extractCategorySlug(clean);
  if (categorySlug) {
    return `/categoria/${categorySlug}`;
  }

  const slug = extractLandingSlug(clean);
  if (!slug) return '/';

  return clean.startsWith('/producto/') ? `/producto/${slug}` : `/${slug}`;
}

function resolveInitialRoute(): RoutePath {
  const hash = window.location.hash;
  if (hash.startsWith('#/')) {
    return normalizeRoute(hash.slice(1));
  }

  return normalizeRoute(stripBase(window.location.pathname));
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RoutePath>(() => resolveInitialRoute());
  const { scrollToTop, scrollToId } = useLenis();

  const activeLanding = useMemo(() => getLandingByRoute(route), [route]);
  const activeInfoPage = useMemo(() => getInfoPageByRoute(route), [route]);
  const activeCategory = useMemo(() => {
    const categorySlug = extractCategorySlug(route);
    return categorySlug ? getDepartmentBySlug(categorySlug) : null;
  }, [route]);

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
      const targetRoute = normalizeRoute(to);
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
    if (activeLanding) {
      document.title = activeLanding.seoTitle ?? `${activeLanding.productLabel} | Domus-ES`;
    } else if (activeCategory) {
      document.title = `${activeCategory.label} — Domus-ES`;
    } else if (activeInfoPage) {
      document.title = activeInfoPage.seoTitle;
    } else {
      document.title = 'Domus-ES · Tienda online en España con pago contra reembolso';
    }
  }, [activeLanding, activeCategory, activeInfoPage]);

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
    <RouterContext.Provider value={{ route, activeLanding, activeInfoPage, activeCategory, navigate }}>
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
