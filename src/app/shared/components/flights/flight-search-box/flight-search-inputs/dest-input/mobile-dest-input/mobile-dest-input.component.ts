import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DestInputBase } from '../dest-input.base';
import { MobileViewDestInputComponent } from '../mobile-view-dest-input/mobile-view-dest-input.component';

/** Mobile: the field is read-only and opens the full-screen airport picker. */
@Component({
  standalone: false,
  selector: 'app-mobile-dest-input',
  templateUrl: './mobile-dest-input.component.html',
  styleUrl: './mobile-dest-input.component.scss',
})
export class MobileDestInputComponent extends DestInputBase {
  private dialog = inject(MatDialog);

  onClickDestBox() {
    const { index, destination, flightItem } = this;
    const control = flightItem.get(destination);
    const wasTouched = !!control?.touched;

    this.dialog.open(MobileViewDestInputComponent, {
      data: {
        dismiss: () => this.dialog.closeAll(),
        index,
        destination,
        flightItem,
        onSelected: (isCitySelection: boolean) => {
          this.destinationTypeChange.emit({
            dest: this.destination,
            type: isCitySelection ? 'City' : 'Airport',
          });
        },
      },
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-width-dialog',
      hasBackdrop: true
    }).afterClosed().subscribe(() => {
      const selected = this.flightSearchService.flightsArray
        .at(index)
        .get(destination === 'departing' ? 'isDepartingSelected' : 'isLandingSelected')?.value;

      if (selected || String(control?.value || '').trim()) {
        this.samePlaceError = false;
        return;
      }

      if (!wasTouched) {
        control?.markAsUntouched();
      }
    });
  }
}
