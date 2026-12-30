import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Gift, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function BulkInquiryModal() {
  const { isBulkModalOpen, closeBulkModal, submitBulkInquiry } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Festivals & Diwali');
  const [quantity, setQuantity] = useState('25');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isBulkModalOpen) {
      setSubmitted(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBulkModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBulkModalOpen, closeBulkModal]);

  if (!isBulkModalOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    submitBulkInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      occasion,
      quantity: Math.max(10, Number(quantity) || 10),
      notes: notes.trim(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Bulk Return Gifts Inquiry"
    >
      <div
        className="fixed inset-0 bg-black/45"
        onClick={closeBulkModal}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden animate-modal-in">
        <div className="flex items-center justify-between px-6 py-4 bg-gold-tint text-on-gold-tint border-b border-light-outline-variant">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-headline text-headline-md">Bulk Return Gifts</h2>
          </div>
          <button
            type="button"
            onClick={closeBulkModal}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="flex flex-col items-center text-center gap-3 py-6">
              <CheckCircle2 className="w-12 h-12 text-emerald-band" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Inquiry Received
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
                Our gifting specialists will prepare custom ribbon-wrapped quote options and contact you within 24 business hours.
              </p>
              <button
                type="button"
                onClick={closeBulkModal}
                className="mt-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Planning wedding favours, birthday return gifts, or corporate Diwali boxes? Request tiered pricing on 10+ sets.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Your Name</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Nair"
                    className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Phone</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Email</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@example.in"
                  className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Occasion</span>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  >
                    <option>Festivals &amp; Diwali</option>
                    <option>Birthdays</option>
                    <option>Weddings &amp; Anniversaries</option>
                    <option>Corporate Return Gifts</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Estimated Sets</span>
                  <input
                    type="number"
                    min={10}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md tabular-nums"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Preferred Items / Notes
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Evil-eye keyrings and cobalt sippers with gold ribbon..."
                  className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md resize-none"
                />
              </label>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={closeBulkModal}
                  className="px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-lg text-light-on-surface hover:bg-light-surface-container"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
