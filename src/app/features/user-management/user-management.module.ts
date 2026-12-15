import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { SideNavContentComponent } from './components/side-nav-content/side-nav-content.component';
import { UserManagementRoutingModule } from './user-management-routing.module';
import { UserManagementComponent } from './user-management.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { FlightBookingComponent } from './components/flight-booking/flight-booking.component';
import { HotelsBookingComponent } from './components/hotels-booking/hotels-booking.component';
import { FlightCardComponent } from './components/flight-card/flight-card.component';
import { HotelCardComponent } from './components/hotel-card/hotel-card.component';
import { TicketsComponent } from './components/flight-card/tickets/tickets.component';
import { MobileFlightBookingComponent } from './components/flight-booking/mobile-flight-booking/mobile-flight-booking.component';
import { FlightBookingSwitchComponent } from './components/flight-booking/flight-booking.switch';
import { MobileBookingFlightCardComponent } from './components/flight-card/mobile-booking-flight-card/mobile-booking-flight-card.component';
import { MobileBookingHotelCardComponent } from './components/hotel-card/mobile-booking-hotel-card/mobile-booking-hotel-card.component';
import { MobileHotelsBookingComponent } from './components/hotels-booking/mobile-hotels-booking/mobile-hotels-booking.component';
import { HotelsBookingSwitchComponent } from './components/hotels-booking/hotels-booking.switch';
import { MobileUserProfileComponent } from './components/user-profile/mobile-user-profile/mobile-user-profile.component';
import { UserProfileSwitchComponent } from './components/user-profile/user-profile.switch';
import { MobileUserManagementComponent } from './mobile-user-management/mobile-user-management.component';
import { UserManagementSwitchComponent } from './user-management.switch';

@NgModule({
  declarations: [
    UserManagementComponent, MobileUserManagementComponent, UserManagementSwitchComponent,
    SideNavContentComponent,
    UserProfileComponent, MobileUserProfileComponent, UserProfileSwitchComponent,
    FlightBookingComponent, MobileFlightBookingComponent, FlightBookingSwitchComponent,
    HotelsBookingComponent, MobileHotelsBookingComponent, HotelsBookingSwitchComponent,
    FlightCardComponent, MobileBookingFlightCardComponent,
    HotelCardComponent, MobileBookingHotelCardComponent,
    TicketsComponent,
  ],
  imports: [CommonModule, UserManagementRoutingModule, SharedModule],
})
export class UserManagementModule {}
