import { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  showRating?: boolean;
}

export function ProductCard({ product, showRating = false }: ProductCardProps) {
  const { navigateProduct, addToCart } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id, product.variants[0]?.id, 1, undefined, false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col justify-between gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md transition-transform duration-state-change ease-state-change hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => navigateProduct(product.id)}
        className={`relative block w-full aspect-square rounded-sm ${product.tintBgClass} overflow-hidden text-left`}
        aria-label={`View details for ${product.name}`}
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          category={product.category}
          tintBgClass={product.tintBgClass}
          tintTextClass={product.tintTextClass}
          className="w-full h-full object-cover transition-transform duration-state-change ease-state-change group-hover:scale-105"
        />
      </button>

      <header className="flex flex-col gap-gutter-xs flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className={`font-label text-label-sm uppercase ${product.tintTextClass}`}>
            {product.categoryLabel}
          </span>
          {showRating && (
            <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant tabular-nums">
              <Star className="w-3.5 h-3.5 fill-gold-brass text-gold-brass" aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => navigateProduct(product.id)}
          className="text-left font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change leading-snug"
        >
          {product.name}
        </button>
        <div className="flex items-baseline gap-2 mt-auto pt-1">
          <p className="font-title text-title-md text-light-on-surface tabular-nums">
            {formatINR(product.price)}
          </p>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="font-body text-body-md text-light-on-surface-variant line-through tabular-nums">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>
      </header>

      <footer>
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ${
            justAdded
              ? 'bg-emerald-band text-on-emerald-band'
              : 'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Added to Bag</span>
            </>
          ) : (
            <span>Add to Bag</span>
          )}
        </button>
      </footer>
    </article>
  );
}
