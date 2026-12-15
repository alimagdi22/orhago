import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../../shared/guards/auth.guard';
import { DeactivateGuard } from '../../shared/guards/deactivate.guard';
import { UserManagementComponent } from './user-management.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { FlightBookingComponent } from './components/flight-booking/flight-booking.component';
import { HotelsBookingComponent } from './components/hotels-booking/hotels-booking.component';
import { MobileFlightBookingComponent } from './components/flight-booking/mobile-flight-booking/mobile-flight-booking.component';
import { FlightBookingSwitchComponent } from './components/flight-booking/flight-booking.switch';
import { MobileHotelsBookingComponent } from './components/hotels-booking/mobile-hotels-booking/mobile-hotels-booking.component';
import { HotelsBookingSwitchComponent } from './components/hotels-booking/hotels-booking.switch';
import { MobileUserProfileComponent } from './components/user-profile/mobile-user-profile/mobile-user-profile.component';
import { UserProfileSwitchComponent } from './components/user-profile/user-profile.switch';
import { MobileUserManagementComponent } from './mobile-user-management/mobile-user-management.component';
import { UserManagementSwitchComponent } from './user-management.switch';

const routes: Routes = [
  {
    path: '',
    component: UserManagementSwitchComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'user-profile',
        pathMatch: 'full',
      },
      {
        path: 'user-profile',
        component: UserProfileSwitchComponent,
      },
      {
        path: 'flight-booking',
        component: FlightBookingSwitchComponent,
      },
      {
        path: 'hotels-booking',
        component: HotelsBookingSwitchComponent,
      },
    ],
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserManagementRoutingModule {}
