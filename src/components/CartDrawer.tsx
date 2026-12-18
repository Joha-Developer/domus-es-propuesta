import React, { useMemo, useState } from 'react';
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
import { PRODUCTS, Product, ProductVisualKey } from '../data/catalog';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { assetUrl, formatEUR, generateDemoOrderNumber } from '../utils/format';
import { ProductVisual } from './ProductVisual';

const PRIORITY_VISUAL_KEYS: ProductVisualKey[] = [
  'brasa',
  'babynap',
  'eyeprint',
  'mandaled',
  'feura',
  'barkstop',
];

function getRecommendedProducts(
  cartItems: { id: string; visualKey: ProductVisualKey }[],
  limit = 4
): Product[] {
  const cartIds = new Set(cartItems.map((item) => item.id));
  const cartKeys = new Set(cartItems.map((item) => item.visualKey));

  const available = PRODUCTS.filter(
    (product) => !cartIds.has(product.id) && !cartKeys.has(product.visualKey)
  );

  const priorityRank = new Map<ProductVisualKey, number>(
    PRIORITY_VISUAL_KEYS.map((key, idx) => [key, idx])
  );

  const prioritized = [...available].sort((a, b) => {
    const rankA = priorityRank.get(a.visualKey) ?? Number.MAX_SAFE_INTEGER;
    const rankB = priorityRank.get(b.visualKey) ?? Number.MAX_SAFE_INTEGER;
    return rankA - rankB;
  });

  const selected: Product[] = [];
  const usedDepartments = new Set<string>();

  for (const product of prioritized) {
    if (selected.length >= limit) break;
    if (!usedDepartments.has(product.department)) {
      selected.push(product);
      usedDepartments.add(product.department);
    }
  }

  if (selected.length < limit) {
    const selectedIds = new Set(selected.map((p) => p.id));
    for (const product of prioritized) {
      if (selected.length >= limit) break;
      if (!selectedIds.has(product.id)) {
        selected.push(product);
        selectedIds.add(product.id);
      }
    }
  }

  return selected;
}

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
    label: 'Tarjeta',
    helper: 'Visa / Mastercard · Pago cifrado SSL 100% seguro',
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
    addItem,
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

  const recommendedProducts = useMemo(() => getRecommendedProducts(items, 4), [items]);
  const activePaymentOption =
    PAYMENT_OPTIONS.find((option) => option.id === paymentMethod) ?? PAYMENT_OPTIONS[0];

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
      data-lenis-prevent
      aria-labelledby="cart-drawer-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="my-0 mr-0 ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-[100vw] overflow-hidden border-l border-[#E4E4E7] bg-white p-0 text-[#0E0E10] shadow-2xl sm:max-w-[440px]"
    >
      <div className="flex h-full max-h-[100dvh] min-h-0 w-full min-w-0 flex-col bg-white">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#E4E4E7] bg-[#FFFFFF] px-4 py-3 sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 shrink-0 text-[#0E0E10]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="truncate text-base font-bold text-[#0E0E10]">
              Tu carrito <span className="tabular-nums text-[#71717A]">({totalItems})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar carrito"
            autoFocus
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#52525B] transition-colors hover:bg-[#F6F6F7] hover:text-[#0E0E10]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y bg-[#F6F6F7] px-3.5 py-3.5 sm:px-5 sm:py-5"
        >
          {confirmedOrder ? (
            <div className="rounded-2xl border border-[#15803D]/25 bg-[#ECFDF5] p-5 text-center sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-[#FFFFFF]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                Solicitud de pedido registrada
              </p>
              <p className="tabular-nums mt-1 text-2xl font-extrabold text-[#0E0E10]">
                {confirmedOrder.orderNumber}
              </p>
              <p className="mt-2 text-sm text-[#52525B]">
                Hemos confirmado tus{' '}
                <span className="font-semibold text-[#0E0E10]">
                  {confirmedOrder.itemCount}{' '}
                  {confirmedOrder.itemCount === 1 ? 'artículo' : 'artículos'}
                </span>{' '}
                por{' '}
                <span className="tabular-nums font-semibold text-[#0E0E10]">
                  {formatEUR(confirmedOrder.total)}
                </span>{' '}
                mediante <span className="font-semibold text-[#0E0E10]">{confirmedOrder.method}</span>.
              </p>
              <div className="mt-4 rounded-xl bg-[#FFFFFF] p-3.5 text-left text-xs text-[#52525B]">
                <p className="font-semibold text-[#0E0E10]">Próximo paso de envío en España:</p>
                <p className="mt-1">
                  Preparación en almacén en 24 h laborables y entrega estimada en 48–72 h laborables
                  con envío gratuito.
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
          ) : (
            <div className="flex min-w-0 flex-col gap-5">
              {items.length === 0 ? (
                <div className="flex min-w-0 flex-col items-center rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-7 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6F6F7] text-[#71717A]">
                    <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-base font-bold text-[#0E0E10]">Tu carrito está vacío</p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#52525B]">
                    Añade cualquier artículo con un clic o explora todo el catálogo con envío gratis en España.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate('/', { anchor: 'catalogo' });
                    }}
                    className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-4 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7]"
                  >
                    Explorar catálogo
                  </button>
                </div>
              ) : (
                <div className="min-w-0 space-y-4">
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="flex min-w-0 gap-3 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-3 sm:gap-3.5 sm:p-3.5"
                      >
                        <div className="aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F6F6F7] sm:h-20 sm:w-20">
                          <ProductVisual
                            visualKey={item.visualKey}
                            image={item.image}
                            alt={item.name}
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex min-w-0 items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-sm font-bold leading-snug text-[#0E0E10]">
                                {item.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-xs text-[#71717A]">
                                {item.subtitle}
                              </p>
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

                          <div className="mt-2.5 flex min-w-0 flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex shrink-0 items-center rounded-lg border border-[#E4E4E7] bg-[#F6F6F7]">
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

                            <div className="flex min-w-0 flex-wrap items-baseline justify-end gap-x-1.5 gap-y-0.5 text-right">
                              <span className="tabular-nums text-sm font-extrabold text-[#0E0E10]">
                                {formatEUR(item.price * item.quantity)}
                              </span>
                              {item.compareAt && (
                                <span className="tabular-nums text-[11px] text-[#71717A] line-through">
                                  {formatEUR(item.compareAt * item.quantity)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="min-w-0 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-3 sm:p-3.5">
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#52525B]">
                        Método de pago
                      </p>
                      <span className="shrink-0 text-[11px] font-medium text-[#15803D]">
                        Sin comisiones
                      </span>
                    </div>
                    <div
                      role="radiogroup"
                      aria-label="Método de pago"
                      className="mt-2 grid grid-cols-3 gap-1.5"
                    >
                      {PAYMENT_OPTIONS.map((option) => {
                        const Icon = option.icon;
                        const active = paymentMethod === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setPaymentMethod(option.id)}
                            className={`flex min-h-[52px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-2 text-center transition-colors sm:px-2 sm:py-2.5 ${
                              active
                                ? 'border-[#0E0E10] bg-[#0E0E10] text-[#FFFFFF]'
                                : 'border-[#E4E4E7] bg-[#F6F6F7] text-[#0E0E10] hover:border-[#D4D4D8] hover:bg-[#FFFFFF]'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? 'text-[#FFFFFF]' : 'text-[#52525B]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="w-full break-words text-[11px] font-bold leading-tight sm:text-xs">
                              {option.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-[11px] leading-snug text-[#52525B]">
                      {activePaymentOption.helper}
                    </p>
                  </div>
                </div>
              )}

              {/* Cross-sell / Productos recomendados */}
              {recommendedProducts.length > 0 && (
                <section aria-labelledby="cart-recommended-heading" className="min-w-0">
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <h3
                      id="cart-recommended-heading"
                      className="min-w-0 truncate text-xs font-bold uppercase tracking-wider text-[#52525B]"
                    >
                      {items.length === 0 ? 'Productos recomendados' : 'Completa tu pedido'}
                    </h3>
                    <span className="shrink-0 text-[11px] font-medium text-[#71717A]">
                      Envío gratis
                    </span>
                  </div>

                  <ul className="mt-2.5 space-y-2.5">
                    {recommendedProducts.map((product) => (
                      <li
                        key={product.id}
                        className="flex min-w-0 items-center gap-2.5 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-2.5 transition-colors hover:border-[#D4D4D8] sm:gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            navigate(product.route);
                          }}
                          aria-label={`Ver ${product.name}`}
                          className="group flex min-w-0 flex-1 items-center gap-2.5 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:gap-3"
                        >
                          <img
                            src={assetUrl(product.image)}
                            alt={product.name}
                            loading="lazy"
                            className="h-14 w-14 aspect-square shrink-0 rounded-lg border border-[#E4E4E7] bg-[#F6F6F7] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-1 text-sm font-semibold text-[#0E0E10] group-hover:underline">
                              {product.name}
                            </p>
                            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                              <span className="tabular-nums text-xs font-extrabold text-[#0E0E10]">
                                {formatEUR(product.price)}
                              </span>
                              {product.compareAt > product.price && (
                                <span className="tabular-nums text-[11px] text-[#71717A] line-through">
                                  {formatEUR(product.compareAt)}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            addItem(
                              {
                                id: product.id,
                                name: product.name,
                                subtitle: product.subtitle,
                                price: product.price,
                                compareAt: product.compareAt,
                                image: product.image,
                                visualKey: product.visualKey,
                              },
                              1,
                              false
                            )
                          }
                          aria-label={`Añadir ${product.name} al carrito`}
                          className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-xl bg-[#0E0E10] px-3 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                        >
                          + Añadir
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && !confirmedOrder && (
          <div className="shrink-0 border-t border-[#E4E4E7] bg-[#FFFFFF] p-3.5 sm:p-5">
            <div className="space-y-1 text-xs sm:space-y-1.5 sm:text-sm">
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 text-[#52525B]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#0E0E10]">
                  {formatEUR(subtotal)}
                </span>
              </div>
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 text-[#52525B]">
                <span>Envío 48–72 h en España</span>
                <span className="tabular-nums font-bold text-[#15803D]">0,00 € (Gratis)</span>
              </div>
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-[#E4E4E7] pt-1.5 text-sm font-extrabold text-[#0E0E10] sm:pt-2 sm:text-base">
                <span>Total (IVA incluido)</span>
                <span className="tabular-nums">{formatEUR(subtotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmOrder}
              className="mt-2.5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#0E0E10] px-4 py-2 text-center text-sm font-bold leading-snug text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:mt-3.5 sm:min-h-12 sm:py-2.5"
            >
              Confirmar pedido ({paymentMethod}) — {formatEUR(subtotal)}
            </button>

            <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#71717A] sm:mt-2.5">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
              <span>30 días de prueba · Sin recargos ocultos</span>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
};
