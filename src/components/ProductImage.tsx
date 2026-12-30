import { useState } from 'react';
import { Car, Gift, ShoppingBag, Sparkles, CupSoda } from 'lucide-react';
import { CategoryId } from '../types/store';

interface ProductImageProps {
  src: string;
  alt: string;
  category?: CategoryId;
  tintBgClass?: string;
  tintTextClass?: string;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  category,
  tintBgClass = 'bg-light-surface-container',
  tintTextClass = 'text-light-on-surface-variant',
  className = 'w-full h-full object-cover',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const Icon =
      category === 'diecast'
        ? Car
        : category === 'charms'
          ? Sparkles
          : category === 'sippers'
            ? CupSoda
            : category === 'purses'
              ? ShoppingBag
              : Gift;

    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center ${tintBgClass} ${tintTextClass}`}
        role="img"
        aria-label={alt}
      >
        <Icon className="w-10 h-10 opacity-70" aria-hidden="true" />
        <span className="font-label text-label-sm max-w-[16ch] leading-tight opacity-85">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
