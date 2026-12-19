import { Component, inject, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IProduct } from '../../../../core/interfaces/product/iproduct.interface';
import { ProductService } from '../../../../core/services/products/product.service';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../../core/services/carts/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
  
})
export class ProductCardComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly _CartService = inject(CartService);
  private readonly _Toastr = inject(ToastrService);
  protected readonly productList = signal<IProduct[]>([]);
  protected readonly stars = [1, 2, 3, 4, 5];

  ngOnInit(): void {
    this.getAllProducts();
  }

  private getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        this.productList.set(response.data);
      },
    });
  }

  addProduct(productId: string): void {
    this._CartService.addProduct(productId).subscribe({
      next: (res) => {
        console.log('Product added to cart:', res);
        this._Toastr.success(res.message,"Fresh - Cart");
      },
    });
  }
}
