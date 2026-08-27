import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  X,
  Check,
  Utensils,
  Bed,
  ShoppingBag,
  CreditCard,
  QrCode,
  Banknote,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { CartItem, Offer, ServiceMode, AppLanguage, AppTheme, Order } from '../types';
import { translations } from '../data/translations';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  serviceMode: ServiceMode;
  tableOrRoom: string;
  appliedOffer?: Offer | null;
  tipAmount: number;
  onOrderPlaced: (order: Order) => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  serviceMode: initialMode,
  tableOrRoom: initialTable,
  appliedOffer,
  tipAmount,
  onOrderPlaced,
  lang,
  theme,
}) => {
  const [mode, setMode] = useState<ServiceMode>(initialMode);
  const [targetNum, setTargetNum] = useState<string>(initialTable || '12');
  const [guestName, setGuestName] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [instructions, setInstructions] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'counter' | 'cash' | 'upi' | 'card' | 'online'>('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;
  const t = translations[lang];

  // Calculations
  const subtotal = items.reduce((sum, ci) => sum + ci.totalPrice, 0);
  let discount = 0;
  if (appliedOffer && subtotal >= appliedOffer.minOrder) {
    if (appliedOffer.discountType === 'percentage') {
      discount = Math.round((subtotal * appliedOffer.discountValue) / 100);
      if (appliedOffer.maxDiscount && discount > appliedOffer.maxDiscount) {
        discount = appliedOffer.maxDiscount;
      }
    } else {
      discount = appliedOffer.discountValue;
    }
  }
  const taxableAmount = Math.max(0, subtotal - discount);
  const gst = Math.round(taxableAmount * 0.05);
  const serviceCharge = Math.round(taxableAmount * 0.05);
  const grandTotal = taxableAmount + gst + serviceCharge + tipAmount;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#d97706', '#ef4444', '#10b981'],
        });
      } catch (err) {
        // Safe fallback
      }

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: `SC${randomNum}`,
        items: [...items],
        serviceMode: mode,
        tableOrRoom: targetNum,
        guestName: guestName.trim() || undefined,
        guestPhone: guestPhone.trim() || undefined,
        specialInstructions: instructions.trim() || undefined,
        paymentMethod,
        status: 'received',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        subtotal,
        discount,
        appliedOfferCode: appliedOffer?.code,
        tax: gst,
        serviceCharge,
        tipAmount,
        grandTotal,
        estimatedPrepMinutes: 20,
        elapsedSeconds: 0,
      };

      setIsSubmitting(false);
      onOrderPlaced(newOrder);
      onClose();
    }, 900);
  };

  return (
    <div
      id="checkout-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-xl rounded-3xl border p-5 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto no-scrollbar ${
          theme === 'dark'
            ? 'bg-stone-900 border-amber-500/40 text-stone-100'
            : 'bg-white border-amber-300 text-stone-900'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-amber-100">
                {t.reviewOrder}
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {lang === 'hi' ? 'ऑर्डर की समीक्षा करें और किचन में भेजें' : 'Confirm dining location & payment'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="mt-5 space-y-5">
          {/* Service Mode Selector */}
          <div>
            <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block mb-2">
              1. {lang === 'hi' ? 'सेवा का प्रकार चुनें' : 'Select Dining Type'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setMode('dine-in')}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-xs font-bold transition-all ${
                  mode === 'dine-in'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400'
                    : 'bg-stone-800/40 border-stone-700 text-stone-400 hover:border-stone-600'
                }`}
              >
                <Utensils className="w-5 h-5 mb-1 text-amber-500" />
                <span>{t.dineIn}</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('room-service')}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-xs font-bold transition-all ${
                  mode === 'room-service'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400'
                    : 'bg-stone-800/40 border-stone-700 text-stone-400 hover:border-stone-600'
                }`}
              >
                <Bed className="w-5 h-5 mb-1 text-amber-500" />
                <span>{t.roomService}</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('takeaway')}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-xs font-bold transition-all ${
                  mode === 'takeaway'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400'
                    : 'bg-stone-800/40 border-stone-700 text-stone-400 hover:border-stone-600'
                }`}
              >
                <ShoppingBag className="w-5 h-5 mb-1 text-amber-500" />
                <span>{t.takeaway}</span>
              </button>
            </div>
          </div>

          {/* Table / Room Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mode !== 'takeaway' && (
              <div>
                <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block mb-1.5">
                  {mode === 'dine-in' ? `${t.table} Number` : `${t.room} Number`}
                </label>
                <input
                  type="text"
                  value={targetNum}
                  onChange={(e) => setTargetNum(e.target.value)}
                  placeholder="e.g. 12"
                  className="w-full bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-2.5 text-sm font-bold focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
            )}

            <div>
              <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block mb-1.5">
                {lang === 'hi' ? 'अतिथि का नाम (वैकल्पिक)' : 'Guest Name (Optional)'}
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Cooking Instructions */}
          <div>
            <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block mb-1.5">
              {t.specialInstructions}
            </label>
            <div className="relative">
              <input
                type="text"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder={t.specialInstructionsPlaceholder}
                className="w-full bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div>
            <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block mb-2">
              2. {t.selectPayment}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-2xl border flex items-center gap-2.5 text-left transition-all ${
                  paymentMethod === 'upi'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400'
                    : 'bg-stone-800/40 border-stone-700 text-stone-400 hover:border-stone-600'
                }`}
              >
                <QrCode className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-stone-900 dark:text-stone-100">UPI / QR</p>
                  <p className="text-[10px] text-stone-500 dark:text-stone-400">GPay, PhonePe, Paytm</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('counter')}
                className={`p-3 rounded-2xl border flex items-center gap-2.5 text-left transition-all ${
                  paymentMethod === 'counter'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400'
                    : 'bg-stone-800/40 border-stone-700 text-stone-400 hover:border-stone-600'
                }`}
              >
                <Banknote className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-stone-900 dark:text-stone-100">{t.payCounter}</p>
                  <p className="text-[10px] text-stone-500 dark:text-stone-400">Pay after dining</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-2xl border flex items-center gap-2.5 text-left transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400'
                    : 'bg-stone-800/40 border-stone-700 text-stone-400 hover:border-stone-600'
                }`}
              >
                <CreditCard className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-stone-900 dark:text-stone-100">{t.payCard}</p>
                  <p className="text-[10px] text-stone-500 dark:text-stone-400">Swipe at Table</p>
                </div>
              </button>
            </div>
          </div>

          {/* Items Recap Summary */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs font-semibold">
            <span className="text-stone-600 dark:text-stone-300">
              {items.length} dishes • Total Amount:
            </span>
            <span className="font-mono text-base font-bold text-amber-600 dark:text-amber-400">
              ₹{grandTotal}
            </span>
          </div>

          {/* Place Order CTA */}
          <button
            type="submit"
            disabled={isSubmitting}
            id="confirm-place-order-btn"
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-black text-base tracking-wide shadow-xl shadow-amber-500/25 transition-all hover:scale-101 active:scale-98 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin"></span>
                Sending to Kitchen...
              </span>
            ) : (
              <>
                <Check className="w-5 h-5 stroke-[3]" />
                <span>{t.placeOrder} — ₹{grandTotal}</span>
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
