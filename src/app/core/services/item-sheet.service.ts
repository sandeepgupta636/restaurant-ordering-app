import { Location } from '@angular/common';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

/**
 * The item details sheet is driven by the `?item=` query parameter, so the phone's
 * back button closes it and a dish can be shared as a link.
 */
@Injectable({ providedIn: 'root' })
export class ItemSheetService {
  private pushed = false;

  constructor(private router: Router, private location: Location) {}

  open(id: string): void {
    this.pushed = true;
    this.router.navigate([], { queryParams: { item: id }, queryParamsHandling: 'merge' });
  }

  close(): void {
    if (this.pushed) {
      this.pushed = false;
      this.location.back();
    } else {
      this.router.navigate([], { queryParams: { item: null }, queryParamsHandling: 'merge', replaceUrl: true });
    }
  }

  /** Called when the sheet closes by any other route, e.g. the back button. */
  reset(): void {
    this.pushed = false;
  }
}
