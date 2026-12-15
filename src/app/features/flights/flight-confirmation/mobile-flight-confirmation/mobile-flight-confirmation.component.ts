import { Component } from '@angular/core';
import { FlightConfirmationBase } from '../flight-confirmation.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-confirmation',
  templateUrl: './mobile-flight-confirmation.component.html',
  styleUrl: './mobile-flight-confirmation.component.scss',
})
export class MobileFlightConfirmationComponent extends FlightConfirmationBase {}
