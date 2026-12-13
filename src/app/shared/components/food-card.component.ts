import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MenuItem } from '../../core/models';

@Component({
  selector: 'app-food-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './food-card.component.html',
  styleUrls: ['./food-card.component.scss'],
})
export class FoodCardComponent {
  @Input() item!: MenuItem;
  /** `row` for menu lists, `tile` for grids and carousels */
  @Input() layout: 'row' | 'tile' = 'row';
  @Output() view = new EventEmitter<MenuItem>();
  @Output() add = new EventEmitter<MenuItem>();

  get customisable(): boolean {
    return this.item.sizes.length > 0 || this.item.addons.length > 0;
  }
}
