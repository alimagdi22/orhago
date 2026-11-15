import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GetHotelModule, HotelRoomsService, HotelResultsService } from 'rp-hotels-ui';
import { Subscription } from 'rxjs';
import { SharedService } from '../../../shared/shared.service';
import { HotelsTagsComponent } from './components/hotels-tags/hotels-tags.component';
import { IMainButton } from '../../../shared/models/flights/mainButton.model';

@Component({
  standalone: false,
  selector: 'app-hotels-results',
  templateUrl: './hotels-results.component.html',
  styleUrl: './hotels-results.component.scss',
  providers: [DatePipe]
})
export class HotelsResultsComponent implements OnInit, OnDestroy {
  @ViewChild(HotelsTagsComponent) hotelsTagsComponent!: HotelsTagsComponent;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private datePipe = inject(DatePipe);
  private sanitizer = inject(DomSanitizer);
  private timeoutId: any;
  private subscriptions = new Subscription();
  private lastMapQuery = '';
  private lastMapEmbedUrl?: SafeResourceUrl;

  public translate = inject(TranslateService);
  public sharedService = inject(SharedService);
  public hotelRoomsService = inject(HotelRoomsService);
  public hotelResultsService = inject(HotelResultsService);
  public isSearchVisible = false;
  public isSidebarOpen = false;
  public summaryCity = '';
  public summaryDates = '';
  public summaryNights = 1;
  public summaryAdults = 0;
  public summaryRooms = 1;
  public loadMoreDataButton: IMainButton = {
    width: '100%',
    height: '48px',
    borderRadius: '12px'
  }

  ngOnInit(){
    this.hotelRoomsService.destroyer();

    this.subscriptions.add(
      this.sharedService.toggleHotelSearchNotifier.subscribe(() => {
        this.onSummaryToggle();
      })
    );

    this.subscriptions.add(
      this.route.params.subscribe({
        next: () => {
          let hotelUrlParams = this.router.url.split('/');
          let guestInfo = hotelUrlParams[13];
          let searchRooms = this.hotelResultsService.generateSearchRooms(guestInfo);

          let hotelSearchModel: GetHotelModule = {
            Lang: hotelUrlParams[2],
            Currency: hotelUrlParams[3],
            POS: hotelUrlParams[4],
            sID: hotelUrlParams[5],
            CityName: hotelUrlParams[6],
            Nat: hotelUrlParams[7].split(',')[1],
            DateFrom: hotelUrlParams[9].replace(new RegExp('%20','g'),' '),
            DateTo: hotelUrlParams[10].replace(new RegExp('%20','g'),' '),
            Source:'Direct',
            SearchRooms: searchRooms
          }

          let checkIn = this.datePipe.transform(hotelSearchModel.DateFrom, 'MMMM dd, y');
          let checkOut = this.datePipe.transform(hotelSearchModel.DateTo, 'MMMM dd, y');
          const fromDate = new Date(hotelSearchModel.DateFrom);
          const toDate = new Date(hotelSearchModel.DateTo);
          const nightMs = toDate.getTime() - fromDate.getTime();
          this.summaryNights = Number.isFinite(nightMs) && nightMs > 0
            ? Math.max(1, Math.round(nightMs / 86400000))
            : 1;
          this.summaryCity = decodeURIComponent(hotelSearchModel.CityName || '').replace(/[-_]/g, ' ');
          this.summaryDates = [
            this.datePipe.transform(hotelSearchModel.DateFrom, 'EEE d MMM'),
            this.datePipe.transform(hotelSearchModel.DateTo, 'EEE d MMM'),
          ].filter(Boolean).join(' – ');
          this.summaryRooms = Array.isArray(searchRooms) ? searchRooms.length || 1 : 1;
          this.summaryAdults = Array.isArray(searchRooms)
            ? searchRooms.reduce((total: number, room: { adult?: number; Adult?: number; adults?: number }) =>
                total + Number(room?.adult ?? room?.Adult ?? room?.adults ?? 0), 0)
            : 0;

          this.hotelResultsService.searchID = hotelSearchModel.sID;
          this.hotelResultsService.getHotelDataFromUrl(hotelSearchModel, hotelSearchModel.DateFrom, hotelSearchModel.DateTo);

          let hotelFormDate = JSON.stringify(
            {
              CityId: hotelSearchModel.CityName,
              dateFrom: checkIn,
              dateTo: checkOut
            }
          )
          sessionStorage.setItem('hotelformDate', hotelFormDate)
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  toggleSearch() {
    this.isSearchVisible = !this.isSearchVisible;
  }

  onSummaryToggle() {
    if (typeof window !== 'undefined') {
      const isScrolled = window.scrollY > 50 || document.documentElement.scrollTop > 50;
      if (isScrolled) {
        this.isSearchVisible = true;
        this.sharedService.scrollToTop();
        return;
      }
    }
    this.toggleSearch();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  updateTimeoutSession() {
    this.timeoutId = setTimeout(() => {
        this.sharedService.isSessionTimeoutModalShowed = true;
    }, 1200000);
  }

  get resultsCity(): string {
    return this.titleCase(this.hotelResultsService.hotelDataResponse?.HotelResult?.[0]?.City || this.summaryCity);
  }

  get resultsPlace(): string {
    const country = this.titleCase(this.hotelResultsService.hotelDataResponse?.HotelResult?.[0]?.Country || '');
    return [this.resultsCity, country].filter(Boolean).join(', ');
  }

  get mapQuery(): string {
    const hotel = this.hotelResultsService.hotelDataResponse?.HotelResult?.[0];
    return [hotel?.City, hotel?.Country].filter(Boolean).join(', ');
  }

  get mapEmbedUrl(): SafeResourceUrl | undefined {
    const query = this.mapQuery;
    if (!query) {
      this.lastMapQuery = '';
      this.lastMapEmbedUrl = undefined;
      return undefined;
    }
    if (query === this.lastMapQuery) {
      return this.lastMapEmbedUrl;
    }

    this.lastMapQuery = query;
    this.lastMapEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
    );
    return this.lastMapEmbedUrl;
  }

  openResultsMap() {
    if (!this.mapQuery) return;
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapQuery)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  private titleCase(value: string): string {
    return String(value || '').toLowerCase().replace(/\b\p{L}/gu, (char) => char.toUpperCase());
  }

  onResetFiltersFromFilterComponent() {
    this.hotelResultsService.resetHotelForm();
    this.hotelsTagsComponent?.removeAllFilters();
  }
}
