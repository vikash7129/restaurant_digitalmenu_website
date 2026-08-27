import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, UtensilsCrossed, Star, Clock, Award, ShieldCheck, Flame } from 'lucide-react';
import { AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface HeroSectionProps {
  lang: AppLanguage;
  theme: AppTheme;
  onExploreMenu: () => void;
  onViewSpecials: () => void;
  onOpenSmartMenu: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  theme,
  onExploreMenu,
  onViewSpecials,
  onOpenSmartMenu,
}) => {
  const t = translations[lang];

  return (
    <section id="hero" className="relative overflow-hidden py-10 sm:py-16 px-4 sm:px-6">
      {/* Background visual ambiance */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-30 ${
            theme === 'dark' ? 'bg-amber-600/30' : 'bg-amber-300/40'
          }`}
        />
        <div
          className={`absolute bottom-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            theme === 'dark' ? 'bg-red-700/20' : 'bg-orange-300/30'
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-8 items-center">
        {/* Left text column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-5 text-center lg:text-left"
        >
          {/* Welcome Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs font-semibold tracking-wide">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {lang === 'hi' ? 'शाही तंदूर एवं नवाबी स्वाद' : 'Royal Tandoor & Artisan Awadhi Heritage'}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
              <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-red-600 bg-clip-text text-transparent">
                {lang === 'hi' ? 'द स्पाइस कोर्टयार्ड' : 'THE SPICE COURTYARD'}
              </span>
            </h1>
            <p className="font-serif italic text-lg sm:text-2xl text-amber-800 dark:text-amber-200 font-medium">
              &ldquo;{t.tagline}&rdquo;
            </p>
          </div>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {t.subTagline}{' '}
            <span className="hidden sm:inline">
              {lang === 'hi'
                ? 'हमारे डिजिटल मेनू से सीधे अपनी टेबल या रूम से ऑर्डर करें बिना किसी इंतज़ार के।'
                : 'Browse live food visuals, customize spice levels, and order directly from your table.'}
            </span>
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              onClick={onExploreMenu}
              id="hero-explore-btn"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t.exploreMenu}</span>
            </button>

            <button
              onClick={onViewSpecials}
              id="hero-specials-btn"
              className={`px-5 py-3.5 rounded-2xl border font-bold text-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-2 ${
                theme === 'dark'
                  ? 'bg-stone-900/90 border-amber-500/40 text-amber-300 hover:bg-stone-800'
                  : 'bg-white border-amber-300 text-amber-900 hover:bg-amber-50 shadow-sm'
              }`}
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>{t.todaysSpecials}</span>
            </button>

            <button
              onClick={onOpenSmartMenu}
              id="hero-smart-menu-btn"
              className="px-4 py-3.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-700 dark:text-amber-300 font-bold text-sm transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{t.helpMeChoose}</span>
            </button>
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-amber-500/20 max-w-lg mx-auto lg:mx-0 text-left">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-500 shrink-0">
                <Star className="w-4 h-4 fill-amber-500" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-900 dark:text-stone-100">4.9 / 5.0</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">1,240+ Reviews</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-500 shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-900 dark:text-stone-100">15-20 Min</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">Fresh Table Prep</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-500 shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-900 dark:text-stone-100">100% Fresh</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">Farm Ingredients</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right visual card showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto max-w-sm sm:max-w-md rounded-3xl overflow-hidden shadow-2xl border border-amber-500/30 group">
            <img
              src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1000&q=80"
              alt="Royal Paneer Tikka Signature Presentation"
              className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

            {/* Overlaid highlight card */}
            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-amber-500/40 text-stone-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  ⭐ Signature Dish of the Day
                </span>
                <h2 className="font-serif text-base sm:text-lg font-bold text-amber-100">
                  Royal Paneer Tikka & Dum Biryani
                </h2>
                <p className="text-xs text-amber-300/80 font-mono">Special Chef Combo • ₹599</p>
              </div>
              <button
                onClick={onExploreMenu}
                className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shrink-0 transition-transform active:scale-95"
              >
                Order Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
