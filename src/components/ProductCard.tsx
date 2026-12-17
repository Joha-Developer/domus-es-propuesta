import React from 'react';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../data/catalog';
import { useRouter } from '../context/RouterContext';
import { useCart } from '../context/CartContext';
import { assetUrl, formatEUR } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate } = useRouter();
  const { addItem } = useCart();

  return (
    <article
      role="link"
      tabIndex={0}
      aria-label={`Ver ${product.name}`}
      onClick={() => product.route && navigate(product.route)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
          e.preventDefault();
          if (product.route) navigate(product.route);
        }
      }}
      className="group flex h-full min-w-0 cursor-pointer flex-col bg-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E10] focus-visible:ring-offset-2"
    >
      {/* Visual (1/1) */}
      <div className="relative block aspect-square w-full overflow-hidden rounded-sm bg-[#F6F6F7]">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          loading="lazy"
          className="aspect-square h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addItem({
              id: product.id,
              name: product.name,
              subtitle: product.subtitle,
              price: product.price,
              compareAt: product.compareAt,
              image: product.image,
              visualKey: product.visualKey,
            });
          }}
          aria-label={`Añadir ${product.name} al carrito`}
          className="absolute right-2.5 bottom-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#FFFFFF]/95 text-[#0E0E10] shadow-xs backdrop-blur-xs transition-colors hover:bg-[#0E0E10] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10] sm:hidden"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-between pt-3 sm:pt-3.5">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#0E0E10] transition-colors group-hover:text-[#52525B] sm:text-base">
            {product.name}
          </h3>

          <div className="mt-1 flex min-w-0 items-center justify-between gap-x-2 text-[11px] sm:text-xs">
            <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[#71717A]">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: product.accentHex }}
                aria-hidden="true"
              />
              <span className="truncate">{product.department}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#52525B]">
              <Star
                className="h-3 w-3 fill-[#D97706] text-[#D97706] sm:h-3.5 sm:w-3.5"
                aria-hidden="true"
              />
              <span className="tabular-nums">{product.rating}</span>
            </span>
          </div>

          <p className="mt-1 hidden line-clamp-1 text-xs leading-relaxed text-[#52525B] sm:block">
            {product.subtitle}
          </p>
        </div>

        <div className="mt-2 min-w-0 sm:mt-3">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:gap-2">
            <span className="tabular-nums text-sm font-extrabold text-[#0E0E10] sm:text-base">
              {formatEUR(product.price)}
            </span>
            <span className="tabular-nums text-[11px] text-[#71717A] line-through sm:text-xs">
              {formatEUR(product.compareAt)}
            </span>
            <span className="tabular-nums text-[11px] font-semibold text-[#52525B]">
              -{product.discountPct}%
            </span>
          </div>

          <div className="mt-3 hidden min-w-0 items-center gap-2 sm:flex">
            <span className="inline-flex min-h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0E0E10] px-3 text-xs font-bold text-[#FFFFFF] transition-colors group-hover:bg-[#18181B]">
              <span className="truncate">Ver producto</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addItem({
                  id: product.id,
                  name: product.name,
                  subtitle: product.subtitle,
                  price: product.price,
                  compareAt: product.compareAt,
                  image: product.image,
                  visualKey: product.visualKey,
                });
              }}
              aria-label={`Añadir ${product.name} al carrito`}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-3 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#F6F6F7]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
