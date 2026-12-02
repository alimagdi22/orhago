import { AfterViewInit, Component, ElementRef, ViewChild, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HomePageService, countries } from 'rp-hotels-ui';

/** Full-screen country picker used on mobile (same pattern as the destination popup) */
@Component({
  standalone: false,
  selector: 'app-mobile-country-input',
  templateUrl: './mobile-country-input.component.html',
  styleUrls: [
    '../../location-input/mobile-location-input/mobile-location-input.component.scss',
    './mobile-country-input.component.scss',
  ],
})
export class MobileCountryInputComponent implements AfterViewInit {
  @ViewChild('countryInput', { read: ElementRef }) countryInput?: ElementRef<HTMLInputElement>;

  homePageService = inject(HomePageService);
  private dialogRef = inject(MatDialogRef<MobileCountryInputComponent>);
  private data = inject<{ currentValue?: countries | string | null } | null>(MAT_DIALOG_DATA, { optional: true });

  term = '';
  selectedCode = '';

  constructor() {
    const current = this.data?.currentValue;
    this.selectedCode = current && typeof current === 'object' ? current.pseudoCountryCode || '' : '';
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.countryInput?.nativeElement.focus(), 100);
  }

  get filteredCountries(): countries[] {
    const all = this.homePageService.allCountries || [];
    const term = this.term.trim().toLowerCase();
    return term ? all.filter((c) => c.countryName?.toLowerCase().includes(term)) : all;
  }

  onSearch(event: Event): void {
    this.term = (event.target as HTMLInputElement).value;
  }

  clearSearch(): void {
    this.term = '';
    this.countryInput?.nativeElement.focus();
  }

  onCountryPicked(country: countries): void {
    this.dialogRef.close(country);
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}
