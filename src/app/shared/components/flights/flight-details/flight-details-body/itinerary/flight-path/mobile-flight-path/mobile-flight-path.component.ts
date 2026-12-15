import { Component } from '@angular/core';
import { FlightPathBase } from '../flight-path.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-path',
  templateUrl: './mobile-flight-path.component.html',
  styleUrl: './mobile-flight-path.component.scss',
})
export class MobileFlightPathComponent extends FlightPathBase {}
