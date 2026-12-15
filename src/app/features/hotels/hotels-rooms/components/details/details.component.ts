import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DetailsBase } from './details.base';

@Component({
  standalone: false,
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss',
  host: {
    class: "row"
  },
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetailsComponent extends DetailsBase {}
