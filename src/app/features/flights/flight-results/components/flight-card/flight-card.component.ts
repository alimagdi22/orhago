import { Component, inject, Input } from '@angular/core';
import { FlightResultService, FlightSearchService, IAirItinerary } from 'rp-travel-ui';
import { CardFare } from './flight-card-panals/price-panal/price-panal.component';
import { SharedService } from '../../../../../shared/shared.service';
import { trigger, transition, query, style, stagger, animate } from '@angular/animations';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-flight-card',
  templateUrl: './flight-card.component.html',
  styleUrl: './flight-card.component.scss',
    animations: [
    trigger('flightAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-10px)' }),
          stagger(100, [
            animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query(':leave', [
          animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
        ], { optional: true })
      ])
    ])
  ]
})
export class FlightCardComponent {
  @Input() airItineraries: IAirItinerary[] = [];

  /** false on checkout: the flight is already chosen, so there is no Select button or price comparison */
  @Input() selectable = true;

  /** price to show instead of the itinerary's own, e.g. the chosen fare brand */
  @Input() fare: CardFare | null = null;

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
