import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  X,
  Star,
  Clock,
  Flame,
  Plus,
  Minus,
  Check,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  ChefHat,
} from 'lucide-react';
import { MenuItem, AddOnOption, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface FoodDetailsModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    spice: string,
    addOns: AddOnOption[],
    instructions: string
  ) => void;
  onBuyNow?: (
    item: MenuItem,
    quantity: number,
    spice: string,
    addOns: AddOnOption[],
    instructions: string
  ) => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const FoodDetailsModal: React.FC<FoodDetailsModalProps> = ({
  item,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  lang,
  theme,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSpice, setSelectedSpice] = useState<string>('Medium');
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnOption[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedSpice(
        item.customizable?.spiceOptions?.[1] ||
          item.customizable?.spiceOptions?.[0] ||
          'Medium'
      );
      setSelectedAddOns([]);
      setSpecialInstructions('');
    }
  }, [item]);

  if (!isOpen || !item) return null;
  const t = translations[lang];

  const toggleAddOn = (addon: AddOnOption) => {
    if (selectedAddOns.some((a) => a.id === addon.id)) {
      setSelectedAddOns(selectedAddOns.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const singleItemPrice = item.price + addOnsTotal;
  const totalModalPrice = singleItemPrice * quantity;

  const handleAdd = () => {
    onAddToCart(item, quantity, selectedSpice, selectedAddOns, specialInstructions);
    onClose();
  };

  const handleBuy = () => {
    if (onBuyNow) {
      onBuyNow(item, quantity, selectedSpice, selectedAddOns, specialInstructions);
    } else {
      onAddToCart(item, quantity, selectedSpice, selectedAddOns, specialInstructions);
    }
    onClose();
  };

  return (
    <div
      id="food-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-2xl rounded-t-3xl sm:rounded-3xl overflow-hidden border shadow-2xl max-h-[90vh] flex flex-col ${
          theme === 'dark'
            ? 'bg-stone-900 border-stone-800 text-stone-100'
            : 'bg-white border-amber-900/10 text-stone-900'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-food-detail-modal-btn"
          aria-label="Close dish details"
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-stone-950/70 hover:bg-stone-950 text-white flex items-center justify-center border border-white/20 shadow-lg backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto overflow-x-hidden flex-1 no-scrollbar">
          {/* Hero Image */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-stone-950">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />

            {/* Badges on Image */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
              <div
                className={`w-6 h-6 rounded-sm bg-white/95 backdrop-blur-xs flex items-center justify-center p-0.5 border-2 shadow-md ${
                  item.isVeg ? 'border-emerald-600' : 'border-red-600'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full ${
                    item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                  }`}
                />
              </div>
              {item.isChefSpecial && (
                <span className="px-3 py-1 rounded-lg bg-amber-500 text-stone-950 text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                  <ChefHat className="w-3.5 h-3.5" />
                  {lang === 'hi' ? 'शेफ की सिफारिश' : "Chef's Signature"}
                </span>
              )}
            </div>

            <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                  {item.cuisine}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {lang === 'hi' ? item.nameHi : item.name}
                </h2>
              </div>
              <div className="text-right">
                <span className="font-mono text-2xl sm:text-3xl font-bold text-amber-400">
                  ₹{item.price}
                </span>
                {item.originalPrice && (
                  <span className="block font-mono text-xs text-stone-400 line-through">
                    ₹{item.originalPrice}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Details Content */}
          <div className="p-5 sm:p-7 space-y-6">
            {/* Quick Metrics Bar */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs font-semibold">
              <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-300">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>{item.rating} / 5.0</span>
                <span className="opacity-70">({item.reviewsCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-600 dark:text-stone-300">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>{item.prepTimeMinutes} mins prep</span>
              </div>
              {item.calories && (
                <div className="text-stone-600 dark:text-stone-300 font-mono">
                  🔥 {item.calories} kcal
                </div>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <h3 className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400">
                {lang === 'hi' ? 'व्यंजन विवरण' : 'About This Dish'}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-200">
                {lang === 'hi' ? item.descriptionHi : item.description}
              </p>
            </div>

            {/* Ingredients List */}
            <div className="space-y-2">
              <h3 className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span>{t.ingredients}</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {item.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="text-xs px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Allergen Information */}
            {item.allergens && item.allergens.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-2 text-xs text-amber-800 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>
                  <strong>{t.allergens}:</strong> Contains {item.allergens.join(', ')}.
                </span>
              </div>
            )}

            {/* Spice Selector */}
            {item.customizable.spiceOptions && item.customizable.spiceOptions.length > 0 && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block">
                  {t.chooseSpice}
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {item.customizable.spiceOptions.map((spice) => {
                    const isSelected = selectedSpice === spice;
                    return (
                      <button
                        key={spice}
                        type="button"
                        onClick={() => setSelectedSpice(spice)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                          isSelected
                            ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-md ring-1 ring-amber-400'
                            : 'bg-stone-100 dark:bg-stone-800/80 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-amber-400'
                        }`}
                      >
                        <Flame className="w-3.5 h-3.5" />
                        <span>{spice}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add-ons List */}
            {item.customizable.addOns && item.customizable.addOns.length > 0 && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block">
                  {t.addOns}
                </label>
                <div className="space-y-2">
                  {item.customizable.addOns.map((addon) => {
                    const isChecked = selectedAddOns.some((a) => a.id === addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddOn(addon)}
                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-amber-500/15 border-amber-500 text-stone-900 dark:text-stone-100 font-semibold'
                            : 'bg-stone-100/70 dark:bg-stone-800/50 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-amber-400'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                              isChecked
                                ? 'bg-amber-500 border-amber-500 text-stone-950'
                                : 'border-stone-400 dark:border-stone-600'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs sm:text-sm">
                            {lang === 'hi' && addon.nameHi ? addon.nameHi : addon.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                          +₹{addon.price}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions Field */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block">
                {t.specialInstructions}
              </label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder={t.specialInstructionsPlaceholder}
                className="w-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Modal Fixed Footer: Quantity & Add to Cart & Buy Now */}
        <div className="p-4 sm:p-5 border-t border-amber-900/10 dark:border-stone-800 bg-stone-100/90 dark:bg-stone-950/90 backdrop-blur-md flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Quantity Stepper */}
          <div className="flex items-center justify-between sm:justify-start gap-3 bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-2xl p-1.5 shadow-xs shrink-0">
            <span className="text-xs font-bold text-stone-500 px-2 sm:hidden">Quantity:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center hover:bg-amber-500 hover:text-stone-950 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono font-bold text-base px-2">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center hover:bg-amber-500 hover:text-stone-950 transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-1">
            {/* Add to Cart CTA */}
            <button
              onClick={handleAdd}
              id="modal-add-to-cart-cta"
              className="flex-1 py-3 px-4 rounded-2xl border-2 border-amber-500 hover:bg-amber-500/15 text-amber-600 dark:text-amber-300 font-bold text-xs sm:text-sm tracking-wide transition-all hover:scale-101 active:scale-98 flex items-center justify-center gap-1.5"
            >
              <span>{t.addToCart}</span>
            </button>

            {/* Buy Now CTA */}
            <button
              onClick={handleBuy}
              id="modal-buy-now-cta"
              className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-black text-xs sm:text-sm tracking-wide shadow-lg shadow-amber-500/25 transition-all hover:scale-102 active:scale-98 flex items-center justify-between"
            >
              <span>{lang === 'hi' ? 'सीधे ऑर्डर करें' : 'Buy / Order Now'}</span>
              <span className="font-mono">₹{totalModalPrice}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
