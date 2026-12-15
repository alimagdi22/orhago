import { inject, Input, Directive } from '@angular/core';
import { FlightCheckoutService, IAirItinerary } from 'rp-travel-ui';
import { SharedService } from '../../../../../shared/shared.service';

@Directive()
export abstract class FlightInfoBase {
  /** what the details popup shows: the selected flight with the chosen brand applied */
  @Input() itinerary?: IAirItinerary;
  flightCheckoutService = inject(FlightCheckoutService);
  sharedService = inject(SharedService);

  get isRoundTrip(): boolean {
    const flightType = String(this.flightCheckoutService.selectedFlight?.searchCriteria?.flightType || '')
      .toLowerCase()
      .replace(/[\s_-]/g, '');
    return flightType === 'roundtrip';
  }

  showFlightDetails(airItinerary: IAirItinerary | null, e: Event, index: number) {
    e.stopPropagation();
    this.sharedService.selectedItinerary = index;
    this.sharedService.showFlightDetails(airItinerary);
  }
}
