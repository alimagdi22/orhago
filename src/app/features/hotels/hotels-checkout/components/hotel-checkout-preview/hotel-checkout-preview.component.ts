import { Component, inject, Input, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { HotelCheckoutService } from 'rp-hotels-ui';
import { SharedService } from '../../../../../shared/shared.service';
import { MatDialog } from '@angular/material/dialog';
import { CancellationPolicyComponent } from '../../../hotels-rooms/components/cancellation-policy/cancellation-policy.component';

@Component({
  standalone: false,
  selector: 'app-hotel-checkout-preview',
  templateUrl: './hotel-checkout-preview.component.html',
  styleUrl: './hotel-checkout-preview.component.scss',
})
export class HotelCheckoutPreviewComponent implements OnInit {
  @Input({ required: true }) nights: string | number = 0;

  private hotelCheckoutService = inject(HotelCheckoutService);
  private translateService = inject(TranslateService);
  private dialog = inject(MatDialog);
  public sharedService = inject(SharedService);

  ngOnInit(): void {
    const isCurrentLangEnglish = this.translateService.currentLang === 'en';
    const count = Number(this.nights) || 0;
    this.nights = count > 1
      ? `${count} ${isCurrentLangEnglish ? 'nights' : 'ليالي'}`
      : `${count} ${isCurrentLangEnglish ? 'night' : 'ليله'}`;
  }

  get hotel() {
    return this.hotelCheckoutService.RequiredHotel;
  }

  get primaryRoom() {
    return this.hotel?.Package?.Rooms?.[0] || this.hotelCheckoutService.HotelResult?.[0];
  }

  get hotelThumb(): string {
    return this.hotel?.hotelThumb
      || this.hotel?.hotelImages?.[0]
      || this.primaryRoom?.Images?.[0]
      || 'assets/images/hotels/hotel-replacement.webp';
  }

  get placeLabel(): string {
    return [this.titleCase(this.hotel?.City), this.titleCase(this.hotel?.Country)].filter(Boolean).join(', ');
  }

  get checkInDate(): string | Date | null {
    const form = this.hotel?.HotelFormDto as any;
    return form?.CheckIn || form?.checkIn || null;
  }

  get checkOutDate(): string | Date | null {
    const form = this.hotel?.HotelFormDto as any;
    return form?.CheckOut || form?.checkOut || null;
  }

  get stars(): number[] {
    return Array.from({ length: Number(this.hotel?.hotelStars) || 0 }, (_, i) => i);
  }

  get roomTitle(): string {
    return this.titleCase(this.primaryRoom?.RoomType || '');
  }

  get mealLabel(): string {
    const meal = String(this.primaryRoom?.RoomMeal || '').replace(/_/g, ' ').trim();
    if (!meal) return '';
    const lower = meal.toLowerCase();
    if (lower.includes('breakfast')) return 'hotelFlow.breakfastIncluded';
    if (lower.includes('half')) return 'hotelFlow.halfBoard';
    if (lower.includes('room')) return 'hotelFlow.roomOnly';
    return meal;
  }

  get guestsLabel(): string {
    const t = (key: string) => this.translateService.instant(`hotelFlow.${key}`);
    const form = this.hotel?.HotelFormDto as any;
    const guest = form?.GuestInfo?.[0] || form?.guestInfo?.[0];
    const adults = Number(this.primaryRoom?.Adult ?? guest?.Adult ?? guest?.adult) || 0;
    const children = Number(this.primaryRoom?.Child ?? guest?.Child ?? guest?.child) || 0;
    const parts = [
      adults ? `${adults} ${t(adults === 1 ? 'adult' : 'adults')}` : '',
      children ? `${children} ${t(children === 1 ? 'child' : 'children')}` : '',
    ].filter(Boolean);
    return parts.join(', ');
  }

  get cancellationRules(): any[] {
    const room0 = this.primaryRoom as any;
    if (!room0) return [];
    return (
      room0.cancellationRules ||
      room0.CancellationRules ||
      room0.CancelPolicies ||
      room0.cancelPolicies ||
      (this.hotel?.Package as any)?.cancellationRules ||
      (this.hotel?.Package as any)?.CancellationRules ||
      []
    );
  }

  openCancellationModal(): void {
    if (!this.cancellationRules.length) return;
    this.dialog.open(CancellationPolicyComponent, {
      data: this.cancellationRules,
      width: '90%',
      maxWidth: '600px',
      autoFocus: false,
    });
  }

  private titleCase(value?: string): string {
    const text = String(value || '');
    return text === text.toUpperCase()
      ? text.toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase())
      : text;
  }
}
