import { Injectable, inject } from '@angular/core';
import { NgbDatepickerI18nDefault, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';

const AR_WEEKDAYS = ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح'];
const AR_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

/**
 * ngb-datepicker i18n: Arabic labels when the active language is 'ar',
 * otherwise falls back to ng-bootstrap's default (LOCALE_ID based) labels.
 */
@Injectable({ providedIn: 'root' })
export class DatepickerI18nService extends NgbDatepickerI18nDefault {
  private translate = inject(TranslateService);

  private get isAr(): boolean {
    const lang = this.translate.currentLang || this.translate.defaultLang || '';
    return lang.toLowerCase().startsWith('ar');
  }

  override getWeekdayLabel(weekday: number, width?: Exclude<Intl.DateTimeFormatOptions['weekday'], undefined>): string {
    return this.isAr ? AR_WEEKDAYS[weekday - 1] ?? '' : super.getWeekdayLabel(weekday, width);
  }

  override getMonthShortName(month: number): string {
    return this.isAr ? AR_MONTHS[month - 1] ?? '' : super.getMonthShortName(month);
  }

  override getMonthFullName(month: number): string {
    return this.isAr ? AR_MONTHS[month - 1] ?? '' : super.getMonthFullName(month);
  }

  override getMonthLabel(date: NgbDateStruct): string {
    return `${this.getMonthFullName(date.month)} ${date.year}`;
  }

  override getDayAriaLabel(date: NgbDateStruct): string {
    return this.isAr ? `${date.day} ${AR_MONTHS[date.month - 1]} ${date.year}` : super.getDayAriaLabel(date);
  }
}
