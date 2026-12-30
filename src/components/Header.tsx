import { useState } from 'react';
import { Gift, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_LOGO_URL, CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductImage } from './ProductImage';

export function Header() {
  const {
    view,
    selectedCategory,
    bagCount,
    navigateHome,
    navigateCatalog,
    navigateTrackOrder,
    openBagDrawer,
    openSearch,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Announcement Ribbon */}
      <div className="w-full bg-gold-brass text-on-gold-brass py-gutter-sm px-4 sm:px-page-margin">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-gutter-sm text-center">
          <Gift className="w-4 h-4 shrink-0 hidden sm:inline-block" aria-hidden="true" />
          <span className="font-label text-label-md uppercase tracking-wide">
            Complimentary Gift Wrap &amp; Personal Note on Orders Above ₹999
          </span>
        </div>
      </div>

      {/* Shared Shell Header */}
      <header className="sticky top-0 z-40 w-full bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-gutter-md flex items-center justify-between gap-4 lg:gap-gutter-xl">
          {/* Brand Emblem */}
          <button
            type="button"
            onClick={navigateHome}
            className="flex items-center gap-gutter-md text-left shrink-0 whitespace-nowrap"
            aria-label="Dinesh Emporium Home"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-light-outline-variant shrink-0 bg-gold-tint">
              <ProductImage
                src={BRAND_LOGO_URL}
                alt="Dinesh Emporium emblem"
                tintBgClass="bg-gold-tint"
                tintTextClass="text-on-gold-tint"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-lg text-light-on-surface leading-tight">
                Dinesh Emporium
              </span>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant leading-tight hidden sm:block">
                Gifts For Every Occasion
              </span>
            </div>
          </button>

          {/* Primary Category Navigation */}
          <nav aria-label="Primary categories" className="hidden lg:flex items-center gap-gutter-xl">
            {CATEGORIES.map((cat) => {
              const isActive = view === 'catalog' && selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => navigateCatalog({ category: cat.id })}
                  className={`font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    isActive
                      ? 'text-light-primary underline underline-offset-4'
                      : `text-light-on-surface ${cat.navHoverClass}`
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2 sm:gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search gifts"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change shrink-0"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={openBagDrawer}
              className="inline-flex items-center justify-center gap-gutter-sm px-3 sm:px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
              aria-label={`Open Gift Bag with ${bagCount} items`}
            >
              <ShoppingBag className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Gift Bag</span>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm tabular-nums"
              >
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle category menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4">
            <nav aria-label="Mobile categories" className="flex flex-col gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    navigateCatalog({ category: cat.id });
                    setMobileMenuOpen(false);
                  }}
                  className="text-left px-3 py-2.5 rounded-md font-label text-label-lg uppercase text-light-on-surface hover:bg-light-surface-container transition-colors"
                >
                  {cat.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  navigateCatalog({ category: 'all' });
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-md font-label text-label-lg uppercase text-light-primary hover:bg-light-surface-container transition-colors"
              >
                All Gifts
              </button>
              <button
                type="button"
                onClick={() => {
                  navigateTrackOrder();
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-md font-label text-label-lg uppercase text-light-on-surface-variant hover:bg-light-surface-container transition-colors"
              >
                Track Your Order
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
