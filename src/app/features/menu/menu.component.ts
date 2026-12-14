import { Component,OnDestroy  } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BehaviorSubject, catchError, combineLatest, debounceTime, filter, map, of, Subject, switchMap, takeUntil,
} from 'rxjs';
import { Category, MenuItem } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { ItemSheetService } from '../../core/services/item-sheet.service';
import { MenuService } from '../../core/services/menu.service';

interface MenuView {
  error: boolean;
  categories: Category[];
  groups: { category: Category; items: MenuItem[] }[];
  term: string;
  selected: string;
  vegOnly: boolean;
}

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent implements OnDestroy {
  private readonly retry$ = new BehaviorSubject<void>(undefined);
  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  // search and filters live in the URL, so back/refresh keep them
  readonly vm$ = combineLatest([
    this.retry$.pipe(switchMap(() => this.menu.getMenu().pipe(catchError(() => of(null))))),
    this.route.queryParamMap,
  ]).pipe(
    map(([data, params]): MenuView => {
      const term = params.get('q') ?? '';
      const selected = params.get('category') ?? '';
      const vegOnly = params.get('veg') === '1';
      const needle = term.trim().toLowerCase();
      const categories = data?.categories ?? [];
      const groups = categories
        .filter((c) => !selected || c.id === selected)
        .map((category) => ({
          category,
          items: (data?.items ?? []).filter(
            (i) =>
              i.categoryId === category.id &&
              (!vegOnly || i.veg) &&
              (!needle || `${i.name} ${i.description} ${category.name}`.toLowerCase().includes(needle)),
          ),
        }))
        .filter((g) => g.items.length > 0);
      return { error: !data, categories, groups, term, selected, vegOnly };
    }),
  );

  constructor(
    private menu: MenuService,
    private cart: CartService,
    private route: ActivatedRoute,
    private router: Router,
    public sheet: ItemSheetService,
  ) { 
    this.search$
      .pipe(
        debounceTime(300),
        // skip if the URL already has this term
        filter((value) => value !== (this.route.snapshot.queryParamMap.get('q') ?? '')),
        takeUntil(this.destroy$),
      )
      .subscribe((value) => this.filter({ q: value || null }));
  }

  filter(queryParams: { q?: string | null; category?: string | null; veg?: string | null }): void {
    this.router.navigate([], { relativeTo: this.route, queryParams, queryParamsHandling: 'merge', replaceUrl: true });
  }
    onSearch(value: string): void {
    this.search$.next(value);
  }
   ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  clear(): void {
    this.filter({ q: null, category: null, veg: null });
  }

  retry(): void {
    this.retry$.next();
  }

  add(item: MenuItem): void {
    this.cart.add(item);
  }
}
