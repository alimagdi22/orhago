import { inject, Input, Directive } from '@angular/core';
import { FlightResultService, FlightSearchService, IAirItinerary } from 'rp-travel-ui';
import { SharedService } from '../../../../../shared/shared.service';
import { TranslateService } from '@ngx-translate/core';

@Directive()
export abstract class FlightCardBase {
  @Input() airItineraries: IAirItinerary[] = [];

  /** false on checkout: the flight is already chosen, so there is no Select button or price comparison */
  @Input() selectable = true;

  sharedService = inject(SharedService);
  translate = inject(TranslateService);
  flightSearchService = inject(FlightSearchService);
  flightResultService = inject(FlightResultService);

  showMoreFlights = false;

  showFlightDetails(airItinerary: IAirItinerary, e: Event) {
    e.stopPropagation();
    this.sharedService.showFlightDetails(airItinerary);
  }

  isMobile(): boolean {
    return this.sharedService.screenWidth <= 1000;
  }

  // mobile: tapping anywhere on the card opens the details (buttons and links keep their own action)
  onCardClick(airItinerary: IAirItinerary, e: Event) {
    if (!this.isMobile() || this.flightResultService.isBrandedFaresLoading) {
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, .footer-link')) {
      return;
    }
    this.showFlightDetails(airItinerary, e);
  }

  isCheapest(itinerary: IAirItinerary): boolean {
    const amount = Number(itinerary?.itinTotalFare?.amount);
    if (!Number.isFinite(amount)) {
      return false;
    }

    let min = Infinity;
    for (const group of this.flightResultService.orgnizedResponce || []) {
      const value = Number(group?.[0]?.itinTotalFare?.amount);
      if (Number.isFinite(value) && value < min) {
        min = value;
      }
    }
    return amount === min;
  }
}
