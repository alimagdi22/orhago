import { Component, inject } from '@angular/core';
import { SharedService } from '../../../shared/shared.service';

/** Shows the desktop or the mobile fare selection, by screen width. */
@Component({
  standalone: false,
  selector: 'app-fare-selection-switch',
  template: `
    @if (sharedService.screenWidth < 1200) {
      <app-mobile-fare-selection />
    } @else {
      <app-fare-selection />
    }
  `,
  styles: ':host { display: contents; }',
})
export class FareSelectionSwitchComponent {
  sharedService = inject(SharedService);
}
