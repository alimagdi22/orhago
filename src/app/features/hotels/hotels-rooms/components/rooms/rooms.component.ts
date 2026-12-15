import { Component } from '@angular/core';
import { RoomsBase } from './rooms.base';

@Component({
  standalone: false,
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrl: './rooms.component.scss',
  host: {},
})
export class RoomsComponent extends RoomsBase {}
