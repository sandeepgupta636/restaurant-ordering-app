import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { combineLatest, filter, map, startWith, switchMap, timer } from 'rxjs';
import { APP_CONFIG } from './core/app.config';
import { CartService } from './core/services/cart.service';
import { PwaService } from './core/services/pwa.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  readonly config = APP_CONFIG;

  private readonly path$ = this.router.events.pipe(
    filter((e): e is NavigationEnd => e instanceof NavigationEnd),
    map((e) => e.urlAfterRedirects.split('?')[0]),
    startWith(this.location.path().split('?')[0] || '/'),
  );

  private readonly cartAdded$ = this.cart.added$.pipe(
    switchMap(() => timer(3000).pipe(map(() => false), startWith(true))),
    startWith(false),
  );

  readonly vm$ = combineLatest([this.cart.count$, this.cart.subtotal$, this.path$, this.cartAdded$]).pipe(
    map(([count, subtotal, path, cartAdded]) => ({
      count,
      subtotal,
      // the floating cart bar would cover actions on cart and checkout
      showCartBar: cartAdded && count > 0 && (path === '' || path === '/' || path === '/menu'),
    })),
  );

  constructor(
    private router: Router,
    private location: Location,
    private cart: CartService,
    public pwa: PwaService,
  ) {
    // scroll to top on page changes only, not when filters or the item sheet change the query
    let last = '';
    this.path$.subscribe((path) => {
      if (path !== last) {
        window.scrollTo(0, 0);
        last = path;
      }
    });
  }
}
