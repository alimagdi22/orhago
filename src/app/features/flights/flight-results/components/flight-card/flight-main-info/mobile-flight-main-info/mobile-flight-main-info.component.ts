import { Component } from '@angular/core';
import { FlightMainInfoBase } from '../flight-main-info.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-main-info',
  templateUrl: './mobile-flight-main-info.component.html',
  styleUrl: './mobile-flight-main-info.component.scss',
})
export class MobileFlightMainInfoComponent extends FlightMainInfoBase {}
