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
      className="my-0 mr-0 ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-[100vw] overflow-hidden rounded-none border-l border-[#0C0C0C] bg-[#FAFAFA] p-0 text-[#0C0C0C] sm:max-w-[440px]"
    >
      <div className="flex h-full max-h-[100dvh] min-h-0 w-full min-w-0 flex-col bg-[#FAFAFA]">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#0C0C0C] bg-[#FAFAFA] px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#0C0C0C]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="dm-display truncate text-base font-bold uppercase tracking-[0.04em] text-[#0C0C0C]"
            >
              Tu cesta <span className="dm-mono text-sm font-normal text-[#52524E]">[{totalItems}]</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar cesta"
            autoFocus
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-none border border-transparent text-[#0C0C0C] transition-colors hover:border-[#0C0C0C] hover:bg-[#F2F2F0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body con scroll nativo aislado */}
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y bg-[#F2F2F0] px-4 py-4 sm:px-5 sm:py-5"
        >
          {confirmedOrder ? (
            <div className="rounded-none border border-[#0C0C0C] bg-[#FAFAFA] p-5 text-left sm:p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center bg-[#0C0C0C] text-[#FAFAFA]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="dm-mono mt-4 text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                Pedido registrado
              </p>
              <p className="dm-mono mt-1 text-2xl font-bold text-[#0C0C0C]">
                {confirmedOrder.orderNumber}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
                Confirmados{' '}
                <strong className="font-semibold text-[#0C0C0C]">
                  {confirmedOrder.itemCount}{' '}
                  {confirmedOrder.itemCount === 1 ? 'artículo' : 'artículos'}
                </strong>{' '}
                por{' '}
                <strong className="dm-mono font-semibold text-[#0C0C0C]">
                  {formatEUR(confirmedOrder.total)}
                </strong>{' '}
                mediante{' '}
                <strong className="font-semibold text-[#0C0C0C]">
                  {confirmedOrder.method}
                </strong>
                .
              </p>
              <div className="mt-4 border-t border-[#D4D4CE] pt-3.5 text-xs leading-relaxed text-[#52524E]">
                <p className="font-semibold text-[#0C0C0C]">Próximo paso en España:</p>
                <p className="mt-1">
                  Preparación en almacén en 24 h laborables y entrega estimada en 48–72 h
                  laborables con envío gratuito.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-none bg-[#0C0C0C] px-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#FAFAFA] transition-colors hover:bg-[#262624]"
              >
                Seguir explorando
              </button>
            </div>
          ) : (
            <div className="flex min-w-0 flex-col gap-5">
              {items.length === 0 ? (
                <div className="flex min-w-0 flex-col items-start border border-[#0C0C0C] bg-[#FAFAFA] p-6 text-left">
                  <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                    Estado [00]
                  </p>
                  <p className="mt-2 text-base font-bold text-[#0C0C0C]">Tu cesta está vacía</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52524E]">
                    Añade cualquier artículo con un clic o explora los 18 productos del catálogo
                    con envío gratuito en España.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate('/', { anchor: 'catalogo' });
                    }}
                    className="mt-4 inline-flex min-h-11 items-center justify-center rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
                  >
                    Explorar catálogo
                  </button>
                </div>
              ) : (
                <div className="min-w-0 space-y-4">
                  <ul className="border-t border-l border-[#0C0C0C]">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="flex min-w-0 gap-3 border-r border-b border-[#0C0C0C] bg-[#FAFAFA] p-3 sm:gap-3.5 sm:p-3.5"
                      >
                        <div className="aspect-square h-16 w-16 shrink-0 overflow-hidden border border-[#D4D4CE] bg-[#F2F2F0] sm:h-20 sm:w-20">
                          <ProductVisual
                            visualKey={item.visualKey}
                            image={item.image}
                            alt={item.name}
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex min-w-0 items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#0C0C0C]">
                                {item.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-xs text-[#52524E]">
                                {item.subtitle}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Eliminar ${item.name} de la cesta`}
                              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-none text-[#52524E] transition-colors hover:bg-[#F2F2F0] hover:text-[#0C0C0C]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex min-w-0 flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex shrink-0 items-center border border-[#0C0C0C] bg-[#FAFAFA]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                aria-label={`Restar cantidad de ${item.name}`}
                                className="inline-flex h-11 w-11 items-center justify-center text-[#0C0C0C] hover:bg-[#F2F2F0]"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="dm-mono min-w-7 border-x border-[#D4D4CE] text-center text-xs font-semibold text-[#0C0C0C]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                aria-label={`Sumar cantidad de ${item.name}`}
                                className="inline-flex h-11 w-11 items-center justify-center text-[#0C0C0C] hover:bg-[#F2F2F0]"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="dm-mono flex min-w-0 flex-wrap items-baseline justify-end gap-x-1.5 gap-y-0.5 text-right">
                              <span className="text-sm font-semibold text-[#0C0C0C]">
                                {formatEUR(item.price * item.quantity)}
                              </span>
                              {item.compareAt && item.compareAt > item.price && (
                                <span className="text-[11px] text-[#52524E] line-through">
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
                  <div className="min-w-0 border border-[#0C0C0C] bg-[#FAFAFA] p-3 sm:p-3.5">
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
                        Método de pago
                      </p>
                      <span className="dm-mono shrink-0 text-[11px] text-[#0C0C0C]">
                        Sin comisiones
                      </span>
                    </div>
                    <div
                      role="radiogroup"
                      aria-label="Método de pago"
                      className="mt-2.5 grid grid-cols-3 gap-1.5"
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
                            className={`flex min-h-[54px] min-w-0 flex-col items-center justify-center gap-1 rounded-none border px-1.5 py-2 text-center transition-colors ${
                              active
                                ? 'border-[#0C0C0C] bg-[#0C0C0C] text-[#FAFAFA]'
                                : 'border-[#D4D4CE] bg-[#FAFAFA] text-[#0C0C0C] hover:border-[#0C0C0C]'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? 'text-[#FAFAFA]' : 'text-[#52524E]'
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
                    <p className="mt-2 text-[11px] leading-snug text-[#52524E]">
                      {activePaymentOption.helper}
                    </p>
                  </div>
                </div>
              )}

              {/* Recomendaciones dinámicas 1:1 */}
              {recommendedProducts.length > 0 && (
                <section aria-labelledby="cart-recommended-heading" className="min-w-0">
                  <div className="flex min-w-0 items-center justify-between gap-2 pb-2">
                    <h3
                      id="cart-recommended-heading"
                      className="dm-mono min-w-0 truncate text-[11px] uppercase tracking-[0.1em] text-[#52524E]"
                    >
                      {items.length === 0 ? 'Selección recomendada' : 'Completa tu pedido'}
                    </h3>
                    <span className="dm-mono shrink-0 text-[11px] text-[#0C0C0C]">
                      Envío gratis
                    </span>
                  </div>

                  <ul className="border-t border-l border-[#D4D4CE]">
                    {recommendedProducts.map((product) => (
                      <li
                        key={product.id}
                        className="flex min-w-0 items-center gap-2.5 border-r border-b border-[#D4D4CE] bg-[#FAFAFA] p-2.5 sm:gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            navigate(product.route);
                          }}
                          aria-label={`Ver ${product.name}`}
                          className="group flex min-w-0 flex-1 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C] sm:gap-3"
                        >
                          <img
                            src={assetUrl(product.image)}
                            alt={product.name}
                            loading="lazy"
                            className="aspect-square h-14 w-14 shrink-0 border border-[#D4D4CE] bg-[#F2F2F0] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-1 text-sm font-semibold text-[#0C0C0C] group-hover:underline">
                              {product.name}
                            </p>
                            <div className="dm-mono mt-0.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                              <span className="text-xs font-semibold text-[#0C0C0C]">
                                {formatEUR(product.price)}
                              </span>
                              {product.compareAt > product.price && (
                                <>
                                  <span className="text-[11px] text-[#52524E] line-through">
                                    {formatEUR(product.compareAt)}
                                  </span>
                                  <span className="text-[11px] font-semibold text-[#9E2A2B]">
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
                          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-none bg-[#0C0C0C] px-3 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#262624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C]"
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
          <div className="shrink-0 border-t border-[#0C0C0C] bg-[#FAFAFA] p-4 sm:p-5">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex min-w-0 items-center justify-between gap-2 text-[#52524E]">
                <span>Subtotal</span>
                <span className="dm-mono font-medium text-[#0C0C0C]">
                  {formatEUR(subtotal)}
                </span>
              </div>
              <div className="flex min-w-0 items-center justify-between gap-2 text-[#52524E]">
                <span>Envío 48–72 h en España</span>
                <span className="dm-mono font-semibold text-[#0C0C0C]">0,00 € (Gratis)</span>
              </div>
              <div className="flex min-w-0 items-center justify-between gap-2 border-t border-[#D4D4CE] pt-2 text-sm font-bold text-[#0C0C0C] sm:text-base">
                <span>Total (IVA incluido)</span>
                <span className="dm-mono">{formatEUR(subtotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmOrder}
              className="mt-3.5 inline-flex min-h-12 w-full items-center justify-center rounded-none bg-[#0C0C0C] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C] sm:text-sm"
            >
              Confirmar pedido ({paymentMethod}) — {formatEUR(subtotal)}
            </button>

            <p className="dm-mono mt-2.5 text-center text-[11px] text-[#52524E]">
              30 días de prueba · Sin recargos ocultos
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
};
