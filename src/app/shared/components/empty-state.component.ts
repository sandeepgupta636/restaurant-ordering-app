import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <i class="pi" [ngClass]="icon"></i>
    <h2>{{ title }}</h2>
    <p>{{ text }}</p>
    <ng-content></ng-content>
  `,
  styles: [`
    :host { display: block; text-align: center; padding: 56px 16px; }
    i { font-size: 2.6rem; color: var(--brand); }
    h2 { margin: 16px 0 4px; font-size: 1.2rem; }
    p { margin: 0 0 20px; color: var(--muted); }
  `],
})
export class EmptyStateComponent {
  @Input() icon = 'pi-shopping-bag';
  @Input() title = '';
  @Input() text = '';
}
