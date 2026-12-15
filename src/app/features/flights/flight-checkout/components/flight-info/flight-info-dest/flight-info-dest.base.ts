import { inject, Input, Directive } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IFlightDTO } from 'rp-travel-ui';
import { SharedService } from '../../../../../../shared/shared.service';

@Directive()
export abstract class FlightInfoDestBase {
  @Input() flightSegment: IFlightDTO | null = null;
  @Input() isDepart = false;
  sharedService = inject(SharedService);
  translate = inject(TranslateService);
}
