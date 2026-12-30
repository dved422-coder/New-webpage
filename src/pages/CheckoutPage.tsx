import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  CreditCard,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { PaymentMethod, RibbonColor, ShippingAddress } from '../types/store';
import { useStore } from '../context/StoreContext';
import { formatINR, FREE_WRAP_THRESHOLD, getProductById } from '../data/products';
import { ProductImage } from '../components/ProductImage';

const RIBBON_OPTIONS: Array<{ id: RibbonColor; label: string; hex: string }> = [
  { id: 'gold', label: 'Gold Brass', hex: '#B47B12' },
  { id: 'amethyst', label: 'Amethyst', hex: '#7C3AED' },
  { id: 'coral', label: 'Berry Coral', hex: '#E11D48' },
  { id: 'emerald', label: 'Emerald', hex: '#047857' },
];

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    giftPrefs,
    updateQuantity,
    removeFromCart,
    updateGiftPrefs,
    placeOrder,
    navigateCatalog,
    navigateProduct,
    showToast,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
  });
  const [formError, setFormError] = useState('');

  const discount = appliedCoupon === 'DINESH10' ? Math.round(subtotal * 0.1) : 0;
  const qualifiesFreeWrap = subtotal >= FREE_WRAP_THRESHOLD;
  const shipping = qualifiesFreeWrap || subtotal === 0 ? 0 : 79;
  const wrapFee = giftPrefs.giftWrap && !qualifiesFreeWrap && subtotal > 0 ? 49 : 0;
  const grandTotal = Math.max(0, subtotal - discount + shipping + wrapFee);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'DINESH10') {
      setAppliedCoupon('DINESH10');
      setCouponError('');
      showToast('Coupon DINESH10 applied — 10% off!');
    } else {
      setCouponError('Try code DINESH10 for 10% off your gift order.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (
      !address.fullName.trim() ||
      !address.phone.trim() ||
      !address.street.trim() ||
      !address.city.trim() ||
      !address.pinCode.trim()
    ) {
      setFormError('Please fill in all required delivery fields.');
      return;
    }

    if (!/^\d{6}$/.test(address.pinCode.trim())) {
      setFormError('Please enter a valid 6-digit PIN code.');
      return;
    }

    setFormError('');
    placeOrder({
      address: {
        ...address,
        fullName: address.fullName.trim(),
        phone: address.phone.trim(),
        email: address.email.trim(),
        street: address.street.trim(),
        city: address.city.trim(),
        state: address.state.trim() || 'Karnataka',
        pinCode: address.pinCode.trim(),
      },
      paymentMethod,
      couponCode: appliedCoupon ?? undefined,
      discount,
      shipping: shipping + wrapFee,
    });
  };

  if (cart.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-page-margin py-section-lg text-center flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-amethyst-tint text-on-amethyst-tint flex items-center justify-center">
          <ShoppingBag className="w-8 h-8" aria-hidden="true" />
        </div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Your Gift Bag is Empty
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-md">
          Add a diecast car, lucky charm, insulated sipper, or artisanal purse before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigateCatalog({ category: 'all' })}
          className="mt-2 px-8 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
        >
          Explore All Gifts
        </button>
      </section>
    );
  }

  return (
    <div className="w-full bg-light-surface pb-section-md">
      {/* Header Band */}
      <section className="w-full bg-gold-tint text-on-gold-tint border-b border-light-outline-variant px-4 sm:px-page-margin py-section-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => navigateCatalog({ category: 'all' })}
              className="inline-flex items-center gap-1.5 font-label text-label-md hover:underline w-fit"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Continue Shopping
            </button>
            <h1 className="font-display text-display-md tracking-tight">
              Gift Bag &amp; Checkout
            </h1>
          </div>
          <span className="font-label text-label-md uppercase tabular-nums">
            {qualifiesFreeWrap
              ? 'Complimentary Gift Wrap & Shipping Unlocked'
              : `Add ${formatINR(FREE_WRAP_THRESHOLD - subtotal)} for Free Wrap & Shipping`}
          </span>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="max-w-7xl mx-auto px-4 sm:px-page-margin pt-section-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Column: Items + Gift Options + Delivery + Payment */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Itemized Gift Bag */}
          <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            <div className="px-5 py-3.5 border-b border-light-outline-variant bg-light-surface-container-low">
              <h2 className="font-title text-title-lg text-light-on-surface">
                1. Review Your Gifts
              </h2>
            </div>
            <ul className="divide-y divide-light-outline-variant">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const variant = product.variants.find((v) => v.id === item.variantId);
                const unitPrice = product.price + (variant?.priceDelta ?? 0);

                return (
                  <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 p-4 sm:p-5">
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
                          className="text-left font-title text-title-md text-light-on-surface hover:text-light-primary"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          aria-label={`Remove ${product.name}`}
                          className="text-light-on-surface-variant hover:text-coral-band p-1"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {product.categoryLabel} · {item.variantLabel}
                      </span>
                      <div className="flex items-center justify-between pt-2 mt-auto">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-full bg-light-surface-container-low">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 inline-flex items-center justify-center"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="px-2.5 font-label text-label-md tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 inline-flex items-center justify-center"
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
          </section>

          {/* Gift Wrap & Personal Note */}
          <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            <div className="px-5 py-3.5 border-b border-light-outline-variant bg-light-surface-container-low flex items-center gap-2">
              <Gift className="w-5 h-5 text-gold-brass" aria-hidden="true" />
              <h2 className="font-title text-title-lg text-light-on-surface">
                2. Gift Wrap &amp; Personal Note
              </h2>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftPrefs.giftWrap}
                  onChange={(e) => updateGiftPrefs({ giftWrap: e.target.checked })}
                  className="mt-1 w-4 h-4 accent-light-primary"
                />
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface">
                    Wrap this order in signature Dinesh Emporium paper{' '}
                    <span className="text-emerald-band font-label text-label-md ml-1">
                      {qualifiesFreeWrap ? '(Free)' : '(+₹49)'}
                    </span>
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Includes acid-free tissue, satin ribbon bow, and printed greeting card.
                  </span>
                </div>
              </label>

              {giftPrefs.giftWrap && (
                <>
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">
                      Ribbon Colour
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {RIBBON_OPTIONS.map((rib) => {
                        const active = giftPrefs.ribbonColor === rib.id;
                        return (
                          <button
                            key={rib.id}
                            type="button"
                            onClick={() => updateGiftPrefs({ ribbonColor: rib.id })}
                            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-label text-label-md transition-colors ${
                              active
                                ? 'border-light-primary bg-amethyst-tint text-on-amethyst-tint'
                                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
                            }`}
                          >
                            <span
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: rib.hex }}
                              aria-hidden="true"
                            />
                            {rib.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">
                      Message for Greeting Card
                    </span>
                    <textarea
                      rows={2}
                      maxLength={180}
                      value={giftPrefs.personalNote}
                      onChange={(e) => updateGiftPrefs({ personalNote: e.target.value })}
                      placeholder="Happy Birthday! Hope this brings a big smile today..."
                      className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md resize-none focus:outline-none focus:border-light-primary"
                    />
                  </label>
                </>
              )}
            </div>
          </section>

          {/* Delivery Details */}
          <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            <div className="px-5 py-3.5 border-b border-light-outline-variant bg-light-surface-container-low">
              <h2 className="font-title text-title-lg text-light-on-surface">
                3. Delivery Details
              </h2>
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">Full Name *</span>
                <input
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  placeholder="Rohan Kulkarni"
                  className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Phone Number *</span>
                <input
                  required
                  type="tel"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="9820412345"
                  className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Email</span>
                <input
                  type="email"
                  value={address.email}
                  onChange={(e) => setAddress({ ...address, email: e.target.value })}
                  placeholder="rohan@example.in"
                  className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">Street Address *</span>
                <input
                  required
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  placeholder="Flat 4B, Harmony Apartments, MG Road"
                  className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">City *</span>
                <input
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="Bengaluru"
                  className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">State</span>
                  <input
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    placeholder="Karnataka"
                    className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">PIN Code *</span>
                  <input
                    required
                    maxLength={6}
                    value={address.pinCode}
                    onChange={(e) =>
                      setAddress({ ...address, pinCode: e.target.value.replace(/\D/g, '') })
                    }
                    placeholder="560001"
                    className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md tabular-nums"
                  />
                </label>
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            <div className="px-5 py-3.5 border-b border-light-outline-variant bg-light-surface-container-low">
              <h2 className="font-title text-title-lg text-light-on-surface">
                4. Payment Method
              </h2>
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'upi' as PaymentMethod, label: 'UPI / QR', sub: 'GPay, PhonePe', Icon: Smartphone },
                { id: 'card' as PaymentMethod, label: 'Card', sub: 'Credit or Debit', Icon: CreditCard },
                { id: 'cod' as PaymentMethod, label: 'Cash on Delivery', sub: 'Pay at doorstep', Icon: Banknote },
              ].map(({ id, label, sub, Icon }) => {
                const active = paymentMethod === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    aria-pressed={active}
                    className={`flex flex-col items-start gap-1.5 p-4 rounded-md border text-left transition-colors ${
                      active
                        ? 'border-light-primary bg-amethyst-tint text-on-amethyst-tint'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                    <span className="font-title text-title-md">{label}</span>
                    <span className="font-body text-body-md opacity-80">{sub}</span>
                  </button>
                );
              })}
            </div>
            {paymentMethod === 'cod' && (
              <p className="px-5 pb-5 font-body text-body-md text-light-on-surface-variant">
                Cash on Delivery is confirmed immediately. Please keep {formatINR(grandTotal)} ready at delivery.
              </p>
            )}
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6 flex flex-col gap-5">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Order Summary
          </h2>

          {/* Coupon Box */}
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon code (DINESH10)"
                className="flex-1 px-3.5 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-low font-body text-body-md uppercase"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-5 py-2 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-amethyst-tint transition-colors whitespace-nowrap"
              >
                Apply
              </button>
            </div>
            {couponError && (
              <p className="font-body text-body-md text-coral-band">{couponError}</p>
            )}
            {appliedCoupon && (
              <p className="font-label text-label-md text-emerald-band">
                Applied {appliedCoupon} — saving {formatINR(discount)}
              </p>
            )}
          </div>

          <dl className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant font-body text-body-lg">
            <div className="flex items-center justify-between">
              <dt className="text-light-on-surface-variant">Subtotal</dt>
              <dd className="tabular-nums text-light-on-surface">{formatINR(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex items-center justify-between text-emerald-band">
                <dt>Coupon ({appliedCoupon})</dt>
                <dd className="tabular-nums">−{formatINR(discount)}</dd>
              </div>
            )}
            <div className="flex items-center justify-between">
              <dt className="text-light-on-surface-variant">Shipping</dt>
              <dd className="tabular-nums text-light-on-surface">
                {shipping === 0 ? 'Free' : formatINR(shipping)}
              </dd>
            </div>
            {giftPrefs.giftWrap && (
              <div className="flex items-center justify-between">
                <dt className="text-light-on-surface-variant">Gift Wrap &amp; Note</dt>
                <dd className="tabular-nums text-light-on-surface">
                  {wrapFee === 0 ? 'Complimentary' : formatINR(wrapFee)}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant font-headline text-headline-md text-light-on-surface">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatINR(grandTotal)}</dd>
            </div>
          </dl>

          {formError && (
            <p className="p-3 rounded-sm bg-coral-tint text-on-coral-tint font-label text-label-md">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
          >
            Place Gift Order · {formatINR(grandTotal)}
          </button>

          <p className="font-body text-body-md text-light-on-surface-variant text-center">
            Demo storefront — no real payment is charged when you place an order.
          </p>
        </aside>
      </form>
    </div>
  );
}
