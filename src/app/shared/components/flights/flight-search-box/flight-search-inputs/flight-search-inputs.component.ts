import { Component } from '@angular/core';
import { FlightSearchInputsBase } from './flight-search-inputs.base';

@Component({
  standalone: false,
  selector: 'app-flight-search-inputs',
  templateUrl: './flight-search-inputs.component.html',
  styleUrl: './flight-search-inputs.component.scss',
})
export class FlightSearchInputsComponent extends FlightSearchInputsBase {}
