import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../../../../../shared/shared.module';
import { FlightCardComponent } from './flight-card.component';
import { FlightMainInfoComponent } from './flight-main-info/flight-main-info.component';
import { RefundabilityComponent } from './flight-main-info/refundability/refundability.component';
import { DestinationInfoComponent } from './destination-info/destination-info.component';
import { StopsInfoComponent } from './stops-info/stops-info.component';
import { NumberOfStopsComponent } from './stops-info/number-of-stops/number-of-stops.component';
import { FlightCardPanalsComponent } from './flight-card-panals/flight-card-panals.component';
import { PricePanalComponent } from './flight-card-panals/price-panal/price-panal.component';
import { BaggagePanalComponent } from './flight-card-panals/baggage-panal/baggage-panal.component';
import { BaggageInfoComponent } from './flight-card-panals/baggage-panal/baggage-info/baggage-info.component';

const FlightCardComponents = [
  FlightCardComponent,
  FlightMainInfoComponent,
  RefundabilityComponent,
  DestinationInfoComponent,
  StopsInfoComponent,
  NumberOfStopsComponent,
  FlightCardPanalsComponent,
  PricePanalComponent,
  BaggagePanalComponent,
  BaggageInfoComponent,
];

/** the flight result card, shared by the results page and the checkout page */
@NgModule({
  declarations: FlightCardComponents,
  imports: [CommonModule, SharedModule],
  exports: FlightCardComponents,
})
export class FlightCardModule {}
