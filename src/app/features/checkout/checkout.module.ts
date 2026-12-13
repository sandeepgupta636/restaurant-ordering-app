import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { CheckoutComponent } from './checkout.component';

const routes: Routes = [
  { path: '', component: CheckoutComponent, title: 'Checkout – Himal Kitchen' },
];

@NgModule({
  declarations: [CheckoutComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
})
export class CheckoutModule {}
