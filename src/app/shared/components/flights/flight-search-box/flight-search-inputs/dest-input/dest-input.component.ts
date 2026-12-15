import { Component } from '@angular/core';
import { MatOptionSelectionChange } from '@angular/material/core';
import { IAirPortTranslated } from '../../../../../../core/models/airport.model';
import { DestInputBase, TDestinations } from './dest-input.base';

export type { TDestinations } from './dest-input.base';

/** Desktop: the user types in the field and picks from the dropdown under it. */
@Component({
  standalone: false,
  selector: 'app-dest-input',
  templateUrl: './dest-input.component.html',
  styleUrl: './dest-input.component.scss'
})
export class DestInputComponent extends DestInputBase {
  get showRecommended(): boolean {
    return (
      !this.isLoading &&
      !this.cities.length &&
      !String(this.flightItem.get(this.destination)?.value || '').trim()
    );
  }

  onClickDestBox() {
    this.isFocused = true;
    setTimeout(() => {
      if (this.destinationInput?.nativeElement) {
        this.destinationInput.nativeElement.focus();
        this.destinationInput.nativeElement.select();
      }

      if (this.isLoading || this.cities.length) {
        this.closeRecommendedMenu();
        return;
      }

      const inputValue = String(this.flightItem.get(this.destination)?.value || '').trim();
      if (!inputValue) {
        const trigger = this.menuTrigger?.first;
        if (trigger && !trigger.menuOpen) {
          trigger.openMenu();
        }
      }
    }, 0);
  }

  onInputDirection(dest: TDestinations, index: number): void {
    this.isFocused = true;

    this.flightSearchService.flightsArray
      .at(index)
      .get(dest === 'departing' ? 'isDepartingSelected' : 'isLandingSelected')
      ?.setValue(false);

    const searchString = this.flightSearchService.flightsArray.at(index).get(dest)?.value;
    const term = String(searchString || '').trim();

    if (!searchString) {
      this.sharedService.selectedDestions[index][dest === 'departing' ? 'departingCity' : 'landingCity'] = null;
    }

    this.suppressRecommended = !!term;
    if (term) {
      this.closeRecommendedMenu();
    }

    this.samePlaceError = false;

    if (term) {
      this.isLoading = true;
      this.cities = [];
    } else {
      this.isLoading = false;
      this.cities = [];
    }

    this.searchSubject.next(searchString);
  }

  onAutocompleteOptionSelected(
    event: MatOptionSelectionChange,
    city: IAirPortTranslated,
    index: number,
    isCitySelection: boolean,
  ): void {
    if (!event.isUserInput || !event.source.selected) return;
    if (this.blurTimer) {
      clearTimeout(this.blurTimer);
      this.blurTimer = null;
    }
    this.onSelectDestintation(this.destination, city, index, isCitySelection);
  }
}
