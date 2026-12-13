import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { APP_CONFIG } from '../../core/app.config';
import { OrderType, Totals } from '../../core/models';

@Component({
  selector: 'app-price-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dl>
      <div><dt>Subtotal</dt><dd>{{ totals.subtotal | money }}</dd></div>
      <div><dt>{{ type === 'delivery' ? 'Delivery fee' : 'Pickup' }}</dt>
        <dd>{{ totals.deliveryFee ? (totals.deliveryFee | money) : 'Free' }}</dd></div>
      <div><dt>VAT ({{ taxPercent }}%)</dt><dd>{{ totals.tax | money }}</dd></div>
      <div class="total"><dt>Total</dt><dd>{{ totals.total | money }}</dd></div>
    </dl>
  `,
  styles: [`
    dl { margin: 0; }
    div { display: flex; justify-content: space-between; padding: 5px 0; }
    dt { color: var(--muted); }
    dd { margin: 0; }
    .total { border-top: 1px dashed var(--line); margin-top: 6px; padding-top: 11px; font-size: 1.15rem; font-weight: 800; }
    .total dt { color: inherit; }
  `],
})
export class PriceSummaryComponent {
  @Input() totals!: Totals;
  @Input() type: OrderType = 'delivery';
  readonly taxPercent = Math.round(APP_CONFIG.taxRate * 100);
}
