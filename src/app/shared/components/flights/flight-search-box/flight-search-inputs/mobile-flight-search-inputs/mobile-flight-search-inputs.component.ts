import { Component } from '@angular/core';
import { FlightSearchInputsBase } from '../flight-search-inputs.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-search-inputs',
  templateUrl: './mobile-flight-search-inputs.component.html',
  styleUrl: './mobile-flight-search-inputs.component.scss',
})
export class MobileFlightSearchInputsComponent extends FlightSearchInputsBase {}
