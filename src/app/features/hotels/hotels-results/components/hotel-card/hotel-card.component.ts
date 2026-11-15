import { Component, inject, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { hotel, HotelResultsService } from 'rp-hotels-ui';
import { IMainButton } from '../../../../../shared/models/flights/mainButton.model';
import { SharedService } from '../../../../../shared/shared.service';
import { getHotelReview, getOriginalPrice, HotelReview } from '../../../hotel-review.util';

@Component({
  standalone: false,
  selector: 'app-hotel-card',
  templateUrl: './hotel-card.component.html',
  styleUrl: './hotel-card.component.scss'
})
export class HotelCardComponent {
  @Input({ required: false }) hotel!: hotel;

  private hotelResultsService = inject(HotelResultsService);
  public sharedService = inject(SharedService);
  private route = inject(ActivatedRoute);
  
  public translate = inject(TranslateService);
  public viewDealButton: IMainButton = {
    borderRadius: '12px',
    height: '36px',
    width: '100%'
  }

  get stars(): number[] {
    const starCount = Number(this.hotel?.hotelStars) || 0;
    return Array.from({ length: starCount }, (_, i) => i);
  }

  get nights(): number {
    return this.hotelResultsService.nightsNumber || 1;
  }

  get perNight(): number {
    const total = Number(this.hotel?.TotalSellPrice) || 0;
    return this.nights > 1 ? total / this.nights : total;
  }

  get review(): HotelReview | null {
    return getHotelReview(this.hotel);
  }

  get originalPerNight(): number {
    const original = getOriginalPrice(this.hotel, Number(this.hotel?.TotalSellPrice) || 0);
    return original && this.nights > 1 ? original / this.nights : original;
  }

  public activeImage = 0;
  public isFavourite = false;

  get images(): string[] {
    const gallery = (this.hotel?.hotelImages || []).filter(Boolean);
    return this.hotel?.hotelThumb ? [this.hotel.hotelThumb, ...gallery.filter((img) => img !== this.hotel.hotelThumb)] : gallery;
  }

  get placeParts(): string[] {
    return [this.hotel?.Location || this.hotel?.Address, this.hotel?.City]
      .filter((part) => !!part && String(part).trim())
      .map((part) => this.titleCase(String(part)));
  }

  private get amenityNames(): string[] {
    return (this.hotel?.Amenities || []).map((a) => (a?.Amenity || '').trim()).filter(Boolean);
  }

  get wifiChip(): string {
    return this.amenityNames.find((name) => /wi-?fi|internet/i.test(name)) || '';
  }

  get freeChip(): string {
    return this.amenityNames.find((name) => name !== this.wifiChip && /\bfree\b/i.test(name)) || '';
  }

  get neutralChip(): string {
    return this.amenityNames
      .filter((name) => name !== this.wifiChip && name !== this.freeChip)
      .slice(0, 3)
      .join(' · ');
  }

  private titleCase(value: string): string {
    return value === value.toUpperCase()
      ? value.toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase())
      : value;
  }

  onClickViewDeal() {
    let cityId = this.route.snapshot.params['locationId'];
    let hotelId = this.hotel.hotelCode;
    let searchId = this.hotelResultsService.searchID;
    let providerId = this.hotel.providerID;
    let currency = this.hotel.costCurrency;
    let nightsNum = this.hotelResultsService.nightsNumber;

    this.sharedService.router.navigate(['hotels-rooms'], {
      queryParams: {
        searchId,
        cityId,
        hotelId,
        providerId,
        currency,
        nightsNum
      }
    }).then(() => {
      this.sharedService.scrollToTop();
    });
  }
}
