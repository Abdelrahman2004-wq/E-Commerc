import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from './layout/nav-bar/nav-bar.component';
import { FooterComponent } from './layout/footer/footer.component';
import { register } from 'swiper/element/bundle';
import { CustomTranslationService } from './core/services/translation/translation.service';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerComponent } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBarComponent, FooterComponent, NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('E-Commerc');
  private readonly _Translate = inject(TranslateService);
  private readonly _CustomTranslation = inject(CustomTranslationService);
  private readonly _PlatformId = inject(PLATFORM_ID);

  constructor() {
    this._Translate.addLangs(["ar","en"]);
    if (isPlatformBrowser(this._PlatformId)) {
      const language = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';
      this._CustomTranslation.changeLanguage(language);
    }
  }
  ngOnInit(): void {
    register();
  }
}
