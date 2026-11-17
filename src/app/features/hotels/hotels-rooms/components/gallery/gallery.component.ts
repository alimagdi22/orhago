import { Component, inject, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SafeResourceUrl } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { HotelRoomsService, HotelSearchService } from 'rp-hotels-ui';
import { IMainButton } from '../../../../../shared/models/flights/mainButton.model';
import { GalleryDialogComponent } from './gallery-dialog/gallery-dialog.component';
import { SharedService } from '../../../../../shared/shared.service';
import Swal from 'sweetalert2';
import { getHotelReview, HotelReview } from '../../../hotel-review.util';

@Component({
  standalone: false,
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
  host: {}
})
export class GalleryComponent implements OnInit {
  @Input({ required: true }) location?: SafeResourceUrl;
  @Input({ required: true }) currency?: string;
  @Input() nights = 1;

  private hotelRoomsService = inject(HotelRoomsService);
  private hotelSearchService = inject(HotelSearchService);
  private translate = inject(TranslateService);
  public sharedService = inject(SharedService);
  public dialog = inject(MatDialog);
  public selectButton: IMainButton = {
    height: '45px',
    borderRadius: '12px',
  };
  public stars: number[] = [];
  public showSingleFallback = false;
  private failedImagesCount = 0;

  ngOnInit() {
    this.stars = Array.from({ length: this.hotelRoomsService.roomsData?.hotelStars || 0 }, (_, i) => i);
  }

  onImageError(index: number): void {
    this.failedImagesCount++;
    const totalImages = this.roomsData?.hotelImages?.length || 1;
    if (index === 0 || this.failedImagesCount >= totalImages) {
      this.showSingleFallback = true;
    }
  }

  openGallery(index = 0) {
    if (this.showSingleFallback) return;

    const images = this.roomsData?.hotelImages || [];

    this.dialog.open(GalleryDialogComponent, {
      data: { images, startIndex: index },
      panelClass: 'gallery-dialog-panel',
      maxWidth: '95vw',
      maxHeight: '95vh',
    });
  }

  get roomsData() {
    return this.hotelRoomsService.roomsData;
  }

  get review(): HotelReview | null {
    return getHotelReview(this.roomsData);
  }

  get addressParts(): string[] {
    return [this.roomsData?.Address, this.roomsData?.City]
      .filter((part) => !!part && String(part).trim())
      .map((part) => this.titleCase(String(part)));
  }

  get chips(): { label: string; kind: 'brand' | 'deal' | 'neutral' }[] {
    return (this.roomsData?.Amenities || [])
      .map((a) => (a?.Amenity || '').trim())
      .filter(Boolean)
      .slice(0, 5)
      .map((label) => ({
        label,
        kind: /wi-?fi|internet/i.test(label) ? 'brand' : /\bfree\b/i.test(label) ? 'deal' : 'neutral',
      }));
  }

  get guestsLabel(): string {
    const guests = this.hotelSearchService.HotelSearchForm.get('guestInfo')?.value as { adult: number; child: number }[] | null;
    if (!Array.isArray(guests) || !guests.length) return '';
    const adults = guests.reduce((total, room) => total + (Number(room?.adult) || 0), 0);
    const children = guests.reduce((total, room) => total + (Number(room?.child) || 0), 0);
    const t = (key: string) => this.translate.instant(`hotelFlow.${key}`);
    return [
      adults ? `${adults} ${t(adults === 1 ? 'adult' : 'adults')}` : '',
      children ? `${children} ${t(children === 1 ? 'child' : 'children')}` : '',
    ].filter(Boolean).join(', ');
  }

  titleCase(value?: string): string {
    const text = String(value || '');
    return text === text.toUpperCase()
      ? text.toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase())
      : text;
  }

  async copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      Swal.fire({
        icon: 'success',
        title: this.translate.instant('hotelFlow.linkCopied'),
        text: this.translate.instant('hotelFlow.linkCopiedText'),
        showConfirmButton: false,
        timer: 2000
      });
    } catch {
      Swal.fire({
        icon: 'error',
        title: this.translate.instant('hotelFlow.oops'),
        text: this.translate.instant('hotelFlow.copyFailed'),
      });
    }
  }
}
