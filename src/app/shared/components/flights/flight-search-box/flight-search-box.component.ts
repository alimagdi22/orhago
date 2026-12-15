import { Component } from '@angular/core';
import { FlightSearchBoxBase } from './flight-search-box.base';

@Component({
  standalone: false,
  selector: 'app-flight-search-box',
  templateUrl: './flight-search-box.component.html',
  styleUrls: ['./flight-search-box.component.scss'],
})
export class FlightSearchBoxComponent extends FlightSearchBoxBase {}
