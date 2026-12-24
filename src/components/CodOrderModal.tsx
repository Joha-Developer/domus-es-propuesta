import React, { useMemo, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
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

  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const addressRef = useRef<HTMLInputElement | null>(null);
  const cityRef = useRef<HTMLInputElement | null>(null);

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
      next.phone = 'Introduce un teléfono español de 9 dígitos.';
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
    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.fullName) fullNameRef.current?.focus();
      else if (validationErrors.phone) phoneRef.current?.focus();
      else if (validationErrors.address) addressRef.current?.focus();
      else if (validationErrors.cityProvince) cityRef.current?.focus();
      return;
    }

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
      className="m-auto max-h-[92dvh] w-[min(560px,calc(100vw-24px))] max-w-none overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FAF8F4] p-0 text-[#1C1917] shadow-[0_24px_64px_-16px_rgba(28,25,23,0.22)]"
    >
      <div className="flex max-h-[92dvh] min-h-0 flex-col bg-[#FAF8F4]">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E5DDD2] bg-[#FAF8F4] px-5 py-4 sm:px-6">
          <h2
            id="cod-modal-title"
            className="dm-display text-xl font-semibold text-[#1C1917]"
          >
            Pedido contra reembolso
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar formulario de pedido rápido"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#1C1917] transition-colors hover:bg-[#F1ECE4]"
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
            <div className="rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-6 text-left">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B3B5A] text-[#FAF8F4]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="dm-display dm-price mt-4 text-3xl font-semibold text-[#1C1917]">
                {orderConfirmed.orderNumber}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                Gracias,{' '}
                <strong className="font-semibold text-[#1C1917]">
                  {orderConfirmed.customerName}
                </strong>
                . Hemos registrado tu{' '}
                <strong className="font-semibold text-[#1C1917]">
                  {orderConfirmed.packLabel}
                </strong>{' '}
                hacia{' '}
                <strong className="font-semibold text-[#1C1917]">
                  {orderConfirmed.cityProvince}
                </strong>
                .
              </p>

              <div className="mt-4 space-y-2 rounded-xl border border-[#E5DDD2] bg-[#F1ECE4] p-4 text-xs text-[#57534E]">
                <div className="flex justify-between gap-3">
                  <span>Importe a pagar al mensajero:</span>
                  <span className="dm-price font-semibold text-[#1C1917]">
                    {formatEUR(orderConfirmed.total)}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Entrega estimada en España:</span>
                  <span className="dm-price font-semibold text-[#1C1917]">
                    {orderConfirmed.deliveryRangeLabel}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#1B3B5A] px-4 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
              >
                Volver a {productLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Resumen de selección */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E5DDD2] bg-[#F1ECE4] p-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1C1917]">{displayPackLabel}</p>
                  <p className="mt-0.5 text-xs text-[#57534E]">
                    Entrega estimada: {timeline.deliveryRangeLabel}
                  </p>
                </div>
                <div className="dm-price shrink-0 text-right">
                  <p className="text-base font-semibold text-[#1C1917]">
                    {formatEUR(selectedPack.price)}
                  </p>
                  {selectedPack.compareAt > selectedPack.price && (
                    <p className="text-xs text-[#57534E] line-through">
                      {formatEUR(selectedPack.compareAt)}
                    </p>
                  )}
                </div>
              </div>

              {/* Campo 1: Nombre */}
              <div>
                <label
                  htmlFor="cod-fullname"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                >
                  Nombre y apellidos
                </label>
                <input
                  ref={fullNameRef}
                  id="cod-fullname"
                  name="fullName"
                  type="text"
                  autoFocus
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  aria-invalid={errors.fullName ? 'true' : undefined}
                  aria-describedby={errors.fullName ? 'cod-fullname-error' : undefined}
                  value={values.fullName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValues((v) => ({ ...v, fullName: val }));
                    if (errors.fullName && val.trim().length >= 3) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  placeholder="Nombre y apellidos"
                  className={`h-11 w-full rounded-lg border bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/80 focus:outline-none sm:text-sm ${
                    errors.fullName
                      ? 'border-[#B42318]'
                      : 'border-[#CFC4B4] focus:border-[#1B3B5A]'
                  }`}
                />
                {errors.fullName && (
                  <p id="cod-fullname-error" className="mt-1 text-xs font-medium text-[#B42318]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Campo 2: Teléfono */}
              <div>
                <label
                  htmlFor="cod-phone"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                >
                  Teléfono móvil
                </label>
                <input
                  ref={phoneRef}
                  id="cod-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  enterKeyHint="next"
                  aria-invalid={errors.phone ? 'true' : undefined}
                  aria-describedby={errors.phone ? 'cod-phone-error' : undefined}
                  value={values.phone}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValues((v) => ({ ...v, phone: val }));
                    if (errors.phone && /^(\+34)?[6789]\d{8}$/.test(val.replace(/\s+/g, ''))) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  placeholder="612 345 678"
                  className={`h-11 w-full rounded-lg border bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/80 focus:outline-none sm:text-sm ${
                    errors.phone
                      ? 'border-[#B42318]'
                      : 'border-[#CFC4B4] focus:border-[#1B3B5A]'
                  }`}
                />
                {errors.phone && (
                  <p id="cod-phone-error" className="mt-1 text-xs font-medium text-[#B42318]">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Campo 3: Dirección completa y CP */}
              <div>
                <label
                  htmlFor="cod-address"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                >
                  Dirección completa y código postal
                </label>
                <input
                  ref={addressRef}
                  id="cod-address"
                  name="address"
                  type="text"
                  required
                  autoComplete="street-address"
                  enterKeyHint="next"
                  aria-invalid={errors.address ? 'true' : undefined}
                  aria-describedby={errors.address ? 'cod-address-error' : undefined}
                  value={values.address}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValues((v) => ({ ...v, address: val }));
                    if (errors.address && val.trim().length >= 8) {
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }
                  }}
                  placeholder="Calle, número, piso y código postal"
                  className={`h-11 w-full rounded-lg border bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/80 focus:outline-none sm:text-sm ${
                    errors.address
                      ? 'border-[#B42318]'
                      : 'border-[#CFC4B4] focus:border-[#1B3B5A]'
                  }`}
                />
                {errors.address && (
                  <p id="cod-address-error" className="mt-1 text-xs font-medium text-[#B42318]">
                    {errors.address}
                  </p>
                )}
              </div>

              {/* Campo 4: Ciudad / Provincia */}
              <div>
                <label
                  htmlFor="cod-city"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                >
                  Ciudad / Provincia
                </label>
                <input
                  ref={cityRef}
                  id="cod-city"
                  name="cityProvince"
                  type="text"
                  required
                  autoComplete="address-level2"
                  enterKeyHint="done"
                  aria-invalid={errors.cityProvince ? 'true' : undefined}
                  aria-describedby={errors.cityProvince ? 'cod-city-error' : undefined}
                  value={values.cityProvince}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValues((v) => ({ ...v, cityProvince: val }));
                    if (errors.cityProvince && val.trim().length >= 3) {
                      setErrors((prev) => ({ ...prev, cityProvince: undefined }));
                    }
                  }}
                  placeholder="Ciudad y provincia"
                  className={`h-11 w-full rounded-lg border bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/80 focus:outline-none sm:text-sm ${
                    errors.cityProvince
                      ? 'border-[#B42318]'
                      : 'border-[#CFC4B4] focus:border-[#1B3B5A]'
                  }`}
                />
                {errors.cityProvince && (
                  <p id="cod-city-error" className="mt-1 text-xs font-medium text-[#B42318]">
                    {errors.cityProvince}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#1B3B5A] px-5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
              >
                Confirmar pedido contra reembolso — {formatEUR(selectedPack.price)}
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
};
