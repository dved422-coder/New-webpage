import { BRAND_LOGO_URL, CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductImage } from './ProductImage';

export function Footer() {
  const { navigateHome, navigateCatalog, navigateCheckout, navigateTrackOrder, openBulkModal } =
    useStore();

  return (
    <footer className="w-full bg-light-surface-container text-light-on-surface border-t border-light-outline-variant py-section-md px-4 sm:px-page-margin">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={navigateHome}
            className="flex items-center gap-gutter-sm text-left w-fit"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-light-outline-variant shrink-0 bg-gold-tint">
              <ProductImage
                src={BRAND_LOGO_URL}
                alt="Dinesh Emporium emblem"
                tintBgClass="bg-gold-tint"
                tintTextClass="text-on-gold-tint"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-title text-title-md text-light-on-surface">
              Dinesh Emporium
            </span>
          </button>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
            Gifts for every occasion—curated diecast cars, lucky charms, sippers, and purses.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            Collections
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigateCatalog({ category: cat.id })}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              {cat.id === 'sippers'
                ? 'Insulated Sippers'
                : cat.id === 'purses'
                  ? 'Artisanal Purses'
                  : cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            Gifting Care
          </span>
          <button
            type="button"
            onClick={navigateCheckout}
            className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
          >
            Gift Wrap &amp; Notes
          </button>
          <button
            type="button"
            onClick={openBulkModal}
            className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
          >
            Bulk Return Gifts
          </button>
          <button
            type="button"
            onClick={() => navigateTrackOrder()}
            className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
          >
            Track Your Order
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            Visit &amp; Contact
          </span>
          <a
            href="mailto:hello@dineshemporium.in"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            hello@dineshemporium.in
          </a>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Mon–Sat, 10:00 AM – 8:00 PM
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            © 2026 Dinesh Emporium
          </span>
        </div>
      </div>
    </footer>
  );
}
