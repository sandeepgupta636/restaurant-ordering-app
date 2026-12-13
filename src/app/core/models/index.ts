export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Option {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  veg: boolean;
  spicy: boolean;
  rating: number;
  prepMinutes: number;
  popular: boolean;
  sizes: Option[];
  addons: Option[];
}

export interface Menu {
  categories: Category[];
  items: MenuItem[];
}

export interface CartLine {
  /** item + size + add-ons + note: identical choices merge into one line */
  key: string;
  itemId: string;
  name: string;
  image: string;
  options: string[];
  note: string;
  unitPrice: number;
  quantity: number;
}

export type OrderType = 'delivery' | 'pickup';
export type PaymentMethod = 'cash' | 'counter';

export interface Totals {
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  address: string;
  landmark: string;
}

export interface Order {
  id: string;
  placedAt: string;
  type: OrderType;
  payment: PaymentMethod;
  customer: Customer;
  instructions: string;
  lines: CartLine[];
  totals: Totals;
  etaMinutes: number;
}
