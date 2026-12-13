import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CartService } from '../services/cart.service';

/** Checkout is only reachable with something in the cart. */
export const cartNotEmptyGuard: CanActivateFn = () =>
  inject(CartService).lines.length > 0 || inject(Router).createUrlTree(['/cart']);
