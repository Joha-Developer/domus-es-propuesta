import React, { useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Layers, Sparkles, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { PRODUCT_LANDINGS_MAP } from '../data/landings';
import { BEFORE_AFTER_ITEMS } from '../data/proposal';
import { useNativeDialog } from '../hooks/useNativeDialog';

interface ProposalToolbarProps {
  liftForStickyCta?: boolean;
}

export const ProposalToolbar: React.FC<ProposalToolbarProps> = ({ liftForStickyCta = false }) => {
  const { route, activeLanding, navigate } = useRouter();
  const [expanded, setExpanded] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const landingList = useMemo(() => Object.values(PRODUCT_LANDINGS_MAP), []);
  const dialogRef = useNativeDialog(modalOpen, () => setModalOpen(false));

  const handleSelectLanding = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const slug = e.target.value;
    if (slug) {
      navigate(`/${slug}`);
    }
  };

  return (
    <>
      {/* Discrete Floating Pill */}
      <aside
        aria-label="Selector de modo propuesta Joha IA Studio"
        className={`fixed left-3 z-40 transition-all duration-200 md:bottom-5 md:left-5 ${
          liftForStickyCta ? 'bottom-[86px]' : 'bottom-4'
        }`}
      >
        {expanded ? (
          <div className="flex max-w-[calc(100vw-24px)] flex-wrap items-center gap-1 rounded-2xl border border-white/15 bg-[#0E0E10]/92 p-1.5 text-[#FFFFFF] shadow-2xl backdrop-blur-xl sm:flex-nowrap sm:rounded-full sm:px-2 sm:py-1.5">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              title="Contraer barra de propuesta"
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-bold tracking-wide text-[#FFFFFF] hover:bg-white/10"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
              <span className="whitespace-nowrap">Joha IA Studio</span>
            </button>

            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-1 sm:flex-nowrap">
              <button
                type="button"
                onClick={() => navigate('/')}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  route === '/'
                    ? 'bg-[#FFFFFF] text-[#0E0E10]'
                    : 'text-[#D4D4D8] hover:bg-white/10 hover:text-[#FFFFFF]'
                }`}
              >
                Home (B/N)
              </button>

              <div className="relative flex items-center">
                {activeLanding && (
                  <span
                    className="pointer-events-none absolute left-2.5 h-2 w-2 rounded-full ring-1 ring-white/40"
                    style={{ backgroundColor: activeLanding.theme.accent }}
                    aria-hidden="true"
                  />
                )}
                <select
                  aria-label="Saltar a landing de producto"
                  value={activeLanding?.id ?? ''}
                  onChange={handleSelectLanding}
                  className={`cursor-pointer appearance-none rounded-full border py-1.5 pr-7 text-[11px] font-semibold transition-colors focus:outline-2 focus:outline-offset-1 focus:outline-white ${
                    activeLanding
                      ? 'border-white/25 bg-white/15 pl-6 text-[#FFFFFF]'
                      : 'border-white/15 bg-white/5 pl-3 text-[#D4D4D8] hover:bg-white/10 hover:text-[#FFFFFF]'
                  }`}
                >
                  <option value="" disabled className="bg-[#18181B] text-[#A1A1AA]">
                    Productos ({landingList.length})
                  </option>
                  {landingList.map((item) => (
                    <option key={item.id} value={item.id} className="bg-[#18181B] text-[#FFFFFF]">
                      {item.productLabel}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-[#D4D4D8]"
                  aria-hidden="true"
                />
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-[#FFFFFF] transition-colors hover:bg-white/20"
              >
                <Layers className="h-3 w-3 text-[#4ADE80]" aria-hidden="true" />
                <span>Antes vs. Después</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E0E10]/92 px-3.5 py-2 text-xs font-bold text-[#FFFFFF] shadow-xl backdrop-blur-xl transition-transform hover:scale-[1.02]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
            <span>Joha IA Studio · Modo Propuesta</span>
          </button>
        )}
      </aside>

      {/* Executive Before vs After Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="proposal-modal-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto max-h-[90dvh] w-[min(960px,calc(100vw-24px))] max-w-none overflow-hidden rounded-3xl border border-[#E4E4E7] bg-[#F6F6F7] p-0 text-[#0E0E10] shadow-2xl"
      >
        <div className="flex max-h-[90dvh] flex-col">
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] bg-[#FFFFFF] px-5 py-4 sm:px-7 sm:py-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F6F7] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0E0E10]">
                <Sparkles className="h-3 w-3 text-[#15803D]" aria-hidden="true" />
                <span>Joha IA Studio · Diagnóstico Ejecutivo</span>
              </div>
              <h2 id="proposal-modal-title" className="font-editorial mt-2 text-2xl text-[#0E0E10] sm:text-3xl">
                Rediseño Domus-ES: Antes vs. Después
              </h2>
              <p className="mt-1 text-xs text-[#52525B] sm:text-sm">
                8 mejoras estructurales de conversión, plantilla adaptable por color y corrección real de ficha BabyNap frente a domus-es.com.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Cerrar comparativa Antes vs. Después"
              autoFocus
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F6F6F7] text-[#52525B] transition-colors hover:bg-[#E4E4E7] hover:text-[#0E0E10]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Modal Body */}
          <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {BEFORE_AFTER_ITEMS.map((item, idx) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-4 sm:p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="tabular-nums text-xs font-bold uppercase tracking-wider text-[#71717A]">
                        0{idx + 1} · {item.area}
                      </span>
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                        {item.impact}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      <div className="rounded-xl border border-[#E4E4E7] bg-[#F6F6F7] p-3">
                        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                          <AlertCircle className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
                          <span>Antes (situación actual)</span>
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B]">{item.before}</p>
                      </div>

                      <div className="rounded-xl border border-[#15803D]/20 bg-[#ECFDF5]/60 p-3">
                        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                          <span>Después (propuesta Domus-ES)</span>
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#0E0E10]">{item.after}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#E4E4E7] bg-[#FFFFFF] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <p className="text-xs text-[#52525B]">
              Plantilla única adaptable por color lista para todo el catálogo de Domus-ES.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  navigate('/');
                }}
                className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-4 text-xs font-bold text-[#0E0E10] hover:bg-[#F6F6F7] sm:flex-initial"
              >
                Home (B/N)
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  navigate('/brasa');
                }}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#C84B28] px-4 text-xs font-bold text-[#FFFFFF] hover:opacity-90 sm:flex-initial"
              >
                <span>Ver Brasa</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  navigate('/babynap');
                }}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#3F7D6B] px-4 text-xs font-bold text-[#FFFFFF] hover:opacity-90 sm:flex-initial"
              >
                <span>Ver BabyNap</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
};
