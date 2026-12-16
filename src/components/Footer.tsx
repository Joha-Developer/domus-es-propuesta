import React from 'react';
import { Mail, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { DEPARTMENTS, DepartmentId } from '../data/catalog';
import { RoutePath, useRouter } from '../context/RouterContext';

interface FooterProps {
  onSelectDepartment: (dept: DepartmentId | 'Todos') => void;
}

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

export const Footer: React.FC<FooterProps> = ({ onSelectDepartment }) => {
  const { navigate } = useRouter();

  const handleDeptClick = (dept: DepartmentId) => {
    onSelectDepartment(dept);
    navigate('/', { anchor: 'catalogo' });
  };

  return (
    <footer className="border-t border-[#27272A] bg-[#0E0E10] pt-14 pb-44 text-[#FFFFFF] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand + Payment Badges */}
          <div>
            <p className="text-xl font-extrabold tracking-tight text-[#FFFFFF]">
              DOMUS<span className="font-semibold text-[#A1A1AA]">-ES</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Catálogo práctico para hogar, salud, tecnología y uso diario en España. Envíos directos desde almacén nacional en 48–72 horas.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Contra reembolso', 'Bizum', 'Visa', 'Mastercard'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-md border border-[#27272A] bg-[#18181B] px-2.5 py-1 text-[11px] font-semibold text-[#FFFFFF]"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="mt-5 space-y-2 text-xs text-[#A1A1AA]">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <a href="mailto:soporte@domus-es.com" className="transition-colors hover:text-[#FFFFFF]">
                  soporte@domus-es.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>Envío gratuito 48–72 h laborables</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>30 días de prueba · Garantía legal 3 años</span>
              </p>
            </div>
          </div>

          {/* Column 2: 10 Categorías originales */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              Categorías
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#A1A1AA]">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => handleDeptClick(dept.id)}
                    className="text-left transition-colors hover:text-[#FFFFFF]"
                  >
                    {dept.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Ayuda al Cliente */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              Ayuda al cliente
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              {CUSTOMER_HELP_LINKS.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => navigate(link.route)}
                    className="text-left transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/', { anchor: 'faqs' })}
                  className="text-left underline decoration-[#52525B] underline-offset-4 transition-colors hover:text-[#FFFFFF]"
                >
                  Preguntas frecuentes (FAQs)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Información Legal */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              Información legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              {LEGAL_LINKS.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => navigate(link.route)}
                    className="text-left transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border border-[#27272A] bg-[#18181B] p-3.5 text-xs leading-relaxed text-[#A1A1AA]">
              <p className="font-semibold text-[#FFFFFF]">
                Domus-ES Comercio Digital S.L. (Datos Demo)
              </p>
              <p className="mt-0.5">[Razón Social / NIF Demo]</p>
              <p className="mt-1 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>Madrid, España</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#27272A] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Domus-ES · Propuesta conceptual interactiva.</p>
          <p>Precios en EUR con IVA incluido · Envíos peninsulares y Baleares.</p>
        </div>
      </div>
    </footer>
  );
};
