import { Component } from '@angular/core';
import { StopsInfoBase } from './stops-info.base';

@Component({
  standalone: false,
  selector: 'app-stops-info',
  templateUrl: './stops-info.component.html',
  styleUrl: './stops-info.component.scss',
})
export class StopsInfoComponent extends StopsInfoBase {}
