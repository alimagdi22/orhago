import { Component } from '@angular/core';
import { FlexFareBase } from './flex-fare.base';

@Component({
  standalone: false,
  selector: 'app-flex-fare',
  templateUrl: './flex-fare.component.html',
  styleUrl: './flex-fare.component.scss',
})
export class FlexFareComponent extends FlexFareBase {}
