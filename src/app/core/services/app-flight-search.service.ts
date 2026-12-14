import { Injectable } from '@angular/core';
import { FlightSearchService } from 'rp-travel-ui';

/**
 * Infants travel on an adult's lap, so they don't take one of the 9 seats.
 * The library counts them, and its onSubmit() then refuses the search without any message.
 */
@Injectable()
export class AppFlightSearchService extends FlightSearchService {
  override changeinfantPassenger(num: number) {
    const passengers = this.searchFlight?.get('passengers');
    const adults = Number(passengers?.get('adults')?.value) || 0;
    const children = Number(passengers?.get('child')?.value) || 0;

    if (num <= adults && adults + children <= 9) {
      passengers?.get('infant')?.setValue(num);
      this.passengerAlert.enMsg = '';
      this.passengerAlert.arMsg = '';
      return this.passengerAlert;
    }
    return super.changeinfantPassenger(num);
  }
}
