import { Component } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';
import { DropDownBase } from './drop-down.base';

@Component({
  standalone: false,
  selector: 'app-drop-down',
  templateUrl: './drop-down.component.html',
  styleUrls: ['./drop-down.component.scss'],
  animations: [
    trigger('fadeAnimation', [
      transition(':enter', [style({ opacity: 0 }), animate('150ms ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('150ms ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class DropDownComponent extends DropDownBase {}
