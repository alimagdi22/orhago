import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { HotelConfirmationService } from 'rp-hotels-ui';
import { IMainButton } from '../../../shared/models/flights/mainButton.model';
import { SharedService } from '../../../shared/shared.service';

@Component({
  standalone: false,
  selector: 'app-hotels-confirmation',
  templateUrl: './hotels-confirmation.component.html',
  styleUrl: './hotels-confirmation.component.scss',
})
export class HotelsConfirmationComponent implements OnInit {
  private hotelConfrimationService = inject(HotelConfirmationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private translate = inject(TranslateService);
  private sharedService = inject(SharedService);

  public thumbFailed = false;

  public contactButton: IMainButton = {
    height: '48px',
    width: 'none',
    borderRadius: '12px',
  };

  ngOnInit(): void {
    const hgNum = this.route.snapshot.queryParams['HG'] as string || '';
    const searchId = this.route.snapshot.queryParams['sid'] as string || '';
    const token = this.route.snapshot.queryParams['tok'] as string || '';

    let url = this.router.url;
    const i = url.indexOf('?') + 1;
    url = url.slice(i);

    if (hgNum && searchId && token && url) {
      this.hotelConfrimationService.getConfirmationData(url, searchId, hgNum, token);
    } else {
      this.hotelConfrimationService.error = true;
    }
  }

  get error() {
    return this.hotelConfrimationService.error;
  }

  get isLoading() {
    return this.hotelConfrimationService.loading;
  }

  get confirmationData() {
    return this.hotelConfrimationService.confirmationData;
  }

  get hotel() {
    return this.confirmationData?.hotel;
  }

  get rooms() {
    return this.confirmationData?.rooms || [];
  }

  get travellers() {
    return this.confirmationData?.travellers || [];
  }

  get dateLocale(): string {
    return this.translate.currentLang === 'ar' ? 'ar-EG' : 'en-US';
  }

  get bookingEmail(): string {
    return this.confirmationData?.mail || '';
  }

  get bookingReference(): string {
    return this.confirmationData?.bookingNum || this.confirmationData?.ProviderConfirmation || '';
  }

  get stars(): number[] {
    return Array.from({ length: Number(this.hotel?.hotelStars) || 0 }, (_, i) => i);
  }

  get placeLabel(): string {
    return [this.hotel?.City, this.hotel?.Country]
      .filter((part) => !!part && String(part).trim())
      .map((part) => this.titleCase(String(part)))
      .join(', ');
  }

  get hotelInitials(): string {
    return (this.hotel?.hotelName || '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('');
  }

  get nights(): number {
    const from = new Date(this.hotel?.CheckIn || '');
    const to = new Date(this.hotel?.CheckOut || '');
    if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return 0;
    const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.max(0, Math.round((utc(to) - utc(from)) / 86_400_000));
  }

  get roomsCount(): number {
    return Number(this.hotel?.Rooms) || this.rooms.length || 1;
  }

  get guestsCount(): number {
    return (
      Number(this.hotel?.Paxes) ||
      this.rooms.reduce((total, room) => total + (Number(room.Paxs) || (Number(room.Adult) || 0) + (Number(room.Child) || 0)), 0)
    );
  }

  /** Returns an i18n key for known meal plans, or the raw value. */
  mealLabel(meal?: string): string {
    const value = String(meal || '').replace(/_/g, ' ').trim();
    const lower = value.toLowerCase();
    if (lower.includes('breakfast')) return 'hotelFlow.breakfastIncluded';
    if (lower.includes('half')) return 'hotelFlow.halfBoard';
    if (lower.includes('room')) return 'hotelFlow.roomOnly';
    return value;
  }

  titleCase(value?: string): string {
    const text = String(value || '');
    return text === text.toUpperCase()
      ? text.toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase())
      : text;
  }

  onContactUs(): void {
    this.router.navigate(['contact-us']);
  }

  showPaymentSummary(): void {
    document.getElementById('payment-summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  downloadConfirmation(): void {
    window.print();
  }

  addToCalendar(): void {
    const start = this.toCalendarDate(this.hotel?.CheckIn);
    const end = this.toCalendarDate(this.hotel?.CheckOut);
    if (!start || !end) return;

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ORHAS//Hotel Booking//EN',
      'BEGIN:VEVENT',
      `UID:${this.bookingReference || Date.now()}@orhas`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${this.hotel?.hotelName || 'Hotel stay'}`,
      `LOCATION:${this.placeLabel}`,
      `DESCRIPTION:${this.bookingReference}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const file = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${this.bookingReference || 'booking'}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  }

  manageBooking(): void {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('token')) {
      this.router.navigate(['/user-management/user-profile']);
      return;
    }
    this.sharedService.isLogInSheetShowed = true;
  }

  private toCalendarDate(value?: string): string {
    const date = new Date(value || '');
    if (Number.isNaN(date.getTime())) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
  }
}
