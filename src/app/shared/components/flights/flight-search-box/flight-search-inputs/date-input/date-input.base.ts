import { Directive, inject, Input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { FlightSearchService } from 'rp-travel-ui';
import { SharedService } from '../../../../../shared.service';

/** A departure or return date field, shared by the desktop calendar menu and the mobile field. */
@Directive()
export abstract class DateInputBase {
  @Input({ required: true }) flightType = '';
  @Input({ required: true }) index = -1;
  @Input({ required: true }) isReturnDateSelected = false;
  /** the parent raises this number to open the calendar */
  @Input() openCalendar = 0;

  flightSearchService = inject(FlightSearchService);
  sharedService = inject(SharedService);
  translate = inject(TranslateService);
}
