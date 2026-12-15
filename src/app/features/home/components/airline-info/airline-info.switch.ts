import { Component, inject } from '@angular/core';
import { SharedService } from '../../../../shared/shared.service';

/** Shows the desktop or the mobile airline info, by screen width. */
@Component({
  standalone: false,
  selector: 'app-airline-info-switch',
  template: `
    @if (sharedService.screenWidth < 1101) {
      <app-mobile-airline-info />
    } @else {
      <app-airline-info />
    }
  `,
  styles: ':host { display: contents; }',
})
export class AirlineInfoSwitchComponent {
  sharedService = inject(SharedService);
}
