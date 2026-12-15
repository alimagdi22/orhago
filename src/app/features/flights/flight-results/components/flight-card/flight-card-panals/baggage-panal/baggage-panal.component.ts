import { Component } from '@angular/core';
import { BaggagePanalBase } from './baggage-panal.base';

@Component({
  standalone: false,
  selector: 'app-baggage-panal',
  templateUrl: './baggage-panal.component.html',
  styleUrl: './baggage-panal.component.scss',
})
export class BaggagePanalComponent extends BaggagePanalBase {}
