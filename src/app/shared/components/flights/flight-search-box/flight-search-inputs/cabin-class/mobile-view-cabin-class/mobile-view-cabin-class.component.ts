import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PassengerCounter } from '../passenger-counter';
import { classTypes } from '../../../../../../../core/constants/classTypes';

@Component({
  standalone: false,
  selector: 'app-mobile-view-cabin-class',
  templateUrl: './mobile-view-cabin-class.component.html',
  styleUrl: './mobile-view-cabin-class.component.scss'
})
export class MobileViewCabinClassComponent extends PassengerCounter {
  public classTypes = classTypes;
  
  constructor(@Inject(MAT_DIALOG_DATA) public data: { dismiss: Function }) {
    super();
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
}
