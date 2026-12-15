import { Component, inject } from '@angular/core';
import { SharedService } from '../../shared/shared.service';

/** Shows the desktop or the mobile home, by screen width. */
@Component({
  standalone: false,
  selector: 'app-home-switch',
  template: `
    @if (sharedService.screenWidth < 1200) {
      <app-mobile-home />
    } @else {
      <app-home />
    }
  `,
  styles: ':host { display: contents; }',
})
export class HomeSwitchComponent {
  sharedService = inject(SharedService);
}
