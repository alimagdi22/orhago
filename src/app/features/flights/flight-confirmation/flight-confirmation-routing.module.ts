import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FlightConfirmationComponent } from './flight-confirmation.component';
import { PreConfirmationComponent } from './components/pre-confirmation/pre-confirmation.component';
import { MobileFlightConfirmationComponent } from './mobile-flight-confirmation/mobile-flight-confirmation.component';
import { FlightConfirmationSwitchComponent } from './flight-confirmation.switch';

const routes: Routes = [
  { path: '', component: PreConfirmationComponent },
  { path: 'confirmation', component: PreConfirmationComponent },
  { path: 'flightConfirmation', component: FlightConfirmationSwitchComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlightConfirmationRoutingModule {}
