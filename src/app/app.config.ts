import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { environment } from './env/environment';
import localeAr from '@angular/common/locales/ar-EG';
import { APP_BASE_HREF, PlatformLocation, registerLocaleData, DatePipe } from '@angular/common';
import { routerBaseHref } from './core/i18n-url';

import {
  HTTP_INTERCEPTORS,
  HttpClient,
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import { tokenInterceptor } from './core/interceptors/token.interceptor';
import { provideClientHydration, withEventReplay, withNoHttpTransferCache } from '@angular/platform-browser';
import { ToastrModule } from 'ngx-toastr';
import { catchError, Observable, of } from 'rxjs';
import { NgbDatepickerI18n } from '@ng-bootstrap/ng-bootstrap';
import { FlightSearchService } from 'rp-travel-ui';
import { AppFlightSearchService } from './core/services/app-flight-search.service';
import { DatepickerI18nService } from './core/services/datepicker-i18n.service';

registerLocaleData(localeAr);

class AppTranslateLoader implements TranslateLoader {
  constructor(private http: HttpClient) {}

  getTranslation(lang: string): Observable<Record<string, unknown>> {
    const code = String(lang || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
    return this.http.get<Record<string, unknown>>(`/assets/i18n/${code}.json`).pipe(
      catchError(() => of({})),
    );
  }
}

const httpLoaderFactory = (http: HttpClient) => new AppTranslateLoader(http);

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    { provide: NgbDatepickerI18n, useClass: DatepickerI18nService },
    { provide: FlightSearchService, useClass: AppFlightSearchService },
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptors([tokenInterceptor]), withFetch()),
    provideTranslateService({
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    // Arabic pages live under /ar; the routes themselves are the same in both languages
    {
      provide: APP_BASE_HREF,
      useFactory: (location: PlatformLocation) => routerBaseHref(location.pathname),
      deps: [PlatformLocation],
    },
    provideRouter(routes),
    importProvidersFrom([
      ToastrModule.forRoot(),
    ]),
    provideFirebaseApp(() => {
      if (typeof window !== 'undefined') {
        try {
          return initializeApp(environment.firebaseConfig);
        } catch {
          return null as any;
        }
      }
      return null as any;
    }),
    provideAuth(() => {
      if (typeof window !== 'undefined') {
        try {
          return getAuth();
        } catch {
          return null as any;
        }
      }
      return null as any;
    }),
    DatePipe,
    provideClientHydration(withEventReplay(), withNoHttpTransferCache()),
  ],
};

