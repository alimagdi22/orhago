import { Component, inject } from '@angular/core';
import { SharedService } from '../../shared.service';

/**
 * Shows the desktop or the mobile navbar, by screen width.
 * It is a component of its own (not an @if in the app template) so the navbar is still checked after the
 * page below it has started, as it was before the split: pages change what the navbar shows while they start.
 */
@Component({
  standalone: false,
  selector: 'app-navbar-switch',
  template: `
    @if (sharedService.screenWidth < 1200) {
      <app-navbar-mobile />
    } @else {
      <app-navbar />
    }
  `,
  styles: ':host { display: contents; }',
})
export class NavbarSwitchComponent {
  sharedService = inject(SharedService);
}
