import { Component } from '@angular/core';
import { DestinationInfoBase } from './destination-info.base';

@Component({
  standalone: false,
  selector: 'app-destination-info',
  templateUrl: './destination-info.component.html',
  styleUrl: './destination-info.component.scss',
})
export class DestinationInfoComponent extends DestinationInfoBase {}
