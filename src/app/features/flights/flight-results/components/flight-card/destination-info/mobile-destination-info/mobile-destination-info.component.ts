import { Component } from '@angular/core';
import { DestinationInfoBase } from '../destination-info.base';

@Component({
  standalone: false,
  selector: 'app-mobile-destination-info',
  templateUrl: './mobile-destination-info.component.html',
  styleUrl: './mobile-destination-info.component.scss',
})
export class MobileDestinationInfoComponent extends DestinationInfoBase {}
