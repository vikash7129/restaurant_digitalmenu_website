import React from 'react';
import { Home, UtensilsCrossed, Flame, ShoppingBag, Bell, Sparkles } from 'lucide-react';
import { AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface MobileBottomNavProps {
  activeTab: 'home' | 'menu' | 'offers' | 'cart' | 'help';
  onSelectTab: (tab: 'home' | 'menu' | 'offers' | 'cart' | 'help') => void;
  cartCount: number;
  cartTotal: number;
  lang: AppLanguage;
  theme: AppTheme;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
  cartTotal,
  lang,
  theme,
}) => {
  const t = translations[lang];

  return (
    <nav
      id="mobile-bottom-navigation"
      aria-label="Mobile Navigation"
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl px-2 py-2 safe-area-pb transition-colors ${
        theme === 'dark'
          ? 'bg-stone-950/95 border-stone-800 text-stone-300'
          : 'bg-white/95 border-amber-200 text-stone-700 shadow-lg'
      }`}
    >
      <div className="grid grid-cols-5 items-center">
        {/* Home */}
        <button
          onClick={() => onSelectTab('home')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            activeTab === 'home'
              ? 'text-amber-500 font-bold scale-105'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Home</span>
        </button>

        {/* Menu */}
        <button
          onClick={() => onSelectTab('menu')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            activeTab === 'menu'
              ? 'text-amber-500 font-bold scale-105'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <UtensilsCrossed className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Menu</span>
        </button>

        {/* Offers */}
        <button
          onClick={() => onSelectTab('offers')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            activeTab === 'offers'
              ? 'text-amber-500 font-bold scale-105'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Flame className="w-5 h-5 mb-0.5 text-red-500" />
          <span className="text-[10px]">Offers</span>
        </button>

        {/* Cart with Floating Badge */}
        <button
          onClick={() => onSelectTab('cart')}
          className={`relative flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            activeTab === 'cart'
              ? 'text-amber-500 font-bold scale-105'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <ShoppingBag className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">
            {cartCount > 0 ? `₹${cartTotal}` : 'Cart'}
          </span>
          {cartCount > 0 && (
            <span className="absolute 0 right-4 w-4 h-4 bg-red-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border border-stone-950 animate-bounce">
              {cartCount}
            </span>
          )}
        </button>

        {/* Waiter / Help */}
        <button
          onClick={() => onSelectTab('help')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            activeTab === 'help'
              ? 'text-amber-500 font-bold scale-105'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Bell className="w-5 h-5 mb-0.5 text-amber-500" />
          <span className="text-[10px]">Help</span>
        </button>
      </div>
    </nav>
  );
};
