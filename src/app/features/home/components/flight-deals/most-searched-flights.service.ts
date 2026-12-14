import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { catchError, of, retry, take, timeout } from 'rxjs';
import { MostSearchedFlightsResponse, SearchCriteria, TerminalAirport } from './interfaces';
import { Router } from '@angular/router';
import { FlightSearchService, HomePageService } from 'rp-travel-ui';
import { SharedService } from '../../../../shared/shared.service';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class MostSearchedFlightsService {
  public isLoading = false;
  public isError = false;
  public isEmpty = false;

  private translate = inject(TranslateService);
  private homePageService = inject(HomePageService);
  private flightSearchService = inject(FlightSearchService);
  private sharedService = inject(SharedService);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private http = inject(HttpClient);
  private router = inject(Router);

  private _mostSearchedFlights: MostSearchedFlightsResponse[] = [];

  getMostSearchedFlights() {
    this.isLoading = true;

    if (this.isBrowser) {
      const mostSearchedFlights = sessionStorage.getItem('mostSearchedFlights');
      if (mostSearchedFlights) {
        try {
          this._mostSearchedFlights = JSON.parse(mostSearchedFlights);
          if (this._mostSearchedFlights.length) {
            this.isLoading = false;
            this.isEmpty = false;
            return;
          }
        } catch {
          // Fallback to fresh HTTP call if cache parse fails
        }
      }
    }

    this.http
      .get<MostSearchedFlightsResponse[]>('https://flightsearch.orhas.com/api/GetCheapestFlights?resCount=5')
      .pipe(
        timeout(10000),
        retry(1),
        take(1),
        catchError(() => {
          return of([]);
        }),
      )
      .subscribe({
        next: (res) => {
          if (this.isBrowser && res && res.length) {
            sessionStorage.setItem('mostSearchedFlights', JSON.stringify(res));
          }

          this._mostSearchedFlights = res || [];
          this.isEmpty = !this._mostSearchedFlights.length;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          this.isError = true;
        },
      });
  }

  goToSearchResults(searchCriteria: SearchCriteria) {
    // if (this.isBrowser) {
    //   localStorage.removeItem('form');
    // }

    const currentLang = String(this.translate.currentLang || searchCriteria.language || 'en')
      .toLowerCase()
      .startsWith('ar')
      ? 'ar'
      : 'en';
    this.translate.use(currentLang);
    this.homePageService.getCountries(searchCriteria.language || currentLang);
    if ((this.sharedService as any).isFirstRequest !== undefined) {
      (this.sharedService as any).isFirstRequest = false;
    }

    const form: any = {
      flightType: '',
      Direct: false,
      Flights: [],
      returnDate: '',
      passengers: {
        adults: 1,
        child: 0,
        infant: 0,
      },
      class: '',
    };

    const departing: any[] = [];
    const landing: any[] = [];

    switch (searchCriteria.flightType) {
      case 'Oneway':
        form.flightType = 'OneWay';
        this.flightSearchService.searchFlight?.get('flightType')?.setValue('OneWay');
        break;
      case 'Roundtrip':
        form.flightType = 'RoundTrip';
        if (searchCriteria.flights?.[1]?.departingOnDate) {
          form.returnDate = searchCriteria.flights[1].departingOnDate;
        }
        this.flightSearchService.searchFlight?.get('flightType')?.setValue('RoundTrip');
        break;
      case 'Multicity':
        form.flightType = 'MultiCity';
        this.flightSearchService.searchFlight?.get('flightType')?.setValue('MultiCity');
        break;
    }

    form.passengers.adults = searchCriteria.adultNum;
    form.passengers.child = searchCriteria.childNum;
    form.passengers.infant = searchCriteria.infantNum;

    this.flightSearchService.searchFlight?.get('passengers.adults')?.setValue(searchCriteria.adultNum);
    this.flightSearchService.searchFlight?.get('passengers.child')?.setValue(searchCriteria.childNum);
    this.flightSearchService.searchFlight?.get('passengers.infant')?.setValue(searchCriteria.infantNum);

    form.class = searchCriteria.selectedFlightClass;

    let flights: string[] = [];
    form.Flights = [];

    if (searchCriteria.flights && searchCriteria.flights.length) {
      searchCriteria.flights.forEach((e: any) => {
        const departingOnDate = new Date(e.departingOnDate);

        const formattedDate = departingOnDate.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: '2-digit',
        });

        flights.push(e.departingFrom + '-' + e.arrivingTo + '-' + formattedDate);

        if (!e.arrivingAirport || !e.departingAirport) {
          return;
        }

        const langKey = this.sharedService.lang || 'en';

        form.Flights.push({
          isDepartingSelected: false,
          isLandingSelected: false,
          departing:
            (e.arrivingAirport[langKey]?.cityName || '') +
            ',' +
            (e.arrivingAirport[langKey]?.airportCode || ''),
          landing:
            (e.arrivingAirport[langKey]?.cityName || '') +
            ',' +
            (e.departingAirport[langKey]?.airportCode || ''),
          departingD: e.departingOnDate,
        });
        departing.push(e.departingAirport);
        landing.push(e.arrivingAirport);
      });
    }

    this.sharedService.scrollToTop();

    this.router.navigate(
      [
        'flight-results',
        searchCriteria.language || currentLang,
        searchCriteria.currency || 'AED',
        searchCriteria.pos || 'UAE',
        searchCriteria.flightType,
        flights.join('_'),
        searchCriteria.searchId,
        'A-' + searchCriteria.adultNum + '-C-' + searchCriteria.childNum + '-I-' + searchCriteria.infantNum,
        searchCriteria.selectedFlightClass,
        searchCriteria.selectDirectFlightsOnly,
        'Airport_Airport',
      ],
      {
        queryParams: {
          cheapestFlights: true,
        },
      },
    );
  }

  get mostSearchedFlights() {
    return this._mostSearchedFlights;
  }

  /** the flights shown in the home page cards */
  get featuredFlights(): MostSearchedFlightsResponse[] {
    return this._mostSearchedFlights.slice(0, 4);
  }

  /** the cheapest of the featured flights, or null when there are none to show */
  get cheapestFlight(): MostSearchedFlightsResponse | null {
    let cheapest: MostSearchedFlightsResponse | null = null;
    let lowest = Infinity;
    for (const flight of this.featuredFlights) {
      const price = this.comparablePrice(flight);
      if (flight.searchCriteria && price > 0 && price < lowest) {
        lowest = price;
        cheapest = flight;
      }
    }
    return cheapest;
  }

  /** name of the city the flight goes to, in the current language */
  destinationCity(flight: MostSearchedFlightsResponse | null): string {
    return this.destinationField(flight, 'cityName') || flight?.searchCriteria?.flights?.[0]?.arrivingTo || '';
  }

  destinationField(flight: MostSearchedFlightsResponse | null, field: keyof TerminalAirport): string {
    const legs = flight?.cheapestAirItinerary?.allJourney?.flights?.[0]?.flightDTO;
    const airport = legs?.[legs.length - 1]?.arrivalTerminalAirport as
      | (TerminalAirport & { en?: TerminalAirport; ar?: TerminalAirport })
      | undefined;
    if (!airport) {
      return '';
    }

    const lang = this.translate.currentLang === 'ar' ? 'ar' : 'en';
    const value = airport[lang]?.[field] || airport[field];
    return typeof value === 'string' ? value : '';
  }

  // discounted price in a common currency, so flights priced in different currencies compare correctly
  private comparablePrice(flight: MostSearchedFlightsResponse): number {
    const price = flight.originalPrice * ((100 - (flight.discountPercentage || 0)) / 100);
    const rate = Number(
      this.homePageService.allCurrency?.find((c) => c.Currency_Code === flight.searchCriteria?.currency)?.rate,
    );
    return rate > 0 ? price / rate : price;
  }
}
