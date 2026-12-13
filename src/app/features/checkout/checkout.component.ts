import { Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { APP_CONFIG } from '../../core/app.config';
import { Customer, OrderType, PaymentMethod } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { StorageService } from '../../core/services/storage.service';

/** Rejects values that are only spaces. */
const NOT_BLANK = Validators.pattern(/.*\S.*/);

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent implements OnInit, OnDestroy {
  readonly config = APP_CONFIG;

  readonly form = this.fb.nonNullable.group({
    type: 'delivery' as OrderType,
    name: ['', [Validators.required, NOT_BLANK, Validators.maxLength(60)]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9][0-9 -]{6,15}$/)]],
    email: ['', Validators.email],
    address: ['', [Validators.required, NOT_BLANK, Validators.maxLength(160)]],
    landmark: '',
    instructions: ['', Validators.maxLength(200)],
    payment: 'cash' as PaymentMethod,
    remember: true,
  });

  private sub?: Subscription;
  placing = false;

  constructor(
    private fb: FormBuilder,
    public cart: CartService,
    private orders: OrderService,
    private storage: StorageService,
    private router: Router,
    private host: ElementRef<HTMLElement>,
  ) {}

  get type(): OrderType {
    return this.form.controls.type.value;
  }

  ngOnInit(): void {
    this.form.patchValue(this.storage.get<Partial<Customer>>('customer', {}));
    // the address only matters for delivery
    this.sub = this.form.controls.type.valueChanges.subscribe((type) => {
      const { address } = this.form.controls;
      type === 'delivery' ? address.enable() : address.disable();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  invalid(name: 'name' | 'phone' | 'email' | 'address'): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  placeOrder(): void {
    if (this.placing || !this.cart.lines.length) {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.host.nativeElement.querySelector<HTMLElement>('input.ng-invalid')?.focus();
      return;
    }

    this.placing = true;
    const { type, payment, instructions, remember, ...fields } = this.form.getRawValue();
    const customer: Customer = {
      name: fields.name.trim(),
      phone: fields.phone.trim(),
      email: fields.email.trim(),
      address: type === 'delivery' ? fields.address.trim() : '',
      landmark: type === 'delivery' ? fields.landmark.trim() : '',
    };

    if (remember) {
      this.storage.set('customer', { ...customer, address: fields.address, landmark: fields.landmark });
    } else {
      this.storage.remove('customer');
    }

    const order = this.orders.place({ type, payment, customer, instructions: instructions.trim() });
    this.router.navigate(['/orders', order.id], { queryParams: { placed: 1 }, replaceUrl: true });
  }
}
