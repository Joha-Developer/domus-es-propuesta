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
    <footer className="border-t border-[#0C0C0C] bg-[#0C0C0C] pt-14 pb-10 text-[#FAFAFA]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#2E2E2A] pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: DOMUS + Contacto */}
          <div>
            <p className="dm-display text-xl font-bold uppercase tracking-[0.06em] text-[#FAFAFA]">
              DOMUS
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A39E]">
              Objetos útiles para el hogar, salud y uso diario en España. Envíos directos desde
              almacén nacional en 48–72 horas.
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {['Contra reembolso', 'Bizum', 'Visa', 'Mastercard'].map((badge) => (
                <span
                  key={badge}
                  className="dm-mono inline-flex items-center border border-[#2E2E2A] px-2.5 py-1 text-[11px] text-[#FAFAFA]"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="dm-mono mt-5 space-y-1.5 text-xs text-[#A3A39E]">
              <p>
                <a
                  href="mailto:soporte@domus-es.com"
                  className="text-[#FAFAFA] underline underline-offset-4 hover:text-[#A3A39E]"
                >
                  soporte@domus-es.com
                </a>
              </p>
              <p>Envío gratuito 48–72 h laborables</p>
              <p>30 días de prueba · Garantía legal 3 años</p>
            </div>
          </div>

          {/* Columna 2: Las 10 categorías en grid-cols-2 */}
          <div>
            <h2 className="dm-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAFAFA]">
              Categorías [10]
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#A3A39E]">
              {DEPARTMENTS.map((dept) => {
                const deptRoute = getDepartmentRoute(dept.id);
                return (
                  <li key={dept.id}>
                    <a
                      href={assetUrl(deptRoute)}
                      onClick={(e) => handleLinkClick(e, deptRoute)}
                      className="inline-flex min-h-9 items-center text-left transition-colors hover:text-[#FAFAFA]"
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
            <h2 className="dm-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAFAFA]">
              Ayuda al cliente
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#A3A39E]">
              {CUSTOMER_HELP_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={assetUrl(link.route)}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    className="inline-flex min-h-9 items-center text-left transition-colors hover:text-[#FAFAFA]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faqs"
                  onClick={(e) => handleLinkClick(e, '/', 'faqs')}
                  className="inline-flex min-h-9 items-center text-left underline decoration-[#52524E] underline-offset-4 transition-colors hover:text-[#FAFAFA]"
                >
                  Preguntas frecuentes (FAQs)
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: 5 páginas legales + datos demo */}
          <div>
            <h2 className="dm-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAFAFA]">
              Información legal
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#A3A39E]">
              {LEGAL_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={assetUrl(link.route)}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    className="inline-flex min-h-9 items-center text-left transition-colors hover:text-[#FAFAFA]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 border border-[#2E2E2A] p-3.5 text-xs leading-relaxed text-[#A3A39E]">
              <p className="font-semibold text-[#FAFAFA]">
                Domus-ES Comercio Digital S.L. (Datos Demo)
              </p>
              <p className="dm-mono mt-0.5">[Razón Social / NIF Demo]</p>
              <p className="mt-1">Madrid, España</p>
            </div>
          </div>
        </div>

        <div className="dm-mono mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#A3A39E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} DOMUS-ES · Catálogo Suizo.</p>
          <p>Precios en EUR con IVA incluido · Envíos peninsulares y Baleares.</p>
        </div>
      </div>
    </footer>
  );
};
