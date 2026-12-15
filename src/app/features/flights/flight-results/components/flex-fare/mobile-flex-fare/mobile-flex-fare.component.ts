import { Component } from '@angular/core';
import { FlexFareBase } from '../flex-fare.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flex-fare',
  templateUrl: './mobile-flex-fare.component.html',
  styleUrl: './mobile-flex-fare.component.scss',
})
export class MobileFlexFareComponent extends FlexFareBase {}
