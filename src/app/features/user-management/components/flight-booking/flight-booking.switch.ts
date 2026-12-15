import { Component, inject } from '@angular/core';
import { SharedService } from '../../../../shared/shared.service';

/** Shows the desktop or the mobile flight booking, by screen width. */
@Component({
  standalone: false,
  selector: 'app-flight-booking-switch',
  template: `
    @if (sharedService.screenWidth < 769) {
      <app-mobile-flight-booking />
    } @else {
      <app-flight-booking />
    }
  `,
  styles: ':host { display: contents; }',
})
export class FlightBookingSwitchComponent {
  sharedService = inject(SharedService);
}
