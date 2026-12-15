import { Component } from '@angular/core';
import { BaggageInfoBase } from '../baggage-info.base';

@Component({
  standalone: false,
  selector: 'app-mobile-baggage-info',
  templateUrl: './mobile-baggage-info.component.html',
  styleUrl: './mobile-baggage-info.component.scss',
})
export class MobileBaggageInfoComponent extends BaggageInfoBase {}
