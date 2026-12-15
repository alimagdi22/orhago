import { Component, inject } from '@angular/core';
import { SharedService } from '../../../shared.service';

/**
 * Shows the desktop or the mobile flight details, by screen width.
 * It is opened as a dialog: the class keeps the layout Material gives to a dialog's own component.
 */
@Component({
  standalone: false,
  selector: 'app-flight-details-switch',
  template: `
    @if (sharedService.screenWidth < 1200) {
      <app-flight-details-mobile class="mat-mdc-dialog-component-host" />
    } @else {
      <app-flight-details class="mat-mdc-dialog-component-host" />
    }
  `,
  styles: ':host { display: contents; }',
})
export class FlightDetailsSwitchComponent {
  sharedService = inject(SharedService);
}
