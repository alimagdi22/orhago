import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { AirlineInfoComponent } from './components/airline-info/airline-info.component';
import { MobileAirlineInfoComponent } from './components/airline-info/mobile-airline-info/mobile-airline-info.component';
import { AirlineInfoSwitchComponent } from './components/airline-info/airline-info.switch';
import { MobileHomeComponent } from './mobile-home/mobile-home.component';
import { HomeSwitchComponent } from './home.switch';

const routes: Routes = [
  { path: '', component: HomeSwitchComponent },
  { path: 'airlines/:slug', component: AirlineInfoSwitchComponent },
  { path: 'airline/:slug', component: AirlineInfoSwitchComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
