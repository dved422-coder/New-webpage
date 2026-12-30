import { FormEvent, useState } from 'react';
import { CheckCircle2, Gift, Package, Search, Truck } from 'lucide-react';
import { OrderStage } from '../types/store';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';
import { ProductImage } from '../components/ProductImage';

const STAGES: Array<{ id: OrderStage; label: string; desc: string }> = [
  { id: 'confirmed', label: 'Order Confirmed', desc: 'Received by Dinesh Emporium' },
  { id: 'wrapping', label: 'Gift Wrapping', desc: 'Ribbon, tissue & personal note' },
  { id: 'dispatched', label: 'Dispatched', desc: 'Handed to courier partner' },
  { id: 'delivered', label: 'Delivered', desc: 'Ready to delight' },
];

export function TrackOrderPage() {
  const { orders, activeOrderId, navigateTrackOrder, navigateCatalog } = useStore();
  const [lookupId, setLookupId] = useState('');
  const [lookupError, setLookupError] = useState('');

  const activeOrder = orders.find((o) => o.orderId === activeOrderId) ?? orders[0];
  const stageIndex = activeOrder
    ? STAGES.findIndex((s) => s.id === activeOrder.stage)
    : 0;

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim().toUpperCase();
    const match = orders.find((o) => o.orderId.toUpperCase() === cleaned);
    if (match) {
      setLookupError('');
      navigateTrackOrder(match.orderId);
    } else {
      setLookupError(`No order found with ID “${lookupId.trim()}”. Try ${orders[0]?.orderId ?? 'DE-2408'}.`);
    }
  };

  const renderStageIcon = (id: OrderStage) => {
    switch (id) {
      case 'confirmed':
        return <CheckCircle2 className="w-5 h-5" aria-hidden="true" />;
      case 'wrapping':
        return <Gift className="w-5 h-5" aria-hidden="true" />;
      case 'dispatched':
        return <Truck className="w-5 h-5" aria-hidden="true" />;
      default:
        return <Package className="w-5 h-5" aria-hidden="true" />;
    }
  };

  return (
    <div className="w-full bg-light-surface pb-section-md">
      <section className="w-full bg-emerald-band text-on-emerald-band px-4 sm:px-page-margin py-section-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase opacity-90">
              Order Status &amp; Receipts
            </span>
            <h1 className="font-display text-display-md tracking-tight">
              Track Your Gift Order
            </h1>
          </div>

          <form onSubmit={handleLookup} className="flex items-center gap-2">
            <div className="relative">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Order ID (e.g. DE-2408)"
                className="pl-9 pr-3 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md w-52"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-gold-brass text-on-gold-brass font-label text-label-md hover:bg-gold-tint hover:text-on-gold-tint transition-colors whitespace-nowrap"
            >
              Find
            </button>
          </form>
        </div>
        {lookupError && (
          <p className="max-w-7xl mx-auto mt-3 font-label text-label-md text-gold-tint">
            {lookupError}
          </p>
        )}
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin pt-section-sm flex flex-col gap-6">
        {orders.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant mr-1">
              Recent Orders:
            </span>
            {orders.map((ord) => (
              <button
                key={ord.orderId}
                type="button"
                onClick={() => navigateTrackOrder(ord.orderId)}
                className={`px-4 py-1.5 rounded-full font-label text-label-md border transition-colors tabular-nums ${
                  ord.orderId === activeOrder?.orderId
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                {ord.orderId}
              </button>
            ))}
          </div>
        )}

        {!activeOrder ? (
          <div className="p-12 text-center rounded-md border border-light-outline-variant bg-light-surface-container-low">
            <p className="font-headline text-headline-md text-light-on-surface">
              No orders placed yet
            </p>
            <button
              type="button"
              onClick={() => navigateCatalog({ category: 'all' })}
              className="mt-4 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Start Gifting
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Progress & Items */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6 flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-light-outline-variant">
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface tabular-nums">
                      Order {activeOrder.orderId} — {STAGES[stageIndex]?.label}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Estimated Delivery: {activeOrder.estimatedDelivery} · Payment:{' '}
                      {activeOrder.paymentMethod.toUpperCase()}
                    </p>
                  </div>
                  <span className="font-label text-label-md text-emerald-band uppercase">
                    Active Shipment
                  </span>
                </div>

                {/* Step Tracker */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {STAGES.map((stage, idx) => {
                    const done = idx <= stageIndex;
                    return (
                      <div key={stage.id} className="flex flex-col gap-2">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                            done
                              ? 'bg-emerald-band text-on-emerald-band border-emerald-band'
                              : 'bg-light-surface-container text-light-on-surface-variant border-light-outline-variant'
                          }`}
                        >
                          {renderStageIcon(stage.id)}
                        </div>
                        <span
                          className={`font-title text-title-md ${
                            done ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                          }`}
                        >
                          {stage.label}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {stage.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items List */}
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                <div className="px-5 py-3.5 bg-light-surface-container-low border-b border-light-outline-variant">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Gifts in This Order
                  </h3>
                </div>
                <ul className="divide-y divide-light-outline-variant">
                  {activeOrder.items.map((item) => (
                    <li key={`${item.productId}-${item.variantLabel}`} className="flex items-center gap-4 p-4 sm:p-5">
                      <div className={`w-16 h-16 rounded-sm overflow-hidden shrink-0 ${item.tintBgClass}`}>
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          tintBgClass={item.tintBgClass}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-title text-title-md text-light-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.variantLabel} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-title text-title-md text-light-on-surface tabular-nums">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Receipt Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-5">
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-4">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Payment Receipt
                </h3>
                <dl className="flex flex-col gap-2 font-body text-body-md">
                  <div className="flex justify-between">
                    <dt className="text-light-on-surface-variant">Subtotal</dt>
                    <dd className="tabular-nums">{formatINR(activeOrder.subtotal)}</dd>
                  </div>
                  {activeOrder.discount > 0 && (
                    <div className="flex justify-between text-emerald-band">
                      <dt>Discount ({activeOrder.couponCode})</dt>
                      <dd className="tabular-nums">−{formatINR(activeOrder.discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-light-on-surface-variant">Shipping &amp; Wrap</dt>
                    <dd className="tabular-nums">
                      {activeOrder.shipping === 0 ? 'Free' : formatINR(activeOrder.shipping)}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-light-outline-variant font-title text-title-lg text-light-on-surface">
                    <dt>Total Paid</dt>
                    <dd className="tabular-nums">{formatINR(activeOrder.total)}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-md border border-light-outline-variant bg-gold-tint text-on-gold-tint p-5 flex flex-col gap-2">
                <h3 className="font-title text-title-md">Gift Wrapping &amp; Note</h3>
                <p className="font-body text-body-md">
                  {activeOrder.giftWrap
                    ? `Wrapped with ${activeOrder.ribbonColor} satin ribbon.`
                    : 'Standard protective packaging.'}
                </p>
                {activeOrder.personalNote && (
                  <p className="font-body text-body-md italic bg-white/60 rounded-sm p-3 mt-1">
                    “{activeOrder.personalNote}”
                  </p>
                )}
              </div>

              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-1.5">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Delivering To
                </h3>
                <p className="font-body text-body-md text-light-on-surface">
                  {activeOrder.address.fullName}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {activeOrder.address.street}, {activeOrder.address.city},{' '}
                  {activeOrder.address.state} – {activeOrder.address.pinCode}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  Phone: {activeOrder.address.phone}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigateCatalog({ category: 'all' })}
                className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
              >
                Continue Exploring Gifts
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
