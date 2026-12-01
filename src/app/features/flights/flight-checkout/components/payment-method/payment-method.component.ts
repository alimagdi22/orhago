import { ChangeDetectorRef, Component, DoCheck, inject, OnInit, OnDestroy, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedService } from '../../../../../shared/shared.service';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { FlightCheckoutApiService, FlightCheckoutService, flightOfflineService, FlightResultService, HomePageService, IAirItinerary, mergedGates } from 'rp-travel-ui';

declare var PaymentSession: any;

@Component({
  standalone: false,
  selector: 'app-payment-method',
  templateUrl: './payment-method.component.html',
  styleUrl: './payment-method.component.scss',
})
export class PaymentMethodComponent implements OnInit, DoCheck, OnDestroy {
  public sharedService = inject(SharedService);
  private translateService = inject(TranslateService);
  private route = inject(ActivatedRoute);
  public flightCheckoutService = inject(FlightCheckoutService);
  public flightResultService = inject(FlightResultService);
  private flightCheckoutApiService = inject(FlightCheckoutApiService);
  private cdRef = inject(ChangeDetectorRef);
  private router = inject(Router);
  public homePageService = inject(HomePageService);

  @Input() brandedFareId: number = 0;

  selectedTicket?: string;
  selectedFlight: any = null;
  currentLang = this.translateService.currentLang;
  paymentData$!: Observable<any>;
  selectedOption: number | null = null;
  selectedGatway!: mergedGates;
  checked = false;
  methodInvalid = false;
  termsInvalid = false;

  mpgsSessionId = '';
  showMPGSPayment = false;
  mpgsSessionInitialized = false;
  mpgsLoading = false;

  amount: number | undefined;
  currency: string | undefined;

  mpgsAlreadyInitialized = false;

  searchParams: any = {};

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.searchParams = {
        searchId: params['sid']?.split('_')[0],
        sequenceNum: params['sequenceNum'],
        providerKey: params['providerKey'] || params['pkey'],
        pcc: params['sid']?.split('_')[1],
      };

