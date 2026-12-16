import React from 'react';
import { ProductVisualKey } from '../data/catalog';
import { assetUrl } from '../utils/format';

interface ProductVisualProps {
  visualKey: ProductVisualKey;
  image?: string;
  alt: string;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  visualKey,
  image,
  alt,
  className = '',
}) => {
  const imageSrc = image?.trim();

  if (imageSrc) {
    return (
      <img
        src={assetUrl(imageSrc)}
        alt={alt}
        loading="lazy"
        className={`aspect-square h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex aspect-square h-full w-full items-center justify-center overflow-hidden bg-[#F6F6F7] ${className}`}
      role="img"
      aria-label={alt}
      data-visual-key={visualKey}
    >
      <svg viewBox="0 0 240 180" className="relative h-4/5 w-4/5" aria-hidden="true">
        <ellipse cx="120" cy="146" rx="64" ry="10" fill="#D4D4D8" opacity="0.7" />
        <rect x="72" y="66" width="96" height="68" rx="18" fill="#0E0E10" />
        <circle cx="120" cy="100" r="14" fill="#FFFFFF" opacity="0.2" />
      </svg>
    </div>
  );
};
