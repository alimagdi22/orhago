import { Component } from '@angular/core';
import { StopsInfoBase } from '../stops-info.base';

@Component({
  standalone: false,
  selector: 'app-mobile-stops-info',
  templateUrl: './mobile-stops-info.component.html',
  styleUrl: './mobile-stops-info.component.scss',
})
export class MobileStopsInfoComponent extends StopsInfoBase {}
