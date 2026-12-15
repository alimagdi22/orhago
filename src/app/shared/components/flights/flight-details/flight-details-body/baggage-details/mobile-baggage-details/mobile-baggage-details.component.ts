import { Component } from '@angular/core';
import { BaggageDetailsBase } from '../baggage-details.base';

@Component({
  standalone: false,
  selector: 'app-mobile-baggage-details',
  templateUrl: './mobile-baggage-details.component.html',
  styleUrl: './mobile-baggage-details.component.scss',
})
export class MobileBaggageDetailsComponent extends BaggageDetailsBase {}