      if (this.flightCheckoutService.selectedFlight) {
        this.selectedFlight = this.flightCheckoutService.selectedFlight;
        const userCurrency = this.selectedFlight.searchCriteria?.currency || this.homePageService.selectedCurrency?.Currency_Code || 'KWD';
        const paymentLocation = this.homePageService.pointOfSale?.country || 'KW';
        this.loadPaymentData(
          userCurrency,
          paymentLocation,
          this.selectedFlight.airItineraryDTO,
        );
      }
    });
  }

  loadPaymentData(userCurrency: string, paymentLocation: string, body: IAirItinerary): void {
    this.paymentData$ = this.flightCheckoutApiService.addPaymentGateways(userCurrency, paymentLocation, body);
    this.paymentData$.subscribe({
      next: (gateways: mergedGates[]) => {
        if (gateways && gateways.length > 0 && !this.selectedGatway) {
          const defaultIndex = gateways.findIndex((g) => g.PaymentMethod?.toLowerCase() === 'PaytabsCC'.toLowerCase());
          if (defaultIndex !== -1) {
            this.selectOption(defaultIndex, gateways[defaultIndex]);
          } else {
            this.selectOption(0, gateways[0]);
          }
        }
      },
      error: (err) => {
        console.error('Error fetching payment gateways:', err);
      }
    });
  }

  loadHostedSessionScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[src*="session.js"]');
      if (existing) existing.remove();

      (window as any).PaymentSession = null;

      const script = document.createElement('script');
      script.src = 'https://test-gateway.mastercard.com/form/version/59/merchant/TestCAEMER79/session.js';

      script.onload = () => resolve();
      script.onerror = () => reject(new Error('MPGS script failed to load'));

      document.body.appendChild(script);
    });
  }

  get totalFlightAmount(): number {
    const brandedBrand = this.flightResultService.currentSelectedBrands?.[this.sharedService.selectedBrandedIndex];
    if (this.sharedService.selectedBrandedIndex !== -1 && brandedBrand?.itinTotalFare?.amount) {
      return brandedBrand.itinTotalFare.amount;
    }
    const amount =
      this.selectedFlight?.airItineraryDTO?.itinTotalFare?.amount ||
      this.flightCheckoutService.selectedFlight?.airItineraryDTO?.itinTotalFare?.amount ||
      0;
    const bakedInFee = Math.min(this.flightCheckoutService.serviceFees || 0, this.offlineServiceAmount);
    return Math.max(amount - bakedInFee, 0);
  }

  get gatewayAmount(): number {
    return this.sharedService.selectedGateway?.Amount || 0;
  }

  get gatewayCurrency(): string {
    return this.sharedService.selectedGateway?.Currency || this.totalCurrencyCode;
  }

  /** Offline services the traveller added — listed one per line like the trip summary breakdown */
  get addedOfflineServices(): flightOfflineService[] {
    const selected: string[] = this.flightCheckoutService.selectedOfflineServices || [];
    return (this.flightCheckoutService.organizedOfllineServices || []).filter(
      (service: flightOfflineService) =>
        !!service?.serviceCode && (!!service.added || selected.includes(service.serviceCode)),
    );
  }

  get offlineServiceAmount(): number {
    return this.addedOfflineServices.reduce((sum, service) => sum + (Number(service.servicePrice) || 0), 0);
  }

  serviceName(service: flightOfflineService): string {
    const isAr = (this.translateService.currentLang || '').startsWith('ar');
    return (isAr ? service.serviceNameAr || service.serviceName : service.serviceName) || '';
  }

  trackService = (_: number, service: flightOfflineService) => service.serviceCode;

  serviceCurrency(service: flightOfflineService): string {
    return service.currency || this.totalCurrencyCode;
  }

  get totalPaymentAmount(): number {
    return (
      this.toSelectedCurrency(this.totalFlightAmount, this.totalCurrencyCode) +
      this.toSelectedCurrency(this.gatewayAmount, this.gatewayCurrency) +
      this.addedOfflineServices.reduce(
        (sum, service) =>
          sum + this.toSelectedCurrency(Number(service.servicePrice) || 0, this.serviceCurrency(service)),
        0,
      )
    );
  }

  private toSelectedCurrency(amount: number, source: string): number {
    const selected = this.homePageService.selectedCurrency;
    if (!amount || !source || !selected?.Currency_Code || source === selected.Currency_Code) {
      return amount || 0;
    }

    const sourceRate = this.currencyRate(source);
    const targetRate = Number(selected.rate);
    if (!sourceRate || !targetRate) return amount;

    const converted = (amount / sourceRate) * targetRate;
    const factor = targetRate === 1 ? 1000 : 100;
    return parseFloat((Math.round(converted * factor) / factor).toFixed(targetRate === 1 ? 3 : 2));
  }

  private currencyRate(code: string): number {
    const rate = Number(this.homePageService.allCurrency?.find((currency) => currency.Currency_Code === code)?.rate);
    if (rate > 0) return rate;
    if (code === this.homePageService.selectedCurrency?.Currency_Code) {
      const selectedRate = Number(this.homePageService.selectedCurrency.rate);
      if (selectedRate > 0) return selectedRate;
    }
    return 0;
  }

  get totalCurrencyCode(): string {
    const brand = this.flightResultService.currentSelectedBrands?.[this.sharedService.selectedBrandedIndex];
    return (
      brand?.itinTotalFare?.currencyCode ||
      this.selectedFlight?.airItineraryDTO?.itinTotalFare?.currencyCode ||
      this.flightCheckoutService.selectedFlight?.airItineraryDTO?.itinTotalFare?.currencyCode ||
      ''
    );
  }

  selectOption(index: number, gateway: any): void {
    this.methodInvalid = false;
    this.selectedGatway = gateway;
    this.selectedOption = index;
    this.sharedService.selectedGateway = gateway;
    if (gateway.GatewayType === 'MPGS') {
      this.amount = this.totalFlightAmount;
      this.currency = this.totalCurrencyCode;

      this.showMPGSPayment = true;

      if (this.mpgsAlreadyInitialized) {
        this.mpgsSessionInitialized = true;
        this.cdRef.detectChanges();
        return;
      }

      const gatewayAmount = this.sharedService.selectedGateway?.Amount ?? 0;

      this.loadHostedSessionScript()
        .then(() => {
          if (this.amount !== undefined) {
            this.flightCheckoutApiService
              .createMPGSSession(gateway.GatewayType, this.amount + gatewayAmount, this.currency)
              .subscribe({
                next: (sessionId: string) => {
                  this.mpgsSessionId = sessionId;
                  this.mpgsAlreadyInitialized = true;
                  this.showMPGSPayment = true;
                  this.cdRef.detectChanges();

                  setTimeout(() => {
                    this.mpgsLoading = true;
                    this.mpgsSessionInitialized = false;
                    this.initializePaymentSession();
                  }, 0);
                },
                error: (err) => {
                  console.error('Failed to create MPGS session', err);
                  this.showMPGSPayment = false;
                },
              });
          }
        })
        .catch((error) => {
          console.error('Failed to load MPGS script:', error);
        });
    } else {
      this.showMPGSPayment = false;
    }
  }

  initializePaymentSession(): void {
    if (typeof PaymentSession === 'undefined' || !PaymentSession) return;
    PaymentSession.configure({
      session: this.mpgsSessionId.replaceAll('"', ''),
      fields: {
        card: {
          number: '#card-number',
          securityCode: '#security-code',
          expiryMonth: '#expiry-month',
          expiryYear: '#expiry-year',
          nameOnCard: '#cardholder-name',
        },
      },
      frameEmbeddingMitigation: ['javascript'],
      callbacks: {
        initialized: () => {
          this.mpgsLoading = false;
          this.mpgsSessionInitialized = true;
          this.cdRef.detectChanges();
        },
        formSessionUpdate: (response: any) => {
          if (response.status !== 'ok') {
            console.error('Form session update failed', response);
          }
        },
      },
    });
  }

  ngDoCheck(): void {
    if (this.flightCheckoutService.paymentError || this.sharedService.isPaymentModalShowed) {
      this.flightCheckoutService.saveBookingLoadeer = false;
    }
  }

  onTermsChange(checked: boolean): void {
    if (checked) {
      this.termsInvalid = false;
    }
  }

  onPay(): void {
    if (this.flightCheckoutService.saveBookingLoadeer) return;

    this.methodInvalid = !this.selectedGatway;
    this.termsInvalid = !this.checked;
    if (this.methodInvalid || this.termsInvalid) return;

    this.submit(this.selectedGatway);
  }

  submit(selectedMethod: mergedGates) {
    if (this.selectedGatway?.GatewayType === 'MPGS' && typeof PaymentSession !== 'undefined') {
      PaymentSession.updateSessionFromForm('card');
    }

    const currentCurrency = this.selectedFlight?.searchCriteria?.currency || 'KWD';
    const pcc = this.flightCheckoutService.pcc || this.searchParams.pcc || '0';

    try {
      this.flightCheckoutService.newPaymentSaveBooking(
        currentCurrency,
        'notPremium',
        pcc,
        +this.brandedFareId || 0,
        selectedMethod,
        this.mpgsSessionId ? this.mpgsSessionId.replaceAll('"', '') : '',
      );
    } catch (error) {
      console.error('Payment failed before the request started:', error);
      this.flightCheckoutService.saveBookingLoadeer = false;
      this.flightCheckoutService.paymentError = true;
      this.sharedService.isPaymentModalShowed = true;
    }
  }

  redirectToHome() {
    this.flightCheckoutService.paymentError = false;
    this.router.navigate(['/']);
  }

  ngOnDestroy() {
    this.sharedService.selectedGateway = null as any;
    this.mpgsAlreadyInitialized = false;
    this.mpgsSessionInitialized = false;

    const existingIframe = document.querySelector('iframe[src*="mastercard"]');
    if (existingIframe) existingIframe.remove();

    const script = document.querySelector('script[src*="session.js"]');
    if (script) script.remove();

    (window as any).PaymentSession = null;
  }
}
