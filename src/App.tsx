import React, { useState, useEffect, useMemo } from 'react';
import {
  MenuItem,
  CartItem,
  Order,
  Offer,
  Review,
  WaiterRequest,
  ServiceMode,
  AppLanguage,
  AppTheme,
  CustomizationSelection,
  OrderStatus,
  AddOnOption,
} from './types';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_OFFERS,
  INITIAL_REVIEWS,
  CATEGORIES,
  RESTAURANT_INFO,
} from './data/mockData';
import { translations } from './data/translations';

// Subcomponents
import { Toast } from './components/Toast';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoryNav } from './components/CategoryNav';
import { SearchBar } from './components/SearchBar';
import { FoodCard } from './components/FoodCard';
import { FoodDetailsModal } from './components/FoodDetailsModal';
import { ChefsSpecials } from './components/ChefsSpecials';
import { OffersSection } from './components/OffersSection';
import { SmartMenuModal } from './components/SmartMenuModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { WaiterHelpModal } from './components/WaiterHelpModal';
import { ReviewsSection } from './components/ReviewsSection';
import { RestaurantInfoSection } from './components/RestaurantInfoSection';
import { TableSelectorModal } from './components/TableSelectorModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { AdminDashboard } from './components/AdminDashboard';
import { FloatingCartBar } from './components/FloatingCartBar';

// Lucide icons for UI triggers
import {
  ConciergeBell,
  Sparkles,
  ShieldCheck,
  ShoppingBag,
  Clock,
  Flame,
  CheckCircle2,
  ChefHat,
} from 'lucide-react';

