import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { showArabicUrlForSavedLanguage } from './app/core/i18n-url';
import { register as registerSwiperElements } from 'swiper/element/bundle';

registerSwiperElements();
showArabicUrlForSavedLanguage();
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
