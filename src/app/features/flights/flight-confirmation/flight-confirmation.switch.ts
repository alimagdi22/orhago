import { Component, inject } from '@angular/core';
import { SharedService } from '../../../shared/shared.service';

/** Shows the desktop or the mobile flight confirmation, by screen width. */
@Component({
  standalone: false,
  selector: 'app-flight-confirmation-switch',
  template: `
    @if (sharedService.screenWidth < 901) {
      <app-mobile-flight-confirmation />
    } @else {
      <app-flight-confirmation />
    }
  `,
  styles: ':host { display: contents; }',
})
export class FlightConfirmationSwitchComponent {
  sharedService = inject(SharedService);
}
