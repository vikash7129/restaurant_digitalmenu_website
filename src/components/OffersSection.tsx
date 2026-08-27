import React, { useState, useEffect } from 'react';
import { Tag, Sparkles, Clock, Check, Copy, Flame } from 'lucide-react';
import { Offer, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface OffersSectionProps {
  offers: Offer[];
  appliedOfferCode?: string;
  onApplyOffer: (offer: Offer) => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const OffersSection: React.FC<OffersSectionProps> = ({
  offers,
  appliedOfferCode,
  onApplyOffer,
  lang,
  theme,
}) => {
  const t = translations[lang];

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 2,
    minutes: 14,
    seconds: 36,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 2, minutes: 30, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="offers" className="py-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-amber-500/20 gap-2">
        <div>
          <div className="flex items-center gap-2 text-red-500 text-xs font-extrabold uppercase tracking-widest">
            <Flame className="w-4 h-4" />
            <span>{lang === 'hi' ? 'सीमित समय बचत' : 'Limited-Time Specials'}</span>
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 dark:text-amber-100 mt-1">
            {t.offers}
          </h2>
        </div>

        {/* Live Countdown Timer Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-red-950/80 border border-red-500/40 text-red-200 text-xs font-mono font-bold shadow-md self-start sm:self-auto">
          <Clock className="w-4 h-4 text-red-400 animate-pulse" />
          <span>
            {lang === 'hi' ? 'ऑफर समाप्ति:' : 'Offer Ends In:'}{' '}
            <span className="text-white text-sm">
              {format2(timeLeft.hours)}:{format2(timeLeft.minutes)}:{format2(timeLeft.seconds)}
            </span>
          </span>
        </div>
      </div>

      {/* Offers Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {offers.map((offer) => {
          const isApplied = appliedOfferCode === offer.code;

          return (
            <div
              key={offer.id}
              className={`relative rounded-3xl p-5 sm:p-6 overflow-hidden border flex flex-col justify-between transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950 border-amber-500/30 hover:border-amber-400 shadow-xl'
                  : 'bg-gradient-to-br from-white via-amber-50/60 to-orange-50/40 border-amber-300 hover:border-amber-500 shadow-lg'
              }`}
            >
              {/* Background gradient flare */}
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-20 bg-gradient-to-br ${offer.highlightColor}`}
              />

              <div>
                {/* Tag */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-red-500/20 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-wider">
                    {offer.tag}
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </div>

                {/* Offer Title & Details */}
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 dark:text-amber-100">
                  {lang === 'hi' ? offer.titleHi : offer.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
                  {lang === 'hi' ? offer.descriptionHi : offer.description}
                </p>
                <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 mt-1">
                  Min order: ₹{offer.minOrder}
                </p>
              </div>

              {/* Coupon Code Strip */}
              <div className="mt-5 pt-4 border-t border-amber-500/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-950/80 border border-dashed border-amber-500/60 text-amber-300 font-mono font-bold text-xs tracking-wider">
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  <span>{offer.code}</span>
                </div>

                <button
                  onClick={() => onApplyOffer(offer)}
                  id={`apply-offer-btn-${offer.code}`}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 active:scale-95 ${
                    isApplied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black'
                  }`}
                >
                  {isApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>{t.applied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.applyOffer}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
