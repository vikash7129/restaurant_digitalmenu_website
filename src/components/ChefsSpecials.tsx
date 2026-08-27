import React from 'react';
import { ChefHat, Star, Clock, Plus, Minus, Sparkles } from 'lucide-react';
import { MenuItem, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface ChefsSpecialsProps {
  items: MenuItem[];
  onSelect: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem, e: React.MouseEvent) => void;
  onQuickRemove?: (item: MenuItem, e: React.MouseEvent) => void;
  cartQuantities?: Record<string, number>;
  lang: AppLanguage;
  theme: AppTheme;
}

export const ChefsSpecials: React.FC<ChefsSpecialsProps> = ({
  items,
  onSelect,
  onQuickAdd,
  onQuickRemove,
  cartQuantities = {},
  lang,
  theme,
}) => {
  const t = translations[lang];
  const specials = items.filter((i) => i.isChefSpecial).slice(0, 6);

  if (specials.length === 0) return null;

  return (
    <section id="chefs-specials" className="py-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-6 pb-2 border-b border-amber-500/20">
        <div>
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-extrabold uppercase tracking-widest">
            <ChefHat className="w-4 h-4" />
            <span>{lang === 'hi' ? 'राजसी सिफारिशें' : 'Royal Culinary Masterpieces'}</span>
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 dark:text-amber-100 mt-1">
            {lang === 'hi' ? 'शेफ की खास प्रस्तुतियां' : "Chef's Recommendations"}
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>{specials.length} Signature Creations</span>
        </div>
      </div>

      {/* Grid of Specials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {specials.map((item) => {
          const qty = cartQuantities[item.id] || 0;

          return (
            <div
              key={item.id}
              onClick={() => onSelect(item)}
              className={`group relative rounded-3xl overflow-hidden border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                theme === 'dark'
                  ? 'bg-gradient-to-b from-stone-900 to-stone-950 border-amber-500/30 hover:border-amber-400 shadow-xl'
                  : 'bg-gradient-to-b from-white to-amber-50/50 border-amber-300 hover:border-amber-500 shadow-lg'
              }`}
            >
              {/* Top Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-950">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />

                {/* Chef Gold Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-amber-500 text-stone-950 text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>Chef Selected</span>
                </div>

                {/* Rating & Prep */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-1 bg-stone-950/80 px-2 py-0.5 rounded-lg border border-amber-500/30">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold">{item.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-stone-950/80 px-2 py-0.5 rounded-lg border border-amber-500/30">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{item.prepTimeMinutes} mins</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-stone-900 dark:text-amber-100 group-hover:text-amber-500 transition-colors">
                      {lang === 'hi' ? item.nameHi : item.name}
                    </h3>
                    <div
                      className={`w-4 h-4 rounded-xs border p-0.5 flex items-center justify-center shrink-0 ${
                        item.isVeg ? 'border-emerald-600' : 'border-red-600'
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                        }`}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 mt-1 leading-relaxed">
                    {lang === 'hi' ? item.descriptionHi : item.description}
                  </p>
                </div>

                {/* Footer row */}
                <div className="pt-3 mt-2 border-t border-amber-500/15 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xl font-bold text-amber-600 dark:text-amber-400">
                      ₹{item.price}
                    </span>
                    {item.originalPrice && (
                      <span className="font-mono text-xs text-stone-400 line-through ml-2">
                        ₹{item.originalPrice}
                      </span>
                    )}
                  </div>

                  {qty > 0 ? (
                    <div
                      className="flex items-center gap-2 bg-amber-500 text-stone-950 px-2.5 py-1.5 rounded-xl font-bold text-xs shadow-md shadow-amber-500/20"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={(e) => onQuickRemove && onQuickRemove(item, e)}
                        className="p-1 hover:bg-black/15 rounded-md transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono px-1">{qty}</span>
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
                      onClick={(e) => onQuickAdd(item, e)}
                      id={`chef-add-btn-${item.id}`}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shadow-md shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>{t.addItem}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
