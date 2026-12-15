import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { SharedModule } from '../../shared/shared.module';
import { FlightDealsComponent } from './components/flight-deals/flight-deals.component';
import { HotelDealsComponent } from './components/hotel-deals/hotel-deals.component';
import { AppAdComponent } from './components/app-ad/app-ad.component';
import { PopularCitiesComponent } from './components/popular-cities/popular-cities.component';
import { PopularAirlinesComponent } from './components/popular-airlines/popular-airlines.component';
import { SiteAdvantagesComponent } from './components/site-advantages/site-advantages.component';
import { FlightDealsCardComponent } from './components/flight-deals/flight-deals-card/flight-deals-card.component';
import { HotelDealsCardComponent } from './components/hotel-deals/hotel-deals-card/hotel-deals-card.component';
import { CalcDiscountPipe } from './components/flight-deals/calc-discount.pipe';
import { AirlineInfoComponent } from './components/airline-info/airline-info.component';
import { MobileAirlineInfoComponent } from './components/airline-info/mobile-airline-info/mobile-airline-info.component';
import { AirlineInfoSwitchComponent } from './components/airline-info/airline-info.switch';
import { MobileFlightDealsCardComponent } from './components/flight-deals/flight-deals-card/mobile-flight-deals-card/mobile-flight-deals-card.component';
import { MobileFlightDealsComponent } from './components/flight-deals/mobile-flight-deals/mobile-flight-deals.component';
import { MobilePopularAirlinesComponent } from './components/popular-airlines/mobile-popular-airlines/mobile-popular-airlines.component';
import { MobileHomeComponent } from './mobile-home/mobile-home.component';
import { HomeSwitchComponent } from './home.switch';

@NgModule({
  declarations: [
    HomeComponent, MobileHomeComponent, HomeSwitchComponent,
    FlightDealsComponent, MobileFlightDealsComponent,
    HotelDealsComponent,
    AppAdComponent,
    PopularCitiesComponent,
    PopularAirlinesComponent, MobilePopularAirlinesComponent,
    SiteAdvantagesComponent,
    FlightDealsCardComponent, MobileFlightDealsCardComponent,
    HotelDealsCardComponent,
    CalcDiscountPipe,
    AirlineInfoComponent, MobileAirlineInfoComponent, AirlineInfoSwitchComponent,
  ],
  imports: [CommonModule, HomeRoutingModule, SharedModule, MatExpansionModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomeModule {}
