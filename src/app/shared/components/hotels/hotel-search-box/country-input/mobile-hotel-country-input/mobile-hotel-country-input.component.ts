import { Component } from '@angular/core';
import { CountryInputBase } from '../country-input.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-country-input',
  templateUrl: './mobile-hotel-country-input.component.html',
  styleUrl: './mobile-hotel-country-input.component.scss'
})
export class MobileHotelCountryInputComponent extends CountryInputBase {}
