import { Component } from '@angular/core';
import { GuestRoomSelectorBase } from '../guest-room-selector.base';

@Component({
  standalone: false,
  selector: 'app-mobile-hotel-guest-room-selector',
  templateUrl: './mobile-hotel-guest-room-selector.component.html',
  styleUrl: './mobile-hotel-guest-room-selector.component.scss'
})
export class MobileHotelGuestRoomSelectorComponent extends GuestRoomSelectorBase {}
