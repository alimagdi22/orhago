import { Component, inject, OnChanges, SimpleChanges } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DateInputBase } from '../date-input.base';
import { MobileViewDateInputComponent } from '../mobile-view-date-input/mobile-view-date-input.component';

/** Mobile: the field opens the full-screen date picker. */
@Component({
  standalone: false,
  selector: 'app-mobile-flight-date-input',
  templateUrl: './mobile-flight-date-input.component.html',
  styleUrl: './mobile-flight-date-input.component.scss',
})
export class MobileFlightDateInputComponent extends DateInputBase implements OnChanges {
  private dialog = inject(MatDialog);

  ngOnChanges(changes: SimpleChanges): void {
    if (this.openCalendar && !changes['openCalendar']?.firstChange && this.flightType !== 'multi-city') {
      this.openPicker();
    }
  }

  openPicker() {
    this.dialog.open(MobileViewDateInputComponent, {
      data: {
        dismiss: () => this.dialog.closeAll(),
        isReturnDate: this.isReturnDateSelected,
        flightType: this.flightType,
        index: this.index,
      },
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      hasBackdrop: true,
    });
  }
}
