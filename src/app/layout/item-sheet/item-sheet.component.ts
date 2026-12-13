import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { distinctUntilChanged, map, of, switchMap, tap } from 'rxjs';
import { MenuItem, Option } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { ItemSheetService } from '../../core/services/item-sheet.service';
import { MenuService } from '../../core/services/menu.service';

@Component({
  selector: 'app-item-sheet',
  templateUrl: './item-sheet.component.html',
  styleUrls: ['./item-sheet.component.scss'],
})
export class ItemSheetComponent {
  item?: MenuItem;
  visible = false;
  quantity = 1;
  size?: Option;
  note = '';
  private readonly addons = new Set<string>();

  constructor(
    route: ActivatedRoute,
    menu: MenuService,
    private cart: CartService,
    private sheet: ItemSheetService,
  ) {
    route.queryParamMap
      .pipe(
        map((params) => params.get('item')),
        distinctUntilChanged(),
        tap((id) => {
          if (!id) {
            this.visible = false;
            this.sheet.reset();
          }
        }),
        switchMap((id) => (id ? menu.getItem(id) : of(undefined))),
      )
      .subscribe((item) => {
        if (item) {
          this.item = item;
          this.quantity = 1;
          this.size = item.sizes[0];
          this.note = '';
          this.addons.clear();
          this.visible = true;
        }
      });
  }

  has(addon: Option): boolean {
    return this.addons.has(addon.id);
  }

  toggle(addon: Option): void {
    this.has(addon) ? this.addons.delete(addon.id) : this.addons.add(addon.id);
  }

  private get selected(): Option[] {
    return this.item?.addons.filter((a) => this.addons.has(a.id)) ?? [];
  }

  get total(): number {
    const extras = this.selected.reduce((sum, a) => sum + a.price, 0);
    return ((this.item?.price ?? 0) + (this.size?.price ?? 0) + extras) * this.quantity;
  }

  close(): void {
    if (this.visible) {
      this.visible = false;
      this.sheet.close();
    }
  }

  addToCart(): void {
    if (this.item) {
      this.cart.add(this.item, this.quantity, this.size, this.selected, this.note);
      this.close();
    }
  }
}
