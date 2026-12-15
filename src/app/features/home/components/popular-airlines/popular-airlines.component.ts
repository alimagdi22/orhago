import { Component } from '@angular/core';
import { PopularAirlinesBase } from './popular-airlines.base';

@Component({
  standalone: false,
  selector: 'app-popular-airlines',
  templateUrl: './popular-airlines.component.html',
  styleUrl: './popular-airlines.component.scss',
  host: {
    'ngSkipHydration': 'true',
  },
})
export class PopularAirlinesComponent extends PopularAirlinesBase {}
