import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Cake,
  Car,
  CupSoda,
  Heart,
  PartyPopper,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { CategoryId } from '../types/store';
import {
  CARD_PURSE_AMETHYST,
  CATEGORIES,
  HERO_DIECAST_IMAGE,
  OCCASIONS,
  PRODUCTS,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';

export function HomePage() {
  const { navigateCatalog, navigateProduct } = useStore();
  const [activeFilter, setActiveFilter] = useState<CategoryId | 'all'>('all');

  const bestsellers = PRODUCTS.filter((p) => p.isBestseller);
  const visibleBestsellers =
    activeFilter === 'all'
      ? bestsellers
      : bestsellers.filter((p) => p.category === activeFilter);

  const renderCategoryIcon = (id: CategoryId) => {
    switch (id) {
      case 'diecast':
        return <Car className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
      case 'charms':
        return <Sparkles className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
      case 'sippers':
        return <CupSoda className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
      case 'purses':
        return <ShoppingBag className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
    }
  };

  const renderOccasionIcon = (id: string) => {
    switch (id) {
      case 'birthdays':
        return <Cake className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />;
      case 'festivals':
        return <PartyPopper className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />;
      case 'desk-return':
        return <Briefcase className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />;
      default:
        return <Heart className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <>
      {/* Multi-Strip Chromatic Opener + Arched Hero Showcase */}
      <section className="w-full bg-amethyst-band text-on-amethyst-band py-section-sm lg:py-section-md px-4 sm:px-page-margin relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <span className="inline-flex self-start items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-gold-tint text-on-gold-tint font-label text-label-md uppercase">
              Handpicked Joy
            </span>
            <h1 className="font-display text-[36px] leading-[40px] sm:text-display-md lg:text-display-lg tracking-tight font-extrabold text-balance">
              Gifting Worlds Bursting With Colour
            </h1>
            <p className="font-body text-body-lg max-w-prose text-pretty text-white/95">
              Explore 1:32 alloy diecast cars, gilded lucky charms, vibrant insulated sippers, and
              artisanal purses—each wrapped ready to delight.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => navigateCatalog({ category: 'all' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-gold-brass text-on-gold-brass font-label text-label-lg hover:bg-gold-tint hover:text-on-gold-tint transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Explore All Gifts</span>
                <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigateProduct('collector-heritage-box')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Featured Collector Box</span>
              </button>
            </div>
          </div>

          {/* Arched Image Plates (Signature Stitch Motif) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-gutter-lg items-stretch">
            <button
              type="button"
              onClick={() => navigateCatalog({ category: 'diecast' })}
              className="group flex flex-col gap-gutter-sm bg-coral-tint text-on-coral-tint rounded-t-full rounded-b-md p-3 sm:p-gutter-lg border border-light-outline-variant text-left transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <div className="w-full aspect-square rounded-t-full overflow-hidden bg-coral-tint flex items-center justify-center">
                <ProductImage
                  src={HERO_DIECAST_IMAGE}
                  alt="1967 Rosso Corsa GT Alloy diecast car"
                  category="diecast"
                  tintBgClass="bg-coral-tint"
                  tintTextClass="text-on-coral-tint"
                  className="w-full h-full object-cover transition-transform duration-state-change ease-state-change group-hover:scale-105"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1 pt-gutter-xs w-full">
                <span className="font-title text-title-md">Diecast Garage</span>
                <span className="font-label text-label-md uppercase tabular-nums">From ₹799</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigateCatalog({ category: 'purses' })}
              className="group flex flex-col gap-gutter-sm bg-amethyst-tint text-on-amethyst-tint rounded-t-full rounded-b-md p-3 sm:p-gutter-lg border border-light-outline-variant text-left transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <div className="w-full aspect-square rounded-t-full overflow-hidden bg-amethyst-tint flex items-center justify-center">
                <ProductImage
                  src={CARD_PURSE_AMETHYST}
                  alt="Quilted Amethyst Mini Crossbody Purse"
                  category="purses"
                  tintBgClass="bg-amethyst-tint"
                  tintTextClass="text-on-amethyst-tint"
                  className="w-full h-full object-cover transition-transform duration-state-change ease-state-change group-hover:scale-105"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1 pt-gutter-xs w-full">
                <span className="font-title text-title-md">Artisanal Purses</span>
                <span className="font-label text-label-md uppercase tabular-nums">From ₹1,199</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Multi-Hue Category Portals Strip (4 Saturated Worlds) */}
      <section className="w-full bg-light-surface py-section-md px-4 sm:px-page-margin">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-primary">
                Shop By Colour World
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Four Signature Gifting Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateCatalog({ category: 'all' })}
              className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
            >
              View Full Catalog →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigateCatalog({ category: cat.id })}
                className={`group flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md text-left transition-transform duration-state-change hover:-translate-y-0.5 ${cat.bandBgClass} ${cat.bandTextClass}`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="font-title text-title-lg">{cat.name}</span>
                  {renderCategoryIcon(cat.id)}
                </div>
                <p className="font-body text-body-md">{cat.description}</p>
                <span className="font-label text-label-md uppercase group-hover:underline">
                  {cat.worldLabel}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Shadowless Tinted Square Product Tiles Grid (Bestsellers) */}
      <section className="w-full bg-light-surface-container-low py-section-md px-4 sm:px-page-margin border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">
                Wrap It Special
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Trending Gift Bestsellers
              </h2>
            </div>

            {/* Interactive Category Filter Chips */}
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filter trending gifts"
            >
              <button
                type="button"
                aria-pressed={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
                className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-md border transition-colors duration-state-change whitespace-nowrap ${
                  activeFilter === 'all'
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                All Gifts
              </button>
              {CATEGORIES.map((cat) => {
                const active = activeFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(cat.id)}
                    className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-md border transition-colors duration-state-change whitespace-nowrap ${
                      active
                        ? cat.activeFilterClass
                        : `${cat.tintBgClass} ${cat.tintTextClass} border-light-outline-variant hover:opacity-90`
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {visibleBestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Occasion Strip (Gold & Berry Chromatic Band) */}
      <section className="w-full bg-gold-tint text-on-gold-tint py-section-md px-4 sm:px-page-margin">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase">Celebrate Every Moment</span>
            <h2 className="font-headline text-headline-lg">Shop By Occasion</h2>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            {OCCASIONS.map((occ) => (
              <button
                key={occ.id}
                type="button"
                onClick={() => navigateCatalog({ occasion: occ.id })}
                className={`inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${occ.hoverClass}`}
              >
                {renderOccasionIcon(occ.id)}
                <span>{occ.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
