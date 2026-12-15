import { Component } from '@angular/core';
import { AirlineInfoBase } from '../airline-info.base';

@Component({
  standalone: false,
  selector: 'app-mobile-airline-info',
  templateUrl: './mobile-airline-info.component.html',
  styleUrl: './mobile-airline-info.component.scss',
  host: {
    'ngSkipHydration': 'true',
  },
})
export class MobileAirlineInfoComponent extends AirlineInfoBase {}
