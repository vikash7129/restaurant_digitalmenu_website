import React from 'react';
import {
  Utensils,
  Bed,
  ShoppingBag,
  Search,
  ShoppingCart,
  Moon,
  Sun,
  Globe,
  Sparkles,
  ShieldAlert,
  Flame,
} from 'lucide-react';
import { AppLanguage, AppTheme, ServiceMode } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  lang: AppLanguage;
  onToggleLang: () => void;
  theme: AppTheme;
  onToggleTheme: () => void;
  serviceMode: ServiceMode;
  tableOrRoom: string;
  onOpenTableModal: () => void;
  cartCount: number;
  cartTotal?: number;
  onOpenCart: () => void;
  onOpenSearch?: () => void;
  onOpenSmartMenu: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  serviceMode,
  tableOrRoom,
  onOpenTableModal,
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenSearch,
  onOpenSmartMenu,
  onOpenAdmin,
}) => {
  const t = translations[lang];

  const handleSearchClick = () => {
    if (onOpenSearch) {
      onOpenSearch();
    } else {
      const searchInput = document.getElementById('main-food-search-input');
      if (searchInput) {
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        searchInput.focus();
      }
    }
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        theme === 'dark'
          ? 'bg-stone-950/90 border-stone-800/80 text-stone-100 backdrop-blur-md'
          : 'bg-amber-50/90 border-amber-900/10 text-stone-900 backdrop-blur-md shadow-xs'
      }`}
    >
      {/* Top micro-announcement bar */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 text-amber-50 text-[11px] font-medium py-1 px-4 text-center flex items-center justify-between">
        <div className="flex items-center gap-1.5 mx-auto">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
          <span className="font-semibold tracking-wide uppercase">{t.openNow}</span>
          <span className="hidden sm:inline opacity-80">• {t.kitchenCloses}</span>
          <span className="hidden md:inline opacity-80">• ✨ Free Chef Dessert on bills &gt; ₹1200</span>
        </div>
        <button
          onClick={onOpenAdmin}
          className="text-[10px] opacity-80 hover:opacity-100 flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded transition-opacity"
          title="Staff / Kitchen Admin Mode"
        >
          <ShieldAlert className="w-3 h-3" />
          <span className="hidden sm:inline">Admin/KDS</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between gap-2">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
              <Flame className="w-6 h-6 text-amber-950" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-base sm:text-lg tracking-wider bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                  {lang === 'hi' ? 'द स्पाइस कोर्टयार्ड' : 'THE SPICE COURTYARD'}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-amber-600 dark:text-amber-400 font-medium tracking-wider">
                {t.tagline}
              </p>
            </div>
          </a>
        </div>

        {/* Center: Table / Room Badge (Interactive) */}
        <button
          onClick={onOpenTableModal}
          id="header-table-badge"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all hover:scale-105 ${
            theme === 'dark'
              ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25'
              : 'bg-amber-100/90 border-amber-300 text-amber-900 hover:bg-amber-200'
          }`}
          title="Click to switch Table or Room Number"
        >
          {serviceMode === 'dine-in' && <Utensils className="w-3.5 h-3.5 text-amber-500" />}
          {serviceMode === 'room-service' && <Bed className="w-3.5 h-3.5 text-amber-500" />}
          {serviceMode === 'takeaway' && <ShoppingBag className="w-3.5 h-3.5 text-amber-500" />}
          <span>
            {serviceMode === 'dine-in'
              ? `${t.table} #${tableOrRoom}`
              : serviceMode === 'room-service'
              ? `${t.room} #${tableOrRoom}`
              : t.takeaway}
          </span>
          <span className="text-[10px] text-amber-500 opacity-80 underline ml-0.5">
            {lang === 'hi' ? 'बदलें' : 'Edit'}
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Smart AI Menu trigger */}
          <button
            onClick={onOpenSmartMenu}
            id="smart-menu-header-btn"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 text-xs font-bold shadow-xs hover:shadow-amber-500/20 transition-all active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{lang === 'hi' ? 'स्मार्ट मेनू' : 'Smart Menu'}</span>
          </button>

          {/* Search Trigger */}
          <button
            onClick={handleSearchClick}
            id="header-search-btn"
            aria-label="Search dishes"
            className={`p-2 rounded-xl border transition-colors ${
              theme === 'dark'
                ? 'bg-stone-900 border-stone-800 text-stone-300 hover:text-amber-400 hover:border-amber-500/40'
                : 'bg-white border-amber-200 text-stone-700 hover:text-amber-800 hover:border-amber-400'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            id="header-lang-btn"
            aria-label="Toggle language"
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
              theme === 'dark'
                ? 'bg-stone-900 border-stone-800 text-stone-300 hover:text-amber-400'
                : 'bg-white border-amber-200 text-stone-800 hover:text-amber-800'
            }`}
            title="Switch Language (English / हिंदी)"
          >
            <Globe className="w-3.5 h-3.5 text-amber-500" />
            <span>{lang === 'en' ? 'HI' : 'EN'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            id="header-theme-btn"
            aria-label="Toggle theme"
            className={`p-2 rounded-xl border transition-colors ${
              theme === 'dark'
                ? 'bg-stone-900 border-stone-800 text-amber-400 hover:bg-stone-800'
                : 'bg-white border-amber-200 text-amber-700 hover:bg-amber-100'
            }`}
            title="Toggle Dark/Light Mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            id="header-cart-btn"
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-transform active:scale-95 ml-1"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline font-mono">₹{cartTotal}</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white text-[11px] font-extrabold rounded-full flex items-center justify-center border-2 border-stone-950 animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
