import { Component, HostListener, Inject, inject, OnInit, Renderer2, NgZone, PLATFORM_ID, afterNextRender } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SharedService } from './shared/shared.service';
import { HttpClient } from '@angular/common/http';
import { AuthService, EnvironmentService, HomePageService, LOGIN_STATUS, UserProfileService } from 'rp-travel-ui';
import { EnvironmentService as HotelEnvironmentService } from 'rp-hotels-ui';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT, PlatformLocation } from '@angular/common';
import { isArabicPath } from './core/i18n-url';
import { ToastrService } from 'ngx-toastr';
import { MostSearchedFlightsService } from './features/home/components/flight-deals/most-searched-flights.service';
import { EnvironmentService as hotelsEnvironment2 } from 'rp-hotels-ui';
import { SeoService } from './core/services/seo.service';
import { UserLocationService } from './core/services/user-location.service';
import { RouterOutlet, Router } from '@angular/router';
import { SharedModule } from './shared/shared.module';
import { jwtDecode } from 'jwt-decode';
import { firebaseConfig } from './core/constants/firebase-key';

declare var google: any;

@Component({
  standalone: true,
  imports: [RouterOutlet, SharedModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  host: {
    'ngSkipHydration': '',
  },
})
export class AppComponent implements OnInit {
  sharedService = inject(SharedService);
  authService = inject(AuthService);
  userProfileService = inject(UserProfileService);
  translate = inject(TranslateService);
  renderer = inject(Renderer2);
  homeService = inject(HomePageService);
  mostSearchedFlightsService = inject(MostSearchedFlightsService);
  environment = inject(EnvironmentService);
  hotelEnvironmentService = inject(HotelEnvironmentService);
  toastr = inject(ToastrService);
  public hotelsEnvironment = inject(hotelsEnvironment2);
  seoService = inject(SeoService);
  userLocationService = inject(UserLocationService);
  router = inject(Router);
  platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);
  ngZone = inject(NgZone);
  private platformLocation = inject(PlatformLocation);

  http = inject(HttpClient);
  constructor(@Inject(DOCUMENT) private document: Document) {
    afterNextRender(() => {
      const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
      if (!token || token === 'null' || token === 'undefined') {
        this.initializeGoogleOneTap();
      }
    });
  }

  showSuccess(message: string) {
    this.toastr.success(message);
  }

  showError(message: string) {
    this.toastr.error(message);
  }

  private finishLogin(succeeded: boolean) {
    this.sharedService.isLoginLoading = false;
    this.sharedService.loginProfilePending = false;
    this.authService.isLoading = false;

    if (succeeded) {
      this.sharedService.isLogInSheetShowed = false;
      this.showSuccess(this.translate.currentLang === 'en' ? 'Welcome Back' : 'أهلاً بعودتك');
      return;
    }

    this.showError(
      this.translate.currentLang === 'en'
        ? 'Invalid user or something went wrong ..'
        : 'المستخدم غير صالح أو حدث خطأ ما ..',
    );
  }

  ngOnInit(): void {
    this.seoService.initRouteSeoListener();

    if (typeof window !== 'undefined') {
      this.sharedService.screenWidth = window.innerWidth;
    }

    if (this.isBrowser) {
      this.userLocationService.start();
      const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
      if (!token || token === 'null' || token === 'undefined') {
        this.initializeGoogleOneTap();
      }
    }

    this.toastr.toastrConfig = {
      ...this.toastr.toastrConfig,
      positionClass: 'toast-bottom-center',
      progressBar: true,
    };

    this.authService.notify.subscribe({
      next: (status) => {
        if (!this.sharedService.isLoginLoading) {
          if (status === LOGIN_STATUS.success) {
            this.showSuccess(this.translate.currentLang === 'en' ? 'Welcome Back' : 'أهلاً بعودتك');
          }
          return;
        }

        if (status === LOGIN_STATUS.success || status === 'google-login') {
          this.sharedService.loginProfilePending = true;
          return;
        }

        if (status === LOGIN_STATUS.faild) {
          this.finishLogin(false);
        }
      },
    });

    this.userProfileService.notify.subscribe({
      next: (status) => {
        if (this.sharedService.loginProfilePending && (status === 0 || status === 1)) {
          this.finishLogin(status === 0);
          return;
        }

        if (status === 2) {
          this.showSuccess(this.translate.currentLang === 'en' ? 'Updated Successfully' : 'تم التحديث بنجاح');
        } else if (status === 1) {
          this.showError(this.translate.currentLang === 'en' ? 'Did Not Update Successfully' : 'لم يتم التحديث بنجاح');
        }
      },
    });

    let defaultCurrency = {
      ID: 4039,
      Currency_Code: 'AED',
      Currency_Name: 'United Arab Emirates Dirham',
      Is_Base_Currency: true,
      Image_Url: 'https://images.travelnow.global/Content/Currencies/AED.JPG',
      rate: 1,
    };
    // let defaultCurrency = {
    //   ID: 2026,
    //   Currency_Code: 'EGP',
    //   Currency_Name: 'Egyptian Pound',
    //   Is_Base_Currency: true,
    //   Image_Url: 'https://images.Travasky.com/Content/Currencies/EGP.JPG',
    //   rate: 1,
    // };

    const currentLang = typeof localStorage !== 'undefined' && typeof window !== 'undefined' ? localStorage.getItem('lang') : null;
    // /ar/... is always Arabic (also on the server); other URLs follow the saved choice as before
    const isArabicUrl = isArabicPath(this.platformLocation.pathname);
    const activeLang = isArabicUrl || String(currentLang || 'en').toLowerCase().startsWith('ar') ? 'ar' : 'en';

    this.translate.use(activeLang);
    if (typeof localStorage !== 'undefined' && typeof window !== 'undefined') {
      if (isArabicUrl) {
        // remembered so the payment gateway's return to /paymentresult also opens in Arabic
        localStorage.setItem('lang', 'ar');
      } else if (!currentLang) {
        localStorage.setItem('lang', 'en');
      }
    }

    this.document.documentElement.lang = activeLang;
    this.document.dir = activeLang === 'ar' ? 'rtl' : 'ltr';
    if (activeLang === 'ar') {
      this.renderer.addClass(this.document.body, 'ar');
    } else {
      this.renderer.removeClass(this.document.body, 'ar');
    }

    this.translate.onLangChange.subscribe(event => {
      this.document.dir = event.lang === 'ar' ? 'rtl' : 'ltr';
      if (typeof document !== 'undefined') {
        const html = document.querySelector('html');
        html?.setAttribute('lang', event.lang);
        html?.setAttribute('dir', event.lang === 'ar' ? 'rtl' : 'ltr');
      }

      if (event.lang === 'ar') {
        this.renderer.addClass(this.document.body, 'ar');
      } else {
        this.renderer.removeClass(this.document.body, 'ar');
      }
    });

    // let envRP = {
    //   offlineSeats: 'http://154.41.209.93:7025',
    //   searchflow: 'http://154.41.209.93:6057',
    //   BookingFlow: 'http://154.41.209.93:6055',
    //   FareRules: 'http://154.41.209.93:6056',
    //   asm: 'http://154.41.209.93:6012',
    //   Apihotels: 'https://hotelsapi.round-pixel.net',
    //   users: 'http://154.41.209.93:6057',
    //   admin: 'http://154.41.209.93:6010/',
    //   getDPayment: 'http://154.41.209.93:6010/',
    //   bookHotels: 'https://staginghotels.round-pixel.net',
    //   prepay: 'http://154.41.209.93:6062',
    //   backOffice: 'http://154.41.209.93:6012',
    //   FlightTop: 'http://154.41.209.93:6057',
    //   offers: {
    //     getAll: 'http://154.41.209.93:7893/api/GetAllOffersAPI?POS=',
    //     getByID: 'http://154.41.209.93:7893/api/GetOfferByIdAPI?OfferId=',
    //     BookOffer: 'http://154.41.209.93:7895/api/BookOffer',
    //     RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
    //   },
    // };

    let envTransarabian = {
      offlineSeats: "http://154.41.209.93:7025",
      brandedFairs: "https://flightprov.travelnow.global",
      searchflow: "https://flightsearch.travelnow.global",
      BookingFlow: "https://flightflow.travelnow.global",
      FareRules: "https://flightprov.travelnow.global",
      asm: "https://backofficeapi.travelnow.global",
      Apihotels: "https://hotels.travelnow.global",
      users: "https://flightsearch.travelnow.global",
      admin: "https://adminapi.travelnow.global/",
      getDPayment: "https://adminapi.travelnow.global/",
      bookHotels: "https://hotels.travelnow.global",
      hotelPrepay: "https://prepayapi.travelnow.global",
      backOffice: "https://backofficeapi.travelnow.global",
      FlightTop: "https://flightsearch.travelnow.global",
      prepay: 'https://prepayapi.flytoall.com',
      offers: {
        getAll: "http://154.41.209.93:7893/api/GetAllOffersAPI?POS=",
        getByID: "http://154.41.209.93:7893/api/GetOfferByIdAPI?OfferId=",
        BookOffer: "http://154.41.209.93:7895/api/BookOffer",
        RetriveItineraryDetails: "/api/Admin/RetriveItineraryDetails",
      },
    };

    let envFly = {
      offlineSeats: 'http://41.223.55.14:7025',
      searchflow: 'https://flightsearch.flytoall.com',
      BookingFlow: 'https://flightflow.flytoall.com',
      FareRules: 'https://flightprov.flytoall.com',
      asm: 'https://backofficeapi.flytoall.com',
      Apihotels: 'https://hotelsapi.flytoall.com',
      users: 'https://flightsearch.flytoall.com',
      // users: 'https://Usersapi.flytoall.com',
      admin: 'https://adminapi.flytoall.com',
      getDPayment: 'https://adminapi.flytoall.com',
      bookHotels: 'https://hotels.flytoall.com',
      prepay: 'https://prepayapi.flytoall.com',
      backOffice: 'https://backofficeapi.flytoall.com',
      FlightTop: 'https://flightsearch.flytoall.com',
      offers: {
        getAll: 'http://41.215.243.36:7893/api/GetAllOffersAPI?POS=',
        getByID: 'http://41.215.243.36:7893/api/GetOfferByIdAPI?OfferId=',
        BookOffer: 'http://41.215.243.36:7895/api/BookOffer',
        RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
      },
    };

    let envRP = {
      offlineSeats: 'http://41.223.55.14:7025',
      searchflow: 'https://flightsearch.round-pixel.net',
      BookingFlow: 'https://flightflow.round-pixel.net',
      FareRules: 'https://flightprov.round-pixel.net',
      asm: 'https://backofficeapi.round-pixel.net',
      Apihotels: 'https://hotelsapi.round-pixel.net',
      // users: 'https://flightsearch.flytoall.com',
      users: 'https://flightsearch.round-pixel.net',
      admin: 'https://adminapi.round-pixel.net',
      // admin: 'https://adminapi.flytoall.com',
      getDPayment: 'https://adminapi.round-pixel.net/',
      bookHotels: 'https://staginghotels.round-pixel.net',
      prepay: 'https://prepayapi.round-pixel.net',
      backOffice: 'https://backofficeapi.round-pixel.net',
      FlightTop: 'https://flightsearch.round-pixel.net',
      staticPages: 'https://stagingcms.round-pixel.net',
      offers: {
        getAll: 'http://41.215.243.36:7893/api/GetAllOffersAPI?POS=',
        getByID: 'http://41.215.243.36:7893/api/GetOfferByIdAPI?OfferId=',
        BookOffer: 'http://41.215.243.36:7895/api/BookOffer',
        RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
      },
    };

    let envOrhas = {
      offlineSeats: 'http://41.223.55.14:7025',
      searchflow: 'https://flightsearch.orhas.com',
      BookingFlow: 'https://flightflow.orhas.com',
      FareRules: 'https://flightprov.orhas.com',
      asm: 'https://backofficeapi.orhas.com',
      // Apihotels: 'http://154.41.209.41:8120',
      Apihotels: 'https://hotelsapi.round-pixel.net',
      users: 'https://flightsearch.orhas.com',
      admin: 'https://adminapi.orhas.com',
      getDPayment: 'https://adminapi.orhas.com/',
      // bookHotels: 'http://154.41.209.41:8120',
      bookHotels: 'https://hotelsapi.round-pixel.net',
      prepay: 'https://prepayapi.orhas.com',
      backOffice: 'https://backofficeapi.orhas.com',
      FlightTop: 'https://flightsearch.orhas.com',
      staticPages: 'https://cms.orhas.com',
      offers: {
        getAll: 'http://41.215.243.36:7893/api/GetAllOffersAPI?POS=',
        getByID: 'http://41.215.243.36:7893/api/GetOfferByIdAPI?OfferId=',
        BookOffer: 'http://41.215.243.36:7895/api/BookOffer',
        RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
      },
    };
    
    let envWego = {
      offlineSeats: 'http://41.223.55.14:7025',
      searchflow: 'https://wegosearch.orhas.com',
      BookingFlow: 'https://wegobook.orhas.com',
      FareRules: 'https://wegoprovider.orhas.com',
      asm: 'https://backofficeapi.orhas.com',
      Apihotels: 'https://hotelsapi.orhas.com',
      hotelprepay: 'https://prepayapi.orhas.com',
      users: 'https://usersapi.orhas.com',
      admin: 'https://adminapi.orhas.com/',
      getDPayment: 'https://adminapi.orhas.com/',
      bookHotels: 'https://hotels.orhas.com',
      prepay: 'https://prepayapi.orhas.com',
      backOffice: 'https://backofficeapi.orhas.com',
      FlightTop: 'https://flightsearch.orhas.com',
      staticPages: 'https://cms.orhas.com',
      offers: {
        getAll: 'http://41.215.243.138:7893/api/GetAllOffersAPI?POS=',
        getAllActive:
          'http://41.215.243.138:7893/api/GetAllActiveOffersAPI?POS=',
        getByID: 'http://41.215.243.138:7893/api/GetOfferByIdAPI?OfferId=',
        BookOffer: 'http://41.215.243.138:7895/api/BookOffer',
        RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
      },
    };


    this.environment.envConfiguration(envOrhas);
    this.hotelEnvironmentService.envConfiguration(envOrhas);

    if (!this.sharedService.isSegmentPresent(['checkout'])) {
      this.homeService.setSelectedCurrency(defaultCurrency);
      this.homeService.getPointOfSale();
    }
    this.mostSearchedFlightsService.getMostSearchedFlights();

    let envGoVoy = {
      offlineSeats: 'http://23.88.1.190:7025',
      asm: 'https://backofficeapi.govoy.com',
      hotelprepay: 'https://prepayapi.govoy.com',
      getDPayment: 'https://adminapi.govoy.com/',
      bookHotels: 'https://hotels.govoy.com',

      backOffice: 'https://backofficeapi.govoy.com',
      Apihotels: 'https://hotels.govoy.com',
      prepay: 'https://prepayapi.govoy.com',
      FareRules: 'https://flightprov.govoy.com',
      searchflow: 'https://flightsearch.govoy.com',
      BookingFlow: 'https://flightflow.govoy.com',
      users: 'https://usersapi.govoy.com',
      admin: 'https://adminapi.govoy.com',
      FlightTop: 'https://flightsearch.govoy.com',
      offers: {
        getAll: 'http://23.88.1.190:7893/api/GetAllOffersAPI?POS=',
        getByID: 'http://23.88.1.190:7893/api/GetOfferByIdAPI?OfferId=',
        BookOffer: 'http://23.88.1.190:7895/api/BookOffer',
        RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
      },
    };

    let envBahman = {
      offlineSeats: 'http://41.215.243.36:7025',
      searchflow: 'https://flightsearch.bahmantravel.com',
      BookingFlow: 'https://flightflow.bahmantravel.com',
      FareRules: 'https://flightprov.bahmantravel.com',
      asm: 'https://backofficeapi.bahmantravel.com',
      Apihotels: 'https://hotels.bahmantravel',
      users: 'https://flightsearch.bahmantravel.com',
      admin: 'https://adminapi.bahmantravel.com',
      getDPayment: 'https://adminapi.bahmantravel.com',
      bookHotels: 'https://hotels.bahmantravel.com',
      prepay: 'https://prepayapi.bahmantravel.com',
      backOffice: 'https://backofficeapi.bahmantravel.com',
      FlightTop: 'https://flightsearch.bahmantravel.com',
      offers: {
        getAll: 'http://41.215.243.36:7893/api/GetAllOffersAPI?POS=',
        getByID: 'http://41.215.243.36:7893/api/GetOfferByIdAPI?OfferId=',
        BookOffer: 'http://41.215.243.36:7895/api/BookOffer',
        RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
      },
    };

    let envTravasky = {
      offlineSeats: 'http://41.223.55.14:7025',
      searchflow: 'https://flightsearch.travasky.com',
      BookingFlow: 'https://flightflow.travasky.com',
      FareRules: 'https://flightprov.travasky.com',
      asm: 'https://backofficeapi.travasky.com',
      Apihotels: 'https://hotelsapi.travasky.com',
      users: 'https://flightsearch.rahaal.co',
      admin: 'https://adminapi.travasky.com/',
      getDPayment: 'https://adminapi.travasky.com/',
      bookHotels: 'https://hotels.travasky.com',
      prepay: 'https://prepayapi.travasky.com',
      backOffice: 'https://backofficeapi.travasky.com',
      FlightTop: 'https://flightsearch.travasky.com',
      offers: {
        getAll: 'http://41.215.243.36:7893/api/GetAllOffersAPI?POS=',
        getByID: 'http://41.215.243.36:7893/api/GetOfferByIdAPI?OfferId=',
        BookOffer: 'http://41.215.243.36:7895/api/BookOffer',
        RetriveItineraryDetails: '/api/Admin/RetriveItineraryDetails',
      },
    };

  }

  // One Tap must be initialised once per page load; it was being set up from two places
  private static googleOneTapStarted = false;

  private initializeGoogleOneTap() {
    if (typeof window === 'undefined') return;

    const loadScriptAndPrompt = () => {
      if (AppComponent.googleOneTapStarted) return;
      if (typeof google === 'undefined' || !google?.accounts?.id) {
        return;
      }
      AppComponent.googleOneTapStarted = true;

      try {
        google.accounts.id.initialize({
          client_id: firebaseConfig.googleClientId,
          callback: (response: any) =>
            this.handleGoogleOneTapResponse(response),
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: false,
        });

        google.accounts.id.prompt((notification: any) => {
          if (notification.isNotDisplayed()) {
            console.log(
              'One Tap not displayed:',
              notification.getNotDisplayedReason(),
            );
          } else if (notification.isSkippedMoment()) {
            console.log('One Tap skipped:', notification.getSkippedReason());
          } else if (notification.isDismissedMoment()) {
            console.log(
              'One Tap dismissed:',
              notification.getDismissedReason(),
            );
          }
        });
      } catch (err) {
        console.error('Error initializing Google One Tap:', err);
      }
    };

    if (typeof google !== 'undefined' && google?.accounts?.id) {
      loadScriptAndPrompt();
    } else {
      let script = document.querySelector('script[src*="accounts.google.com/gsi/client"]') as HTMLScriptElement;
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.onload = () => {
        loadScriptAndPrompt();
      };
      const checkGoogleLoaded = setInterval(() => {
        if (typeof google !== 'undefined' && google?.accounts?.id) {
          clearInterval(checkGoogleLoaded);
          loadScriptAndPrompt();
        }
      }, 200);
      setTimeout(() => clearInterval(checkGoogleLoaded), 5000);
    }
  }

  private handleGoogleOneTapResponse(response: any) {
    if (response.credential) {
      this.ngZone.run(() => {
        try {
          this.sharedService.isLoginLoading = true;
          this.authService.isLoading = true;
          const idToken = response.credential;
          const googleUser = jwtDecode<any>(idToken);

          const sub = this.authService.notify.subscribe((status) => {
            if (status === LOGIN_STATUS.success) {
              this.userProfileService.getUserProfile();
              this.router.navigate(['/']);
              sub.unsubscribe();
            } else if (status === LOGIN_STATUS.faild) {
              sub.unsubscribe();
            }
          });

          this.authService.googleLoginSubmit(googleUser);
          if (!this.authService.isLoading) {
            this.finishLogin(false);
            sub.unsubscribe();
          }
        } catch (error) {
          console.error('Error decoding One Tap credential:', error);
          this.finishLogin(false);
        }
      });
    }
  }

  closeModal() {
    this.sharedService.isFlightDetailsShowed = false;
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    if (typeof window !== 'undefined') {
      this.sharedService.screenWidth = window.innerWidth;
    }
  }
}
