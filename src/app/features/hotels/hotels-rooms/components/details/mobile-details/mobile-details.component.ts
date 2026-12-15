import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DetailsBase } from '../details.base';

@Component({
  standalone: false,
  selector: 'app-mobile-details',
  templateUrl: './mobile-details.component.html',
  styleUrl: './mobile-details.component.scss',
  host: {
    class: "row"
  },
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MobileDetailsComponent extends DetailsBase {}
