import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { OrderListComponent } from './order-list.component';
import { OrderDetailComponent } from './order-detail.component';

const routes: Routes = [
  { path: '', component: OrderListComponent, title: 'Your orders – Himal Kitchen' },
  { path: ':id', component: OrderDetailComponent, title: 'Order – Himal Kitchen' },
];

@NgModule({
  declarations: [OrderListComponent, OrderDetailComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
})
export class OrdersModule {}
