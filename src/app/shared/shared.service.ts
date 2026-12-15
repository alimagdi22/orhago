import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AIR_ITINERARIES_DEFAULT, EnvironmentService, FlightResultService, FlightSearchService, IAirItinerary } from 'rp-travel-ui';
import { Subscription, interval, Subject } from 'rxjs';
import { FlightDetailsComponent } from './components/flights/flight-details/flight-details.component';
import { IDestinationCard } from './models/flights/destinationCard.model';
import { ISelectedDest } from './models/flights/selectedDest.model';
import { initialRecommendedAirports } from '../core/constants/recommendedAirports';
import { TranslateService } from '@ngx-translate/core';
import { guessScreenWidth, SERVER_USER_AGENT } from '../core/tokens/server-user-agent.token';
import { FormArray, FormGroup } from '@angular/forms';
import { HotelCheckoutService } from 'rp-hotels-ui';
import { FlightDetailsAppComponent } from './components/flights/flight-details-app/flight-details-app.component';
import { fareFlightFromItinerary, fareFlightStorageKey } from '../features/flights/fare-selection/fare-flight';
import { FlightDetailsSwitchComponent } from './components/flights/flight-details/flight-details.switch';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  flightSearchService = inject(FlightSearchService);
  flightResultService = inject(FlightResultService);
  hotelCheckoutService = inject(HotelCheckoutService);

  selectedDestions: ISelectedDest[] = [];

  isBrandedFaresShowed = false;
  isFlightDetailsShowed = false;
  selectedItinerary = -1;
  selectedBrandedIndex = 0;
  selectedBrandFareId: string | number | null = null;
  wegoBrandSelected = false;
  wegoBrandRequiredError = false;
  selectedFlightItinerary: IAirItinerary = AIR_ITINERARIES_DEFAULT;

  isPaymentModalShowed = false;
  isSessionTimeoutModalShowed = false;
  flightType = 'oneway';
  showPayment = false;
  isIframeLoading = false;
  selectedGateway: any = null;
  userForm: any = { valid: true };

  triggerSubmit() {}

  isAddReturnClicked = false;
  users: any = [];

  isErrorSheetShowed = false;
  errorSheetMessage = '';
  userManagementNotifier = new Subject<any>();
  toggleFlightSearchNotifier = new Subject<void>();
  toggleHotelSearchNotifier = new Subject<void>();
  popularCitySelected = new Subject<string>();
  openHotelCalendarNotifier = new Subject<void>();

  selectPopularCity(cityName: string) {
    this.scrollToTop();
    this.popularCitySelected.next(cityName);
  }

  onToggleFlightSearch() {
    this.toggleFlightSearchNotifier.next();
  }

  onToggleHotelSearch() {
    this.toggleHotelSearchNotifier.next();
  }

  isCitiesLoading = false;
  isHotelPhoneNumberInvalid = false;

  http = inject(HttpClient);
  environment = inject(EnvironmentService);
  router = inject(Router);
  sanitizer = inject(DomSanitizer);
  translate = inject(TranslateService);

  destinationType?: string;
  landCity: string = '';
  phonenumber: string = '';
  calenderClicked: boolean = false;
  headerView: boolean = true;
  roundTripDatepickerMobileView: boolean = false;

  yesOrNoVaild?: boolean;
  packageVaild?: boolean;
  addbuttonVaild?: boolean;
  otpAccess = false;

  sessionExpired: boolean = false;
  sessionTimeLeft: string = '30:00';
  duration: number = 30 * 60;
  minutes: number = 30;
  seconds: number = 0;
  timerSubscription!: Subscription;
  readonly TIMER_STORAGE_KEY = 'countdown_timer';

  checkoutSteps = 0;
  mySafeUrl: null | SafeResourceUrl = null;

  /* User Management */
  isLoginLoading = false;
  loginProfilePending = false;
  isLogInSheetShowed = false;
  isRegisterSheetShowed = false;
  isOTPShowed = false;
  isForgetPasswordSheetShowed = false;
  isResetPasswordSheetShowed = false;

  initialRecommendedAirports = initialRecommendedAirports;

  screenWidth =
    typeof window !== 'undefined'
      ? window.innerWidth
      : guessScreenWidth(inject(SERVER_USER_AGENT, { optional: true }));

  constructor(public dialog: MatDialog) {}

  public showFlightDetails(airItinerary: IAirItinerary | null): void {
    if (airItinerary) {
      this.selectedFlightItinerary = airItinerary;
    }

    if (this.screenWidth >= 1200) {
      this.isFlightDetailsShowed = true;
    } else {
      this.dialog.open(FlightDetailsSwitchComponent, {
        data: {
          dismiss: () => this.dialog.closeAll(),
        },
        width: '100vw',
        height: '100vh',
        maxWidth: '100vw',
        hasBackdrop: true,
      });
    }
  }

  public showFlightDetailsApp(airItinerary: IAirItinerary | null): void {
    if (airItinerary) {
      this.selectedFlightItinerary = airItinerary;
    }

    if (this.screenWidth >= 1200) {
      this.isFlightDetailsShowed = true;
    } else {
      this.dialog.open(FlightDetailsAppComponent, {
        data: {
          dismiss: () => this.dialog.closeAll(),
        },
        width: '100vw',
        height: '100vh',
        maxWidth: '100vw',
        hasBackdrop: true,
      });
    }
  }

  public showBrandedFares(airItinerary: IAirItinerary): void {
    if (airItinerary) {
      this.selectedFlightItinerary = airItinerary;
    }

    if (this.screenWidth >= 1200) {
      this.isFlightDetailsShowed = false;
    } else {
      this.dialog.closeAll();
    }

    // same flow as the card's Select button: several brands -> fares page, otherwise straight to checkout
    if ((this.flightResultService.currentSelectedBrands || []).length > 1) {
      this.openFareSelection(airItinerary);
    } else {
      this.onSelectFlight(airItinerary.sequenceNum, airItinerary.pcc, airItinerary.pKey);
    }
  }

  public openFareSelection(airItinerary: IAirItinerary): void {
    const sid = this.flightResultService.searchID;
    const sequenceNum = airItinerary.sequenceNum;
    const providerKey = airItinerary.pKey ?? '';
    const pcc = airItinerary.pcc?.toString() ?? '0';
    const flight = fareFlightFromItinerary(airItinerary);

    this.selectedFlightItinerary = airItinerary;
    this.isBrandedFaresShowed = false;

    if (flight && typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(fareFlightStorageKey(sid, sequenceNum, providerKey, pcc), JSON.stringify(flight));
    }

    this.router.navigate(['/flight-fares'], {
      queryParams: {
        sid,
        sequenceNum,
        providerKey,
        pcc,
        returnUrl: this.router.url,
      },
    });
  }

  public hideBrandedFares() {
    if (!this.flightResultService.isBrandedFaresLoading) {
      this.isBrandedFaresShowed = false;
    }
  }

  public showErrorSheet(msg: string) {
    this.isErrorSheetShowed = true;
    this.errorSheetMessage = msg;
  }

  public hideErrorSheet() {
    this.isErrorSheetShowed = false;
    this.errorSheetMessage = '';
  }

  setPaymentLink(url: string) {
    this.mySafeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  getTopDestination() {
    const Api = `${this.environment.searchflow}/api/FlightsTopDistinations/GetAll`;
    return this.http.get<IDestinationCard>(Api);
  }

  startTimer() {
    this.sessionExpired = false;
    this.timerSubscription = interval(1000).subscribe(() => {
      if (this.duration > 0) {
        this.duration--;
        this.updateTime();
        this.saveTimer();
      } else {
        this.timerSubscription.unsubscribe();
        alert('Session Ended!');
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
          localStorage.removeItem(this.TIMER_STORAGE_KEY);
        }
        this.sessionExpired = true;
      }
    });
  }

  updateTime() {
    this.minutes = Math.floor(this.duration / 60);
    this.seconds = this.duration % 60;
    this.sessionTimeLeft = this.minutes + ':' + this.seconds;
  }

  saveTimer() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem(this.TIMER_STORAGE_KEY, this.duration.toString());
    }
  }

  loadTimer() {
    const savedDuration = typeof window !== 'undefined' && typeof localStorage !== 'undefined' ? localStorage.getItem(this.TIMER_STORAGE_KEY) : null;
    if (savedDuration) {
      this.duration = parseInt(savedDuration, 10);
    } else {
      this.duration = 30 * 60;
    }
    this.updateTime();
  }

  isSegmentPresent(segments: string[]): boolean {
    for (let i = 0; i < segments.length; i++) {
      if (this.router.url.includes(segments[i])) {
        return true;
      }
    }
    return false;
  }

  convertTimeToDayAndHour(time: string): string {
    const [hours, minutes] = time.split(':').map(Number);
    return `${hours}h ${minutes}m`;
  }

  private currentQueryParams(): Record<string, any> {
    const fromUrl = this.router.parseUrl(this.router.url).queryParams;
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return { ...route.queryParams, ...fromUrl };
  }

  get isWegoCheckout(): boolean {
    return !!this.currentQueryParams()['wego_click_id'];
  }

  applyBrandFareId(brandFareId: string | number | null | undefined) {
    if (brandFareId === null || brandFareId === undefined || brandFareId === '') return;

    this.selectedBrandFareId = brandFareId;
    const brandIndex = this.flightResultService.currentSelectedBrands.findIndex(
      (brand) => +brand.brandId === +brandFareId,
    );
    if (brandIndex !== -1) {
      this.selectedBrandedIndex = brandIndex;
    }
  }

  selectCheckoutBrand(index: number, brandId: string | number) {
    this.selectedBrandedIndex = index;
    this.selectedBrandFareId = brandId;
  }

  onSelectFlight(sequenceNum: number, pcc: string, pKey?: string, brandFareId?: string) {
    const fareId = brandFareId ?? '-1';

    if (this.isWegoCheckout) {
      this.wegoBrandSelected = true;
      this.wegoBrandRequiredError = false;
      this.applyBrandFareId(fareId);
      this.router.navigate([], {
        queryParams: { brandFareId: fareId },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      });
      return;
    }

    this.router.navigate(['/flight-checkout'], {
      queryParams: {
        sid: this.flightResultService.searchID + '_' + pcc,
        sequenceNum: sequenceNum,
        providerKey: pKey,
        brandFareId: fareId,
      },
    }).then(() => this.scrollToTop());
  }

  blockCheckoutWithoutBrand(): boolean {
    if (
      !this.isWegoCheckout ||
      this.wegoBrandSelected ||
      !this.flightResultService.currentSelectedBrands.length
    ) {
      return false;
    }

    this.wegoBrandRequiredError = true;
    const brands = document.getElementById('checkout-branded-fares');
    if (!brands || typeof window === 'undefined') return false;

    const top = brands.getBoundingClientRect().top + window.scrollY - (this.screenWidth <= 768 ? 20 : 100);
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    return true;
  }

  goToNextCheckoutStep() {
    if (this.checkoutSteps < 1) this.checkoutSteps++;
    this.scrollToTop();
  }

  goToPreviousCheckoutStep() {
    if (this.checkoutSteps > 0) this.checkoutSteps--;
  }

  getPassengerTypeName(passengerType: string) {
    switch (passengerType) {
      case 'CNN':
        return 'Child';
      case 'INF':
        return 'Infant';
    }
    return 'Adult';
  }

  scrollToTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  checkHotelPhoneNumberValidation() {
    let phone: FormGroup = <FormGroup>(this.hotelCheckoutService.HotelForm.get('Travellers') as any)['controls'][0];

    if (phone.get('phonenum')!.invalid && (phone.get('phonenum')!.touched || phone.get('phonenum')!.dirty)) {
      this.isHotelPhoneNumberInvalid = true;
    } else {
      this.isHotelPhoneNumberInvalid = false;
    }
  }

  get lang(): 'ar' | 'en' {
    const current = this.translate.currentLang || this.translate.defaultLang || 'en';
    return (current === 'ar' ? 'ar' : 'en') as 'ar' | 'en';
  }
}
