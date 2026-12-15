import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CabinClassBase } from '../cabin-class.base';
import { MobileViewCabinClassComponent } from '../mobile-view-cabin-class/mobile-view-cabin-class.component';

/** Mobile: the field opens the full-screen travellers picker. */
@Component({
  standalone: false,
  selector: 'app-mobile-cabin-class',
  templateUrl: './mobile-cabin-class.component.html',
  styleUrl: './mobile-cabin-class.component.scss',
})
export class MobileCabinClassComponent extends CabinClassBase {
  private dialog = inject(MatDialog);

  openPicker() {
    this.dialog.open(MobileViewCabinClassComponent, {
      data: {
        dismiss: () => this.dialog.closeAll(),
      },
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      hasBackdrop: true,
    });
  }
}
