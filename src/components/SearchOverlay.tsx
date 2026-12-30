import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, formatINR, PRODUCTS } from '../data/products';
import { ProductImage } from './ProductImage';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch, navigateCatalog, navigateProduct } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.occasions.some((o) => o.toLowerCase().includes(q)),
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search gifts"
    >
      <div
        className="fixed inset-0 bg-black/45"
        onClick={closeSearch}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden animate-modal-in">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigateCatalog({ query: query.trim() });
          }}
          className="flex items-center gap-3 px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-lowest"
        >
          <Search className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search diecast cars, lucky charms, sippers, purses..."
            className="flex-1 bg-transparent text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-lg focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="w-8 h-8 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container text-light-on-surface-variant"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="p-5 flex flex-col gap-4 max-h-[65vh] overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant mr-1">
              Quick Browse:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigateCatalog({ category: cat.id })}
                className={`px-3 py-1 rounded-full font-label text-label-md border border-light-outline-variant ${cat.tintBgClass} ${cat.tintTextClass} hover:opacity-90 transition-opacity`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="font-title text-title-md text-light-on-surface">
                No gifts match “{query}”
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Try searching for “diecast”, “brass”, “flask”, or “clutch”.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => navigateProduct(product.id)}
                  className="flex items-center gap-3 p-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container transition-colors text-left"
                >
                  <div className={`w-14 h-14 rounded-sm overflow-hidden shrink-0 ${product.tintBgClass}`}>
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      category={product.category}
                      tintBgClass={product.tintBgClass}
                      tintTextClass={product.tintTextClass}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`font-label text-label-sm uppercase ${product.tintTextClass}`}>
                      {product.categoryLabel}
                    </p>
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {product.name}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {formatINR(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => navigateCatalog({ query: query.trim() })}
            className="self-end inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
