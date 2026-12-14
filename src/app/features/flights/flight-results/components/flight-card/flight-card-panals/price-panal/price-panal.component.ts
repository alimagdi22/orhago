import { Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { AIR_ITINERARIES_DEFAULT, FlightResultService, IAirItinerary } from 'rp-travel-ui';
import { IMainButton } from '../../../../../../../shared/models/flights/mainButton.model';
import { SharedService } from '../../../../../../../shared/shared.service';
import { Subscription } from 'rxjs';

/** the part of a fare the card shows */
export type CardFare = Pick<IAirItinerary['itinTotalFare'], 'amount' | 'currencyCode'>;

@Component({
  standalone: false,
  selector: 'app-price-panal',
  templateUrl: './price-panal.component.html',
  styleUrl: './price-panal.component.scss',
})
export class PricePanalComponent implements OnInit, OnDestroy {
  @Input() airItinerary: IAirItinerary = AIR_ITINERARIES_DEFAULT;
  @Input({ required: true }) isRefundable = false;
  @Input() selectable = true;
  @Input() fare: CardFare | null = null;
  sharedService = inject(SharedService);
  subscription = new Subscription();

  flightResultService = inject(FlightResultService);

  isSelectedButtonLoading = false;

  selectButton: IMainButton = {
    height: '36px',
    width: '100%',
    borderRadius: '12px',
  };

  get shownFare(): CardFare {
    return this.fare || this.airItinerary.itinTotalFare;
  }

  ngOnInit(): void {
    this.subscription.add(
      this.flightResultService.brandedFareNotifier.asObservable().subscribe({
        next: () => {
          if (this.sharedService.isFlightDetailsShowed || !this.isSelectedButtonLoading) {
            return;
          }
          this.isSelectedButtonLoading = false;
          this.afterBrandedFares();
        },
        error: () => {
          if (!this.isSelectedButtonLoading) {
            return;
          }
          this.isSelectedButtonLoading = false;
          this.goToCheckout();
        },
      }),
    );
  }

  onClickSelect(e?: Event) {
    e?.stopPropagation();
    this.isSelectedButtonLoading = true;

    this.flightResultService.getBrandedFares(
      this.flightResultService.searchID,
      this.airItinerary.sequenceNum,
      this.airItinerary.pKey ?? '',
      this.airItinerary.pcc?.toString() ?? '0',
    );
  }

  private afterBrandedFares(): void {
    const brands = this.flightResultService.currentSelectedBrands || [];
    if (brands.length > 1) {
      this.openFareSelection();
      return;
    }
    this.goToCheckout();
  }

  private openFareSelection(): void {
    this.sharedService.openFareSelection(this.airItinerary);
  }

  private goToCheckout(): void {
    this.sharedService.onSelectFlight(
      this.airItinerary.sequenceNum,
      this.airItinerary.pcc,
      this.airItinerary.pKey,
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
