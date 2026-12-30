import { useEffect, useState } from 'react';
import {
  Check,
  ChevronRight,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, getProductById, PRODUCTS } from '../data/products';
import { ProductImage } from '../components/ProductImage';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const {
    selectedProductId,
    navigateHome,
    navigateCatalog,
    navigateCheckout,
    addToCart,
  } = useStore();

  const product = getProductById(selectedProductId) ?? PRODUCTS[0];

  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? '');
  const [selectedImage, setSelectedImage] = useState(product.gallery[0] ?? product.image);
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'wrap'>('details');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedVariantId(product.variants[0]?.id ?? '');
    setSelectedImage(product.gallery[0] ?? product.image);
    setQuantity(1);
    setGiftNote('');
    setActiveTab('details');
    setJustAdded(false);
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.price + (activeVariant?.priceDelta ?? 0);
  const originalPrice = product.originalPrice
    ? product.originalPrice + (activeVariant?.priceDelta ?? 0)
    : undefined;
  const savingsPct = originalPrice
    ? Math.round(((originalPrice - unitPrice) / originalPrice) * 100)
    : 0;

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.isBestseller),
  ).slice(0, 4);

  const handleAddToBag = () => {
    addToCart(product.id, activeVariant?.id, quantity, giftNote, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleBuyNow = () => {
    addToCart(product.id, activeVariant?.id, quantity, giftNote, false);
    navigateCheckout();
  };

  return (
    <div className="w-full bg-light-surface">
      {/* Breadcrumb Bar */}
      <div className="w-full bg-light-surface-container-low border-b border-light-outline-variant px-4 sm:px-page-margin py-3">
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto flex flex-wrap items-center gap-1.5 font-label text-label-md text-light-on-surface-variant">
          <button type="button" onClick={navigateHome} className="hover:text-light-primary">
            Home
          </button>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
          <button
            type="button"
            onClick={() => navigateCatalog({ category: product.category })}
            className="hover:text-light-primary"
          >
            {product.categoryLabel}
          </button>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
          <span className="text-light-on-surface">{product.name}</span>
        </nav>
      </div>

      {/* Main Contiguous PDP Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col gap-4">
            <div
              className={`w-full aspect-square rounded-lg border border-light-outline-variant overflow-hidden ${product.tintBgClass}`}
            >
              <ProductImage
                src={selectedImage}
                alt={product.name}
                category={product.category}
                tintBgClass={product.tintBgClass}
                tintTextClass={product.tintTextClass}
                className="w-full h-full object-cover"
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="flex items-center gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    aria-label={`View image ${i + 1} of ${product.name}`}
                    className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${product.tintBgClass} ${
                      selectedImage === img
                        ? 'border-light-primary'
                        : 'border-light-outline-variant opacity-80 hover:opacity-100'
                    }`}
                  >
                    <ProductImage
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      category={product.category}
                      tintBgClass={product.tintBgClass}
                      tintTextClass={product.tintTextClass}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contiguous Purchase Module Right */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 font-label text-label-md">
                <span className={`uppercase ${product.tintTextClass}`}>
                  {product.categoryLabel}
                </span>
                <span aria-hidden="true" className="text-light-outline-variant">·</span>
                <span className="inline-flex items-center gap-1 text-light-on-surface tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-gold-brass text-gold-brass" aria-hidden="true" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
                {product.badgeText && (
                  <>
                    <span aria-hidden="true" className="text-light-outline-variant">·</span>
                    <span className="text-light-primary">{product.badgeText}</span>
                  </>
                )}
              </div>

              <h1 className="font-display text-[32px] leading-[36px] sm:text-display-md text-light-on-surface tracking-tight">
                {product.name}
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant">
                {product.shortDescription}
              </p>
            </div>

            {/* Price Row */}
            <div className="flex flex-wrap items-baseline gap-3 pb-4 border-b border-light-outline-variant">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {formatINR(unitPrice)}
              </span>
              {originalPrice && originalPrice > unitPrice && (
                <>
                  <span className="font-body text-body-lg text-light-on-surface-variant line-through tabular-nums">
                    {formatINR(originalPrice)}
                  </span>
                  <span className="font-label text-label-md text-emerald-band tabular-nums">
                    Save {savingsPct}%
                  </span>
                </>
              )}
              <span className="ml-auto font-label text-label-md text-emerald-band">
                In Stock ({product.stockCount} left)
              </span>
            </div>

            {/* Variant Selector */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-on-surface">
                Finish: <span className="text-light-on-surface-variant">{activeVariant?.label}</span>
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border font-label text-label-md transition-colors ${
                        active
                          ? 'border-light-primary bg-amethyst-tint text-on-amethyst-tint'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: variant.swatchHex }}
                        aria-hidden="true"
                      />
                      <span>{variant.label}</span>
                      {variant.priceDelta ? (
                        <span className="text-light-on-surface-variant tabular-nums">
                          +{formatINR(variant.priceDelta)}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Personal Note */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Personal Gift Card Note <span className="text-light-on-surface-variant font-normal">(optional)</span>
              </span>
              <textarea
                rows={2}
                maxLength={140}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a birthday wish or personal message to tuck inside this gift..."
                className="w-full px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface resize-none focus:outline-none focus:border-light-primary"
              />
              <span className="self-end font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {giftNote.length}/140
              </span>
            </label>

            {/* Quantity + CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <div className="inline-flex items-center justify-between border border-light-outline-variant rounded-full bg-light-surface-container-lowest px-2 h-12 sm:w-32 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-light-surface-container text-light-on-surface"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-title text-title-md tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                  aria-label="Increase quantity"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-light-surface-container text-light-on-surface"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className={`flex-1 h-12 inline-flex items-center justify-center gap-2 px-6 rounded-full font-label text-label-lg transition-colors whitespace-nowrap ${
                  justAdded
                    ? 'bg-emerald-band text-on-emerald-band'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Gift Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Bag · {formatINR(unitPrice * quantity)}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="h-12 inline-flex items-center justify-center px-6 rounded-full bg-gold-brass text-on-gold-brass font-label text-label-lg hover:bg-gold-tint hover:text-on-gold-tint transition-colors whitespace-nowrap"
              >
                Buy Now
              </button>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant">
              <div className="flex items-start gap-2">
                <Gift className="w-4 h-4 text-gold-brass shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">Free Gift Wrap</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">Orders above ₹999</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-cobalt-band shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">Fast Dispatch</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">Ships in 24 hours</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-band shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">COD Available</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">Safe doorstep pay</span>
                </div>
              </div>
            </div>

            {/* Tabs: Details / Specs / Gift Wrap */}
            <div className="pt-2">
              <div className="flex items-center gap-6 border-b border-light-outline-variant">
                {[
                  { id: 'details', label: 'Details' },
                  { id: 'specs', label: 'Specifications' },
                  { id: 'wrap', label: 'Gift Wrapping' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`pb-3 font-label text-label-lg border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-light-primary text-light-primary'
                        : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-4">
                {activeTab === 'details' && (
                  <div className="flex flex-col gap-3">
                    <p className="font-body text-body-lg text-light-on-surface">
                      {product.description}
                    </p>
                    <ul className="flex flex-col gap-2">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 font-body text-body-md text-light-on-surface">
                          <Check className="w-4 h-4 text-emerald-band shrink-0 mt-1" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <dl className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-md bg-light-surface-container-lowest">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex items-center justify-between px-4 py-3 gap-4">
                        <dt className="font-label text-label-md text-light-on-surface-variant">
                          {spec.label}
                        </dt>
                        <dd className="font-body text-body-md text-light-on-surface text-right tabular-nums">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {activeTab === 'wrap' && (
                  <div className="p-4 rounded-md bg-gold-tint text-on-gold-tint border border-light-outline-variant flex flex-col gap-2">
                    <p className="font-title text-title-md">Signature Dinesh Emporium Wrapping</p>
                    <p className="font-body text-body-md">
                      Every qualifying order above ₹999 arrives wrapped in acid-free cream tissue, a
                      satin ribbon in your choice of Gold Brass, Amethyst, Coral, or Emerald, and a
                      printed cotton greeting card carrying your personal note.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Gifts */}
      <section className="w-full bg-light-surface-container-low border-t border-light-outline-variant py-section-md px-4 sm:px-page-margin">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-light-primary">
                Pair It Beautifully
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                More Gifts You’ll Love
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateCatalog({ category: 'all' })}
              className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
            >
              View All Gifts →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
