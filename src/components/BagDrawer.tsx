import { useEffect } from 'react';
import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, FREE_WRAP_THRESHOLD, getProductById } from '../data/products';
import { ProductImage } from './ProductImage';

export function BagDrawer() {
  const {
    isBagDrawerOpen,
    closeBagDrawer,
    cart,
    subtotal,
    freeWrapRemaining,
    updateQuantity,
    removeFromCart,
    navigateCheckout,
    navigateCatalog,
    navigateProduct,
  } = useStore();

  useEffect(() => {
    if (!isBagDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBagDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBagDrawerOpen, closeBagDrawer]);

  if (!isBagDrawerOpen) return null;

  const progressPct = Math.min(100, Math.round((subtotal / FREE_WRAP_THRESHOLD) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Gift Bag"
    >
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={closeBagDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-light-surface h-full flex flex-col border-l border-light-outline-variant animate-drawer-in">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-gutter-xl py-gutter-lg border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Your Gift Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBagDrawer}
            aria-label="Close Gift Bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Complimentary Gift Wrap Progress */}
        <div className="px-gutter-xl py-gutter-md bg-gold-tint text-on-gold-tint border-b border-light-outline-variant">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
            <p className="font-label text-label-md">
              {freeWrapRemaining === 0
                ? 'Unlocked: Complimentary Gift Wrap & Personal Note!'
                : `Add ${formatINR(freeWrapRemaining)} more for complimentary gift wrap`}
            </p>
          </div>
          <div className="w-full h-2 rounded-full bg-white/70 overflow-hidden">
            <div
              className="h-full bg-gold-brass transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-gutter-xl py-gutter-lg">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-md py-12">
              <div className="w-16 h-16 rounded-full bg-amethyst-tint text-on-amethyst-tint flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-lg text-light-on-surface">
                  Your gift bag is empty
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                  Explore diecast cars, lucky charms, sippers, and artisanal purses to start gifting.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateCatalog({ category: 'all' })}
                className="inline-flex items-center gap-2 px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
              >
                Explore All Gifts
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-gutter-md">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const variant = product.variants.find((v) => v.id === item.variantId);
                const unitPrice = product.price + (variant?.priceDelta ?? 0);

                return (
                  <li
                    key={`${item.productId}-${item.variantId}`}
                    className="flex gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
                  >
                    <button
                      type="button"
                      onClick={() => navigateProduct(product.id)}
                      className={`w-20 h-20 rounded-sm overflow-hidden shrink-0 ${product.tintBgClass}`}
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        category={product.category}
                        tintBgClass={product.tintBgClass}
                        tintTextClass={product.tintTextClass}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => navigateProduct(product.id)}
                          className="text-left font-title text-title-md text-light-on-surface hover:text-light-primary leading-tight truncate"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          aria-label={`Remove ${product.name}`}
                          className="text-light-on-surface-variant hover:text-coral-band p-0.5 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Finish: {item.variantLabel}
                      </span>

                      {item.giftNote && (
                        <span className="font-body text-body-md text-on-gold-tint bg-gold-tint px-2 py-0.5 rounded-sm truncate">
                          Note: “{item.giftNote}”
                        </span>
                      )}

                      <div className="flex items-center justify-between pt-1.5 mt-auto">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-full bg-light-surface-container-low">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="px-2 font-label text-label-md tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="font-title text-title-md text-light-on-surface tabular-nums">
                          {formatINR(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="px-gutter-xl py-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-lg text-light-on-surface-variant">
                Subtotal
              </span>
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Shipping and gift-wrap note options calculated at checkout. Use code{' '}
              <span className="font-label text-label-md text-light-primary">DINESH10</span> for 10%
              off.
            </p>
            <button
              type="button"
              onClick={navigateCheckout}
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
