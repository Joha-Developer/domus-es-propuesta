import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { PaymentMethod, useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { formatEUR, generateDemoOrderNumber } from '../utils/format';
import { ProductVisual } from './ProductVisual';

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  helper: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'Contra reembolso',
    label: 'Contra reembolso',
    helper: 'Pagas en efectivo al mensajero al recibir tu pedido',
    icon: Truck,
  },
  {
    id: 'Bizum',
    label: 'Bizum',
    helper: 'Confirmación instantánea desde tu móvil sin comisiones',
    icon: Smartphone,
  },
  {
    id: 'Tarjeta',
    label: 'Tarjeta (Visa / Mastercard)',
    helper: 'Pago cifrado SSL 100% seguro',
    icon: CreditCard,
  },
];

export const CartDrawer: React.FC = () => {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    paymentMethod,
    setPaymentMethod,
  } = useCart();
  const { navigate } = useRouter();

  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    method: PaymentMethod;
    itemCount: number;
  } | null>(null);

  const handleClose = () => {
    setConfirmedOrder(null);
    closeDrawer();
  };

  const dialogRef = useNativeDialog(isDrawerOpen, handleClose);

  const handleConfirmOrder = () => {
    if (items.length === 0) return;
    const orderNumber = generateDemoOrderNumber();
    setConfirmedOrder({
      orderNumber,
      total: subtotal,
      method: paymentMethod,
      itemCount: totalItems,
    });
    clearCart();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-drawer-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="my-0 mr-0 ml-auto h-full max-h-none w-full max-w-[440px] border-l border-[#E4E4E7] bg-[#F6F6F7] p-0 text-[#0E0E10] shadow-2xl"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4E4E7] bg-[#FFFFFF] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0E0E10]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="text-base font-bold text-[#0E0E10]">
              Tu carrito <span className="tabular-nums text-[#71717A]">({totalItems})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar carrito"
            autoFocus
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#52525B] transition-colors hover:bg-[#F6F6F7] hover:text-[#0E0E10]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedOrder ? (
            <div className="rounded-2xl border border-[#15803D]/25 bg-[#ECFDF5] p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-[#FFFFFF]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                Pedido demo registrado
              </p>
              <p className="tabular-nums mt-1 text-2xl font-extrabold text-[#0E0E10]">
                {confirmedOrder.orderNumber}
              </p>
              <p className="mt-2 text-sm text-[#52525B]">
                Hemos confirmado tus{' '}
                <span className="font-semibold text-[#0E0E10]">
                  {confirmedOrder.itemCount} {confirmedOrder.itemCount === 1 ? 'artículo' : 'artículos'}
                </span>{' '}
                por <span className="tabular-nums font-semibold text-[#0E0E10]">{formatEUR(confirmedOrder.total)}</span>{' '}
                mediante <span className="font-semibold text-[#0E0E10]">{confirmedOrder.method}</span>.
              </p>
              <div className="mt-4 rounded-xl bg-[#FFFFFF] p-3.5 text-left text-xs text-[#52525B]">
                <p className="font-semibold text-[#0E0E10]">Próximo paso de envío en España:</p>
                <p className="mt-1">
                  Preparación en almacén en 24 h laborables y entrega estimada en 48–72 h laborables con envío gratuito.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#0E0E10] px-4 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#18181B]"
              >
                Seguir explorando
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#71717A] shadow-xs">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base font-bold text-[#0E0E10]">Tu carrito está vacío</p>
              <p className="mt-1.5 max-w-xs text-sm text-[#52525B]">
                Añade cualquier producto del catálogo o visita las landings de Brasa y BabyNap.
              </p>
              <div className="mt-6 flex w-full max-w-xs flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    navigate('/brasa');
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#C84B28] px-4 text-sm font-semibold text-[#FFFFFF] transition-opacity hover:opacity-90"
                >
                  Ver Barbacoa Brasa — 39,99 €
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    navigate('/babynap');
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#3F7D6B] px-4 text-sm font-semibold text-[#FFFFFF] transition-opacity hover:opacity-90"
                >
                  Ver Cojín BabyNap — 36,99 €
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    navigate('/', { anchor: 'catalogo' });
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7]"
                >
                  Explorar catálogo
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-3.5"
                  >
                    <div className="aspect-square h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F6F6F7]">
                      <ProductVisual visualKey={item.visualKey} image={item.image} alt={item.name} />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#0E0E10]">{item.name}</p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#71717A]">{item.subtitle}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Eliminar ${item.name} del carrito`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#71717A] transition-colors hover:bg-[#F6F6F7] hover:text-[#0E0E10]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-[#E4E4E7] bg-[#F6F6F7]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Restar cantidad de ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#52525B] hover:text-[#0E0E10]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-nums min-w-6 text-center text-xs font-bold text-[#0E0E10]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Sumar cantidad de ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#52525B] hover:text-[#0E0E10]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="tabular-nums text-sm font-extrabold text-[#0E0E10]">
                            {formatEUR(item.price * item.quantity)}
                          </p>
                          {item.compareAt && (
                            <p className="tabular-nums text-[11px] text-[#71717A] line-through">
                              {formatEUR(item.compareAt * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                  Elige cómo prefieres pagar
                </p>
                <div className="mt-3 space-y-2">
                  {PAYMENT_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const active = paymentMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPaymentMethod(option.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#0E0E10] bg-[#F6F6F7]'
                            : 'border-[#E4E4E7] bg-[#FFFFFF] hover:border-[#D4D4D8]'
                        }`}
                      >
                        <Icon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            active ? 'text-[#0E0E10]' : 'text-[#52525B]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#0E0E10]">{option.label}</span>
                            <span
                              className={`h-4 w-4 rounded-full border-2 ${
                                active ? 'border-[#0E0E10] bg-[#0E0E10]' : 'border-[#D4D4D8] bg-[#FFFFFF]'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-0.5 text-xs text-[#52525B]">{option.helper}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && !confirmedOrder && (
          <div className="border-t border-[#E4E4E7] bg-[#FFFFFF] px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#52525B]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#0E0E10]">{formatEUR(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-[#52525B]">
                <span>Envío 48–72 h en España</span>
                <span className="tabular-nums font-bold text-[#15803D]">0,00 € (Gratis)</span>
              </div>
              <div className="flex items-center justify-between border-t border-[#E4E4E7] pt-2 text-base font-extrabold text-[#0E0E10]">
                <span>Total (IVA incluido)</span>
                <span className="tabular-nums">{formatEUR(subtotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmOrder}
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#0E0E10] px-5 text-sm font-bold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
            >
              Confirmar pedido ({paymentMethod}) — {formatEUR(subtotal)}
            </button>

            <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#71717A]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
              <span>30 días de prueba · Sin recargos ocultos</span>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
};
