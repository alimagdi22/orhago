import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../shared/shared.module';
import { FareSelectionRoutingModule } from './fare-selection-routing.module';
import { FareSelectionComponent } from './fare-selection.component';
import { FareOptionCardComponent } from './fare-option-card/fare-option-card.component';
import { MobileFareSelectionComponent } from './mobile-fare-selection/mobile-fare-selection.component';
import { FareSelectionSwitchComponent } from './fare-selection.switch';

@NgModule({
  declarations: [FareSelectionComponent, MobileFareSelectionComponent, FareSelectionSwitchComponent, FareOptionCardComponent],
  imports: [CommonModule, SharedModule, FareSelectionRoutingModule],
})
export class FareSelectionModule {}
