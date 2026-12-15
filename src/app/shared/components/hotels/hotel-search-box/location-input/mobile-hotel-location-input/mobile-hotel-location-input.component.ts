import { Component } from '@angular/core';
import { LocationInputBase } from '../location-input.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-location-input',
  templateUrl: './mobile-hotel-location-input.component.html',
  styleUrl: './mobile-hotel-location-input.component.scss'
})
export class MobileHotelLocationInputComponent extends LocationInputBase {}
