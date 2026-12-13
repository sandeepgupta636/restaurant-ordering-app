import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { cartNotEmptyGuard } from './core/guards/cart.guard';

const routes: Routes = [
  { path: '', loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule) },
  { path: 'menu', loadChildren: () => import('./features/menu/menu.module').then((m) => m.MenuModule) },
  { path: 'cart', loadChildren: () => import('./features/cart/cart.module').then((m) => m.CartModule) },
  {
    path: 'checkout',
    canActivate: [cartNotEmptyGuard],
    loadChildren: () => import('./features/checkout/checkout.module').then((m) => m.CheckoutModule),
  },
  { path: 'orders', loadChildren: () => import('./features/orders/orders.module').then((m) => m.OrdersModule) },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
