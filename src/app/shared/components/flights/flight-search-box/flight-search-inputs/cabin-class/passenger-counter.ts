import { inject } from '@angular/core';
import { FlightSearchService } from 'rp-travel-ui';

/** adults and children each take a seat; infants sit on an adult's lap */
const MAX_SEATED = 9;
const MAX_INFANTS = 4;

type PassengerType = 'adults' | 'child' | 'infant';

/** Traveller counts and limits, shared by the desktop menu and the mobile dialog. */
export abstract class PassengerCounter {
  flightSearchService = inject(FlightSearchService);

  /** translation key saying why the last change was refused, '' when it was accepted */
  limitMessage = '';

  changeAdultValue(action: string) {
    const adults = this.count('adults');
    this.limitMessage = '';

    if (action === 'increase') {
      if (this.seated >= MAX_SEATED) {
        this.limitMessage = 'home.search.limits.seats';
        return;
      }
      this.setCount('adults', adults + 1);
      return;
    }

    if (adults <= 1) {
      this.limitMessage = 'home.search.limits.oneAdult';
      return;
    }
    this.setCount('adults', adults - 1);
    if (this.count('infant') > adults - 1) {
      this.setCount('infant', adults - 1);
      this.limitMessage = 'home.search.limits.infantPerAdult';
    }
  }

  changeChildValue(action: string) {
    this.limitMessage = '';
    if (action === 'increase' && this.seated >= MAX_SEATED) {
      this.limitMessage = 'home.search.limits.seats';
      return;
    }
    this.setCount('child', Math.max(0, this.count('child') + (action === 'increase' ? 1 : -1)));
  }

  changeInfantValue(action: string) {
    const infants = this.count('infant');
    this.limitMessage = '';
    if (action === 'increase') {
      if (infants >= MAX_INFANTS) {
        this.limitMessage = 'home.search.limits.infants';
        return;
      }
      if (infants >= this.count('adults')) {
        this.limitMessage = 'home.search.limits.infantPerAdult';
        return;
      }
    }
    this.setCount('infant', Math.max(0, infants + (action === 'increase' ? 1 : -1)));
  }

  get totalPassengers(): number {
    return this.seated + this.count('infant');
  }

  private get seated(): number {
    return this.count('adults') + this.count('child');
  }

  private count(type: PassengerType): number {
    return Number(this.flightSearchService.searchFlight?.get(`passengers.${type}`)?.value) || 0;
  }

  private setCount(type: PassengerType, value: number): void {
    this.flightSearchService.searchFlight?.get(`passengers.${type}`)?.setValue(value);
  }
}
