import { Component } from '@angular/core';
import { BaggageDetailsBase } from './baggage-details.base';

@Component({
  standalone: false,
  selector: 'app-baggage-details',
  templateUrl: './baggage-details.component.html',
  styleUrl: './baggage-details.component.scss',
})
export class BaggageDetailsComponent extends BaggageDetailsBase {}
