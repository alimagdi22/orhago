import { Component, inject, Input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { FLIGHT_DTO_DEFAULT, IFlightDTO } from 'rp-travel-ui';

@Component({
  standalone: false,
  selector: 'app-destination-info',
  templateUrl: './destination-info.component.html',
  styleUrl: './destination-info.component.scss',
})
export class DestinationInfoComponent {
  @Input() dest = 'dept';
  @Input() flightDTO: IFlightDTO = FLIGHT_DTO_DEFAULT;

  /** departure of the leg's first segment; used to flag arrivals on a later day (+1, +2) */
  @Input() departDate?: string | Date | null;

  translate = inject(TranslateService);

  get dayOffset(): number {
    if (this.dest !== 'land' || !this.departDate || !this.flightDTO?.arrivalDate) return 0;
    const start = this.calendarDay(this.departDate);
    const end = this.calendarDay(this.flightDTO.arrivalDate);
    if (start === null || end === null) return 0;
    return Math.max(0, Math.round((end - start) / 86400000));
  }

  // compare calendar days only (local date of the airport time as sent by the API)
  private calendarDay(value: string | Date): number | null {
    const d = new Date(value);
    if (isNaN(d.getTime())) return null;
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  }

  get date() {
    if (this.dest === 'dept') {
      return this.flightDTO.departureDate;
    }
    return this.flightDTO.arrivalDate;
  }

  get airportName() {
    return this.airportCode || this.cityName;
  }

  get airportCode(): string {
    return this.airport?.airportCode || '';
  }

  get cityName(): string {
    return this.airport?.cityName || this.airport?.airportName || '';
  }

  private get airport() {
    return this.dest === 'dept'
      ? this.flightDTO.departureTerminalAirport
      : this.flightDTO.arrivalTerminalAirport;
  }
}
