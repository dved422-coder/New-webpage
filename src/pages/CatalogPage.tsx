import { useMemo, useState } from 'react';
import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { CategoryId, OccasionId } from '../types/store';
import { CATEGORIES, formatINR, getCategoryMeta, OCCASIONS, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function CatalogPage() {
  const {
    selectedCategory,
    selectedOccasion,
    searchQuery,
    setSelectedCategory,
    setSelectedOccasion,
    setSearchQuery,
    navigateHome,
  } = useStore();

  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(2000);

  const activeCategoryMeta =
    selectedCategory === 'all' ? null : getCategoryMeta(selectedCategory);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedOccasion !== 'all' && !p.occasions.includes(selectedOccasion)) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [selectedCategory, selectedOccasion, searchQuery, maxPrice, sortBy]);

  const hasFilters =
    selectedCategory !== 'all' ||
    selectedOccasion !== 'all' ||
    searchQuery.trim() !== '' ||
    maxPrice < 2000;

  const clearAll = () => {
    setSelectedCategory('all');
    setSelectedOccasion('all');
    setSearchQuery('');
    setMaxPrice(2000);
    setSortBy('featured');
  };

  return (
    <div className="w-full">
      {/* Category Chromatic Banner */}
      <section
        className={`w-full py-section-sm px-4 sm:px-page-margin border-b border-light-outline-variant ${
          activeCategoryMeta
            ? `${activeCategoryMeta.bandBgClass} ${activeCategoryMeta.bandTextClass}`
            : 'bg-amethyst-band text-on-amethyst-band'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-label text-label-md opacity-90">
            <button type="button" onClick={navigateHome} className="hover:underline">
              Home
            </button>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
            <span>{activeCategoryMeta ? activeCategoryMeta.name : 'All Gifts'}</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-display text-display-md tracking-tight">
                {activeCategoryMeta ? activeCategoryMeta.name : 'All Curated Gifts'}
              </h1>
              <p className="font-body text-body-lg max-w-2xl opacity-95">
                {activeCategoryMeta
                  ? activeCategoryMeta.description
                  : 'Browse every diecast car, gilded lucky charm, insulated sipper, and artisanal purse in one place.'}
              </p>
            </div>
            <span className="font-label text-label-md uppercase tabular-nums">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Gift' : 'Gifts'} Available
            </span>
          </div>
        </div>
      </section>

      {/* Filter Bar & Grid */}
      <section className="w-full bg-light-surface py-section-sm px-4 sm:px-page-margin">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          {/* Controls Panel */}
          <div className="flex flex-col gap-4 p-4 sm:p-5 rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Search input */}
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by gift name, style, or material..."
                  className="w-full pl-10 pr-8 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 font-label text-label-md text-light-on-surface">
                  <SlidersHorizontal className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
                  <span className="whitespace-nowrap">Max {formatINR(maxPrice)}</span>
                  <input
                    type="range"
                    min={500}
                    max={2000}
                    step={100}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-24 accent-light-primary"
                  />
                </label>

                <label className="flex items-center gap-2">
                  <span className="sr-only">Sort gifts</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-3.5 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-light-outline-variant/60">
              {/* Category Chips */}
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  aria-pressed={selectedCategory === 'all'}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-md border transition-colors whitespace-nowrap ${
                    selectedCategory === 'all'
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                  }`}
                >
                  All Gifts
                </button>
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(cat.id as CategoryId)}
                      className={`px-3.5 py-1.5 rounded-full font-label text-label-md border transition-colors whitespace-nowrap ${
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

              {/* Occasion Select */}
              <div className="flex items-center gap-2">
                <select
                  value={selectedOccasion}
                  onChange={(e) => setSelectedOccasion(e.target.value as OccasionId | 'all')}
                  aria-label="Filter by occasion"
                  className="px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface"
                >
                  <option value="all">All Occasions</option>
                  {OCCASIONS.map((occ) => (
                    <option key={occ.id} value={occ.id}>
                      {occ.label}
                    </option>
                  ))}
                </select>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="font-label text-label-md text-light-secondary hover:underline whitespace-nowrap"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 px-6 text-center rounded-md border border-light-outline-variant bg-light-surface-container-low flex flex-col items-center gap-3">
              <p className="font-headline text-headline-md text-light-on-surface">
                No gifts match your current filters
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Try increasing your price range or clearing a category or occasion filter to see our full collection.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} showRating />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
