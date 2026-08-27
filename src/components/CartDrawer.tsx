import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ShoppingBag,
  HeartHandshake,
  Utensils,
  Bed,
  Check,
  Percent,
} from 'lucide-react';
import { CartItem, Offer, ServiceMode, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  serviceMode: ServiceMode;
  tableOrRoom: string;
  onOpenTableModal: () => void;
  appliedOffer?: Offer | null;
  onApplyOfferCode: (code: string) => void;
  onRemoveOffer: () => void;
  tipAmount: number;
  onSetTip: (tip: number) => void;
  onProceedToCheckout: () => void;
  onExploreMenu: () => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  serviceMode,
  tableOrRoom,
  onOpenTableModal,
  appliedOffer,
  onApplyOfferCode,
  onRemoveOffer,
  tipAmount,
  onSetTip,
  onProceedToCheckout,
  onExploreMenu,
  lang,
  theme,
}) => {
  const [couponInput, setCouponInput] = useState<string>('');

  if (!isOpen) return null;
  const t = translations[lang];

  // Calculations
  const subtotal = items.reduce((sum, ci) => sum + ci.totalPrice, 0);

  let discount = 0;
  if (appliedOffer) {
    if (subtotal >= appliedOffer.minOrder) {
      if (appliedOffer.discountType === 'percentage') {
        discount = Math.round((subtotal * appliedOffer.discountValue) / 100);
        if (appliedOffer.maxDiscount && discount > appliedOffer.maxDiscount) {
          discount = appliedOffer.maxDiscount;
        }
      } else {
        discount = appliedOffer.discountValue;
      }
    }
  }

  const taxableAmount = Math.max(0, subtotal - discount);
  const gst = Math.round(taxableAmount * 0.05); // 5% GST on dining
  const serviceCharge = Math.round(taxableAmount * 0.05); // 5% Service
  const grandTotal = taxableAmount + gst + serviceCharge + tipAmount;

  const tipOptions = [0, 30, 50, 100];

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    onApplyOfferCode(couponInput.trim().toUpperCase());
    setCouponInput('');
  };

  return (
    <div
      id="cart-drawer-overlay"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg h-full flex flex-col shadow-2xl border-l ${
          theme === 'dark'
            ? 'bg-stone-950 border-stone-800 text-stone-100'
            : 'bg-white border-amber-200 text-stone-900'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-amber-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-900 dark:text-amber-100">
                {t.orderSummary}
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {items.length} {t.itemsInCart}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-red-500 hover:text-red-400 px-2 py-1 rounded-lg hover:bg-red-500/10 transition-colors"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              id="close-cart-btn"
              className="p-2 rounded-xl hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        {items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 mb-2">
              <Utensils className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-amber-100">
              {t.emptyCartTitle}
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xs leading-relaxed">
              {t.emptyCartSubtitle}
            </p>
            <button
              onClick={() => {
                onClose();
                onExploreMenu();
              }}
              className="mt-4 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition-transform active:scale-95"
            >
              {t.exploreMenu}
            </button>
          </div>
        ) : (
          /* Cart items & billing */
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 no-scrollbar">
            {/* Table / Room Target Strip */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs">
              <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300">
                {serviceMode === 'dine-in' && <Utensils className="w-4 h-4 text-amber-500" />}
                {serviceMode === 'room-service' && <Bed className="w-4 h-4 text-amber-500" />}
                <span>
                  Delivering to:{' '}
                  <strong>
                    {serviceMode === 'dine-in'
                      ? `Table #${tableOrRoom}`
                      : serviceMode === 'room-service'
                      ? `Room #${tableOrRoom}`
                      : 'Takeaway Counter'}
                  </strong>
                </span>
              </div>
              <button
                onClick={onOpenTableModal}
                className="text-[11px] text-amber-600 dark:text-amber-400 font-bold underline hover:text-amber-500"
              >
                Change
              </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3">
              {items.map((cartItem) => (
                <div
                  key={cartItem.cartItemId}
                  className={`p-3.5 rounded-2xl border flex gap-3 transition-all ${
                    theme === 'dark'
                      ? 'bg-stone-900/80 border-stone-800'
                      : 'bg-stone-50 border-amber-200/60'
                  }`}
                >
                  <img
                    src={cartItem.item.image}
                    alt={cartItem.item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-1">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                          {lang === 'hi' ? cartItem.item.nameHi : cartItem.item.name}
                        </h4>
                        {/* Customization sub-text */}
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 space-y-0.5 mt-0.5">
                          {cartItem.customization.selectedSpice && (
                            <span className="inline-block mr-2 text-red-500">
                              🌶️ {cartItem.customization.selectedSpice}
                            </span>
                          )}
                          {cartItem.customization.selectedAddOns.map((a) => (
                            <span key={a.id} className="inline-block mr-1 text-amber-600 dark:text-amber-400">
                              +{a.name} (₹{a.price})
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveItem(cartItem.cartItemId)}
                        className="text-stone-400 hover:text-red-500 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 mt-1 border-t border-stone-200 dark:border-stone-800">
                      <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
                        ₹{cartItem.totalPrice}
                      </span>

                      {/* Stepper */}
                      <div className="flex items-center gap-2 bg-stone-200 dark:bg-stone-800 rounded-lg p-1">
                        <button
                          onClick={() =>
                            onUpdateQuantity(cartItem.cartItemId, cartItem.quantity - 1)
                          }
                          className="w-5 h-5 rounded flex items-center justify-center hover:bg-stone-300 dark:hover:bg-stone-700"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-bold px-1">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(cartItem.cartItemId, cartItem.quantity + 1)
                          }
                          className="w-5 h-5 rounded flex items-center justify-center hover:bg-stone-300 dark:hover:bg-stone-700"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Code Input */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
              <label className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'कूपन कोड लगाएं' : 'Have a Promo Code?'}</span>
              </label>

              {appliedOffer ? (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                    <span>
                      {appliedOffer.code} ({appliedOffer.title})
                    </span>
                  </div>
                  <button
                    onClick={onRemoveOffer}
                    className="text-red-400 hover:text-red-300 text-[11px] underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCode} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="e.g. SPICE20 or COMBO899"
                    className="flex-1 bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-xs font-mono font-bold uppercase focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Tip the Staff */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-600 dark:text-stone-300 flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-amber-500" />
                <span>{t.tipStaff}</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {tipOptions.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => onSetTip(amount)}
                    className={`py-1.5 rounded-xl text-xs font-mono font-bold border transition-all ${
                      tipAmount === amount
                        ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-sm'
                        : 'bg-stone-100 dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-amber-400'
                    }`}
                  >
                    {amount === 0 ? 'No Tip' : `₹${amount}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Bill Summary */}
            <div className="p-4 rounded-2xl bg-stone-100 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                <span>{t.subtotal}</span>
                <span className="font-mono font-semibold">₹{subtotal}</span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>{t.discount}</span>
                  <span className="font-mono">−₹{discount}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                <span>{t.gst}</span>
                <span className="font-mono">₹{gst}</span>
              </div>

              <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                <span>{t.serviceCharge}</span>
                <span className="font-mono">₹{serviceCharge}</span>
              </div>

              {tipAmount > 0 && (
                <div className="flex items-center justify-between text-amber-600 dark:text-amber-400">
                  <span>Staff Tip</span>
                  <span className="font-mono">₹{tipAmount}</span>
                </div>
              )}

              <div className="pt-2 mt-2 border-t border-stone-300 dark:border-stone-700 flex items-center justify-between text-sm sm:text-base font-bold text-stone-900 dark:text-amber-100">
                <span>{t.grandTotal}</span>
                <span className="font-mono text-xl text-amber-600 dark:text-amber-400">
                  ₹{grandTotal}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Drawer Fixed Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-amber-500/20 bg-stone-100/90 dark:bg-stone-950/90 backdrop-blur-md">
            <button
              onClick={onProceedToCheckout}
              id="proceed-checkout-btn"
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-black text-sm sm:text-base tracking-wide shadow-xl shadow-amber-500/25 transition-all hover:scale-101 active:scale-98 flex items-center justify-between"
            >
              <span>{t.proceedToOrder}</span>
              <div className="flex items-center gap-1 font-mono">
                <span>₹{grandTotal}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
