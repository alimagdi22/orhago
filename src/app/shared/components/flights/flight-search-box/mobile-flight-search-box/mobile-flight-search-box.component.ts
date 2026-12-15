import { Component } from '@angular/core';
import { FlightSearchBoxBase } from '../flight-search-box.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-search-box',
  templateUrl: './mobile-flight-search-box.component.html',
  styleUrl: './mobile-flight-search-box.component.scss',
})
export class MobileFlightSearchBoxComponent extends FlightSearchBoxBase {}
