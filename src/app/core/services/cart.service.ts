import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Subject } from 'rxjs';
import { APP_CONFIG } from '../app.config';
import { CartLine, MenuItem, Option, OrderType, Totals } from '../models';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly linesSubject: BehaviorSubject<CartLine[]>;
  private readonly addedSubject = new Subject<void>();

  readonly lines$;
  readonly count$;
  readonly subtotal$;
  readonly added$ = this.addedSubject.asObservable();

  constructor(private storage: StorageService) {
    const saved = storage.get<CartLine[]>('cart', []);
    this.linesSubject = new BehaviorSubject(Array.isArray(saved) ? saved : []);
    this.lines$ = this.linesSubject.asObservable();
    this.count$ = this.lines$.pipe(map((lines) => lines.reduce((n, l) => n + l.quantity, 0)));
    this.subtotal$ = this.lines$.pipe(map((lines) => this.sum(lines)));

    // keep several open tabs in step
    window.addEventListener('storage', (e) => {
      if (e.key?.endsWith('.cart')) {
        this.linesSubject.next(storage.get<CartLine[]>('cart', []));
      }
    });
  }

  get lines(): CartLine[] {
    return this.linesSubject.value;
  }

  add(item: MenuItem, quantity = 1, size?: Option, addons: Option[] = [], note = ''): void {
    const cleanNote = note.trim();
    const key = [item.id, size?.id ?? '', addons.map((a) => a.id).sort().join('+'), cleanNote].join('|');
    const existing = this.lines.find((l) => l.key === key);

    if (existing) {
      this.setQuantity(key, existing.quantity + quantity);
      this.addedSubject.next();
      return;
    }

    this.update([
      ...this.lines,
      {
        key,
        itemId: item.id,
        name: item.name,
        image: item.image,
        options: [...(size ? [size.name] : []), ...addons.map((a) => a.name)],
        note: cleanNote,
        unitPrice: item.price + (size?.price ?? 0) + addons.reduce((sum, a) => sum + a.price, 0),
        quantity: this.clamp(quantity),
      },
    ]);
    this.addedSubject.next();
  }

  /** A quantity of zero or less removes the line. */
  setQuantity(key: string, quantity: number): void {
    if (quantity <= 0) {
      this.remove(key);
      return;
    }
    this.update(this.lines.map((l) => (l.key === key ? { ...l, quantity: this.clamp(quantity) } : l)));
  }

  remove(key: string): void {
    this.update(this.lines.filter((l) => l.key !== key));
  }

  clear(): void {
    this.update([]);
  }

  totals(type: OrderType, lines: CartLine[] = this.lines): Totals {
    const subtotal = this.sum(lines);
    const deliveryFee =
      type === 'pickup' || subtotal === 0 || subtotal >= APP_CONFIG.freeDeliveryAbove ? 0 : APP_CONFIG.deliveryFee;
    const tax = Math.round(subtotal * APP_CONFIG.taxRate);
    return { subtotal, deliveryFee, tax, total: subtotal + deliveryFee + tax };
  }

  private sum(lines: CartLine[]): number {
    return lines.reduce((total, l) => total + l.unitPrice * l.quantity, 0);
  }

  private clamp(quantity: number): number {
    return Math.min(quantity, APP_CONFIG.maxQuantity);
  }

  private update(lines: CartLine[]): void {
    this.storage.set('cart', lines);
    this.linesSubject.next(lines);
  }
}
