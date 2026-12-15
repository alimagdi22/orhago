import { Directive, OnInit } from '@angular/core';
import { PassengerCounter } from './passenger-counter';
import { classTypes } from '../../../../../../core/constants/classTypes';

/** The travellers and cabin class field, shared by the desktop menu and the mobile field. */
@Directive()
export abstract class CabinClassBase extends PassengerCounter implements OnInit {
  classTypes = classTypes;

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
