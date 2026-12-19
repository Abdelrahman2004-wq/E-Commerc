import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { IProduct } from '../../core/interfaces/product/iproduct.interface';
import { ProductService } from '../../core/services/products/product.service';
import { CartService } from '../../core/services/carts/cart.service';
import { ToastrService } from 'ngx-toastr';

import { ProductDetailsComponent } from './product-details.component';

describe('ProductDetailsComponent', () => {
  let component: ProductDetailsComponent;
  let fixture: ComponentFixture<ProductDetailsComponent>;

  const product: IProduct = {
    _id: 'product-1',
    id: 'product-1',
    title: 'Test product',
    slug: 'test-product',
    description: 'A product for testing.',
    price: 120,
    imageCover: 'cover.jpg',
    images: ['image-1.jpg', 'image-2.jpg'],
    quantity: 3,
    sold: 1,
    ratingsAverage: 4,
    ratingsQuantity: 2,
    createdAt: '',
    updatedAt: '',
    category: { _id: 'category-1', name: 'Category', slug: 'category', image: '' },
    brand: { _id: 'brand-1', name: 'Brand', slug: 'brand', image: '' },
    subcategory: [],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailsComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: product._id })) },
        },
        {
          provide: ProductService,
          useValue: { getAllProducts: () => of({ data: [product] }) },
        },
        {
          provide: CartService,
          useValue: {
            itemCounter: signal(0),
            addProduct: () => of({ numOfCartItems: 1, message: 'Product added successfully' }),
          },
        },
        {
          provide: ToastrService,
          useValue: { success: () => undefined, error: () => undefined },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should select a product image using the carousel navigation', () => {
    const nextButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      'button[aria-label="Show next product image"]',
    );

    nextButton.click();
    fixture.detectChanges();

    const mainImage: HTMLImageElement = fixture.nativeElement.querySelector('img[alt="Test product"]');
    expect(mainImage.src).toContain('image-2.jpg');
  });
});
