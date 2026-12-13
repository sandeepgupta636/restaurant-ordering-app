import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { APP_CONFIG } from '../../core/app.config';

@Component({
  selector: 'app-qty-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" (click)="valueChange.emit(value - 1)" [disabled]="value <= min"
      [attr.aria-label]="'Decrease quantity of ' + label">
      <i class="pi" [ngClass]="value === 1 && min === 0 ? 'pi-trash' : 'pi-minus'"></i>
    </button>
    <span aria-live="polite">{{ value }}</span>
    <button type="button" (click)="valueChange.emit(value + 1)" [disabled]="value >= max"
      [attr.aria-label]="'Increase quantity of ' + label">
      <i class="pi pi-plus"></i>
    </button>
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; border: 1px solid var(--line); border-radius: 999px; background: #fff; }
    button { width: 40px; height: 40px; border: 0; background: none; color: var(--brand); cursor: pointer; border-radius: 50%; }
    button:disabled { color: #c9c2bc; cursor: default; }
    i { font-size: .8rem; }
    span { min-width: 26px; text-align: center; font-weight: 700; }
  `],
})
export class QtyStepperComponent {
  @Input() value = 1;
  @Input() min = 0;
  @Input() label = 'item';
  @Output() valueChange = new EventEmitter<number>();
  readonly max = APP_CONFIG.maxQuantity;
}
