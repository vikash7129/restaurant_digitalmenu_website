import React, { useRef } from 'react';
import { RESTAURANT_CATEGORIES } from '../data/mockData';
import { AppLanguage, AppTheme, Category, DietaryFilter } from '../types';
import { translations } from '../data/translations';
import { Leaf, Flame, Shield, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

interface CategoryNavProps {
  categories?: Category[];
  activeCategory?: string;
  selectedCategory?: string;
  onSelectCategory: (categoryId: string) => void;
  dietaryFilter?: DietaryFilter;
  selectedDietary?: DietaryFilter;
  onSelectDietaryFilter?: (filter: DietaryFilter) => void;
  onSelectDietary?: (filter: DietaryFilter) => void;
  lang: AppLanguage;
  theme: AppTheme;
  itemCountsByCategory?: Record<string, number>;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  categories = RESTAURANT_CATEGORIES,
  activeCategory,
  selectedCategory,
  onSelectCategory,
  dietaryFilter,
  selectedDietary,
  onSelectDietaryFilter,
  onSelectDietary,
  lang,
  theme,
  itemCountsByCategory = {},
}) => {
  const currentCategory = activeCategory || selectedCategory || 'all';
  const currentDietary = dietaryFilter || selectedDietary || 'all';
  const handleDietaryChange = onSelectDietaryFilter || onSelectDietary || (() => {});
  const categoriesList = categories && categories.length > 0 ? categories : RESTAURANT_CATEGORIES;

  const t = translations[lang] || translations.en;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const dietaryFilters: { id: DietaryFilter; label: string; icon?: React.ReactNode; color?: string }[] = [
    { id: 'all', label: t.filterAll || 'All' },
    { id: 'veg', label: t.filterVeg || 'Veg Only', icon: <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> },
    { id: 'non-veg', label: 'Non-Veg', icon: <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span> },
    { id: 'vegan', label: t.filterVegan || 'Vegan', icon: <Leaf className="w-3 h-3 text-emerald-400" /> },
    { id: 'jain', label: t.filterJain || 'Jain Friendly', icon: <Shield className="w-3 h-3 text-amber-400" /> },
    { id: 'gluten-free', label: t.filterGlutenFree || 'Gluten Free' },
    { id: 'high-protein', label: t.filterHighProtein || 'High Protein', icon: <Sparkles className="w-3 h-3 text-sky-400" /> },
    { id: 'spicy', label: t.filterSpicy || 'Spicy', icon: <Flame className="w-3 h-3 text-red-500" /> },
    { id: 'non-spicy', label: t.filterNonSpicy || 'Non-Spicy' },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div
      id="category-nav-wrapper"
      className={`sticky top-[61px] sm:top-[69px] z-30 border-b backdrop-blur-md transition-colors ${
        theme === 'dark'
          ? 'bg-stone-950/95 border-stone-800/80 shadow-md'
          : 'bg-amber-50/95 border-amber-900/10 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-6 py-2.5 space-y-2">
        {/* Horizontal Category Carousel */}
        <div className="relative flex items-center">
          <button
            onClick={() => scroll('left')}
            className="hidden md:flex absolute -left-3 z-10 w-7 h-7 rounded-full bg-stone-900 text-stone-200 border border-stone-700 items-center justify-center shadow-md hover:bg-amber-600 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-1 scroll-smooth w-full"
          >
            {categoriesList.map((cat) => {
              const isActive = currentCategory === cat.id;
              const count = itemCountsByCategory?.[cat.id] ?? 0;

              return (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md shadow-amber-500/25 scale-105 ring-1 ring-amber-400'
                      : theme === 'dark'
                      ? 'bg-stone-900/80 text-stone-300 border border-stone-800 hover:border-amber-500/40 hover:text-amber-300'
                      : 'bg-white text-stone-700 border border-amber-200/80 hover:border-amber-400 hover:text-amber-900 shadow-2xs'
                  }`}
                >
                  <span className="text-base">{cat.icon}</span>
                  <span>{lang === 'hi' ? cat.nameHi : cat.name}</span>
                  {count > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
                        isActive
                          ? 'bg-stone-950/20 text-stone-950'
                          : theme === 'dark'
                          ? 'bg-stone-800 text-stone-400'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => scroll('right')}
            className="hidden md:flex absolute -right-3 z-10 w-7 h-7 rounded-full bg-stone-900 text-stone-200 border border-stone-700 items-center justify-center shadow-md hover:bg-amber-600 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dietary Filters Sub-row */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5 pb-1">
          <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider shrink-0 mr-1 hidden sm:inline">
            Filters:
          </span>
          {dietaryFilters.map((df) => {
            const isActive = currentDietary === df.id;
            return (
              <button
                key={df.id}
                id={`dietary-filter-${df.id}`}
                onClick={() => handleDietaryChange(df.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                  isActive
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-xs'
                    : theme === 'dark'
                    ? 'bg-stone-900/60 text-stone-400 hover:text-stone-200 hover:bg-stone-800 border border-stone-800/80'
                    : 'bg-amber-100/60 text-amber-900 hover:bg-amber-100 border border-amber-200/50'
                }`}
              >
                {df.icon}
                <span>{df.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
