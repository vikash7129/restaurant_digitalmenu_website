import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ArrowRight, Zap, Utensils } from 'lucide-react';
import { AppLanguage, AppTheme } from '../types';

interface FloatingCartBarProps {
  totalCount: number;
  totalPrice: number;
  tableOrRoom: string;
  serviceMode: string;
  onOpenCart: () => void;
  onOpenCheckout: () => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const FloatingCartBar: React.FC<FloatingCartBarProps> = ({
  totalCount,
  totalPrice,
  tableOrRoom,
  serviceMode,
  onOpenCart,
  onOpenCheckout,
  lang,
  theme,
}) => {
  return (
    <AnimatePresence>
      {totalCount > 0 && (
        <motion.div
          key="floating-cart-bar"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          id="floating-cart-bar"
          className="fixed bottom-18 sm:bottom-6 left-3 right-3 sm:left-auto sm:right-6 sm:w-auto z-40"
        >
          <div
            className={`flex items-center justify-between sm:justify-start gap-3 sm:gap-5 p-2.5 sm:p-3 rounded-2xl sm:rounded-3xl border shadow-2xl backdrop-blur-xl transition-all ${
              theme === 'dark'
                ? 'bg-stone-900/95 border-amber-500/50 shadow-amber-950/40 text-stone-100'
                : 'bg-white/95 border-amber-400/80 shadow-amber-900/20 text-stone-900'
            }`}
          >
            {/* Left info badge */}
            <div
              onClick={onOpenCart}
              className="flex items-center gap-2.5 cursor-pointer pl-1.5"
              title="View Order Cart"
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-stone-950 font-black shadow-md">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-600 text-white rounded-full text-[11px] font-mono font-bold flex items-center justify-center border-2 border-white dark:border-stone-900 shadow-sm animate-pulse">
                  {totalCount}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-extrabold font-mono tracking-tight">
                    {totalCount} {totalCount === 1 ? (lang === 'hi' ? 'व्यंजन' : 'Dish') : (lang === 'hi' ? 'व्यंजन' : 'Dishes')}
                  </span>
                  <span className="text-stone-400 dark:text-stone-500 text-xs">•</span>
                  <span className="font-mono font-black text-amber-600 dark:text-amber-400 text-sm sm:text-base">
                    ₹{totalPrice}
                  </span>
                </div>
                <p className="text-[10px] text-stone-500 dark:text-stone-400 flex items-center gap-1">
                  <Utensils className="w-3 h-3 text-amber-500" />
                  <span>
                    {serviceMode === 'dine-in'
                      ? `Table #${tableOrRoom}`
                      : serviceMode === 'room-service'
                      ? `Room #${tableOrRoom}`
                      : 'Takeaway'}
                  </span>
                </p>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex items-center gap-2">
              {/* View Cart Button */}
              <button
                onClick={onOpenCart}
                id="floating-view-cart-btn"
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-amber-500/40 hover:bg-amber-500/10 text-xs font-bold text-amber-600 dark:text-amber-300 transition-colors"
              >
                <span>{lang === 'hi' ? 'कार्ट देखें' : 'View Cart'}</span>
              </button>

              {/* Direct Order / Buy Now Button */}
              <button
                onClick={onOpenCheckout}
                id="floating-checkout-btn"
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-black text-xs sm:text-sm tracking-wide shadow-lg shadow-amber-500/30 transition-all hover:scale-102 active:scale-98 flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 fill-current hidden sm:inline" />
                <span>{lang === 'hi' ? 'ऑर्डर करें' : 'Order Now'}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
