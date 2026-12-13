import { Pipe, PipeTransform } from '@angular/core';
import { APP_CONFIG } from '../../core/app.config';

@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  transform(value: number): string {
    return `${APP_CONFIG.currency} ${value.toLocaleString('en-IN')}`;
  }
}
