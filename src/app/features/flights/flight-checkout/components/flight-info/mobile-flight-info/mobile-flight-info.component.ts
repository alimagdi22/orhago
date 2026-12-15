import { Component } from '@angular/core';
import { FlightInfoBase } from '../flight-info.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-info',
  templateUrl: './mobile-flight-info.component.html',
  styleUrl: './mobile-flight-info.component.scss',
})
export class MobileFlightInfoComponent extends FlightInfoBase {}
