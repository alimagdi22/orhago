import { Component } from '@angular/core';
import { FlightMainInfoBase } from './flight-main-info.base';

@Component({
  standalone: false,
  selector: 'app-flight-main-info',
  templateUrl: './flight-main-info.component.html',
  styleUrl: './flight-main-info.component.scss',
})
export class FlightMainInfoComponent extends FlightMainInfoBase {}
