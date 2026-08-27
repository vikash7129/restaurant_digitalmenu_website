import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Utensils, Bed, ShoppingBag, X, Check, QrCode } from 'lucide-react';
import { ServiceMode, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface TableSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMode: ServiceMode;
  currentTableOrRoom?: string;
  currentNumber?: string;
  guestName?: string;
  onSelect?: (mode: ServiceMode, number: string) => void;
  onSave?: (mode: ServiceMode, number: string, name: string) => void;
  lang: AppLanguage;
  theme?: AppTheme;
  onShowToast?: (msg: string) => void;
}

export const TableSelectorModal: React.FC<TableSelectorModalProps> = ({
  isOpen,
  onClose,
  currentMode,
  currentTableOrRoom,
  currentNumber,
  guestName = '',
  onSelect,
  onSave,
  lang,
  theme = 'dark',
  onShowToast,
}) => {
  const initialNum = currentTableOrRoom || currentNumber || '12';
  const [mode, setMode] = useState<ServiceMode>(currentMode);
  const [tableNum, setTableNum] = useState<string>(initialNum);
  const [name, setName] = useState<string>(guestName);

  React.useEffect(() => {
    setMode(currentMode);
    setTableNum(currentTableOrRoom || currentNumber || '12');
  }, [currentMode, currentTableOrRoom, currentNumber]);

  if (!isOpen) return null;
  const t = translations[lang];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSelect) {
      onSelect(mode, tableNum);
    }
    if (onSave) {
      onSave(mode, tableNum, name);
    }
    if (onShowToast) {
      onShowToast(
        mode === 'dine-in'
          ? `Table set to #${tableNum}`
          : mode === 'room-service'
          ? `Room set to #${tableNum}`
          : `Takeaway order set`
      );
    }
    onClose();
  };

  const sampleTables = ['02', '04', '08', '12', '16', '18', '24', '30'];
  const sampleRooms = ['102', '204', '305', '402', '508'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-md bg-stone-900 border border-amber-500/30 rounded-2xl p-6 shadow-2xl text-stone-100"
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold tracking-wide text-amber-200">
                {lang === 'hi' ? 'स्थान व सेवा चयन' : 'Dining Location & Service'}
              </h3>
              <p className="text-xs text-stone-400">
                {lang === 'hi' ? 'डाइन-इन टेबल या होटल रूम चुनें' : 'Select Table or Hotel Room Service'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleApply} className="mt-5 space-y-5">
          {/* Mode Selector */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-300 block mb-2">
              {lang === 'hi' ? 'सेवा का प्रकार' : 'Service Mode'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                id="mode-btn-dine-in"
                onClick={() => {
                  setMode('dine-in');
                  if (!tableNum || tableNum.length > 2) setTableNum('12');
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-medium transition-all ${
                  mode === 'dine-in'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-1 ring-amber-400 shadow-md'
                    : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-600'
                }`}
              >
                <Utensils className="w-5 h-5 mb-1 text-amber-400" />
                <span>{t.dineIn}</span>
              </button>

              <button
                type="button"
                id="mode-btn-room-service"
                onClick={() => {
                  setMode('room-service');
                  if (tableNum.length <= 2) setTableNum('402');
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-medium transition-all ${
                  mode === 'room-service'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-1 ring-amber-400 shadow-md'
                    : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-600'
                }`}
              >
                <Bed className="w-5 h-5 mb-1 text-amber-400" />
                <span>{t.roomService}</span>
              </button>

              <button
                type="button"
                id="mode-btn-takeaway"
                onClick={() => setMode('takeaway')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-medium transition-all ${
                  mode === 'takeaway'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-1 ring-amber-400 shadow-md'
                    : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-600'
                }`}
              >
                <ShoppingBag className="w-5 h-5 mb-1 text-amber-400" />
                <span>{t.takeaway}</span>
              </button>
            </div>
          </div>

          {/* Table / Room Number Input */}
          {mode !== 'takeaway' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  {mode === 'dine-in' ? `${t.table} Number` : `${t.room} Number`}
                </label>
                <span className="text-[11px] text-stone-400">
                  {mode === 'dine-in' ? 'Available: 01 to 30' : 'Rooms 101 to 510'}
                </span>
              </div>
              <input
                type="text"
                value={tableNum}
                onChange={(e) => setTableNum(e.target.value)}
                placeholder={mode === 'dine-in' ? 'e.g. 12' : 'e.g. 402'}
                className="w-full bg-stone-800/90 border border-stone-700 rounded-xl px-4 py-2.5 text-stone-100 font-semibold focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-base"
                required
              />

              {/* Quick pills */}
              <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
                <span className="text-[11px] text-stone-400 mr-1">Quick Select:</span>
                {(mode === 'dine-in' ? sampleTables : sampleRooms).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setTableNum(num)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      tableNum === num
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    #{num}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Guest Name */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-300 block mb-2">
              {lang === 'hi' ? 'अतिथि का नाम (वैकल्पिक)' : 'Guest Name (Optional)'}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === 'hi' ? 'उदा. राहुल शर्मा' : 'e.g. Rahul Sharma'}
              className="w-full bg-stone-800/90 border border-stone-700 rounded-xl px-4 py-2.5 text-stone-100 focus:outline-none focus:border-amber-400 text-sm"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm tracking-wide shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>{lang === 'hi' ? 'कन्फर्म करें' : 'Confirm & Save'}</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
