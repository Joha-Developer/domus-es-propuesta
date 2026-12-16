import React, { useMemo, useState } from 'react';
import { CheckCircle2, MapPin, Phone, ShieldCheck, Truck, User, X } from 'lucide-react';
import { LandingPack, LandingTheme } from '../data/landingTypes';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { formatEUR, generateDemoOrderNumber, getSpainShippingTimeline } from '../utils/format';

interface CodOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPack: LandingPack;
  packLabel?: string;
  productLabel: string;
  theme: LandingTheme;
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

export const CodOrderModal: React.FC<CodOrderModalProps> = ({
  isOpen,
  onClose,
  selectedPack,
  packLabel,
  productLabel,
  theme,
}) => {
  const displayPackLabel = packLabel ?? selectedPack.title;
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    address: '',
    cityProvince: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderNumber: string;
    customerName: string;
    cityProvince: string;
  } | null>(null);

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

    setOrderConfirmed({
      orderNumber: generateDemoOrderNumber(),
      customerName: values.fullName.trim(),
      cityProvince: values.cityProvince.trim(),
    });
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cod-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto max-h-[92dvh] w-[min(560px,calc(100vw-24px))] max-w-none overflow-hidden rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF] p-0 text-[#0E0E10] shadow-2xl"
    >
      <div className="flex max-h-[92dvh] flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E4E4E7] bg-[#FFFFFF] px-5 py-4 sm:px-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sin pago por adelantado · Envío gratis</span>
            </span>
            <h2 id="cod-modal-title" className="mt-1.5 text-lg font-extrabold text-[#0E0E10]">
              Pedido rápido contra reembolso
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar formulario de pedido rápido"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#52525B] hover:bg-[#F6F6F7] hover:text-[#0E0E10]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {orderConfirmed ? (
            <div className="rounded-2xl border border-[#15803D]/25 bg-[#ECFDF5] p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-[#FFFFFF]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#15803D]">
                Pedido contra reembolso confirmado
              </p>
              <p className="tabular-nums mt-1 text-3xl font-extrabold text-[#0E0E10]">
                {orderConfirmed.orderNumber}
              </p>
              <p className="mt-2 text-sm text-[#52525B]">
                Gracias, <span className="font-bold text-[#0E0E10]">{orderConfirmed.customerName}</span>. Hemos
                registrado tu <span className="font-bold text-[#0E0E10]">{displayPackLabel}</span> hacia{' '}
                <span className="font-bold text-[#0E0E10]">{orderConfirmed.cityProvince}</span>.
              </p>

              <div className="mt-4 space-y-2 rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] p-4 text-left text-xs text-[#52525B]">
                <div className="flex justify-between">
                  <span>Importe a pagar al mensajero:</span>
                  <span className="tabular-nums font-extrabold text-[#0E0E10]">
                    {formatEUR(selectedPack.price)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Entrega estimada en España:</span>
                  <span className="font-bold text-[#15803D]">{timeline.deliveryRangeLabel}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#0E0E10] px-4 text-sm font-bold text-[#FFFFFF] hover:bg-[#18181B]"
              >
                Volver a {productLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Selected Pack Summary */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-3.5">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0E0E10]">{displayPackLabel}</p>
                  <p className="text-xs text-[#15803D]">
                    Entrega estimada: {timeline.deliveryRangeLabel}
                  </p>
                </div>
                <div className="text-right">
                  <p className="tabular-nums text-base font-extrabold text-[#0E0E10]">
                    {formatEUR(selectedPack.price)}
                  </p>
                  <p className="tabular-nums text-xs text-[#71717A] line-through">
                    {formatEUR(selectedPack.compareAt)}
                  </p>
                </div>
              </div>

              {/* Field 1: Nombre */}
              <div>
                <label htmlFor="cod-fullname" className="mb-1 block text-xs font-bold text-[#0E0E10]">
                  Nombre y apellidos
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]"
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
                    className={`h-11 w-full rounded-xl border bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:outline-none ${
                      errors.fullName ? 'border-[#DC2626]' : 'border-[#D4D4D8] focus:border-[#0E0E10]'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.fullName}</p>
                )}
              </div>

              {/* Field 2: Teléfono */}
              <div>
                <label htmlFor="cod-phone" className="mb-1 block text-xs font-bold text-[#0E0E10]">
                  Teléfono móvil (para aviso del repartidor)
                </label>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                    aria-hidden="true"
                  />
                  <input
                    id="cod-phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                    placeholder="Ej. 612 345 678"
                    className={`h-11 w-full rounded-xl border bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:outline-none ${
                      errors.phone ? 'border-[#DC2626]' : 'border-[#D4D4D8] focus:border-[#0E0E10]'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.phone}</p>
                )}
              </div>

              {/* Field 3: Dirección completa y CP */}
              <div>
                <label htmlFor="cod-address" className="mb-1 block text-xs font-bold text-[#0E0E10]">
                  Dirección completa y código postal
                </label>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                    aria-hidden="true"
                  />
                  <input
                    id="cod-address"
                    type="text"
                    autoComplete="street-address"
                    value={values.address}
                    onChange={(e) => setValues((v) => ({ ...v, address: e.target.value }))}
                    placeholder="Ej. Calle Alcalá 124, 3º B · 28009"
                    className={`h-11 w-full rounded-xl border bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:outline-none ${
                      errors.address ? 'border-[#DC2626]' : 'border-[#D4D4D8] focus:border-[#0E0E10]'
                    }`}
                  />
                </div>
                {errors.address && (
                  <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.address}</p>
                )}
              </div>

              {/* Field 4: Ciudad / Provincia */}
              <div>
                <label htmlFor="cod-city" className="mb-1 block text-xs font-bold text-[#0E0E10]">
                  Ciudad / Provincia
                </label>
                <input
                  id="cod-city"
                  type="text"
                  autoComplete="address-level2"
                  value={values.cityProvince}
                  onChange={(e) => setValues((v) => ({ ...v, cityProvince: e.target.value }))}
                  placeholder="Ej. Madrid, Madrid"
                  className={`h-11 w-full rounded-xl border bg-[#FFFFFF] px-3.5 text-sm text-[#0E0E10] placeholder:text-[#71717A] focus:outline-none ${
                    errors.cityProvince ? 'border-[#DC2626]' : 'border-[#D4D4D8] focus:border-[#0E0E10]'
                  }`}
                />
                {errors.cityProvince && (
                  <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.cityProvince}</p>
                )}
              </div>

              <button
                type="submit"
                style={{ backgroundColor: theme.accent }}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 text-sm font-bold text-[#FFFFFF] shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
              >
                Confirmar pedido contra reembolso — {formatEUR(selectedPack.price)}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#71717A]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>Pagas {formatEUR(selectedPack.price)} al repartidor al recibir tu pedido</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
};
