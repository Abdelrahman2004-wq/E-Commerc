import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class CustomTranslationService {
  private readonly _PlatformId = inject(PLATFORM_ID);
  private readonly _TranslateService = inject(TranslateService);

  changeDirection(): void {
    if (this._PlatformId === 'browser') {
      if (localStorage.getItem('lang')) {
        if (localStorage.getItem('lang') === 'en') {
          document.documentElement.setAttribute('dir', 'ltr');
        } else if (localStorage.getItem('lang') === 'ar') {
          document.documentElement.setAttribute('dir', 'rtl');
        }
      }
    }
  }

  changeLanguage(lang: string): void {
    localStorage.setItem('lang', lang);

    this._TranslateService.use(lang);

    this.changeDirection();
  }

  changeLanguageMethod(lang: string): void {
    this.changeLanguage(lang);
  }
}
