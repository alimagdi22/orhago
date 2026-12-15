import { inject, Directive } from '@angular/core';
import { HotelRoomsService, HotelSearchService } from 'rp-hotels-ui';
import { SharedService } from '../../../../../shared/shared.service';

@Directive()
export abstract class DetailsBase {
  private hotelRoomsService = inject(HotelRoomsService);
  private hotelSearchService = inject(HotelSearchService);
  public sharedService = inject(SharedService)
  public readMore = false;

  get hotelDetails() {
    return this.hotelRoomsService.roomsData.hotelDescription;
  }

  get address() {
    return this.hotelRoomsService.roomsData.Address;
  }

  get checkInDate() {
    return this.hotelSearchService.HotelSearchForm.get('checkIn')?.value;
  }

  get checkOutDate() {
    return this.hotelSearchService.HotelSearchForm.get('checkOut')?.value;
  }
}
