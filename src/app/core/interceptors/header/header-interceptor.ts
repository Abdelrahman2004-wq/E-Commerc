import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const _PlatformId = inject(PLATFORM_ID);

  if (!req.url.includes('products') && !req.url.includes('categories')) {
    if (isPlatformBrowser(_PlatformId)) {
      const token = localStorage.getItem('userToken');
      if (token) {
        req = req.clone({
          setHeaders: {
            token: token,
          },
        });
      }
    }
  }

  return next(req);
};