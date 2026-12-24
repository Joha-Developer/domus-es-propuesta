import React from 'react';
import { DEPARTMENTS, getDepartmentRoute } from '../data/catalog';
import { RoutePath, useRouter } from '../context/RouterContext';
import { assetUrl } from '../utils/format';

const CUSTOMER_HELP_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Atención al cliente', route: '/atencion-al-cliente' },
  { label: 'Envíos y entregas', route: '/envios-y-entregas' },
  { label: 'Política de devoluciones y reembolsos', route: '/devoluciones-y-reembolsos' },
  { label: 'Información sobre las garantías', route: '/garantias' },
];

const LEGAL_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Términos de servicio', route: '/terminos-de-servicio' },
  { label: 'Condiciones generales de contratación', route: '/condiciones-de-contratacion' },
  { label: 'Política de privacidad', route: '/politica-de-privacidad' },
  { label: 'Política de cookies', route: '/politica-de-cookies' },
  { label: 'Aviso legal', route: '/aviso-legal' },
];

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  const handleLinkClick = (e: React.MouseEvent, route: RoutePath, anchor?: string) => {
    e.preventDefault();
    navigate(route, anchor ? { anchor } : undefined);
  };

  return (
    <footer className="border-t border-[#2E2925] bg-[#1C1917] pt-14 pb-10 text-[#FAF8F4]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#2E2925] pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: domus.es + Contacto */}
          <div>
            <p className="dm-display text-2xl font-semibold tracking-[-0.02em] text-[#FAF8F4]">
              domus<span className="text-[#A8C1D8]">.es</span>
            </p>

            <p className="mt-4 text-xs leading-relaxed text-[#D6CEC2]">
              Contra reembolso · Bizum · Visa · Mastercard
            </p>

            <p className="mt-5 text-sm">
              <a
                href="mailto:soporte@domus-es.com"
                className="inline-flex min-h-11 items-center text-[#FAF8F4] underline decoration-[#57534E] underline-offset-4 transition-colors hover:text-[#D6CEC2]"
              >
                soporte@domus-es.com
              </a>
            </p>
          </div>

          {/* Columna 2: Las 10 categorías en grid-cols-2 */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D6CEC2]">
              Categorías
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-[#D6CEC2]">
              {DEPARTMENTS.map((dept) => {
                const deptRoute = getDepartmentRoute(dept.id);
                return (
                  <li key={dept.id}>
                    <a
                      href={assetUrl(deptRoute)}
                      onClick={(e) => handleLinkClick(e, deptRoute)}
                      className="inline-flex min-h-11 items-center text-left transition-colors hover:text-[#FAF8F4]"
                    >
                      {dept.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Columna 3: Ayuda al cliente */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D6CEC2]">
              Ayuda al cliente
            </h2>
            <ul className="mt-4 space-y-1 text-sm text-[#D6CEC2]">
              {CUSTOMER_HELP_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={assetUrl(link.route)}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    className="inline-flex min-h-11 items-center text-left transition-colors hover:text-[#FAF8F4]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faqs"
                  onClick={(e) => handleLinkClick(e, '/', 'faqs')}
                  className="inline-flex min-h-11 items-center text-left underline decoration-[#57534E] underline-offset-4 transition-colors hover:text-[#FAF8F4]"
                >
                  Preguntas frecuentes (FAQs)
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: 5 páginas legales + sede */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D6CEC2]">
              Información legal
            </h2>
            <ul className="mt-4 space-y-1 text-sm text-[#D6CEC2]">
              {LEGAL_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={assetUrl(link.route)}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    className="inline-flex min-h-11 items-center text-left transition-colors hover:text-[#FAF8F4]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs text-[#A8A29E]">Domus-ES · Madrid, España</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#A8A29E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Domus-ES</p>
          <p>Precios en EUR con IVA incluido · Envíos peninsulares y Baleares.</p>
        </div>
      </div>
    </footer>
  );
};
