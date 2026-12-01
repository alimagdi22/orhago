import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-popular-airlines',
  templateUrl: './popular-airlines.component.html',
  styleUrl: './popular-airlines.component.scss',
  host: {
    'ngSkipHydration': 'true',
  },
})
export class PopularAirlinesComponent implements OnInit {
  http = inject(HttpClient);
  router = inject(Router);
  translate = inject(TranslateService);

  popularAirlines: any[] = [];
  isLoading = true;
  readonly skeletons = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  ngOnInit(): void {
    this.fetchAirlines();
  }

  getAirlineName(airline: any): string {
    if (airline?.allAirlineInfoDtos && airline.allAirlineInfoDtos.length > 0) {
      const langIdx = this.translate.currentLang === 'ar' ? 1 : 0;
      return (
        airline.allAirlineInfoDtos[langIdx]?.airlineName ||
        airline.allAirlineInfoDtos[0]?.airlineName ||
        airline.slug
      );
    }
    return airline?.slug || 'Airline';
  }

  fetchAirlines(): void {
    this.isLoading = true;
    this.http.get<any>('https://cms.travasky.com/api/GetAllAirLines').subscribe({
      next: (res) => {
        if (res && res.returnObject) {
          this.popularAirlines = res.returnObject.map((item: any) => ({
            ...item,
            airlineLogo: item.airlineLogo ? item.airlineLogo.replace(/\\/g, '/') : item.airlineLogo,
          }));
        }
        this.isLoading = false;
      },
      error: () => {
        this.http.get<any>('http://154.41.209.93:3016/api/GetAllAirLines').subscribe({
          next: (res) => {
            if (res && res.returnObject) {
              this.popularAirlines = res.returnObject.map((item: any) => ({
                ...item,
                airlineLogo: item.airlineLogo ? item.airlineLogo.replace(/\\/g, '/') : item.airlineLogo,
              }));
            }
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error fetching airlines:', err);
            this.isLoading = false;
          },
        });
      },
    });
  }

  /** Brings the hero search box back into view. */
  scrollToSearch(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navigateToAirline(slug: string): void {
    if (slug) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      this.router.navigate([`/airline/${slug}`]);
    }
  }
}
