import { Component } from '@angular/core';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-order-list',
  template: `
    <app-empty-state *ngIf="!orders.length" icon="pi-history" title="No orders yet" text="Orders you place will be listed here.">
      <a pButton routerLink="/menu" label="Browse menu" class="p-button-rounded"></a>
    </app-empty-state>

    <ng-container *ngIf="orders.length">
      <div class="section-head"><h1>Your orders</h1></div>
      <a class="panel order" *ngFor="let o of orders" [routerLink]="['/orders', o.id]">
        <div>
          <strong>{{ o.id }}</strong>
          <p>{{ o.placedAt | date: 'd MMM, h:mm a' }} · {{ o.type === 'delivery' ? 'Delivery' : 'Pickup' }}</p>
        </div>
        <strong>{{ o.totals.total | money }} <i class="pi pi-angle-right"></i></strong>
      </a>
    </ng-container>
  `,
  styles: [`
    .order { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; color: inherit; text-decoration: none; }
    p { margin: 2px 0 0; font-size: .8rem; color: var(--muted); }
  `],
})
export class OrderListComponent {
  readonly orders;

  constructor(service: OrderService) {
    this.orders = service.all();
  }
}
