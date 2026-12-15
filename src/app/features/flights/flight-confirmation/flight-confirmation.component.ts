import { Component } from '@angular/core';
import { FlightConfirmationBase } from './flight-confirmation.base';

@Component({
  standalone: false,
  selector: 'app-flight-confirmation',
  templateUrl: './flight-confirmation.component.html',
  styleUrl: './flight-confirmation.component.scss',
})
export class FlightConfirmationComponent extends FlightConfirmationBase {}
