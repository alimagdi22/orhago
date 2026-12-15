import { Component } from '@angular/core';
import { BaggageInfoBase } from './baggage-info.base';

@Component({
  standalone: false,
  selector: 'app-baggage-info',
  templateUrl: './baggage-info.component.html',
  styleUrl: './baggage-info.component.scss',
})
export class BaggageInfoComponent extends BaggageInfoBase {}
