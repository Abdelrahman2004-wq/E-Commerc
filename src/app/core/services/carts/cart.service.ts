import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly _HttpClient = inject(HttpClient);
  itemCounter = signal(0);

//Add Product  
  addProduct(productId: string):Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}api/v2/cart`, { productId : productId });
  }

//Get Logged User Cart
  getLoggedUserCart(): Observable<any> {
    return this._HttpClient.get(`${environment.baseUrl}api/v2/cart`);
  }

//Update Product Quantity
  updateProductQuantity(productId: string, count: number): Observable<any> {
    return this._HttpClient.put(`${environment.baseUrl}api/v2/cart/${productId}`, { count : count });
  }
  
//Remove Product
  removeProduct(productId: string): Observable<any> {
    return this._HttpClient.delete(`${environment.baseUrl}api/v2/cart/${productId}`);
  }

//Clear Cart
  clearCart(): Observable<any> {
    return this._HttpClient.delete(`${environment.baseUrl}api/v2/cart`);
  }  

//Cash Order
  createCashOrder(cartId: string, data: any): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}api/v1/orders/${cartId}`, data);
  }  

  createOnlineOrder(cartId: string, data: any): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${environment.payUrl}`, data);
  }
}
