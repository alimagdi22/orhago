import { Component } from '@angular/core';
import { FlexFareCardBase } from '../flex-fare-card.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flex-fare-card',
  templateUrl: './mobile-flex-fare-card.component.html',
  styleUrl: './mobile-flex-fare-card.component.scss',
})
export class MobileFlexFareCardComponent extends FlexFareCardBase {}
