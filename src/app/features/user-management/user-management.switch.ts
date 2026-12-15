import { Component, inject } from '@angular/core';
import { SharedService } from '../../shared/shared.service';

/** Shows the desktop or the mobile user management, by screen width. */
@Component({
  standalone: false,
  selector: 'app-user-management-switch',
  template: `
    @if (sharedService.screenWidth < 769) {
      <app-mobile-user-management />
    } @else {
      <app-user-management />
    }
  `,
  styles: ':host { display: contents; }',
})
export class UserManagementSwitchComponent {
  sharedService = inject(SharedService);
}
