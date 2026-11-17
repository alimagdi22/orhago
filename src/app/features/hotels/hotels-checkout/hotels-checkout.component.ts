import { Subscription } from 'rxjs';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { HomePageService, HotelCheckoutService } from 'rp-hotels-ui';
import { FormArray, FormGroup } from '@angular/forms';
import { SharedService } from '../../../shared/shared.service';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  standalone: false,
  selector: 'app-hotels-checkout',
  templateUrl: './hotels-checkout.component.html',
  styleUrl: './hotels-checkout.component.scss',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('400ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ opacity: 0 }))
      ])
    ]),

    trigger('slideUpDown', [
      transition(':enter', [
        style({ transform: 'translateY(20px)', opacity: 0 }),
        animate('400ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateY(20px)', opacity: 0 }))
      ])
    ])
  ]
})
export class HotelsCheckoutComponent implements OnInit, OnDestroy {
  private hotelCheckoutService = inject(HotelCheckoutService);
  private homeService = inject(HomePageService);
  public sharedService = inject(SharedService);
  private route = inject(ActivatedRoute);
  private translate = inject(TranslateService);
  private subscriptions = new Subscription();

  public firstLoad = true;
  public nights = 0;

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    this.hotelCheckoutService.searchId = this.route.snapshot.params['sId'];
    this.hotelCheckoutService.providerId = this.route.snapshot.params['pId'];
    this.hotelCheckoutService.hotelCode = this.route.snapshot.params['hotelId'];
    this.hotelCheckoutService.packageKey = this.route.snapshot.params['package'];
    this.nights = +this.route.snapshot.params['nights'];
    let cityId = this.route.snapshot.params['cityId'];

    this.hotelCheckoutService.initalCkeckoutForm(Number(cityId));
    this.hotelCheckoutService.loadDataCard(this.hotelCheckoutService.providerId, this.hotelCheckoutService.searchId, this.hotelCheckoutService.hotelCode, this.hotelCheckoutService.packageKey);

    this.subscriptions.add(
      this.hotelCheckoutService.paymentLink.subscribe((data: any)=>{
        this.sharedService.scrollToTop();
        this.sharedService.setPaymentLink(data.Link);
        this.sharedService.isIframeLoading = true;
      })
    )

    this.subscriptions.add(
      this.hotelCheckoutService.paymentLinkFailure.subscribe((err:any)=>{
        // if(err){
        //   this.errorHandle=true;
        // }
      })
    )
  }

  onSubmitHotelForm() {
    if (this.hotelCheckoutService.HotelForm.invalid) {
      for (var i = 0; i < (<FormArray>this.hotelCheckoutService.HotelForm.get('Travellers'))['controls'].length; i++) {
        if ((<FormArray>this.hotelCheckoutService.HotelForm.get('Travellers')).at(i)?.invalid) {
          if (typeof document !== 'undefined') {
            const element = document.getElementById(i.toString());

            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              element.click();
            }
          }

          // (<FormArray>this.hotelCheckoutService.HotelForm.get('Travellers')).at(i).markAllAsTouched();
          let phone: FormGroup = <FormGroup>(<FormArray>this.hotelCheckoutService.HotelForm.get('Travellers'))['controls'][0];

          this.sharedService.checkHotelPhoneNumberValidation();
          this.hotelCheckoutService.HotelForm.markAllAsTouched();
          break;
        }
      }
    } else {
      this.firstLoad = false;
      this.hotelCheckoutService.prepareData(
        this.hotelCheckoutService.RequiredHotel,
        this.homeService.selectedCurrency.Currency_Code
      )
      this.hotelCheckoutService.onSubmit('EG');
    }
  }

  get isLoading() {
    return this.hotelCheckoutService.loader;
  }

  get isIframeLoading() {
    return this.sharedService.isIframeLoading;
  }

  get showPayment() {
    return this.sharedService.showPayment;
  }

  get mySafeUrl() {
    return this.sharedService.mySafeUrl;
  }

  get hotel() {
    return this.hotelCheckoutService?.RequiredHotel;
  }

  get hotelName(): string {
    return this.hotel?.hotelName || '';
  }

  get room() {
    return this.hotel?.Package?.Rooms?.[0] || this.hotelCheckoutService?.HotelResult?.[0];
  }

  get roomType(): string {
    const value = String(this.room?.RoomType || '');
    return value === value.toUpperCase()
      ? value.toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase())
      : value;
  }

  get roomMeal(): string {
    const meal = String(this.room?.RoomMeal || '').replace(/_/g, ' ').trim();
    if (!meal) return '';
    const lower = meal.toLowerCase();
    if (lower.includes('breakfast')) return this.translate.instant('hotelFlow.breakfastIncluded');
    if (lower.includes('half')) return this.translate.instant('hotelFlow.halfBoard');
    if (lower.includes('room')) return this.translate.instant('hotelFlow.roomOnly');
    return meal;
  }

  get sellCurrency(): string {
    console.log(this.hotel?.sellCurrency , this.room?.Curency,'this.hotel?.sellCurrency || this.room?.Curency');
    
    return this.hotel?.sellCurrency || this.room?.Curency || 'AED';
  }

  get totalPrice(): number {
    return Number(this.hotel?.TotalSellPrice ?? this.hotel?.Package?.TotalSellPrice ?? this.room?.TotalSellPrice) || 0;
  }

  get perNight(): number {
    const rate = Number(this.room?.RatePerNight);
    console.log(rate,'rate');
    
    if (rate > 0) return rate;
    return this.nights > 1 ? this.totalPrice / this.nights : this.totalPrice;
  }

  get stayMeta(): string {
    const form = this.hotel?.HotelFormDto as any;
    const city = this.titleCase(this.hotel?.City || form?.Location?.City || form?.location?.City || '');
    const guest = form?.GuestInfo?.[0] || form?.guestInfo?.[0];
    const adults = Number(guest?.Adult ?? guest?.adult ?? this.room?.Adult) || 0;
    const children = Number(guest?.Child ?? guest?.child ?? this.room?.Child) || 0;
    const guests = adults + children;
    const t = (key: string) => this.translate.instant(`hotelFlow.${key}`);
    const parts = [
      city,
      this.nights ? `${this.nights} ${t(this.nights === 1 ? 'night' : 'nights')}` : '',
      guests ? `${guests} ${t(guests === 1 ? 'guest' : 'guests')}` : '',
    ].filter(Boolean);
    return parts.join(' · ');
  }

  private titleCase(value: string): string {
    return String(value || '').toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase());
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    this.sharedService.showPayment = false;
    // this.hotelCheckoutService.destroyer();
    this.subscriptions.unsubscribe();
  }
}
