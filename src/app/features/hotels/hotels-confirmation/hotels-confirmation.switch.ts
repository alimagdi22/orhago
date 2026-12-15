import { Component, inject } from '@angular/core';
import { SharedService } from '../../../shared/shared.service';

/** Shows the desktop or the mobile hotels confirmation, by screen width. */
@Component({
  standalone: false,
  selector: 'app-hotels-confirmation-switch',
  template: `
    @if (sharedService.screenWidth < 901) {
      <app-mobile-hotels-confirmation />
    } @else {
      <app-hotels-confirmation />
    }
  `,
  styles: ':host { display: contents; }',
})
export class HotelsConfirmationSwitchComponent {
  sharedService = inject(SharedService);
}
