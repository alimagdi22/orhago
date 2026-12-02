import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { TranslateService } from '@ngx-translate/core';
import { HomePageService, HotelSearchService, countries } from 'rp-hotels-ui';
import { SharedService } from '../../../../shared.service';
import { MobileCountryInputComponent } from './mobile-country-input/mobile-country-input.component';

@Component({
  standalone: false,
  selector: 'app-country-input',
  templateUrl: './country-input.component.html',
  styleUrls: ['./country-input.component.scss']
})
export class CountryInputComponent implements OnInit {
  homePageService = inject(HomePageService);
  hotelSearchService = inject(HotelSearchService);
  translate = inject(TranslateService);
  private sharedService = inject(SharedService);
  private dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);

  searchForm!: FormGroup;
  currentLang = this.translate.currentLang;
  showValidationErrors = false;

  ngOnInit(): void {
    this.searchForm = this.hotelSearchService.HotelSearchForm;

    if (!this.searchForm.get('country')) {
      this.searchForm.addControl(
        'country',
        new FormControl<countries | string | null>(null, [Validators.required, CountryInputComponent.selectedCountryValidator])
      );
    }

    if (!this.homePageService.allCountries?.length) {
      this.homePageService.getCountries(this.currentLang || 'en');
    }

    this.setCachedCountry();
  }

  /** A country is only valid once it is picked from the list (typed text alone is not enough). */
  static selectedCountryValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;
    return typeof value === 'object' && value.pseudoCountryCode ? null : { invalidSelection: true };
  }

  get countryControl(): AbstractControl | null {
    return this.searchForm?.get('country') ?? null;
  }

  get filteredCountries(): countries[] {
    const all = this.homePageService.allCountries || [];
    const value = this.countryControl?.value;
    if (!value || typeof value !== 'string') return all;
    const term = value.trim().toLowerCase();
    return term ? all.filter((c) => c.countryName?.toLowerCase().includes(term)) : all;
  }

  get countryInvalid(): boolean {
    const control = this.countryControl;
    return !!control && control.invalid && (control.touched || this.showValidationErrors);
  }

  private setCachedCountry(): void {
    if (this.countryControl?.value) {
      this.applyCountryCode(this.countryControl.value);
      return;
    }

    const cached = typeof window !== 'undefined' && typeof localStorage !== 'undefined'
      ? localStorage.getItem('hotelSearchFormData')
      : null;
    if (!cached) return;

    try {
      const country = JSON.parse(cached)?.country;
      if (country?.pseudoCountryCode) {
        this.countryControl?.setValue(country);
        this.applyCountryCode(country);
      }
    } catch (e) {
      console.error('Error parsing cached form data', e);
    }
  }

  private applyCountryCode(country: countries | string | null): void {
    const code = country && typeof country === 'object' ? country.pseudoCountryCode : '';
    this.searchForm.get('nation')?.setValue(code);
    this.searchForm.get('residence')?.setValue(code);
  }

  onCountryInput(): void {
    // Typing invalidates any previous selection until a country is picked again
    this.applyCountryCode(null);
  }

  onCountrySelected(event: MatAutocompleteSelectedEvent): void {
    const country = event.option.value as countries;
    this.countryControl?.setValue(country);
    this.countryControl?.markAsTouched();
    this.applyCountryCode(country);
  }

  /** Same breakpoint as the destination input: phones get a full-screen picker instead of a dropdown */
  isMobile(): boolean {
    return this.sharedService.screenWidth < 768;
  }

  openCountryDialog(): void {
    if (!this.isMobile()) return;

    this.dialog
      .open(MobileCountryInputComponent, {
        width: '100vw',
        height: '100vh',
        maxWidth: '100vw',
        panelClass: 'full-width-dialog',
        hasBackdrop: true,
        data: { currentValue: this.countryControl?.value },
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((country: countries | undefined) => {
        if (!country?.pseudoCountryCode) {
          this.showValidationErrors = true;
          return;
        }
        this.countryControl?.setValue(country);
        this.countryControl?.markAsTouched();
        this.applyCountryCode(country);
      });
  }

  displayCountry(country: countries | string | null): string {
    if (!country) return '';
    return typeof country === 'string' ? country : country.countryName || '';
  }

  clearInput(event?: Event): void {
    event?.stopPropagation();
    event?.preventDefault();
    this.countryControl?.setValue(null);
    this.applyCountryCode(null);
    this.showValidationErrors = true;
  }
}
