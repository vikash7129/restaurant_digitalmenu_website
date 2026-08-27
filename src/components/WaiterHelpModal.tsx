import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  Droplets,
  Receipt,
  UtensilsCrossed,
  Sparkles,
  X,
  Check,
  Flame,
  HelpCircle,
  ConciergeBell,
} from 'lucide-react';
import { AppLanguage, AppTheme, ServiceMode } from '../types';
import { translations } from '../data/translations';

interface WaiterHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceMode: ServiceMode;
  tableOrRoom: string;
  onRequestSent: (type: 'waiter' | 'water' | 'bill' | 'cutlery' | 'sauce' | 'cleaning', label: string) => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const WaiterHelpModal: React.FC<WaiterHelpModalProps> = ({
  isOpen,
  onClose,
  serviceMode,
  tableOrRoom,
  onRequestSent,
  lang,
  theme,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  const helpOptions = [
    {
      id: 'waiter' as const,
      label: t.callWaiter,
      labelHi: 'वेटर को टेबल पर बुलाएं',
      desc: 'Staff member will attend your table shortly',
      icon: <Bell className="w-5 h-5 text-amber-400" />,
      color: 'from-amber-500/20 to-amber-600/10',
    },
    {
      id: 'water' as const,
      label: t.requestWater,
      labelHi: 'पीने का पानी मंगवाएं',
      desc: 'Chilled or regular mineral water',
      icon: <Droplets className="w-5 h-5 text-sky-400" />,
      color: 'from-sky-500/20 to-sky-600/10',
    },
    {
      id: 'bill' as const,
      label: t.requestBill,
      labelHi: 'फाइनल बिल व पेमेंट टर्मिनल',
      desc: 'Receive printed invoice & wireless POS',
      icon: <Receipt className="w-5 h-5 text-emerald-400" />,
      color: 'from-emerald-500/20 to-emerald-600/10',
    },
    {
      id: 'cutlery' as const,
      label: t.requestCutlery,
      labelHi: 'अतिरिक्त प्लेट्स व कटलरी',
      desc: 'Fresh quarter plates, spoons & forks',
      icon: <UtensilsCrossed className="w-5 h-5 text-purple-400" />,
      color: 'from-purple-500/20 to-purple-600/10',
    },
    {
      id: 'sauce' as const,
      label: t.requestSauce,
      labelHi: 'पुदीना चटनी, सिरका प्याज व डिप्स',
      desc: 'Mint chutney, pickled onions & house sauces',
      icon: <Flame className="w-5 h-5 text-red-400" />,
      color: 'from-red-500/20 to-red-600/10',
    },
  ];

  const handleSelect = (type: 'waiter' | 'water' | 'bill' | 'cutlery' | 'sauce' | 'cleaning', label: string) => {
    onRequestSent(type, label);
    onClose();
  };

  return (
    <div
      id="waiter-help-modal-overlay"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl border p-5 sm:p-6 shadow-2xl ${
          theme === 'dark'
            ? 'bg-stone-900 border-amber-500/40 text-stone-100'
            : 'bg-white border-amber-300 text-stone-900'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold shadow-md">
              <ConciergeBell className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 dark:text-amber-100">
                {t.needHelp}
              </h3>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                Serving{' '}
                {serviceMode === 'dine-in'
                  ? `Table #${tableOrRoom}`
                  : serviceMode === 'room-service'
                  ? `Room #${tableOrRoom}`
                  : 'Takeaway'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options List */}
        <div className="mt-4 space-y-2.5">
          {helpOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id, opt.label)}
              className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all hover:scale-101 active:scale-99 ${
                theme === 'dark'
                  ? 'bg-stone-800/80 border-stone-700 hover:border-amber-500 hover:bg-stone-800'
                  : 'bg-stone-50 border-amber-200/80 hover:border-amber-400 hover:bg-amber-50/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-900/60 flex items-center justify-center border border-white/10 shrink-0">
                  {opt.icon}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-stone-900 dark:text-amber-100">
                    {lang === 'hi' ? opt.labelHi : opt.label}
                  </h4>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                    {opt.desc}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-300 shrink-0">
                Send
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
