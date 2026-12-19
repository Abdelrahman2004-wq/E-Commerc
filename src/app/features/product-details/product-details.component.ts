import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { IProduct, IProductListResponse } from '../../core/interfaces/product/iproduct.interface';
import { ProductService } from '../../core/services/products/product.service';
import { CartService } from '../../core/services/carts/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly products = signal<IProduct[]>([]);
  protected readonly productId = signal('');
  protected readonly product = computed(
    () => this.products().find((item) => item._id === this.productId() || item.id === this.productId()) ?? null,
  );
  protected readonly productImages = computed(() => {
    const product = this.product();
    return product?.images?.length ? product.images : product?.imageCover ? [product.imageCover] : [];
  });
  protected readonly activeImageIndex = signal(0);
  protected readonly activeImage = computed(() => this.productImages()[this.activeImageIndex()] ?? '');
  protected readonly relatedProducts = computed(() =>
    this.products()
      .filter((item) => item._id !== this.product()?._id)
      .slice(0, 5),
  );
  protected readonly quantity = signal(1);
  protected readonly activeTab = signal<'details' | 'reviews' | 'shipping'>('details');
  protected readonly loading = signal(true);
  protected readonly loadError = signal('');
  protected readonly stars = [1, 2, 3, 4, 5];

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.productId.set(params.get('id') ?? '');
      this.activeImageIndex.set(0);
      this.quantity.set(1);
    });

    this.loadProducts();
  }

  protected showPreviousImage(): void {
    const count = this.productImages().length;
    if (count > 1) {
      this.activeImageIndex.update((index) => (index - 1 + count) % count);
    }
  }

  protected showNextImage(): void {
    const count = this.productImages().length;
    if (count > 1) {
      this.activeImageIndex.update((index) => (index + 1) % count);
    }
  }

  protected selectImage(index: number): void {
    this.activeImageIndex.set(index);
  }

  protected updateQuantity(change: number): void {
    const available = this.product()?.quantity ?? 1;
    this.quantity.update((current) => Math.min(Math.max(current + change, 1), Math.max(available, 1)));
  }

  protected setActiveTab(tab: 'details' | 'reviews' | 'shipping'): void {
    this.activeTab.set(tab);
  }

  protected retryLoading(): void {
    this.loadProducts();
  }

  protected addProduct(productId: string): void {
    this.cartService
      .addProduct(productId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.cartService.itemCounter.set(
            response.numOfCartItems ?? this.cartService.itemCounter(),
          );
          this.toastr.success(response.message, 'Fresh - Cart');
        },
      });
  }

  private loadProducts(): void {
    this.loading.set(true);
    this.loadError.set('');
    this.productService
      .getAllProducts()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response: IProductListResponse) => {
          this.products.set(response.data);
          this.loading.set(false);
        },
      });
  }
}