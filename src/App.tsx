/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { BulkInquiryModal } from './components/BulkInquiryModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { TrackOrderPage } from './pages/TrackOrderPage';

function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-light-inverse-surface text-white border border-white/15 flex items-center gap-2 font-label text-label-md animate-modal-in"
    >
      <CheckCircle2 className="w-4 h-4 text-emerald-tint shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{toastMessage}</span>
    </div>
  );
}

function StorefrontShell() {
  const { view } = useStore();

  return (
    <div className="bg-light-surface text-light-on-surface min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {view === 'home' && <HomePage />}
        {view === 'catalog' && <CatalogPage />}
        {view === 'product' && <ProductDetailPage />}
        {view === 'checkout' && <CheckoutPage />}
        {view === 'track-order' && <TrackOrderPage />}
      </main>
      <Footer />
      <BagDrawer />
      <SearchOverlay />
      <BulkInquiryModal />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
