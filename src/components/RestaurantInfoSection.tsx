import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Wifi,
  Car,
  Utensils,
  Sparkles,
  Copy,
  Navigation,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/mockData';
import { AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface RestaurantInfoSectionProps {
  lang: AppLanguage;
  theme: AppTheme;
  onShowToast: (msg: string) => void;
}

export const RestaurantInfoSection: React.FC<RestaurantInfoSectionProps> = ({
  lang,
  theme,
  onShowToast,
}) => {
  const t = translations[lang];

  const handleCopyWifi = () => {
    navigator.clipboard?.writeText(RESTAURANT_INFO.wifiPassword);
    onShowToast('Wi-Fi Password copied to clipboard: ' + RESTAURANT_INFO.wifiPassword);
  };

  const handleGetDirections = () => {
    window.open(
      'https://maps.google.com/?q=The+Spice+Courtyard+Pune',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="about" className="py-12 px-4 sm:px-6 max-w-7xl mx-auto border-t border-amber-500/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Story & Details */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500">
              Heritage & Ambience
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-stone-900 dark:text-amber-100 mt-1">
              {t.aboutTitle}
            </h2>
            <p className="text-xs sm:text-sm text-amber-600 dark:text-amber-400 font-serif italic mt-1">
              &ldquo;{RESTAURANT_INFO.tagline}&rdquo;
            </p>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            {lang === 'hi'
              ? 'द स्पाइस कोर्टयार्ड में हम प्रामाणिक उत्तर भारतीय, तंदूरी और अवधी स्वादों को आधुनिक पाक कला के साथ प्रस्तुत करते हैं। हमारे सभी मसाले सीधे पारंपरिक बागानों से मंगाए जाते हैं और हर व्यंजन शुद्ध देशी घी व ताज़ी सामग्रियों से तैयार किया जाता है।'
              : 'At The Spice Courtyard, we celebrate centuries-old Awadhi and Royal North Indian culinary traditions. Our master chefs prepare each delicacy over slow charcoal dum and clay tandoors with pure cow ghee and hand-pounded spices, creating unforgettable dining memories.'}
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">Operating Hours</h4>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                  {RESTAURANT_INFO.timings}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">Location</h4>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                  {RESTAURANT_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <Phone className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">Table Concierge</h4>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                  {RESTAURANT_INFO.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <div className="flex items-start gap-3">
                <Wifi className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">Guest 5G Wi-Fi</h4>
                  <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 mt-0.5">
                    {RESTAURANT_INFO.wifiPassword}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCopyWifi}
                className="p-1.5 rounded-lg bg-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                title="Copy Password"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleGetDirections}
              id="get-directions-btn"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shadow flex items-center gap-2 transition-transform active:scale-95"
            >
              <Navigation className="w-4 h-4" />
              <span>{t.getDirections}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Amenities Grid */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-serif font-bold text-lg sm:text-xl text-stone-900 dark:text-amber-100">
            Diner Amenities & Facilities
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {RESTAURANT_INFO.amenities.map((am) => (
              <div
                key={am.title}
                className={`p-3.5 rounded-2xl border flex items-center gap-3.5 ${
                  theme === 'dark'
                    ? 'bg-stone-900/80 border-stone-800'
                    : 'bg-white border-amber-200/80 shadow-2xs'
                }`}
              >
                <span className="text-2xl p-2 rounded-xl bg-amber-500/10 shrink-0">
                  {am.icon}
                </span>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-stone-900 dark:text-stone-100">
                    {am.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                    {am.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
