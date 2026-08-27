import React from 'react';
import { motion } from 'motion/react';
import { Star, Clock, Flame, Plus, Minus, Check, Sparkles } from 'lucide-react';
import { MenuItem, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface FoodCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem, e: React.MouseEvent) => void;
  onQuickRemove?: (item: MenuItem, e: React.MouseEvent) => void;
  cartQuantity: number;
  lang: AppLanguage;
  theme: AppTheme;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  item,
  onSelect,
  onQuickAdd,
  onQuickRemove,
  cartQuantity,
  lang,
  theme,
}) => {
  const t = translations[lang];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      onClick={() => onSelect(item)}
      id={`food-card-${item.id}`}
      className={`group relative rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
        theme === 'dark'
          ? 'bg-stone-900/90 border-stone-800/90 hover:border-amber-500/50 hover:shadow-xl hover:shadow-black/60'
          : 'bg-white border-amber-900/10 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-900/10'
      }`}
    >
      <div>
        {/* Card Image Container */}
        <div className="relative aspect-4/3 sm:aspect-16/10 overflow-hidden bg-stone-800">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/20" />

          {/* Badges on Top Left */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10 items-start">
            {/* Veg / Non-Veg Indicator */}
            <div
              className={`w-5 h-5 rounded-sm bg-white/90 backdrop-blur-xs flex items-center justify-center p-0.5 border shadow-xs ${
                item.isVeg ? 'border-emerald-600' : 'border-red-600'
              }`}
              title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                }`}
              />
            </div>

            {item.isChefSpecial && (
              <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-[10px] font-extrabold tracking-wide uppercase shadow-md flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 fill-current" />
                {lang === 'hi' ? 'शेफ स्पेशल' : "Chef's Special"}
              </span>
            )}

            {item.isBestseller && !item.isChefSpecial && (
              <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-red-600 to-rose-600 text-white text-[10px] font-extrabold tracking-wide uppercase shadow-md">
                ⭐ {t.bestseller}
              </span>
            )}
          </div>

          {/* Sold Out Overlay */}
          {item.isSoldOut && (
            <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center z-20">
              <span className="px-3 py-1 rounded-lg bg-red-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg">
                {t.soldOut}
              </span>
            </div>
          )}

          {/* Bottom stats overlay on image */}
          <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-xs z-10">
            {/* Rating */}
            <div className="flex items-center gap-1 bg-stone-950/70 backdrop-blur-xs px-2 py-0.5 rounded-md border border-white/10">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-bold">{item.rating}</span>
              <span className="text-[10px] text-stone-300">({item.reviewsCount})</span>
            </div>

            {/* Prep Time */}
            <div className="flex items-center gap-1 bg-stone-950/70 backdrop-blur-xs px-2 py-0.5 rounded-md border border-white/10 text-[11px] text-stone-200">
              <Clock className="w-3 h-3 text-amber-400" />
              <span>{item.prepTimeMinutes}m</span>
            </div>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-amber-100 group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors line-clamp-1">
                {lang === 'hi' ? item.nameHi : item.name}
              </h3>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 font-medium">
                {item.cuisine}
              </p>
            </div>

            {/* Spice Level Indicator */}
            {item.spiceLevel > 0 && (
              <div
                className="flex items-center gap-0.5 shrink-0 bg-red-500/10 px-1.5 py-0.5 rounded-md text-red-500"
                title={`Spice Level: ${item.spiceLevel}/3`}
              >
                {Array.from({ length: item.spiceLevel }).map((_, i) => (
                  <Flame key={i} className="w-3 h-3 fill-red-500 text-red-500" />
                ))}
              </div>
            )}
          </div>

          <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
            {lang === 'hi' ? item.descriptionHi : item.description}
          </p>

          {/* Quick Dietary Tags */}
          <div className="flex items-center gap-1 flex-wrap pt-0.5">
            {item.dietary.slice(0, 2).map((d) => (
              <span
                key={d}
                className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 capitalize"
              >
                {d.replace('-', ' ')}
              </span>
            ))}
            {item.calories && (
              <span className="text-[10px] font-mono text-stone-400 dark:text-stone-500 ml-auto">
                {item.calories} kcal
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer: Pricing & Add Button */}
      <div className="p-4 pt-0 border-t border-amber-900/5 dark:border-stone-800/80 mt-2 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono font-bold text-lg sm:text-xl text-amber-600 dark:text-amber-400">
              ₹{item.price}
            </span>
            {item.originalPrice && (
              <span className="font-mono text-xs text-stone-400 line-through">
                ₹{item.originalPrice}
              </span>
            )}
          </div>
          {item.customizable.addOns && item.customizable.addOns.length > 0 && (
            <span className="text-[10px] text-stone-500 dark:text-stone-400 block -mt-0.5">
              Customizable
            </span>
          )}
        </div>

        {/* Action Button */}
        {item.isSoldOut ? (
          <button
            disabled
            className="px-3 py-1.5 rounded-xl bg-stone-200 dark:bg-stone-800 text-stone-400 text-xs font-bold cursor-not-allowed"
          >
            {t.soldOut}
          </button>
        ) : cartQuantity > 0 ? (
          <div
            className="flex items-center gap-2 bg-amber-500 text-stone-950 px-2 py-1.5 rounded-xl font-bold text-xs shadow-md shadow-amber-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={(e) => onQuickRemove && onQuickRemove(item, e)}
              className="p-1 hover:bg-black/15 rounded-md transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono px-1">{cartQuantity}</span>
            <button
              onClick={(e) => onQuickAdd(item, e)}
              className="p-1 hover:bg-black/15 rounded-md transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            id={`add-btn-${item.id}`}
            onClick={(e) => onQuickAdd(item, e)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shadow-md shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>{t.addItem}</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};
