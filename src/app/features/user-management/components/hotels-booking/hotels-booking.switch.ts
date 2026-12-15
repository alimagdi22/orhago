import { Component, inject } from '@angular/core';
import { SharedService } from '../../../../shared/shared.service';

/** Shows the desktop or the mobile hotels booking, by screen width. */
@Component({
  standalone: false,
  selector: 'app-hotels-booking-switch',
  template: `
    @if (sharedService.screenWidth < 769) {
      <app-mobile-hotels-booking />
    } @else {
      <app-hotels-booking />
    }
  `,
  styles: ':host { display: contents; }',
})
export class HotelsBookingSwitchComponent {
  sharedService = inject(SharedService);
}
