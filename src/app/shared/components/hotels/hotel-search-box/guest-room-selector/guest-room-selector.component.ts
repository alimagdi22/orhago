import { Component } from '@angular/core';
import { GuestRoomSelectorBase } from './guest-room-selector.base';

@Component({
  standalone: false,
  selector: 'app-guest-room-selector',
  templateUrl: './guest-room-selector.component.html',
  styleUrls: ['./guest-room-selector.component.scss']
})
export class GuestRoomSelectorComponent extends GuestRoomSelectorBase {}
