import { inject, Directive } from '@angular/core';
import { MostSearchedFlightsService } from './most-searched-flights.service';

@Directive()
export abstract class FlightDealsBase {
  private mostSearchedFlightsService = inject(MostSearchedFlightsService);

  get flights() {
    return this.mostSearchedFlightsService.featuredFlights;
  }
}
