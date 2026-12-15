import { HostListener, inject, Injector, OnInit, PLATFORM_ID, Directive } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService, currencyModel, FlightResultService, FlightSearchService, HomePageService, TripsService, UserProfileService } from 'rp-travel-ui';
import { HotelSearchService } from 'rp-hotels-ui';
import { Subscription } from 'rxjs';
import { SharedService } from '../../shared.service';
import { ThemeService } from '../../theme.service';
import { pathForLang, searchUrlForLang } from '../../../core/i18n-url';

@Directive()
export abstract class NavbarBase implements OnInit {
  router = inject(Router);
  sharedService = inject(SharedService);
  translate = inject(TranslateService);
  homePageService = inject(HomePageService);
  flightResultService = inject(FlightResultService);

  authService = inject(AuthService);
  userProfileService = inject(UserProfileService);
  tripsService = inject(TripsService);
  private injector = inject(Injector);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  theme = inject(ThemeService);

  isAuthenticated = false;

  
  isMenuCollapsed = true;
  isScrolled = false;
  selectedLang = 'EN';
  
  isSidebarOpen = false;
  isRegionalPopupOpen = false;
  currencySearchQuery = '';

  subscription = new Subscription();

  private readonly productNavHiddenOn = [
    'flight-confirmation',
    'hotels-checkout',
    'hotel-checkout',
    'hotels-confirmation',
    'hotel-confirmation',
  ];

  get showProductNav(): boolean {
    return !this.sharedService.isSegmentPresent(this.productNavHiddenOn);
  }

  get isFlightsRoute(): boolean {
    const path = this.router.url.split('?')[0];
    return path === '/' || path === '/flights' || path.startsWith('/flight-results') || path.startsWith('/flight-fares') || path.startsWith('/flight-checkout');
  }

  get isHotelsRoute(): boolean {
    const path = this.router.url.split('?')[0];
    return path === '/hotels' || this.sharedService.isSegmentPresent(['hotels-results', 'hotel-results', 'hotels-rooms', 'hotel-rooms']);
  }

  get filteredCurrencies(): currencyModel[] {
    if (!this.homePageService.allCurrency) return [];
    if (!this.currencySearchQuery.trim()) return this.homePageService.allCurrency;
    const q = this.currencySearchQuery.toLowerCase().trim();
    return this.homePageService.allCurrency.filter((c) =>
      c.Currency_Code?.toLowerCase().includes(q)
    );
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.homePageService.getCurrency('AED');
      this.homePageService.getPointOfSale();

      if (typeof localStorage !== 'undefined' && localStorage.getItem('token')) {
        this.isAuthenticated = true;
        this.userProfileService.getUserProfile();
      }

      this.subscription.add(
        this.authService.notify.subscribe({
          next: (status) => {
            if (typeof localStorage !== 'undefined' && localStorage.getItem('token')) {
              this.userProfileService.getUserProfile();
              this.isAuthenticated = true;
            } else {
              this.isAuthenticated = false;
            }
          },
        }),
      );
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.isBrowser) {
      const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      this.isScrolled = scrollPosition > 0;
    }
  }

  updateCurrency(currency: currencyModel) {
    this.homePageService.selectedCurrency = currency;
    let currency_ = currency.Currency_Code.replaceAll('"', ' ');
    if (this.isBrowser) {
      sessionStorage.setItem('curr', currency_);
    }
  }

  updateLang(lang: 'ar' | 'en') {
    if (this.translate.currentLang === lang || !this.isBrowser) return;

    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem('lang', lang);
    }

    // same page in the other language: /hotels <-> /ar/hotels
    const { pathname, hash } = window.location;
    let { search } = window.location;
    const newId = {
      flight: () => this.injector.get(FlightSearchService).id(),
      hotel: () => this.injector.get(HotelSearchService).id(),
    };
    // on results pages the search itself also runs again in the new language
    const target = searchUrlForLang(pathForLang(pathname, lang), lang, newId);

    // the fares page remembers the results page it came from ("change flight")
    const params = new URLSearchParams(search);
    const returnUrl = params.get('returnUrl');
    const newReturnUrl = returnUrl && searchUrlForLang(returnUrl, lang, newId);
    if (newReturnUrl && newReturnUrl !== returnUrl) {
      params.set('returnUrl', newReturnUrl);
      search = `?${params}`;
    }

    if (target === pathname) {
      window.location.reload();
    } else {
      window.location.assign(target + search + hash);
    }
  }

  onClickSignIn() {
    this.sharedService.isLogInSheetShowed = true;
  }

  onManageBooking() {
    if (this.isAuthenticated) {
      this.router.navigate(['/user-management/user-profile']);
    } else {
      this.onClickSignIn();
    }
  }

  /** signed-in user's name, shown in the mobile side menu */
  get userName(): string {
    const user = this.userProfileService.user;
    return [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  }

  onManageBookingMobile() {
    this.closeSidebar();
    this.onManageBooking();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }

  openRegionalPopup() {
    this.currencySearchQuery = '';
    this.isRegionalPopupOpen = true;
  }

  closeRegionalPopup() {
    this.isRegionalPopupOpen = false;
    this.currencySearchQuery = '';
  }

  selectLang(lang: 'ar' | 'en') {
    if (this.translate.currentLang === lang) return;
    this.closeSidebar();
    this.updateLang(lang);
  }

  openCurrencyPopup() {
    this.openRegionalPopup();
  }

  closeCurrencyPopup() {
    this.closeRegionalPopup();
  }

  selectCurrency(currency: currencyModel) {
    this.updateCurrency(currency);
    this.closeRegionalPopup();
    this.closeSidebar();
  }

  onClickSignInMobile() {
    this.closeSidebar();
    this.onClickSignIn();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
