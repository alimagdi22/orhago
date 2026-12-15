import { Component } from '@angular/core';
import { FlexFareCardBase } from './flex-fare-card.base';

@Component({
  standalone: false,
  selector: 'app-flex-fare-card',
  templateUrl: './flex-fare-card.component.html',
  styleUrl: './flex-fare-card.component.scss',
})
export class FlexFareCardComponent extends FlexFareCardBase {}
