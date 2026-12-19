import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/carts/cart.service';
import { ICart } from '../../core/interfaces/cart/cart.interface';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  private readonly _ActivatedRoute = inject(ActivatedRoute);
  private readonly _CartService = inject(CartService);
  private readonly fb = inject(FormBuilder);
  private readonly _Router = inject(Router)

  cartId = signal('');
  cart: WritableSignal<ICart> = signal({} as ICart);
  selectedPayment: 'cash' | 'online' = 'cash';

  shippingForm: FormGroup = this.fb.group({
    city: ['', [Validators.required]],
    details: ['', [Validators.required]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
  });

  ngOnInit(): void {
    this.getCartId();
    this.getCartSummary();
  }

  
  getCartId(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (params) => {
        this.cartId.set(params.get('id')!);
      },
    });
  }

  
  getCartSummary(): void {
    this._CartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cart.set(res);
      },
    });
  }

  paidCash(): void {
    if (this.shippingForm.invalid) {
      this.shippingForm.markAllAsTouched();
      return;
    }
    const payload = {
      shippingAddress: this.shippingForm.value,
    };
    console.log(payload);
    this._CartService.createCashOrder(this.cartId(), payload).subscribe({
      next: (res) => {
        console.log(res);
        this._Router.navigate(['/all-orders']);
      },
    });
  }

  paidVisa(): void {
    if (this.shippingForm.invalid) {
      this.shippingForm.markAllAsTouched();
      return;
    }

    const payload = {
      shippingAddress: this.shippingForm.value,
    };
    console.log(payload);
    this._CartService.createOnlineOrder(this.cartId(), payload).subscribe({
      next: (res) => {
        console.log(res);
        window.open (res.session.url,"_blank");
      },
    });
  }
}