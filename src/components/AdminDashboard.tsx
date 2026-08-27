import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  X,
  ChefHat,
  Bell,
  Utensils,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  QrCode,
  Tag,
  Flame,
  AlertCircle,
} from 'lucide-react';
import { MenuItem, Order, WaiterRequest, Offer, OrderStatus, AppTheme } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  waiterRequests: WaiterRequest[];
  onAttendWaiterRequest: (id: string) => void;
  menuItems: MenuItem[];
  onToggleItemAvailability: (itemId: string) => void;
  onUpdateItemPrice: (itemId: string, newPrice: number) => void;
  onAddNewDish: (dish: MenuItem) => void;
  offers: Offer[];
  theme: AppTheme;
  onSimulateNewTableScan: (tableOrRoom: string, mode: 'dine-in' | 'room-service') => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  orders,
  onUpdateOrderStatus,
  waiterRequests,
  onAttendWaiterRequest,
  menuItems,
  onToggleItemAvailability,
  onUpdateItemPrice,
  onAddNewDish,
  offers,
  theme,
  onSimulateNewTableScan,
}) => {
  const [activeTab, setActiveTab] = useState<'kds' | 'waiter' | 'menu' | 'qr'>('kds');
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [newPriceVal, setNewPriceVal] = useState<string>('');

  // New Dish Modal/Form state
  const [showAddDishModal, setShowAddDishModal] = useState(false);
  const [newDishName, setNewDishName] = useState('');
  const [newDishCategory, setNewDishCategory] = useState('starters');
  const [newDishPrice, setNewDishPrice] = useState('');
  const [newDishDesc, setNewDishDesc] = useState('');
  const [newDishIsVeg, setNewDishIsVeg] = useState(true);

  if (!isOpen) return null;

  const handleSavePrice = (id: string) => {
    const p = parseFloat(newPriceVal);
    if (!isNaN(p) && p > 0) {
      onUpdateItemPrice(id, p);
    }
    setEditingPriceId(null);
    setNewPriceVal('');
  };

  const handleCreateDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDishName || !newDishPrice) return;

    const newItem: MenuItem = {
      id: `dish-custom-${Date.now()}`,
      name: newDishName,
      nameHi: newDishName,
      category: newDishCategory,
      cuisine: 'Courtyard Special',
      price: parseFloat(newDishPrice),
      description: newDishDesc || 'Freshly prepared signature courtyard recipe.',
      descriptionHi: newDishDesc || 'ताज़ा तैयार सिग्नेचर डिश।',
      image: newDishIsVeg
        ? 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
        : 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
      isVeg: newDishIsVeg,
      rating: 5.0,
      reviewsCount: 1,
      prepTimeMinutes: 15,
      calories: 380,
      spiceLevel: 2,
      dietary: newDishIsVeg ? ['veg'] : ['non-veg'],
      ingredients: ['Fresh Farm Produce', 'Royal Spices', 'Pure Ghee'],
      allergens: ['Milk'],
      customizable: {
        spiceOptions: ['Mild', 'Medium', 'Spicy'],
      },
    };

    onAddNewDish(newItem);
    setShowAddDishModal(false);
    setNewDishName('');
    setNewDishPrice('');
    setNewDishDesc('');
  };

  const pendingCalls = waiterRequests.filter((r) => r.status === 'pending');

  return (
    <div
      id="admin-dashboard-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-5xl rounded-3xl border shadow-2xl flex flex-col h-[90vh] overflow-hidden ${
          theme === 'dark'
            ? 'bg-stone-950 border-amber-500/30 text-stone-100'
            : 'bg-stone-50 border-amber-300 text-stone-900'
        }`}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 bg-stone-900 text-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                  Staff & Management Portal
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-bold">
                Restaurant Kitchen & Operations Control
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 p-3 bg-stone-900/60 border-b border-stone-800 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('kds')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'kds'
                ? 'bg-amber-500 text-stone-950 font-black shadow-md'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Kitchen Display System ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('waiter')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'waiter'
                ? 'bg-amber-500 text-stone-950 font-black shadow-md'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Table Alerts ({pendingCalls.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('menu')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'menu'
                ? 'bg-amber-500 text-stone-950 font-black shadow-md'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Manage Menu & Prices ({menuItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('qr')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'qr'
                ? 'bg-amber-500 text-stone-950 font-black shadow-md'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>Table QR Simulator</span>
          </button>
        </div>

        {/* Tab 1: Kitchen Display System */}
        {activeTab === 'kds' && (
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto no-scrollbar space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-amber-100">
                Active Live Kitchen Orders
              </h3>
              <span className="text-xs text-stone-500 dark:text-stone-400">
                Advance order states to update customer live tracking
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-16 text-stone-400 space-y-2">
                <ChefHat className="w-12 h-12 mx-auto text-stone-600" />
                <p className="font-bold text-sm">No live orders right now</p>
                <p className="text-xs">Place an order as a guest to see it live here!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                        <div>
                          <span className="font-mono font-bold text-amber-400 text-sm">
                            #{ord.orderNumber}
                          </span>
                          <p className="text-[11px] text-stone-400">
                            {ord.serviceMode === 'dine-in'
                              ? `Table #${ord.tableOrRoom}`
                              : ord.serviceMode === 'room-service'
                              ? `Room #${ord.tableOrRoom}`
                              : 'Takeaway'}
                            {ord.guestName && ` (${ord.guestName})`}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                            ord.status === 'served'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : ord.status === 'preparing'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-stone-800 text-stone-300'
                          }`}
                        >
                          {ord.status}
                        </span>
                      </div>

                      {/* Items */}
                      <div className="space-y-1.5 my-2.5 max-h-32 overflow-y-auto no-scrollbar">
                        {ord.items.map((it) => (
                          <div
                            key={it.cartItemId}
                            className="text-xs text-stone-300 flex items-center justify-between"
                          >
                            <span>
                              {it.quantity}x {it.item.name}
                            </span>
                            <span className="font-mono font-semibold text-stone-400">
                              ₹{it.totalPrice}
                            </span>
                          </div>
                        ))}
                      </div>

                      {ord.specialInstructions && (
                        <p className="text-[11px] text-amber-300/80 bg-amber-500/10 p-1.5 rounded-lg border border-amber-500/20">
                          Note: {ord.specialInstructions}
                        </p>
                      )}
                    </div>

                    {/* Status Stepper Controls */}
                    <div className="pt-2 border-t border-stone-800 space-y-1.5">
                      <p className="text-[10px] uppercase font-bold text-stone-400">
                        Update Kitchen Stage:
                      </p>
                      <div className="grid grid-cols-4 gap-1 text-[10px] font-bold">
                        {(['received', 'confirmed', 'preparing', 'ready', 'served'] as OrderStatus[]).map(
                          (st) => (
                            <button
                              key={st}
                              onClick={() => onUpdateOrderStatus(ord.id, st)}
                              className={`py-1.5 rounded-lg capitalize transition-colors ${
                                ord.status === st
                                  ? 'bg-amber-500 text-stone-950 font-black'
                                  : 'bg-stone-800 text-stone-400 hover:text-stone-200'
                              }`}
                            >
                              {st}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Waiter Call Alerts */}
        {activeTab === 'waiter' && (
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto no-scrollbar space-y-4">
            <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-amber-100">
              Live Table Assistance Requests
            </h3>

            {waiterRequests.length === 0 ? (
              <div className="text-center py-16 text-stone-400">
                <Bell className="w-12 h-12 mx-auto text-stone-600 mb-2" />
                <p className="font-bold text-sm">No table service requests</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {waiterRequests.map((req) => (
                  <div
                    key={req.id}
                    className={`p-4 rounded-2xl border flex items-center justify-between ${
                      req.status === 'pending'
                        ? 'bg-amber-500/10 border-amber-500/40 text-stone-100'
                        : 'bg-stone-900/60 border-stone-800 text-stone-400 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-stone-800 flex items-center justify-center text-amber-400 font-bold">
                        <Bell className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-stone-100">
                          {req.type === 'bill'
                            ? '🧾 Bill Request'
                            : req.type === 'water'
                            ? '💧 Water Request'
                            : req.type === 'cutlery'
                            ? '🍽️ Extra Cutlery'
                            : req.type === 'sauce'
                            ? '🧂 Extra Sauce'
                            : '🔔 Waiter Call'}
                          {' • Table #' + req.tableOrRoom}
                        </h4>
                        <p className="text-[11px] text-stone-400">{req.timestamp}</p>
                      </div>
                    </div>

                    {req.status === 'pending' ? (
                      <button
                        onClick={() => onAttendWaiterRequest(req.id)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow flex items-center gap-1.5 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Mark Attended</span>
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-400 font-bold">✓ Completed</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Menu Item Management */}
        {activeTab === 'menu' && (
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto no-scrollbar space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-amber-100">
                Menu Dishes & Real-Time Availability
              </h3>
              <button
                onClick={() => setShowAddDishModal(true)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs shadow flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Dish</span>
              </button>
            </div>

            {/* Menu Items Table / List */}
            <div className="space-y-2">
              {menuItems.map((dish) => (
                <div
                  key={dish.id}
                  className="p-3.5 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-stone-100 flex items-center gap-2">
                        <span>{dish.name}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                            dish.isVeg ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {dish.isVeg ? 'Veg' : 'Non-Veg'}
                        </span>
                      </h4>
                      <p className="text-[11px] text-stone-400">
                        Category: {dish.category} • {dish.cuisine}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Price editor */}
                    {editingPriceId === dish.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={newPriceVal}
                          onChange={(e) => setNewPriceVal(e.target.value)}
                          placeholder="Price"
                          className="w-20 bg-stone-800 border border-stone-700 rounded-lg px-2 py-1 text-xs font-mono font-bold"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSavePrice(dish.id)}
                          className="p-1 rounded bg-emerald-600 text-white text-xs font-bold"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingPriceId(dish.id);
                          setNewPriceVal(String(dish.price));
                        }}
                        className="font-mono font-bold text-sm text-amber-400 hover:underline"
                        title="Click to edit price"
                      >
                        ₹{dish.price}
                      </button>
                    )}

                    {/* Stock toggle */}
                    <button
                      onClick={() => onToggleItemAvailability(dish.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        dish.isSoldOut
                          ? 'bg-red-950/80 border-red-500/40 text-red-400'
                          : 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400'
                      }`}
                    >
                      {dish.isSoldOut ? 'Sold Out (Off)' : 'In Stock (On)'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: QR Simulator */}
        {activeTab === 'qr' && (
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto no-scrollbar space-y-6 text-center max-w-xl mx-auto">
            <div className="space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 mx-auto">
                <QrCode className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-amber-100">
                Restaurant Table QR Simulation
              </h3>
              <p className="text-xs text-stone-400">
                Click any table or hotel room to instantly simulate customer scanning the physical table menu standee.
              </p>
            </div>

            {/* Quick table buttons */}
            <div className="space-y-3 text-left">
              <label className="text-xs uppercase font-bold text-amber-400 block">
                🍽️ Restaurant Dining Tables:
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {['01', '02', '05', '08', '12', '15', '18', '20', '24', '28', '30'].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      onSimulateNewTableScan(t, 'dine-in');
                      onClose();
                    }}
                    className="p-3 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500 hover:bg-amber-500 hover:text-stone-950 text-stone-200 font-bold text-xs text-center transition-all"
                  >
                    Table #{t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 text-left">
              <label className="text-xs uppercase font-bold text-amber-400 block">
                🛏️ Hotel Room Service:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {['102', '204', '305', '402', '508'].map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      onSimulateNewTableScan(r, 'room-service');
                      onClose();
                    }}
                    className="p-3 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500 hover:bg-amber-500 hover:text-stone-950 text-stone-200 font-bold text-xs text-center transition-all"
                  >
                    Room #{r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Add Dish Modal inside Admin */}
        {showAddDishModal && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80">
            <div className="w-full max-w-md bg-stone-900 border border-amber-500/40 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-amber-200">
                  Add New Dish to Menu
                </h3>
                <button
                  onClick={() => setShowAddDishModal(false)}
                  className="text-stone-400 hover:text-stone-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateDish} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-stone-300 block mb-1">Dish Name</label>
                  <input
                    type="text"
                    value={newDishName}
                    onChange={(e) => setNewDishName(e.target.value)}
                    placeholder="e.g. Saffron Kheer Royale"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-stone-300 block mb-1">Price (₹ INR)</label>
                    <input
                      type="number"
                      value={newDishPrice}
                      onChange={(e) => setNewDishPrice(e.target.value)}
                      placeholder="e.g. 249"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="font-bold text-stone-300 block mb-1">Category</label>
                    <select
                      value={newDishCategory}
                      onChange={(e) => setNewDishCategory(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="starters">Starters</option>
                      <option value="main_course">Main Course</option>
                      <option value="indian">Royal Indian</option>
                      <option value="rice_biryani">Rice & Biryani</option>
                      <option value="pizza">Pizza</option>
                      <option value="burgers">Burgers</option>
                      <option value="beverages">Beverages</option>
                      <option value="desserts">Desserts</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-stone-300 block mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={newDishDesc}
                    onChange={(e) => setNewDishDesc(e.target.value)}
                    placeholder="Rich flavors and ingredients..."
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center gap-4 py-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="dishType"
                      checked={newDishIsVeg}
                      onChange={() => setNewDishIsVeg(true)}
                    />
                    <span className="text-emerald-400 font-bold">🟢 Veg</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="dishType"
                      checked={!newDishIsVeg}
                      onChange={() => setNewDishIsVeg(false)}
                    />
                    <span className="text-red-400 font-bold">🔴 Non-Veg</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition-colors mt-2"
                >
                  Publish Dish to Menu
                </button>
              </form>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
