import { environment } from './../../../../environments/environment';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly _HttpClient = inject(HttpClient);
  private readonly _PlatformId = inject(PLATFORM_ID);
  userLogged = signal(this.hasToken());

  private hasToken(): boolean {
    return isPlatformBrowser(this._PlatformId) && !!localStorage.getItem('userToken');
  }

  //Register
  signup(data: any): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}api/v1/auth/signup`, data);
  }

  //Login
  signIn(data: any): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}api/v1/auth/signin`, data);
  }

  //Send Email
  sendEmail(data: any): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}api/v1/auth/forgotPasswords`, data);
  }

  //Verify Code
  verifyCode(data: any): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}api/v1/auth/verifyResetCode`, data);
  }

  //Reset Password
  resetPassword(data: any): Observable<any> {
    return this._HttpClient.put(`${environment.baseUrl}api/v1/auth/resetPassword`, data);
  }
}