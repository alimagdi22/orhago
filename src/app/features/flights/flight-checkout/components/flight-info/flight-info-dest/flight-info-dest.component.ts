import { Component } from '@angular/core';
import { FlightInfoDestBase } from './flight-info-dest.base';

@Component({
  standalone: false,
  selector: 'app-flight-info-dest',
  templateUrl: './flight-info-dest.component.html',
  styleUrl: './flight-info-dest.component.scss',
})
export class FlightInfoDestComponent extends FlightInfoDestBase {}
