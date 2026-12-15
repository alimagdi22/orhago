import { EventEmitter, Output, OnInit, OnDestroy, inject, Directive } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../../../shared.service';
import { Subscription } from 'rxjs';

@Directive()
export abstract class SearchBoxHeaderBase implements OnInit, OnDestroy {
  @Output() tabChanged = new EventEmitter<number>();
  sharedService = inject(SharedService);
  private router = inject(Router);
  private subscription = new Subscription();

  activeIndex = 0;

  readonly tabs = [
    { index: 0, label: 'home.search.flights' },
    { index: 1, label: 'home.search.hotels' },
    // Cars, Transfers and Packages come back here once those searches are built (QA F04):
    // { index: 2, label: 'home.search.cars' },
    // { index: 3, label: 'home.search.transfers' },
    // { index: 4, label: 'home.search.packages' },
  ];

  ngOnInit(): void {
    if (this.router.url.toLowerCase().includes('hotels')) {
      this.onClickTab(1);
    }

    this.subscription.add(
      this.sharedService.popularCitySelected.subscribe(() => {
        this.onClickTab(1);
      }),
    );
  }

  onClickTab(tabIndex: number): void {
    this.activeIndex = tabIndex;
    this.tabChanged.emit(tabIndex);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