export default function App() {
  // Theme & Language
  const [theme, setTheme] = useState<AppTheme>(() => {
    return (localStorage.getItem('sc_theme') as AppTheme) || 'dark';
  });
  const [lang, setLang] = useState<AppLanguage>(() => {
    return (localStorage.getItem('sc_lang') as AppLanguage) || 'en';
  });

  // Table / Room Service Mode
  const [serviceMode, setServiceMode] = useState<ServiceMode>(() => {
    return (localStorage.getItem('sc_mode') as ServiceMode) || 'dine-in';
  });
  const [tableOrRoom, setTableOrRoom] = useState<string>(() => {
    return localStorage.getItem('sc_table') || '12';
  });

  // Dynamic Data States with LocalStorage Cache
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('sc_menu_items');
    return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sc_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sc_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [waiterRequests, setWaiterRequests] = useState<WaiterRequest[]>(() => {
    const saved = localStorage.getItem('sc_waiter_requests');
    return saved ? JSON.parse(saved) : [];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('sc_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [offers] = useState<Offer[]>(INITIAL_OFFERS);
  const [appliedOffer, setAppliedOffer] = useState<Offer | null>(null);
  const [tipAmount, setTipAmount] = useState<number>(0);

  // Filters & Search
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg' | 'jain' | 'chef-special'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Panels
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState<boolean>(false);
  const [isSmartMenuOpen, setIsSmartMenuOpen] = useState<boolean>(false);
  const [isWaiterHelpOpen, setIsWaiterHelpOpen] = useState<boolean>(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState<boolean>(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Mobile Bottom Nav Tab
  const [mobileTab, setMobileTab] = useState<'home' | 'menu' | 'offers' | 'cart' | 'help'>('home');

  // Notification Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const t = translations[lang];

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('sc_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('sc_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('sc_mode', serviceMode);
    localStorage.setItem('sc_table', tableOrRoom);
  }, [serviceMode, tableOrRoom]);

  useEffect(() => {
    localStorage.setItem('sc_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sc_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sc_waiter_requests', JSON.stringify(waiterRequests));
  }, [waiterRequests]);

  useEffect(() => {
    localStorage.setItem('sc_menu_items', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('sc_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Show Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
  };

  // Cart Management
  const handleAddToCartWithCustomization = (
    item: MenuItem,
    quantity: number,
    customization: CustomizationSelection
  ) => {
    const addOnTotal = customization.selectedAddOns.reduce((sum, a) => sum + a.price, 0);
    const unitPrice = item.price + addOnTotal;
    const totalPrice = unitPrice * quantity;

    const cartItemId = `${item.id}-${customization.selectedSpice || 'def'}-${customization.selectedAddOns
      .map((a) => a.id)
      .sort()
      .join('_')}`;

    setCart((prev) => {
      const existingIdx = prev.findIndex((ci) => ci.cartItemId === cartItemId);
      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: newQty,
          totalPrice: unitPrice * newQty,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            cartItemId,
            item,
            quantity,
            customization,
            totalPrice,
          },
        ];
      }
    });

    showToast(`Added ${quantity}x ${lang === 'hi' ? item.nameHi : item.name} to cart!`, 'success');
  };

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.isSoldOut) {
      showToast('Sorry, this dish is currently Sold Out!', 'warning');
      return;
    }
    const defaultSpice = item.customizable?.spiceOptions?.[0] || 'Medium';
    handleAddToCartWithCustomization(item, 1, {
      selectedSpice: defaultSpice,
      selectedAddOns: [],
    });
  };

  const handleQuickRemove = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const existing = [...cart].reverse().find((ci) => ci.item.id === item.id);
    if (existing) {
      handleUpdateCartQuantity(existing.cartItemId, existing.quantity - 1);
    }
  };

  const handleBuyNow = (
    item: MenuItem,
    quantity: number,
    spice: string,
    addOns: AddOnOption[],
    instructions: string
  ) => {
    handleAddToCartWithCustomization(item, quantity, {
      selectedSpice: spice,
      selectedAddOns: addOns,
      specialInstructions: instructions,
    });
    setSelectedDish(null);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((ci) => {
        if (ci.cartItemId === cartItemId) {
          const unitPrice = ci.totalPrice / ci.quantity;
          return {
            ...ci,
            quantity: newQty,
            totalPrice: unitPrice * newQty,
          };
        }
        return ci;
      })
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((ci) => ci.cartItemId !== cartItemId));
    showToast('Item removed from cart', 'info');
  };

  const handleClearCart = () => {
    setCart([]);
    setAppliedOffer(null);
    showToast('Cart cleared', 'info');
  };

  // Coupons / Offers
  const handleApplyOffer = (offer: Offer) => {
    const subtotal = cart.reduce((sum, ci) => sum + ci.totalPrice, 0);
    if (subtotal < offer.minOrder) {
      showToast(`Offer requires minimum order of ₹${offer.minOrder}`, 'warning');
      return;
    }
    setAppliedOffer(offer);
    showToast(`Coupon "${offer.code}" applied successfully!`, 'success');
  };

  const handleApplyOfferByCode = (code: string) => {
    const matched = offers.find((o) => o.code.toUpperCase() === code.toUpperCase());
    if (matched) {
      handleApplyOffer(matched);
    } else {
      showToast('Invalid coupon code. Try SPICE20 or COMBO899', 'warning');
    }
  };

  // Order Placement
  const handleOrderPlaced = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingOrder(newOrder);
    setCart([]);
    setAppliedOffer(null);
    setIsTrackingModalOpen(true);
    showToast(`Order #${newOrder.orderNumber} sent to kitchen! 🍳`, 'success');
  };

  // Waiter Help Requests
  const handleRequestSent = (
    type: 'waiter' | 'water' | 'bill' | 'cutlery' | 'sauce' | 'cleaning',
    label: string
  ) => {
    const newReq: WaiterRequest = {
      id: `req-${Date.now()}`,
      tableOrRoom: tableOrRoom || '12',
      serviceMode,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'pending',
    };
    setWaiterRequests((prev) => [newReq, ...prev]);
    showToast(`Request sent: "${label}". Our staff is on the way!`, 'success');
  };

  // Admin Actions
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
    if (activeTrackingOrder?.id === orderId) {
      setActiveTrackingOrder((prev) => (prev ? { ...prev, status } : null));
    }
    showToast(`Order status updated to "${status}"`, 'info');
  };

  const handleAttendWaiterRequest = (id: string) => {
    setWaiterRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'completed' } : r))
    );
    showToast('Table request marked attended', 'info');
  };

  const handleToggleItemAvailability = (itemId: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isSoldOut: !item.isSoldOut } : item
      )
    );
  };

  const handleUpdateItemPrice = (itemId: string, newPrice: number) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, price: newPrice } : item))
    );
    showToast('Price updated successfully', 'success');
  };

  const handleAddNewDish = (dish: MenuItem) => {
    setMenuItems((prev) => [dish, ...prev]);
    showToast(`Added "${dish.name}" to the menu!`, 'success');
  };

  // Filtered Menu Items
  const filteredMenuItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return menuItems.filter((item) => {
      // Search Query
      if (query) {
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesNameHi = item.nameHi?.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesDescHi = item.descriptionHi?.toLowerCase().includes(query);
        const matchesCuisine = item.cuisine.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesIngredients = item.ingredients?.some((ing) =>
          ing.toLowerCase().includes(query)
        );
        const matchesDietary = item.dietary?.some((d) => d.toLowerCase().includes(query));

        const matched =
          matchesName ||
          matchesNameHi ||
          matchesDesc ||
          matchesDescHi ||
          matchesCuisine ||
          matchesCategory ||
          matchesIngredients ||
          matchesDietary;

        if (!matched) return false;
      } else {
        // Category filter
        if (activeCategory !== 'all' && item.category !== activeCategory) {
          return false;
        }
      }

      // Dietary filter
      if (dietaryFilter === 'veg' && !item.isVeg) return false;
      if (dietaryFilter === 'non-veg' && item.isVeg) return false;
      if (dietaryFilter === 'jain' && !item.dietary.includes('jain')) return false;
      if (dietaryFilter === 'chef-special' && !item.isChefSpecial) return false;

      return true;
    });
  }, [menuItems, activeCategory, dietaryFilter, searchQuery]);

  const totalCartCount = cart.reduce((sum, ci) => sum + ci.quantity, 0);
  const totalCartValue = cart.reduce((sum, ci) => sum + ci.totalPrice, 0);

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    cart.forEach((ci) => {
      map[ci.item.id] = (map[ci.item.id] || 0) + ci.quantity;
    });
    return map;
  }, [cart]);

  const itemCountsByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: menuItems.length };
    for (const item of menuItems) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [menuItems]);

  // Handle Mobile Bottom Nav Switching
  const handleSelectMobileTab = (tab: 'home' | 'menu' | 'offers' | 'cart' | 'help') => {
    setMobileTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'menu') {
      const el = document.getElementById('food-menu');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'offers') {
      const el = document.getElementById('offers');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'cart') {
      setIsCartOpen(true);
    } else if (tab === 'help') {
      setIsWaiterHelpOpen(true);
    }
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-stone-950 text-stone-100 selection:bg-amber-500 selection:text-stone-950'
          : 'bg-[#faf7f2] text-stone-900 selection:bg-amber-400 selection:text-stone-950'
      }`}
    >
      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Global Header */}
      <Header
        cartCount={totalCartCount}
        cartTotal={totalCartValue}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => {
          const el = document.getElementById('main-food-search-input');
          el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el?.focus();
        }}
        serviceMode={serviceMode}
        tableOrRoom={tableOrRoom}
        onOpenTableModal={() => setIsTableModalOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        lang={lang}
        onToggleLang={() => setLang(lang === 'en' ? 'hi' : 'en')}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenSmartMenu={() => setIsSmartMenuOpen(true)}
      />

      {/* Hero Welcome Banner */}
      <HeroSection
        lang={lang}
        theme={theme}
        serviceMode={serviceMode}
        tableOrRoom={tableOrRoom}
        onOpenTableModal={() => setIsTableModalOpen(true)}
        onOpenSmartMenu={() => setIsSmartMenuOpen(true)}
      />

      {/* Chef's Signature Specials Carousel / Showcase */}
      <ChefsSpecials
        items={menuItems}
        onSelect={(item) => setSelectedDish(item)}
        onQuickAdd={handleQuickAdd}
        onQuickRemove={handleQuickRemove}
        cartQuantities={cartQuantities}
        lang={lang}
        theme={theme}
      />

      {/* Limited-Time Offers & Coupons */}
      <OffersSection
        offers={offers}
        appliedOfferCode={appliedOffer?.code}
        onApplyOffer={handleApplyOffer}
        lang={lang}
        theme={theme}
      />

      {/* Sticky Interactive Category Navigation & Dietary Pills */}
      <CategoryNav
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        dietaryFilter={dietaryFilter}
        onSelectDietaryFilter={setDietaryFilter}
        lang={lang}
        theme={theme}
        itemCountsByCategory={itemCountsByCategory}
      />

      {/* Food Search Bar */}
      <SearchBar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        onChange={setSearchQuery}
        onClear={() => setSearchQuery('')}
        totalResults={filteredMenuItems.length}
        lang={lang}
        theme={theme}
      />

      {/* Food Items Catalog Grid */}
      <main id="food-menu" className="py-8 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-amber-500/20">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500">
              Interactive Menu Card
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 dark:text-amber-100 mt-0.5">
              {activeCategory === 'all'
                ? t.allCategories
                : CATEGORIES.find((c) => c.id === activeCategory)?.name || 'Culinary Selection'}
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-stone-500 dark:text-stone-400 bg-stone-200 dark:bg-stone-900 px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-800">
            {filteredMenuItems.length} dishes available
          </span>
        </div>

        {filteredMenuItems.length === 0 ? (
          <div className="text-center py-20 bg-stone-900/20 dark:bg-stone-900/40 rounded-3xl border border-dashed border-amber-500/30 p-8 space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 mx-auto">
              <ChefHat className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-amber-100">
              {t.noItemsFound}
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-md mx-auto">
              {t.noItemsSubtitle}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setDietaryFilter('all');
              }}
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition-colors shadow"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMenuItems.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onSelect={(dish) => setSelectedDish(dish)}
                onQuickAdd={handleQuickAdd}
                onQuickRemove={handleQuickRemove}
                cartQuantity={cartQuantities[item.id] || 0}
                lang={lang}
                theme={theme}
              />
            ))}
          </div>
        )}
      </main>

      {/* Verified Diner Reviews & Feedback */}
      <ReviewsSection
        reviews={reviews}
        onAddReview={(rev) => {
          setReviews((prev) => [rev, ...prev]);
          showToast('Thank you for your valuable feedback! ⭐', 'success');
        }}
        lang={lang}
        theme={theme}
      />

      {/* Restaurant Story, Wi-Fi, Timings, & Map Info */}
      <RestaurantInfoSection
        lang={lang}
        theme={theme}
        onShowToast={showToast}
      />

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-amber-500/20 bg-stone-950 text-stone-400 text-xs text-center space-y-3 pb-28 md:pb-12">
        <div className="font-serif font-bold text-base text-amber-100 tracking-wider">
          THE SPICE COURTYARD
        </div>
        <p className="max-w-md mx-auto text-stone-500 text-[11px]">
          FSSAI Lic. 11521004000389 • Fine Dine • Royal Awadhi & North Indian Heritage Cuisine
        </p>
        <div className="flex items-center justify-center gap-4 text-amber-500 text-xs font-semibold pt-2">
          <button onClick={() => setIsAdminOpen(true)} className="hover:underline flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Staff KDS Portal
          </button>
          <span>•</span>
          <button onClick={() => setIsSmartMenuOpen(true)} className="hover:underline flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> AI Smart Assistant
          </button>
        </div>
        <p className="text-[10px] text-stone-600 pt-2">
          © {new Date().getFullYear()} The Spice Courtyard. Designed for contactless physical table QR menus.
        </p>
      </footer>

      {/* Floating Action Controls on Desktop / Mobile */}
      {/* 1. Persistent Floating Order & Cart Bar */}
      <FloatingCartBar
        totalCount={totalCartCount}
        totalPrice={totalCartValue}
        tableOrRoom={tableOrRoom}
        serviceMode={serviceMode}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        lang={lang}
        theme={theme}
      />

      {/* 2. Floating Waiter Assistance Bell */}
      <button
        onClick={() => setIsWaiterHelpOpen(true)}
        id="floating-waiter-bell-btn"
        className="fixed bottom-20 md:bottom-6 right-5 z-40 p-3.5 sm:px-4 sm:py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black text-xs shadow-2xl shadow-amber-500/30 flex items-center gap-2 transition-all hover:scale-108 active:scale-95 border-2 border-stone-950 group"
        aria-label="Need Help / Call Waiter"
      >
        <ConciergeBell className="w-5 h-5 group-hover:animate-bounce" />
        <span className="hidden sm:inline">{t.needHelp}</span>
      </button>

      {/* 3. Floating Live Order Tracker Pill (if active order exists) */}
      {orders.length > 0 && orders[0].status !== 'served' && (
        <button
          onClick={() => {
            setActiveTrackingOrder(orders[0]);
            setIsTrackingModalOpen(true);
          }}
          id="floating-live-order-pill"
          className="fixed bottom-20 md:bottom-6 left-5 z-40 px-4 py-3 rounded-2xl bg-stone-900/95 border border-amber-500/60 text-stone-100 shadow-2xl backdrop-blur-md flex items-center gap-3 hover:scale-105 transition-transform"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
          <div className="text-left">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
              Kitchen Preparing
            </p>
            <p className="font-mono text-xs font-bold">
              Order #{orders[0].orderNumber} ({orders[0].status})
            </p>
          </div>
        </button>
      )}

      {/* Mobile Fixed Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={mobileTab}
        onSelectTab={handleSelectMobileTab}
        cartCount={totalCartCount}
        cartTotal={totalCartValue}
        lang={lang}
        theme={theme}
      />

      {/* Modals & Dialogs */}
      {/* 1. Food Details & Customization Modal */}
      <FoodDetailsModal
        item={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={(item, qty, spice, addOns, instructions) => {
          handleAddToCartWithCustomization(item, qty, {
            selectedSpice: spice,
            selectedAddOns: addOns,
            specialInstructions: instructions,
          });
        }}
        onBuyNow={handleBuyNow}
        lang={lang}
        theme={theme}
      />

      {/* 2. Table / Room QR Switcher Modal */}
      <TableSelectorModal
        isOpen={isTableModalOpen}
        onClose={() => setIsTableModalOpen(false)}
        currentMode={serviceMode}
        currentTableOrRoom={tableOrRoom}
        onSelect={(mode, num) => {
          setServiceMode(mode);
          setTableOrRoom(num);
          showToast(
            `Location switched to: ${
              mode === 'dine-in' ? `Table #${num}` : mode === 'room-service' ? `Room #${num}` : 'Takeaway'
            }`,
            'success'
          );
        }}
        lang={lang}
        theme={theme}
      />

      {/* 3. Smart Menu Recommendation Modal */}
      <SmartMenuModal
        isOpen={isSmartMenuOpen}
        onClose={() => setIsSmartMenuOpen(false)}
        items={menuItems}
        onSelectDish={(dish) => setSelectedDish(dish)}
        onQuickAdd={handleQuickAdd}
        lang={lang}
        theme={theme}
      />

      {/* 4. Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        serviceMode={serviceMode}
        tableOrRoom={tableOrRoom}
        onOpenTableModal={() => {
          setIsCartOpen(false);
          setIsTableModalOpen(true);
        }}
        appliedOffer={appliedOffer}
        onApplyOfferCode={handleApplyOfferByCode}
        onRemoveOffer={() => {
          setAppliedOffer(null);
          showToast('Coupon removed', 'info');
        }}
        tipAmount={tipAmount}
        onSetTip={setTipAmount}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onExploreMenu={() => {
          const el = document.getElementById('food-menu');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        lang={lang}
        theme={theme}
      />

      {/* 5. Checkout & Payment Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        serviceMode={serviceMode}
        tableOrRoom={tableOrRoom}
        appliedOffer={appliedOffer}
        tipAmount={tipAmount}
        onOrderPlaced={handleOrderPlaced}
        lang={lang}
        theme={theme}
      />

      {/* 6. Live Order Status Tracker */}
      <OrderTrackingModal
        isOpen={isTrackingModalOpen}
        onClose={() => setIsTrackingModalOpen(false)}
        order={activeTrackingOrder}
        onAdvanceOrderStatus={handleUpdateOrderStatus}
        onRequestBill={(ord) => {
          handleRequestSent('bill', `Bill for Order #${ord.orderNumber}`);
        }}
        onCallWaiter={() => {
          handleRequestSent('waiter', 'Table Service Call');
        }}
        onExploreMore={() => {
          const el = document.getElementById('food-menu');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        lang={lang}
        theme={theme}
      />

      {/* 7. Waiter Help & Quick Actions Modal */}
      <WaiterHelpModal
        isOpen={isWaiterHelpOpen}
        onClose={() => setIsWaiterHelpOpen(false)}
        serviceMode={serviceMode}
        tableOrRoom={tableOrRoom}
        onRequestSent={handleRequestSent}
        lang={lang}
        theme={theme}
      />

      {/* 8. Staff / Admin Operations Dashboard */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        waiterRequests={waiterRequests}
        onAttendWaiterRequest={handleAttendWaiterRequest}
        menuItems={menuItems}
        onToggleItemAvailability={handleToggleItemAvailability}
        onUpdateItemPrice={handleUpdateItemPrice}
        onAddNewDish={handleAddNewDish}
        offers={offers}
        theme={theme}
        onSimulateNewTableScan={(tableNum, mode) => {
          setTableOrRoom(tableNum);
          setServiceMode(mode);
          showToast(`Simulated QR Scan: Connected to ${mode === 'dine-in' ? `Table #${tableNum}` : `Room #${tableNum}`}`, 'success');
        }}
      />
    </div>
  );
}
