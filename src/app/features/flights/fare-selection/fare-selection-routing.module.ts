import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FareSelectionComponent } from './fare-selection.component';
import { MobileFareSelectionComponent } from './mobile-fare-selection/mobile-fare-selection.component';
import { FareSelectionSwitchComponent } from './fare-selection.switch';

const routes: Routes = [
  {
    path: '',
    component: FareSelectionSwitchComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FareSelectionRoutingModule {}
