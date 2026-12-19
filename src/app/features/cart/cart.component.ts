import { Component, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/carts/cart.service';
import { ICart } from '../../core/interfaces/cart/cart.interface';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  private readonly _CartService = inject(CartService);
  private readonly _PlatformId = inject(PLATFORM_ID);
  cart: WritableSignal<ICart> = signal({} as ICart);

  ngOnInit(): void {
    if (isPlatformBrowser(this._PlatformId)) {
      if (localStorage.getItem('userToken')) {
        this.getLoggedUserCart();
      }
    }
  }

  getLoggedUserCart(): void {
    this._CartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res.data);
        this.cart.set(res);
      },
      
    });
  }

  removeProduct(productId: string): void {
    this._CartService.removeProduct(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.cart.set(res);
        this._CartService.itemCounter.set(res.numOfCartItems);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  updateQuantity(productId: string, count: number): void {
    this._CartService.updateProductQuantity(productId, count).subscribe({
      next: (res) => {
        console.log(res);
        this.cart.set(res);
        this._CartService.itemCounter.set(res.numOfCartItems);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  clearCart(): void {
    this._CartService.clearCart().subscribe({
      next: (res) => {
        console.log(res);
        this.cart.set(res);
        this._CartService.itemCounter.set(res.numOfCartItems);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
