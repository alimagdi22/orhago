import { Component } from '@angular/core';
import { BaggagePanalBase } from '../baggage-panal.base';

@Component({
  standalone: false,
  selector: 'app-mobile-baggage-panal',
  templateUrl: './mobile-baggage-panal.component.html',
  styleUrl: './mobile-baggage-panal.component.scss',
})
export class MobileBaggagePanalComponent extends BaggagePanalBase {}
