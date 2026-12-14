import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FlightResultsRoutingModule } from './flight-results-routing.module';
import { SharedModule } from '../../../shared/shared.module';

import { FlightResultsComponent } from './flight-results.component';
import { FilterPanalComponent } from './components/filter-panal/filter-panal.component';
import { PriceComponent } from './components/filter-panal/price/price.component';
import { SchedulesComponent } from './components/filter-panal/schedules/schedules.component';
import { MaxMinPriceComponent } from './components/filter-panal/price/max-min/max-min-price.component';
import { ScheduleTabComponent } from './components/filter-panal/schedules/schedule-tab/schedule-tab.component';
import { ScheduleOptionComponent } from './components/filter-panal/schedules/schedule-option/schedule-option.component';
import { SortingPanalComponent } from './components/sorting-panal/sorting-panal.component';
import { SortItemComponent } from './components/sorting-panal/sort-item/sort-item.component';
import { FlightCardModule } from './components/flight-card/flight-card.module';
import { AirlinesFilterComponent } from './components/filter-panal/airlines-filter/airlines-filter.component';
import { RefundabilityFilterComponent } from './components/filter-panal/refundability-filter/refundability-filter.component';
import { StopsFilterComponent } from './components/filter-panal/stops-filter/stops-filter.component';
import { NoFlightsComponent } from './components/no-flights/no-flights.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HourMinutePipe } from '../../../shared/pipes/hourMinute.pipe';
import { SortingPanalAppComponent } from './components/sorting-panal-app/sorting-panal-app.component';
import { SortingItemAppComponent } from './components/sorting-panal-app/sorting-item-app/sorting-item-app.component';
import { FlightCardAppComponent } from './components/flight-card-app/flight-card-app.component';
import { DestinationInfoAppComponent } from './components/destination-info-app/destination-info-app.component';


@NgModule({
  declarations: [
    FlightResultsComponent,
    FilterPanalComponent,
    PriceComponent,
    SchedulesComponent,
    MaxMinPriceComponent,
    ScheduleTabComponent,
    ScheduleOptionComponent,
    SortingPanalComponent,
    SortItemComponent,
    AirlinesFilterComponent,
    RefundabilityFilterComponent,
    StopsFilterComponent,
    HourMinutePipe,
    SortingPanalAppComponent,
    SortingItemAppComponent,
    FlightCardAppComponent,
    DestinationInfoAppComponent,




  ],
  imports: [CommonModule, FlightResultsRoutingModule, SharedModule, MatTooltipModule, FlightCardModule],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class FlightResultsModule {}
