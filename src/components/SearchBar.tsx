import React from 'react';
import { Search, X, Sparkles } from 'lucide-react';
import { AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface SearchBarProps {
  query?: string;
  searchQuery?: string;
  onQueryChange?: (q: string) => void;
  onChange?: (q: string) => void;
  onClear?: () => void;
  lang: AppLanguage;
  theme: AppTheme;
  totalResults?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  searchQuery,
  onQueryChange,
  onChange,
  onClear,
  lang,
  theme,
  totalResults,
}) => {
  const currentQuery = query ?? searchQuery ?? '';
  const handleQueryChange = (val: string) => {
    if (onQueryChange) onQueryChange(val);
    if (onChange) onChange(val);
  };
  const handleClear = () => {
    if (onClear) onClear();
    else handleQueryChange('');
  };

  const t = translations[lang] || translations.en;

  const popularSearches = [
    'Paneer Tikka',
    'Dal Makhani',
    'Biryani',
    'Butter Naan',
    'Pizza',
    'Burger',
    'Lassi',
    'Brownie',
  ];

  return (
    <div id="search-bar-section" className="max-w-4xl mx-auto px-4 py-4">
      <div
        className={`relative flex items-center rounded-2xl border transition-all shadow-sm ${
          theme === 'dark'
            ? 'bg-stone-900/90 border-stone-800 focus-within:border-amber-500 focus-within:ring-1 focus-within:ring-amber-500'
            : 'bg-white border-amber-200 focus-within:border-amber-500 focus-within:ring-1 focus-within:ring-amber-500'
        }`}
      >
        <div className="pl-4 text-amber-500">
          <Search className="w-5 h-5" />
        </div>
        <input
          id="main-food-search-input"
          type="text"
          value={currentQuery}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full py-3.5 pl-3 pr-10 bg-transparent text-sm sm:text-base focus:outline-none placeholder:text-stone-400 dark:placeholder:text-stone-500 font-medium"
        />
        {currentQuery && (
          <button
            onClick={handleClear}
            className="p-2 mr-2 text-stone-400 hover:text-stone-200 transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Suggestion Chips */}
      <div className="flex items-center gap-1.5 flex-wrap mt-2.5 px-1">
        <span className="text-[11px] font-semibold text-stone-400 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          {lang === 'hi' ? 'लोकप्रिय खोज:' : 'Popular:'}
        </span>
        {popularSearches.map((item) => (
          <button
            key={item}
            onClick={() => handleQueryChange(item)}
            className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
              currentQuery.toLowerCase() === item.toLowerCase()
                ? 'bg-amber-500 text-stone-950 font-bold border-amber-400'
                : theme === 'dark'
                ? 'bg-stone-900/60 text-stone-300 border-stone-800 hover:border-amber-500/40 hover:text-amber-300'
                : 'bg-amber-50 text-stone-700 border-amber-200 hover:border-amber-400'
            }`}
          >
            {item}
          </button>
        ))}
        {currentQuery && typeof totalResults === 'number' && (
          <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold ml-auto">
            {totalResults} {totalResults === 1 ? 'dish' : 'dishes'} found
          </span>
        )}
      </div>
    </div>
  );
};
