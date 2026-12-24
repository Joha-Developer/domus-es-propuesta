import React, { useMemo, useState } from 'react';
import {
  Check,
  CreditCard,
  Minus,
  Plus,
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
    helper: 'Pagas en efectivo al mensajero al recibir tu pedido.',
    icon: Truck,
  },
  {
    id: 'Bizum',
    label: 'Bizum',
    helper: 'Confirmación instantánea desde tu móvil sin comisiones.',
    icon: Smartphone,
  },
  {
    id: 'Tarjeta',
    label: 'Tarjeta',
    helper: 'Visa / Mastercard · Pago cifrado SSL sin comisiones.',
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
      className="my-0 mr-0 ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-[100vw] overflow-hidden rounded-none border-l border-[#E5DDD2] bg-[#FAF8F4] p-0 text-[#1C1917] sm:max-w-[440px]"
    >
      <div className="flex h-full max-h-[100dvh] min-h-0 w-full min-w-0 flex-col bg-[#FAF8F4]">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#E5DDD2] bg-[#FAF8F4] px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#1B3B5A]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="dm-display truncate text-lg font-semibold text-[#1C1917]"
            >
              Tu cesta{' '}
              <span className="dm-price font-sans text-sm font-medium text-[#57534E]">
                ({totalItems})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar cesta"
            autoFocus
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#1C1917] transition-colors hover:bg-[#F1ECE4]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body con scroll nativo aislado */}
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y bg-[#FAF8F4] px-4 py-4 sm:px-5 sm:py-5"
        >
          {confirmedOrder ? (
            <div className="rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-5 text-left sm:p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B3B5A] text-[#FAF8F4]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                Pedido registrado
              </p>
              <p className="dm-display dm-price mt-1 text-2xl font-semibold text-[#1C1917]">
                {confirmedOrder.orderNumber}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Confirmados{' '}
                <strong className="font-semibold text-[#1C1917]">
                  {confirmedOrder.itemCount}{' '}
                  {confirmedOrder.itemCount === 1 ? 'artículo' : 'artículos'}
                </strong>{' '}
                por{' '}
                <strong className="dm-price font-semibold text-[#1C1917]">
                  {formatEUR(confirmedOrder.total)}
                </strong>{' '}
                mediante{' '}
                <strong className="font-semibold text-[#1C1917]">
                  {confirmedOrder.method}
                </strong>
                .
              </p>
              <p className="mt-4 border-t border-[#E5DDD2] pt-3.5 text-xs leading-relaxed text-[#57534E]">
                Entrega estimada en 48–72 h laborables · Envío gratis.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#1B3B5A] px-4 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
              >
                Seguir explorando
              </button>
            </div>
          ) : (
            <div className="flex min-w-0 flex-col gap-5">
              {items.length === 0 ? (
                <div className="flex min-w-0 flex-col items-start rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-6 text-left">
                  <p className="dm-display text-lg font-semibold text-[#1C1917]">
                    Tu cesta está vacía
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                    Envío gratuito en 48–72 h en España.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate('/', { anchor: 'catalogo' });
                    }}
                    className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#1B3B5A] px-5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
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
                        className="flex min-w-0 gap-3 rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-3 sm:gap-3.5 sm:p-3.5"
                      >
                        <div className="aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E5DDD2] bg-[#F1ECE4] sm:h-20 sm:w-20">
                          <ProductVisual
                            visualKey={item.visualKey}
                            image={item.image}
                            alt={item.name}
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex min-w-0 items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#1C1917]">
                                {item.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-xs text-[#57534E]">
                                {item.subtitle}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Eliminar ${item.name} de la cesta`}
                              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-[#F1ECE4] hover:text-[#1C1917]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex min-w-0 flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex shrink-0 items-center rounded-lg border border-[#E5DDD2] bg-[#FAF8F4]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                aria-label={`Restar cantidad de ${item.name}`}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-l-lg text-[#1C1917] transition-colors hover:bg-[#F1ECE4]"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="dm-price min-w-8 border-x border-[#E5DDD2] text-center text-xs font-semibold text-[#1C1917]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                aria-label={`Sumar cantidad de ${item.name}`}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-r-lg text-[#1C1917] transition-colors hover:bg-[#F1ECE4]"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="dm-price flex min-w-0 flex-wrap items-baseline justify-end gap-x-1.5 gap-y-0.5 text-right">
                              <span className="text-sm font-semibold text-[#1C1917]">
                                {formatEUR(item.price * item.quantity)}
                              </span>
                              {item.compareAt && item.compareAt > item.price && (
                                <span className="text-xs text-[#57534E] line-through">
                                  {formatEUR(item.compareAt * item.quantity)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Selector compacto grid-cols-3 */}
                  <div className="min-w-0 rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                      Método de pago
                    </p>
                    <div
                      role="radiogroup"
                      aria-label="Método de pago"
                      className="mt-2.5 grid grid-cols-3 gap-2"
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
                            className={`flex min-h-[56px] min-w-0 flex-col items-center justify-center gap-1 rounded-lg border px-1.5 py-2 text-center transition-colors ${
                              active
                                ? 'border-[#1B3B5A] bg-[#1B3B5A] text-[#FAF8F4]'
                                : 'border-[#E5DDD2] bg-[#FAF8F4] text-[#1C1917] hover:border-[#CFC4B4] hover:bg-[#F1ECE4]'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? 'text-[#FAF8F4]' : 'text-[#57534E]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="w-full break-words text-[11px] font-semibold leading-tight">
                              {option.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-xs leading-snug text-[#57534E]">
                      {activePaymentOption.helper}
                    </p>
                  </div>
                </div>
              )}

              {/* Recomendaciones dinámicas 1:1 */}
              {recommendedProducts.length > 0 && (
                <section aria-labelledby="cart-recommended-heading" className="min-w-0">
                  <div className="flex min-w-0 items-center justify-between gap-2 pb-2.5">
                    <h3
                      id="cart-recommended-heading"
                      className="min-w-0 truncate text-xs font-semibold uppercase tracking-[0.08em] text-[#57534E]"
                    >
                      {items.length === 0 ? 'Selección recomendada' : 'Completa tu pedido'}
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-[#1B3B5A]">
                      Envío gratis
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {recommendedProducts.map((product) => (
                      <li
                        key={product.id}
                        className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-2.5 sm:gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            navigate(product.route);
                          }}
                          aria-label={`Ver ${product.name}`}
                          className="group flex min-w-0 flex-1 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] sm:gap-3"
                        >
                          <img
                            src={assetUrl(product.image)}
                            alt={product.name}
                            loading="lazy"
                            className="aspect-square h-14 w-14 shrink-0 rounded-lg border border-[#E5DDD2] bg-[#F1ECE4] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-1 text-sm font-semibold text-[#1C1917] group-hover:text-[#1B3B5A] group-hover:underline">
                              {product.name}
                            </p>
                            <div className="dm-price mt-0.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                              <span className="text-xs font-semibold text-[#1C1917]">
                                {formatEUR(product.price)}
                              </span>
                              {product.compareAt > product.price && (
                                <>
                                  <span className="text-[11px] text-[#57534E] line-through">
                                    {formatEUR(product.compareAt)}
                                  </span>
                                  <span className="text-[11px] font-semibold text-[#C2572A]">
                                    −{product.discountPct}%
                                  </span>
                                </>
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
                          aria-label={`Añadir ${product.name} a la cesta`}
                          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#1B3B5A] px-3.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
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
          <div className="shrink-0 border-t border-[#E5DDD2] bg-[#F1ECE4]/70 p-4 sm:p-5">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex min-w-0 items-center justify-between gap-2 text-[#57534E]">
                <span>Subtotal</span>
                <span className="dm-price font-medium text-[#1C1917]">
                  {formatEUR(subtotal)}
                </span>
              </div>
              <div className="flex min-w-0 items-center justify-between gap-2 text-[#57534E]">
                <span>Envío 48–72 h en España</span>
                <span className="dm-price font-semibold text-[#1B3B5A]">0,00 € (Gratis)</span>
              </div>
              <div className="flex min-w-0 items-center justify-between gap-2 border-t border-[#E5DDD2] pt-2 text-sm font-semibold text-[#1C1917] sm:text-base">
                <span>Total (IVA incluido)</span>
                <span className="dm-price">{formatEUR(subtotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmOrder}
              className="mt-3.5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#1B3B5A] px-4 py-2.5 text-center text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
            >
              Confirmar pedido ({paymentMethod}) — {formatEUR(subtotal)}
            </button>

            <p className="mt-2.5 text-center text-xs text-[#57534E]">
              30 días de prueba en España
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
};
