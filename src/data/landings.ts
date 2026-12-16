import { BABYNAP_LANDING_CONFIG } from './babynap';
import { BRASA_LANDING_CONFIG } from './brasa';
import { CATALOG_LANDINGS } from './catalogLandings';
import { ProductLandingConfig } from './landingTypes';

/**
 * Registro central de landings de producto.
 * Cualquier slug registrado aquí queda disponible automáticamente en `/<slug>` y `/producto/<slug>`.
 */
export const PRODUCT_LANDINGS_MAP: Record<string, ProductLandingConfig> = {
  brasa: BRASA_LANDING_CONFIG,
  babynap: BABYNAP_LANDING_CONFIG,
  ...CATALOG_LANDINGS,
};

export function extractLandingSlug(rawPath: string): string | null {
  const clean = rawPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') return null;

  if (clean.startsWith('/producto/')) {
    const slug = clean.slice('/producto/'.length);
    return slug && !slug.includes('/') && PRODUCT_LANDINGS_MAP[slug] ? slug : null;
  }

  const slug = clean.startsWith('/') ? clean.slice(1) : clean;
  return slug && !slug.includes('/') && PRODUCT_LANDINGS_MAP[slug] ? slug : null;
}

export function getLandingByRoute(route: string): ProductLandingConfig | null {
  const slug = extractLandingSlug(route);
  return slug ? PRODUCT_LANDINGS_MAP[slug] ?? null : null;
}
