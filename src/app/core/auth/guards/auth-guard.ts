import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  let _Router = inject(Router);
  let platormId =inject(PLATFORM_ID)

  if (isPlatformBrowser(platormId) && localStorage.getItem('userToken')) {
    return true;
  }
    return _Router.parseUrl("/home")
  
};
