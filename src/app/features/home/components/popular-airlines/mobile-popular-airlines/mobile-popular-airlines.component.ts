import { Component } from '@angular/core';
import { PopularAirlinesBase } from '../popular-airlines.base';

@Component({
  standalone: false,
  selector: 'app-mobile-popular-airlines',
  templateUrl: './mobile-popular-airlines.component.html',
  styleUrl: './mobile-popular-airlines.component.scss',
  host: {
    'ngSkipHydration': 'true',
  },
})
export class MobilePopularAirlinesComponent extends PopularAirlinesBase {}
