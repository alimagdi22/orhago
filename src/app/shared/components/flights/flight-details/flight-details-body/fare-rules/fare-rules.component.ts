import { Component } from '@angular/core';
import { FareRulesBase } from './fare-rules.base';

@Component({
  standalone: false,
  selector: 'app-fare-rules',
  templateUrl: './fare-rules.component.html',
  styleUrl: './fare-rules.component.scss',
})
export class FareRulesComponent extends FareRulesBase {}
