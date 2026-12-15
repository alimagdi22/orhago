import { Component, inject } from '@angular/core';
import { SharedService } from '../../../../shared/shared.service';

/** Shows the desktop or the mobile user profile, by screen width. */
@Component({
  standalone: false,
  selector: 'app-user-profile-switch',
  template: `
    @if (sharedService.screenWidth < 769) {
      <app-mobile-user-profile />
    } @else {
      <app-user-profile />
    }
  `,
  styles: ':host { display: contents; }',
})
export class UserProfileSwitchComponent {
  sharedService = inject(SharedService);
}
