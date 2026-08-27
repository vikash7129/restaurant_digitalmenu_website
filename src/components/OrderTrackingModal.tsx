import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  ChefHat,
  Utensils,
  Receipt,
  Bell,
  X,
  Sparkles,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { Order, OrderStatus, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onAdvanceOrderStatus?: (orderId: string, nextStatus: OrderStatus) => void;
  onRequestBill: (order: Order) => void;
  onCallWaiter: () => void;
  onExploreMore: () => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  order,
  onRequestBill,
  onCallWaiter,
  onExploreMore,
  lang,
  theme,
}) => {
  // Auto-progress simulation for demo if status is received
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>(order?.status || 'received');
  const [minutesRemaining, setMinutesRemaining] = useState<number>(order?.estimatedPrepMinutes || 18);

  useEffect(() => {
    if (order) {
      setCurrentStatus(order.status);
      setMinutesRemaining(order.estimatedPrepMinutes || 18);
    }
  }, [order?.status, order?.estimatedPrepMinutes]);

  // Real-time simulated progression
  useEffect(() => {
    if (!isOpen || !order) return;
    if (currentStatus === 'received') {
      const timer = setTimeout(() => {
        setCurrentStatus('confirmed');
      }, 5000);
      return () => clearTimeout(timer);
    } else if (currentStatus === 'confirmed') {
      const timer = setTimeout(() => {
        setCurrentStatus('preparing');
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [currentStatus, isOpen, order]);

  if (!isOpen || !order) return null;
  const t = translations[lang];

  const stages: { id: OrderStatus; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'received',
      label: t.stepReceived,
      desc: 'Order ticket printed at Kitchen Display System',
      icon: <CheckCircle2 className="w-5 h-5" />,
    },
    {
      id: 'confirmed',
      label: t.stepConfirmed,
      desc: 'Head Chef has accepted & allocated ingredients',
      icon: <ChefHat className="w-5 h-5" />,
    },
    {
      id: 'preparing',
      label: t.stepPreparing,
      desc: 'Freshly cooking on clay tandoor & flame wok',
      icon: <Flame className="w-5 h-5" />,
    },
    {
      id: 'ready',
      label: t.stepReady,
      desc: 'Plating finished with aromatic garnishes',
      icon: <Utensils className="w-5 h-5" />,
    },
    {
      id: 'served',
      label: t.stepServed,
      desc: 'Delivered at your table! Enjoy your meal',
      icon: <Sparkles className="w-5 h-5" />,
    },
  ];

  const getStageIndex = (st: OrderStatus) => {
    switch (st) {
      case 'received':
        return 0;
      case 'confirmed':
        return 1;
      case 'preparing':
        return 2;
      case 'ready':
        return 3;
      case 'served':
        return 4;
      default:
        return 0;
    }
  };

  const currentIdx = getStageIndex(currentStatus);

  return (
    <div
      id="order-tracking-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-xl rounded-3xl border p-5 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto no-scrollbar ${
          theme === 'dark'
            ? 'bg-stone-900 border-amber-500/40 text-stone-100'
            : 'bg-white border-amber-300 text-stone-900'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500">
              Live Kitchen Tracker
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-amber-100">
              Order #{order.orderNumber}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {order.serviceMode === 'dine-in'
                ? `Table #${order.tableOrRoom}`
                : order.serviceMode === 'room-service'
                ? `Room #${order.tableOrRoom}`
                : 'Takeaway'}
              {' • Placed at ' + order.createdAt}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Estimated Time Strip */}
        <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold animate-pulse">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-amber-600 dark:text-amber-300 font-bold uppercase tracking-wider">
                Estimated Preparation
              </p>
              <p className="font-mono text-xl sm:text-2xl font-black text-stone-900 dark:text-amber-100">
                15–20 mins
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold capitalize">
            {currentStatus}
          </span>
        </div>

        {/* Vertical Timeline */}
        <div className="py-2 space-y-4">
          {stages.map((stage, idx) => {
            const isCompleted = idx < currentIdx;
            const isCurrent = idx === currentIdx;
            const isPending = idx > currentIdx;

            return (
              <div key={stage.id} className="relative flex items-start gap-4">
                {/* Connecting Line */}
                {idx < stages.length - 1 && (
                  <div
                    className={`absolute left-4.5 top-9 w-0.5 h-10 -ml-px transition-colors ${
                      idx < currentIdx ? 'bg-amber-500' : 'bg-stone-300 dark:bg-stone-800'
                    }`}
                  />
                )}

                {/* Node Icon */}
                <div
                  className={`relative z-10 w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
                      : isCurrent
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 ring-4 ring-amber-500/20 animate-pulse'
                      : 'bg-stone-200 dark:bg-stone-800 text-stone-400'
                  }`}
                >
                  {stage.icon}
                </div>

                {/* Text Description */}
                <div className="flex-1 pb-2">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`font-serif font-bold text-sm sm:text-base ${
                        isCurrent
                          ? 'text-amber-600 dark:text-amber-300 font-black'
                          : isCompleted
                          ? 'text-stone-800 dark:text-stone-200'
                          : 'text-stone-400'
                      }`}
                    >
                      {stage.label}
                    </h3>
                    {isCurrent && (
                      <span className="text-[10px] uppercase font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {stage.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ordered Items Summary Accordion */}
        <div className="mt-5 p-4 rounded-2xl bg-stone-100 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-stone-700 dark:text-stone-300">
            <span>Ordered Items ({order.items.length})</span>
            <span className="font-mono text-amber-600 dark:text-amber-400">
              Total: ₹{order.grandTotal}
            </span>
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto no-scrollbar">
            {order.items.map((it) => (
              <div
                key={it.cartItemId}
                className="flex items-center justify-between text-xs text-stone-600 dark:text-stone-300"
              >
                <span>
                  {it.quantity}x {lang === 'hi' ? it.item.nameHi : it.item.name}
                  {it.customization.selectedSpice && ` (${it.customization.selectedSpice})`}
                </span>
                <span className="font-mono font-semibold">₹{it.totalPrice}</span>
              </div>
            ))}
          </div>

          {order.specialInstructions && (
            <p className="text-[11px] text-amber-600 dark:text-amber-400 pt-1 border-t border-stone-200 dark:border-stone-700">
              📝 Note: {order.specialInstructions}
            </p>
          )}
        </div>

        {/* Action Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5">
          <button
            onClick={() => onRequestBill(order)}
            className="py-3 px-3 rounded-xl bg-stone-200 dark:bg-stone-800 hover:bg-amber-500 hover:text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Receipt className="w-4 h-4 text-amber-500" />
            <span>{t.requestBill}</span>
          </button>

          <button
            onClick={onCallWaiter}
            className="py-3 px-3 rounded-xl bg-stone-200 dark:bg-stone-800 hover:bg-amber-500 hover:text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Bell className="w-4 h-4 text-amber-500" />
            <span>{t.callWaiter}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onExploreMore();
            }}
            className="col-span-2 sm:col-span-1 py-3 px-3 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs shadow hover:bg-amber-400 flex items-center justify-center gap-1.5 transition-colors"
          >
            <Utensils className="w-4 h-4" />
            <span>Add More Dishes</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
