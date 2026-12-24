import React, { useMemo, useState } from 'react';
import { Check, MapPin, Phone, User, X } from 'lucide-react';
import { LandingPack, LandingTheme } from '../data/landingTypes';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { formatEUR, generateDemoOrderNumber, getSpainShippingTimeline } from '../utils/format';

interface CodOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPack: LandingPack;
  packLabel?: string;
  productLabel: string;
  theme?: LandingTheme;
}

interface FormValues {
  fullName: string;
  phone: string;
  address: string;
  cityProvince: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  address?: string;
  cityProvince?: string;
}

interface ConfirmedSnapshot {
  orderNumber: string;
  customerName: string;
  cityProvince: string;
  packLabel: string;
  total: number;
  deliveryRangeLabel: string;
}

export const CodOrderModal: React.FC<CodOrderModalProps> = ({
  isOpen,
  onClose,
  selectedPack,
  packLabel,
  productLabel,
}) => {
  const displayPackLabel = packLabel ?? selectedPack.title;
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    address: '',
    cityProvince: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [orderConfirmed, setOrderConfirmed] = useState<ConfirmedSnapshot | null>(null);

  const timeline = useMemo(() => getSpainShippingTimeline(), []);

  const handleClose = () => {
    setOrderConfirmed(null);
    setErrors({});
    onClose();
  };

  const dialogRef = useNativeDialog(isOpen, handleClose);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 3) {
      next.fullName = 'Introduce tu nombre y apellidos.';
    }
    const cleanPhone = values.phone.replace(/\s+/g, '');
    if (!/^(\+34)?[6789]\d{8}$/.test(cleanPhone)) {
      next.phone = 'Introduce un teléfono español válido (9 dígitos, ej. 612 345 678).';
    }
    if (values.address.trim().length < 8) {
      next.address = 'Indica calle, número, piso y código postal.';
    }
    if (values.cityProvince.trim().length < 3) {
      next.cityProvince = 'Indica tu ciudad y provincia (ej. Madrid, Madrid).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Snapshot del total y selección antes de cualquier reset
    setOrderConfirmed({
      orderNumber: generateDemoOrderNumber(),
      customerName: values.fullName.trim(),
      cityProvince: values.cityProvince.trim(),
      packLabel: displayPackLabel,
      total: selectedPack.price,
      deliveryRangeLabel: timeline.deliveryRangeLabel,
    });
  };

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby="cod-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto max-h-[92dvh] w-[min(560px,calc(100vw-24px))] max-w-none overflow-hidden rounded-none border border-[#0C0C0C] bg-[#FAFAFA] p-0 text-[#0C0C0C]"
    >
      <div className="flex max-h-[92dvh] min-h-0 flex-col bg-[#FAFAFA]">
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#0C0C0C] bg-[#FAFAFA] px-5 py-4 sm:px-6">
          <div>
            <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
              Sin pago por adelantado · Envío gratis 48–72 h
            </p>
            <h2
              id="cod-modal-title"
              className="dm-display mt-1 text-xl font-bold text-[#0C0C0C]"
            >
              Pedido contra reembolso
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar formulario de pedido rápido"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-none border border-transparent text-[#0C0C0C] hover:border-[#0C0C0C] hover:bg-[#F2F2F0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-5 py-5 sm:px-6"
        >
          {orderConfirmed ? (
            <div className="border border-[#0C0C0C] bg-[#F2F2F0] p-6 text-left">
              <div className="inline-flex h-10 w-10 items-center justify-center bg-[#0C0C0C] text-[#FAFAFA]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="dm-mono mt-4 text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                Pedido contra reembolso confirmado
              </p>
              <p className="dm-mono mt-1 text-3xl font-bold text-[#0C0C0C]">
                {orderConfirmed.orderNumber}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52524E]">
                Gracias,{' '}
                <strong className="font-semibold text-[#0C0C0C]">
                  {orderConfirmed.customerName}
                </strong>
                . Hemos registrado tu{' '}
                <strong className="font-semibold text-[#0C0C0C]">
                  {orderConfirmed.packLabel}
                </strong>{' '}
                hacia{' '}
                <strong className="font-semibold text-[#0C0C0C]">
                  {orderConfirmed.cityProvince}
                </strong>
                .
              </p>

              <div className="mt-4 space-y-2 border border-[#0C0C0C] bg-[#FAFAFA] p-4 text-xs text-[#52524E]">
                <div className="flex justify-between gap-3">
                  <span>Importe a pagar al mensajero:</span>
                  <span className="dm-mono font-bold text-[#0C0C0C]">
                    {formatEUR(orderConfirmed.total)}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Entrega estimada en España:</span>
                  <span className="dm-mono font-semibold text-[#0C0C0C]">
                    {orderConfirmed.deliveryRangeLabel}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-none bg-[#0C0C0C] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] hover:bg-[#262624]"
              >
                Volver a {productLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Resumen de selección */}
              <div className="flex items-center justify-between gap-3 border border-[#0C0C0C] bg-[#F2F2F0] p-3.5">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0C0C0C]">{displayPackLabel}</p>
                  <p className="dm-mono mt-0.5 text-[11px] text-[#52524E]">
                    Entrega estimada: {timeline.deliveryRangeLabel}
                  </p>
                </div>
                <div className="dm-mono shrink-0 text-right">
                  <p className="text-base font-bold text-[#0C0C0C]">
                    {formatEUR(selectedPack.price)}
                  </p>
                  {selectedPack.compareAt > selectedPack.price && (
                    <p className="text-xs text-[#52524E] line-through">
                      {formatEUR(selectedPack.compareAt)}
                    </p>
                  )}
                </div>
              </div>

              {/* Campo 1: Nombre */}
              <div>
                <label
                  htmlFor="cod-fullname"
                  className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                >
                  Nombre y apellidos
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52524E]"
                    aria-hidden="true"
                  />
                  <input
                    id="cod-fullname"
                    type="text"
                    autoFocus
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
                    placeholder="Ej. Carlos Martín López"
                    className={`h-11 w-full rounded-none border bg-[#FAFAFA] pr-3 pl-10 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none ${
                      errors.fullName
                        ? 'border-[#9E2A2B]'
                        : 'border-[#D4D4CE] focus:border-[#0C0C0C]'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-[#9E2A2B]">{errors.fullName}</p>
                )}
              </div>

              {/* Campo 2: Teléfono */}
              <div>
                <label
                  htmlFor="cod-phone"
                  className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                >
                  Teléfono móvil (aviso de reparto)
                </label>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52524E]"
                    aria-hidden="true"
                  />
                  <input
                    id="cod-phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                    placeholder="Ej. 612 345 678"
                    className={`h-11 w-full rounded-none border bg-[#FAFAFA] pr-3 pl-10 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none ${
                      errors.phone
                        ? 'border-[#9E2A2B]'
                        : 'border-[#D4D4CE] focus:border-[#0C0C0C]'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-[#9E2A2B]">{errors.phone}</p>
                )}
              </div>

              {/* Campo 3: Dirección completa y CP */}
              <div>
                <label
                  htmlFor="cod-address"
                  className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                >
                  Dirección completa y código postal
                </label>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52524E]"
                    aria-hidden="true"
                  />
                  <input
                    id="cod-address"
                    type="text"
                    autoComplete="street-address"
                    value={values.address}
                    onChange={(e) => setValues((v) => ({ ...v, address: e.target.value }))}
                    placeholder="Ej. Calle Alcalá 124, 3º B · 28009"
                    className={`h-11 w-full rounded-none border bg-[#FAFAFA] pr-3 pl-10 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none ${
                      errors.address
                        ? 'border-[#9E2A2B]'
                        : 'border-[#D4D4CE] focus:border-[#0C0C0C]'
                    }`}
                  />
                </div>
                {errors.address && (
                  <p className="mt-1 text-xs font-medium text-[#9E2A2B]">{errors.address}</p>
                )}
              </div>

              {/* Campo 4: Ciudad / Provincia */}
              <div>
                <label
                  htmlFor="cod-city"
                  className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                >
                  Ciudad / Provincia
                </label>
                <input
                  id="cod-city"
                  type="text"
                  autoComplete="address-level2"
                  value={values.cityProvince}
                  onChange={(e) => setValues((v) => ({ ...v, cityProvince: e.target.value }))}
                  placeholder="Ej. Madrid, Madrid"
                  className={`h-11 w-full rounded-none border bg-[#FAFAFA] px-3.5 text-sm text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none ${
                    errors.cityProvince
                      ? 'border-[#9E2A2B]'
                      : 'border-[#D4D4CE] focus:border-[#0C0C0C]'
                  }`}
                />
                {errors.cityProvince && (
                  <p className="mt-1 text-xs font-medium text-[#9E2A2B]">{errors.cityProvince}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-none bg-[#0C0C0C] px-5 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C] sm:text-sm"
              >
                Confirmar pedido contra reembolso — {formatEUR(selectedPack.price)}
              </button>

              <p className="dm-mono text-center text-[11px] text-[#52524E]">
                Pagas {formatEUR(selectedPack.price)} al repartidor al recibir tu pedido
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
};
