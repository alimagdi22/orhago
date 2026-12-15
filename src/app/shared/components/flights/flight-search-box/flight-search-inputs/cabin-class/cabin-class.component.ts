import { Component, Input, OnChanges, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { IMainButton } from '../../../../../models/flights/mainButton.model';
import { CabinClassBase } from './cabin-class.base';

/** Desktop: the field opens a dropdown menu. */
@Component({
  standalone: false,
  selector: 'app-cabin-class',
  templateUrl: './cabin-class.component.html',
  styleUrl: './cabin-class.component.scss',
})
export class CabinClassComponent extends CabinClassBase implements OnChanges {
  @ViewChild('cabinClassTrigger') cabinClassTrigger!: MatMenuTrigger;

  @Input() openMenu = 0;

  cabinClassDoneButton: IMainButton = {
    height: '42px',
    width: '100%',
    borderRadius: '6px',
    backgroundColor: '#5029f4',
    color: 'white',
  };

  ngOnChanges(): void {
    if (this.openMenu) {
      this.cabinClassTrigger.openMenu();
    }
  }

  onClickDone() {
    if (this.cabinClassTrigger) {
      this.cabinClassTrigger.closeMenu();
    }
  }
}
