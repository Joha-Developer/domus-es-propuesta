import React from 'react';
import { Mail, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { DEPARTMENTS, DepartmentId } from '../data/catalog';
import { useRouter } from '../context/RouterContext';

interface FooterProps {
  onSelectDepartment: (dept: DepartmentId | 'Todos') => void;
}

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
              Ayuda al Cliente
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <a href="mailto:soporte@domus-es.com" className="transition-colors hover:text-[#FFFFFF]">
                  soporte@domus-es.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>Envío gratuito 48–72 h laborables</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>30 días de prueba · Garantía legal 3 años</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/', { anchor: 'faqs' })}
                  className="underline decoration-[#52525B] underline-offset-4 transition-colors hover:text-[#FFFFFF]"
                >
                  ¿Tienes alguna duda? Ver preguntas frecuentes
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Información Legal */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              Información Legal
            </h2>
            <div className="mt-4 rounded-xl border border-[#27272A] bg-[#18181B] p-4 text-xs leading-relaxed text-[#A1A1AA]">
              <p className="font-semibold text-[#FFFFFF]">
                Domus-ES Comercio Digital S.L. (Datos Demo)
              </p>
              <p className="mt-1">NIF/CIF: B-00000000</p>
              <p className="mt-1 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>Madrid, España</span>
              </p>
              <p className="mt-2.5 border-t border-[#27272A] pt-2.5 text-[11px] text-[#71717A]">
                Aviso de privacidad · Condiciones de venta · Política de devoluciones · Propuesta interactiva de rediseño UX/UI.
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
