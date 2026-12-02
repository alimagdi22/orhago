import { Component, inject, Input, OnInit, output } from '@angular/core';
import { HotelRoomsService, HotelSearchService, packages, room, amenties } from 'rp-hotels-ui';
import { IMainButton } from '../../../../../shared/models/flights/mainButton.model';
import { MatDialog } from '@angular/material/dialog';
import { AmenitiesComponent } from './amenities/amenities.component';
import { CancellationPolicyComponent } from '../cancellation-policy/cancellation-policy.component';
import { TranslateService } from '@ngx-translate/core';
import { SharedService } from '../../../../../shared/shared.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrl: './rooms.component.scss',
  host: {},
})
export class RoomsComponent implements OnInit {
  @Input({ required: true }) package!: packages;
  @Input({ required: true }) index = -1;
  @Input({ required: true }) currency = '';
  @Input({ required: true }) nightsNumber = 0;
  sharedService = inject(SharedService);
  selectRoom = output<string>();

  public bookNowButton: IMainButton = {
    height: '44px',
    width:'147px',
    borderRadius: '6px',
    fontSize:'18px',
  };
  public guests = '';
  public nights = '';

  private hotelRoomsService = inject(HotelRoomsService);
  private hotelSearchService = inject(HotelSearchService);
  private dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private translateService = inject(TranslateService);

  ngOnInit() {
    const guests = this.hotelSearchService.HotelSearchForm.get('guestInfo')?.value as {adult: number, child: number}[];
    if(guests) {
      let guestsNumber = 0;
      const isCurrentLangEnglish = this.translateService.currentLang === 'en';

      guests.forEach(guest => {
        guestsNumber += (guest.adult + guest.child);
      })

      this.guests = guestsNumber > 1 ?
      `${guestsNumber} ${isCurrentLangEnglish ? 'Guests' : 'ضيوف'}` :
      `${guestsNumber} ${isCurrentLangEnglish ? 'Guest' : 'ضيف'}`;

      this.nights = this.nightsNumber > 1 ?
      `${this.nightsNumber} ${isCurrentLangEnglish ? 'Nights' : 'ليالي'}` :
      `${this.nightsNumber} ${isCurrentLangEnglish ? 'Night' : 'ليله'}`;
    }
  }

  onSelectRoom(packageKey: string | number) {
    if (packageKey !== undefined && packageKey !== null) {
      this.selectRoom.emit(packageKey.toString());
    }
  }

  showAllAmenities(amenties: amenties[]) {
    this.dialog.open(AmenitiesComponent, {
      data: {
        dismiss: () => this.dialog.closeAll(),
        amenties
      },
      width: '50vw',
      height: '80vh',
      minWidth: '350px'
    });
  }

  /** Inline rules on the room/package (used only for the "free cancellation until" label) */
  getCancellationRules(targetRoom: any): any[] | null {
    if (!targetRoom) return null;
    const rules =
      targetRoom.cancellationRules ||
      targetRoom.CancellationRules ||
      targetRoom.CancelPolicies ||
      targetRoom.cancelPolicies ||
      targetRoom.CancellationPolicies ||
      targetRoom.cancellationPolicies ||
      (this.package as any)?.CancellationRules ||
      (this.package as any)?.cancellationRules ||
      (this.package as any)?.CancelPolicies;
    return rules && rules.length ? rules : null;
  }

  /** Opens the cancellation popup and loads the policy of this room from the cancel policy API */
  openCancellationModal(targetRoom: room): void {
    const { searchId, hotelId, providerId } = this.route.snapshot.queryParams;

    // Clear the previous room's policy so it is never shown while the new one loads
    this.hotelRoomsService.cancelPolicy = [];
    this.hotelRoomsService.getCancelPolicy(
      searchId,
      hotelId,
      targetRoom.RoomIndex,
      this.package.PackageKey,
      providerId
    );

    this.dialog.open(CancellationPolicyComponent, {
      data: { fromApi: true },
      width: '90%',
      maxWidth: '600px',
      autoFocus: false,
    });
  }

  get amenities() {
    return this.hotelRoomsService.roomsData.Amenities;
  }

  mealLabel(meal: string): string {
    const value = (meal || '').toLowerCase();
    if (value.includes('breakfast')) return 'hotelFlow.breakfastIncluded';
    if (value.includes('half')) return 'hotelFlow.halfBoard';
    if (value.includes('room')) return 'hotelFlow.roomOnly';
    return meal;
  }

  freeUntil(targetRoom: room): string {
    const rules = this.getCancellationRules(targetRoom) || [];
    const free = rules.find((rule) => Number(rule?.Price ?? rule?.Cost) === 0 && rule?.ToDate);
    if (!free?.ToDate) return '';
    const date = new Date(free.ToDate);
    return Number.isNaN(date.getTime())
      ? String(free.ToDate)
      : date.toLocaleString(this.translateService.currentLang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
  }

  titleCase(value?: string): string {
    const text = String(value || '');
    return text === text.toUpperCase()
      ? text.toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase())
      : text;
  }

  get perNight(): number {
    const total = Number(this.package?.TotalSellPrice) || 0;
    return this.nightsNumber > 1 ? total / this.nightsNumber : total;
  }
}
