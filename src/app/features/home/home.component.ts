import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { map } from 'rxjs';
import { APP_CONFIG } from '../../core/app.config';
import { MenuItem } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { ItemSheetService } from '../../core/services/item-sheet.service';
import { MenuService } from '../../core/services/menu.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  readonly config = APP_CONFIG;
  readonly vm$ = this.menu.getMenu().pipe(
    map((m) => ({ categories: m.categories, popular: m.items.filter((i) => i.popular) })),
  );

  constructor(
    private menu: MenuService,
    private cart: CartService,
    private router: Router,
    public sheet: ItemSheetService,
  ) { }

  search(term: string): void {
    this.router.navigate(['/menu'], { queryParams: { q: term.trim() || null } });
  }

  add(item: MenuItem): void {
    this.cart.add(item);
  }
}
