import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.scss'],
})
export class OrderDetailComponent {
  readonly order;
  readonly justPlaced;

  constructor(route: ActivatedRoute, orders: OrderService) {
    this.order = orders.find(route.snapshot.paramMap.get('id') ?? '');
    this.justPlaced = route.snapshot.queryParamMap.has('placed');
  }
}
