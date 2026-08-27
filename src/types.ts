export interface Category {
  id: string;
  name: string;
  nameHi: string;
  icon: string;
}

export type DietaryFilter =
  | 'all'
  | 'veg'
  | 'non-veg'
  | 'vegan'
  | 'jain'
  | 'gluten-free'
  | 'sugar-free'
  | 'high-protein'
  | 'low-calorie'
  | 'spicy'
  | 'non-spicy';

export type ServiceMode = 'dine-in' | 'room-service' | 'takeaway';

export type OrderStatus = 'received' | 'confirmed' | 'preparing' | 'ready' | 'served';

export interface AddOnOption {
  id: string;
  name: string;
  nameHi?: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  nameHi: string;
  category: string;
  cuisine: string;
  price: number;
  originalPrice?: number;
  description: string;
  descriptionHi: string;
  image: string;
  isVeg: boolean;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  isNew?: boolean;
  isSoldOut?: boolean;
  rating: number;
  reviewsCount: number;
  prepTimeMinutes: number;
  calories?: number;
  spiceLevel: 0 | 1 | 2 | 3; // 0 = No Spice, 1 = Mild, 2 = Medium, 3 = Spicy
  dietary: ('veg' | 'non-veg' | 'vegan' | 'jain' | 'gluten-free' | 'sugar-free' | 'high-protein' | 'low-calorie')[];
  ingredients: string[];
  ingredientsHi?: string[];
  allergens: string[]; // e.g. ['Milk', 'Nuts', 'Gluten', 'Soy']
  customizable: {
    spiceOptions?: ('Mild' | 'Medium' | 'Spicy' | 'Extra Hot')[];
    addOns?: AddOnOption[];
  };
}

export interface CartCustomization {
  selectedSpice?: string;
  selectedAddOns: AddOnOption[];
  specialInstructions?: string;
}

export type CustomizationSelection = CartCustomization;

export interface CartItem {
  cartItemId: string;
  item: MenuItem;
  quantity: number;
  customization: CartCustomization;
  itemPrice: number; // base price + add-ons
  totalPrice: number; // itemPrice * quantity
}

export interface Offer {
  id: string;
  code: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrder: number;
  maxDiscount?: number;
  expiresInMinutes: number; // simulated
  tag: string;
  highlightColor: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  serviceMode: ServiceMode;
  tableOrRoom: string;
  guestName?: string;
  guestPhone?: string;
  specialInstructions?: string;
  paymentMethod: 'counter' | 'cash' | 'upi' | 'card' | 'online';
  status: OrderStatus;
  createdAt: string;
  subtotal: number;
  discount: number;
  appliedOfferCode?: string;
  tax: number;
  serviceCharge: number;
  tipAmount: number;
  grandTotal: number;
  estimatedPrepMinutes: number;
  elapsedSeconds?: number;
}

export interface WaiterRequest {
  id: string;
  type: 'waiter' | 'water' | 'bill' | 'cutlery' | 'sauce' | 'cleaning';
  tableOrRoom: string;
  serviceMode?: ServiceMode;
  timestamp: string;
  status: 'pending' | 'attended' | 'completed';
  note?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  dishRecommended?: string;
  verifiedDiner: boolean;
}

export type AppLanguage = 'en' | 'hi';
export type AppTheme = 'dark' | 'light';
