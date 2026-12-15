import { Input, Directive } from '@angular/core';
import { ICardModel } from 'rp-travel-ui';

@Directive()
export abstract class HotelCardBase {
  @Input() trip: ICardModel = {
    airline: '',
    bookingRef: '',
    dates: '',
    flightType: '',
    itineraryNumber: '',
    route: '',
    ticketNumber: [],
    cityImage: '',
  };
}
