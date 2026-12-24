import React from 'react';
import { Product } from '../data/catalog';
import { PRODUCT_LANDINGS_MAP } from '../data/landings';
import { useRouter } from '../context/RouterContext';
import { useCart } from '../context/CartContext';
import { assetUrl, formatEUR } from '../utils/format';

interface ProductCardProps {
  product: Product;
  eager?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, eager = false }) => {
  const { navigate } = useRouter();
  const { addItem } = useCart();

  const landing = PRODUCT_LANDINGS_MAP[product.visualKey];
  const secondSlideSrc = landing?.gallerySlides?.[1]?.src;
  const hoverImage =
    secondSlideSrc && secondSlideSrc !== product.image ? secondSlideSrc : undefined;
  const hasDiscount = product.compareAt > product.price && product.discountPct > 0;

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
      className="dm-card group flex h-full min-w-0 cursor-pointer flex-col border-r border-b border-[#D4D4CE] bg-[#FAFAFA] transition-colors hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0C0C0C]"
    >
      {/* Visual 1:1 sin recortes con swap a la 2.ª foto en :hover */}
      <div className="dm-card-media relative aspect-square w-full overflow-hidden border-b border-[#D4D4CE] bg-[#F2F2F0]">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover"
        />
        {hoverImage && (
          <img
            src={assetUrl(hoverImage)}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="dm-card-secondary absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>

      {/* Contenido alineado para mantener precio y acción al pie */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div className="min-w-0">
          <p className="dm-mono truncate text-[10px] uppercase tracking-[0.1em] text-[#52524E]">
            {product.department}
          </p>
          <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-[#0C0C0C] sm:text-[15px]">
            {product.name}
          </h3>
        </div>

        <div className="mt-4 flex min-w-0 flex-col gap-3">
          <div className="dm-mono flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm font-semibold text-[#0C0C0C] sm:text-[15px]">
              {formatEUR(product.price)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xs text-[#52524E] line-through">
                  {formatEUR(product.compareAt)}
                </span>
                <span className="text-xs font-semibold text-[#9E2A2B]">
                  −{product.discountPct}%
                </span>
              </>
            )}
          </div>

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
            aria-label={`Añadir ${product.name} a la cesta`}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-none bg-[#0C0C0C] px-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C]"
          >
            Añadir a la cesta
          </button>
        </div>
      </div>
    </article>
  );
};
