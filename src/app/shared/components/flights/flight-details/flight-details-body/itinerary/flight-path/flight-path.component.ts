import { Component } from '@angular/core';
import { FlightPathBase } from './flight-path.base';

@Component({
  standalone: false,
  selector: 'app-flight-path',
  templateUrl: './flight-path.component.html',
  styleUrl: './flight-path.component.scss',
})
export class FlightPathComponent extends FlightPathBase {}
