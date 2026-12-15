import { Component } from '@angular/core';
import { FlightInfoDestBase } from '../flight-info-dest.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-info-dest',
  templateUrl: './mobile-flight-info-dest.component.html',
  styleUrl: './mobile-flight-info-dest.component.scss',
})
export class MobileFlightInfoDestComponent extends FlightInfoDestBase {}
