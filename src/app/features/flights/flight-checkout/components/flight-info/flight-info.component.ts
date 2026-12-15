import { Component } from '@angular/core';
import { FlightInfoBase } from './flight-info.base';

@Component({
  standalone: false,
  selector: 'app-flight-info',
  templateUrl: './flight-info.component.html',
  styleUrl: './flight-info.component.scss',
})
export class FlightInfoComponent extends FlightInfoBase {}
