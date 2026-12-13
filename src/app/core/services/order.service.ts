import { Injectable } from '@angular/core';
import { APP_CONFIG } from '../app.config';
import { Customer, Order, OrderType, PaymentMethod } from '../models';
import { CartService } from './cart.service';
import { StorageService } from './storage.service';

export interface OrderDraft {
  type: OrderType;
  payment: PaymentMethod;
  customer: Customer;
  instructions: string;
}

/** Mock order backend: orders live in LocalStorage. */
@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private storage: StorageService, private cart: CartService) {}

  place(draft: OrderDraft): Order {
    const order: Order = {
      ...draft,
      id: 'HK-' + Date.now().toString(36).toUpperCase().slice(-6),
      placedAt: new Date().toISOString(),
      lines: this.cart.lines,
      totals: this.cart.totals(draft.type),
      etaMinutes: draft.type === 'delivery' ? APP_CONFIG.deliveryMinutes : APP_CONFIG.pickupMinutes,
    };
    this.storage.set('orders', [order, ...this.all()].slice(0, 20));
    this.cart.clear();
    return order;
  }

  all(): Order[] {
    return this.storage.get<Order[]>('orders', []);
  }

  find(id: string): Order | undefined {
    return this.all().find((o) => o.id === id);
  }
}
