import { Component } from '@angular/core';
import { AirlineInfoBase } from './airline-info.base';

@Component({
  standalone: false,
  selector: 'app-airline-info',
  templateUrl: './airline-info.component.html',
  styleUrl: './airline-info.component.scss',
  host: {
    'ngSkipHydration': 'true',
  },
})
export class AirlineInfoComponent extends AirlineInfoBase {}
