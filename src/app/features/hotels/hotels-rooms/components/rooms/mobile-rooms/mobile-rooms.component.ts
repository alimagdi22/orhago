import { Component } from '@angular/core';
import { RoomsBase } from '../rooms.base';

@Component({
  standalone: false,
  selector: 'app-mobile-rooms',
  templateUrl: './mobile-rooms.component.html',
  styleUrl: './mobile-rooms.component.scss',
  host: {},
})
export class MobileRoomsComponent extends RoomsBase {}
