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
      className="dm-card group flex h-full min-w-0 cursor-pointer flex-col rounded-2xl p-2 transition-colors hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] sm:p-2.5"
    >
      {/* Visual 1:1 sin recortes con swap suave a 2.ª foto en :hover */}
      <div className="dm-card-media relative aspect-square w-full overflow-hidden rounded-xl bg-[#F1ECE4]">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="dm-card-primary h-full w-full object-cover"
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

      {/* Contenido con aire limpio */}
      <div className="flex min-w-0 flex-1 flex-col justify-between pt-3.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#57534E]">
            {product.department}
          </p>
          <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-[#1C1917]">
            {product.name}
          </h3>
        </div>

        <div className="mt-3.5 flex min-w-0 flex-col gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <span className="dm-price text-base font-bold text-[#1C1917]">
              {formatEUR(product.price)}
            </span>
            {hasDiscount && (
              <>
                <span className="dm-price text-xs text-[#57534E] line-through">
                  {formatEUR(product.compareAt)}
                </span>
                <span className="rounded-full bg-[#FDF1EC] px-2 py-0.5 text-xs font-semibold text-[#C2572A]">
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
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#1B3B5A] px-4 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A]"
          >
            Añadir a la cesta
          </button>
        </div>
      </div>
    </article>
  );
};
