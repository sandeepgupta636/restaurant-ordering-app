import { Component } from '@angular/core';
import { map } from 'rxjs';
import { APP_CONFIG } from '../../core/app.config';
import { CartLine } from '../../core/models';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent {
  readonly vm$ = this.cart.lines$.pipe(
    map((lines) => {
      const totals = this.cart.totals('delivery', lines);
      return { lines, totals, toFree: Math.max(APP_CONFIG.freeDeliveryAbove - totals.subtotal, 0) };
    }),
  );
  readonly freeAbove = APP_CONFIG.freeDeliveryAbove;

  constructor(public cart: CartService) {}

  trackByKey(_: number, line: CartLine): string {
    return line.key;
  }
}
