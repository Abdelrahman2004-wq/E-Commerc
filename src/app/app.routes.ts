import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { title } from 'process';
import { authGuard } from './core/auth/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full', title: 'FreshCart-Home' },
  { path: 'home', component: HomeComponent, title: 'FreshCart-Home' },
  {
    path: 'wishlist',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then((m) => m.WishlistComponent),
    title: 'FreshCart-WishList',
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/brands.component').then((m) => m.BrandsComponent),
    title: 'FreshCart-Brands',
  },
  {
    path: 'brands/:id',
    loadComponent: () =>
      import('./features/brands/component/brand-details/brand-details.component').then(
        (m) => m.BrandDetailsComponent,
      ),
    title: 'FreshCart-Brand-Details',
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then((m) => m.CategoriesComponent),
    title: 'FreshCart-Categories',
  },
  {
    path: 'product-details/:id',
    loadComponent: () =>
      import('./features/product-details/product-details.component').then(
        (m) => m.ProductDetailsComponent,
      ),
    title: 'FreshCart-Product-Details',
  },
  {
    path: 'shop',
    loadComponent: () => import('./features/shop/shop.component').then((m) => m.ShopComponent),
    title: 'FreshCart-Shop',
  },
  {
    path: 'checkout/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/checkout/checkout.component').then((m) => m.CheckoutComponent),
    title: 'FreshCart-Checkout',
  },
  {
    path: 'all-orders',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/all-orders/all-orders.component').then((m) => m.AllOrdersComponent),
    title: 'FreshCart-All Orders',
  },
  {
    path: 'cart',
    canActivate: [authGuard],
    loadComponent: () => import('./features/cart/cart.component').then((m) => m.CartComponent),
    title: 'FreshCart-Cart',
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register.component').then((m) => m.RegisterComponent),
    title: 'FreshCart-Register',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then((m) => m.LoginComponent),
    title: 'FreshCart-Login',
  },
  {
    path: 'forget-password',
    loadComponent: () =>
      import('./features/forget-password/forget-password.component').then(
        (m) => m.ForgetPasswordComponent,
      ),
    title: 'FreshCart-Forget-Password',
  },
  {
    path: 'change-password',
    loadComponent: () =>
      import('./features/change-password/change-password.component').then(
        (m) => m.ChangePasswordComponent,
      ),
    title: 'FreshCart-Change-Password',
  },
  { path: '**', component: NotFoundComponent, title: 'FreshCart-Not-Found' },
];
