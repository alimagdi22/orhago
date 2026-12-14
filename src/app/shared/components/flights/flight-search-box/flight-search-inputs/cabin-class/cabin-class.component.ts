import { Component, inject, Input, OnInit, ViewChild } from '@angular/core';
import { SharedService } from '../../../../../shared.service';
import { PassengerCounter } from './passenger-counter';
import { IMainButton } from '../../../../../models/flights/mainButton.model';
import { MatMenuTrigger } from '@angular/material/menu';
import { MobileViewCabinClassComponent } from './mobile-view-cabin-class/mobile-view-cabin-class.component';
import { MatDialog } from '@angular/material/dialog';
import { classTypes } from '../../../../../../core/constants/classTypes';

@Component({
  standalone: false,
  selector: 'app-cabin-class',
  templateUrl: './cabin-class.component.html',
  styleUrl: './cabin-class.component.scss',
})
export class CabinClassComponent extends PassengerCounter implements OnInit {
  @ViewChild('cabinClassTrigger') cabinClassTrigger!: MatMenuTrigger;

  @Input() openMenu = 0;

  sharedService = inject(SharedService);

  cabinClassDoneButton: IMainButton = {
    height: '42px',
    width: '100%',
    borderRadius: '6px',
    backgroundColor: '#5029f4',
    color: 'white',
  };

  classTypes = classTypes;

  constructor(private dialog: MatDialog) {
    super();
  }

  ngOnChanges(): void {
    if (this.openMenu) {
      this.cabinClassTrigger.openMenu();
    }
  }

  ngOnInit(): void {
    this.classTypes.forEach((classType) => {
      if (classType.value === this.flightSearchService.searchFlight.get('class')?.value) {
        classType.isSelected = true;
      }
    });
  }

  setClassType(value: string, selectedClass: any) {
    this.classTypes.forEach((classType) => {
      classType.isSelected = false;
    });
    selectedClass.isSelected = true;
    this.flightSearchService.searchFlight.get('class')?.setValue(value);
  }

  onClickDone() {
    if (this.cabinClassTrigger) {
      this.cabinClassTrigger.closeMenu();
    }
  }

  onClickInput() {
    if (this.sharedService.screenWidth >= 1200) {
      return;
    }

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
