import { ChangeDetectionStrategy, Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { CustomTranslationService } from '../../core/services/translation/translation.service';
import { CartService } from '../../core/services/carts/cart.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-nav-bar',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavBarComponent implements OnInit {
  protected readonly mobileMenuOpen = signal(false);
  private readonly translationService = inject(CustomTranslationService);
  private readonly _PlatformId = inject(PLATFORM_ID);
  private readonly _CartService = inject(CartService);
  private readonly _Spinner = inject(NgxSpinnerService);
  private readonly _AuthService = inject(AuthService);
  private readonly _Router = inject(Router);
  protected language = isPlatformBrowser(this._PlatformId) && localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';
  numberOfItems = computed(()=> this._CartService.itemCounter());
  userLogged = computed(()=> this._AuthService.userLogged());

  ngOnInit(): void {
    if (isPlatformBrowser(this._PlatformId)) {
      if (localStorage.getItem('userToken')) {
        this.getLoggedUserCart();
      }
    }
  }

  protected changeLanguage(): void {
    this.language = this.language === 'en' ? 'ar' : 'en';
    this.translationService.changeLanguageMethod(this.language);
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  getLoggedUserCart():void{
    this._CartService.getLoggedUserCart().subscribe({
      next:(res)=>{
        this._CartService.itemCounter.set(res.numOfCartItems);
      },
    })
  }

  logout(): void {
  this._Spinner.show();
  setTimeout(() => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    this._AuthService.userLogged.set(false);
    this._Router.navigate(['/login']);
    this._Spinner.hide();
  }, 1500);
}

}
