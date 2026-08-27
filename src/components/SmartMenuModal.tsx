import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  X,
  Dices,
  Utensils,
  Flame,
  Heart,
  Leaf,
  Cake,
  Dumbbell,
  ArrowRight,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import { MenuItem, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface SmartMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  onSelectDish: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem, e: React.MouseEvent) => void;
  lang: AppLanguage;
  theme: AppTheme;
}

type MoodOption = 'indian' | 'fast_food' | 'healthy' | 'spicy' | 'sweet' | 'high_protein';

export const SmartMenuModal: React.FC<SmartMenuModalProps> = ({
  isOpen,
  onClose,
  items,
  onSelectDish,
  onQuickAdd,
  lang,
  theme,
}) => {
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null);
  const [surpriseItem, setSurpriseItem] = useState<MenuItem | null>(null);
  const [isRolling, setIsRolling] = useState(false);

  if (!isOpen) return null;
  const t = translations[lang];

  const moodChoices: { id: MoodOption; label: string; labelHi: string; icon: string; desc: string }[] = [
    {
      id: 'indian',
      label: 'Royal Indian',
      labelHi: 'शाही भारतीय',
      icon: '🍛',
      desc: 'Rich tandoori tikkas, slow-cooked dal & fragrant dum biryani',
    },
    {
      id: 'fast_food',
      label: 'Cheesy & Comfort',
      labelHi: 'चीज़ी व फास्ट फूड',
      icon: '🍕',
      desc: 'Stone oven pizza, juicy brioche burgers & crisp fries',
    },
    {
      id: 'healthy',
      label: 'Light & Healthy',
      labelHi: 'हल्का व स्वास्थ्यवर्धक',
      icon: '🥗',
      desc: 'Quinoa avocado salad, clean grains & refreshing sips',
    },
    {
      id: 'spicy',
      label: 'Fiery & Spicy',
      labelHi: 'चटपटा व तीखा',
      icon: '🌶️',
      desc: 'Hakka noodles, peri peri crunch & bold Kashmiri spices',
    },
    {
      id: 'sweet',
      label: 'Sweet Indulgence',
      labelHi: 'मीठी तृप्ति',
      icon: '🍰',
      desc: 'Sizzling chocolate brownie, kesar gulab jamun & mango lassi',
    },
    {
      id: 'high_protein',
      label: 'High Protein Power',
      labelHi: 'हाई प्रोटीन शक्ति',
      icon: '💪',
      desc: 'Malai paneer, Kolkata fish fry & rich protein bowls',
    },
  ];

  // Recommendations logic
  const getRecommendations = (mood: MoodOption): MenuItem[] => {
    switch (mood) {
      case 'indian':
        return items.filter((i) => ['dish-1', 'dish-2', 'dish-3', 'dish-4'].includes(i.id)).slice(0, 3);
      case 'fast_food':
        return items.filter((i) => ['dish-6', 'dish-7', 'dish-8', 'dish-9'].includes(i.id)).slice(0, 3);
      case 'healthy':
        return items.filter((i) => ['dish-14', 'dish-1', 'dish-15'].includes(i.id)).slice(0, 3);
      case 'spicy':
        return items.filter((i) => i.spiceLevel >= 2).slice(0, 3);
      case 'sweet':
        return items.filter((i) => ['dish-18', 'dish-19', 'dish-15', 'dish-16'].includes(i.id)).slice(0, 3);
      case 'high_protein':
        return items.filter((i) => i.dietary.includes('high-protein')).slice(0, 3);
      default:
        return items.slice(0, 3);
    }
  };

  const handleSurprise = () => {
    setIsRolling(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * items.length);
      setSurpriseItem(items[randomIndex]);
      setIsRolling(false);
    }, 600);
  };

  const recommendedDishes = selectedMood ? getRecommendations(selectedMood) : [];

  return (
    <div
      id="smart-menu-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-2xl rounded-3xl border p-5 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar ${
          theme === 'dark'
            ? 'bg-stone-900 border-amber-500/40 text-stone-100'
            : 'bg-white border-amber-300 text-stone-900'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-amber-500/20">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 shadow-md">
              <Sparkles className="w-6 h-6 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500">
                  AI Culinary Guide
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-amber-100">
                {lang === 'hi' ? 'स्मार्ट मेनू - डिश चुनने में मदद' : 'Smart Menu: Help Me Choose'}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-800/20 text-stone-400 hover:text-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Surprise Me Quick Banner */}
        <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-red-500/20 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-sm text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
              <Dices className="w-4 h-4 text-amber-500" />
              <span>{lang === 'hi' ? 'फैसला नहीं कर पा रहे?' : "Can't Decide?"}</span>
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-300">
              {lang === 'hi'
                ? 'हमारे शेफ को आपके लिए एक रैंडम स्पेशल डिश चुनने दें।'
                : 'Let our Head Chef surprise you with a random culinary favorite.'}
            </p>
          </div>
          <button
            onClick={handleSurprise}
            disabled={isRolling}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-md shrink-0 flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <Dices className={`w-4 h-4 ${isRolling ? 'animate-spin' : ''}`} />
            <span>{isRolling ? 'Rolling...' : t.surpriseMe}</span>
          </button>
        </div>

        {/* Surprise Item Reveal */}
        {surpriseItem && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-2xl bg-amber-500/10 border-2 border-amber-400 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={surpriseItem.image}
                alt={surpriseItem.name}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div>
                <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">
                  🎉 Chef Recommends
                </span>
                <h4 className="font-serif font-bold text-sm sm:text-base text-stone-900 dark:text-amber-100">
                  {lang === 'hi' ? surpriseItem.nameHi : surpriseItem.name}
                </h4>
                <p className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                  ₹{surpriseItem.price}
                </p>
              </div>
            </div>
            <button
              onClick={(e) => {
                onQuickAdd(surpriseItem, e);
                onClose();
              }}
              className="px-3 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs shadow flex items-center gap-1 shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.addItem}</span>
            </button>
          </motion.div>
        )}

        {/* Question: What are you in the mood for? */}
        <div className="space-y-3">
          <label className="text-xs uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 block">
            {t.moodQuestion}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {moodChoices.map((m) => {
              const isSelected = selectedMood === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    setSelectedMood(m.id);
                    setSurpriseItem(null);
                  }}
                  className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-400 ring-2 ring-amber-400 shadow-md scale-102'
                      : theme === 'dark'
                      ? 'bg-stone-800/70 border-stone-700 hover:border-stone-600 text-stone-300'
                      : 'bg-stone-50 border-amber-200 hover:border-amber-300 text-stone-800'
                  }`}
                >
                  <span className="text-2xl mb-1.5">{m.icon}</span>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-stone-900 dark:text-amber-100">
                      {lang === 'hi' ? m.labelHi : m.label}
                    </h4>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-2 mt-0.5 leading-snug">
                      {m.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recommendations Result Section */}
        {selectedMood && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 pt-5 border-t border-amber-500/20 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base sm:text-lg text-amber-600 dark:text-amber-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>
                  {lang === 'hi' ? 'आपके लिए 3 खास सिफारिशें:' : 'Top 3 Recommendations For You:'}
                </span>
              </h3>
            </div>

            <div className="space-y-2.5">
              {recommendedDishes.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectDish(item);
                    onClose();
                  }}
                  className={`p-3 rounded-2xl border cursor-pointer flex items-center justify-between gap-3 transition-all hover:scale-101 ${
                    theme === 'dark'
                      ? 'bg-stone-800/90 border-stone-700 hover:border-amber-500'
                      : 'bg-amber-50/70 border-amber-200 hover:border-amber-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-sm sm:text-base text-stone-900 dark:text-amber-100">
                        {lang === 'hi' ? item.nameHi : item.name}
                      </h4>
                      <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
                        {lang === 'hi' ? item.descriptionHi : item.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                          ₹{item.price}
                        </span>
                        <span className="text-[10px] text-stone-400">
                          ⭐ {item.rating} ({item.prepTimeMinutes}m)
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(item, e);
                    }}
                    className="p-2 sm:px-3 sm:py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shrink-0 flex items-center gap-1 shadow-xs transition-transform active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.addItem}</span>
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
