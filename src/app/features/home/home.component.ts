import { afterNextRender, Component, ElementRef, inject, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService, FlightSearchService, UserProfileService, VERIFY_TOKEN_STATUS } from 'rp-travel-ui';
import { MostSearchedFlightsService } from './components/flight-deals/most-searched-flights.service';
import { SharedService } from '../../shared/shared.service';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  private subscription = new Subscription();

  /** Space kept between the bottom of the search box and the bottom of the screen. */
  private static readonly HERO_BOTTOM_GAP = 10;

  @ViewChild('hero', { static: true }) private heroRef!: ElementRef<HTMLElement>;
  private heroResizeObserver?: ResizeObserver;
  private onWindowResize = () => this.fitHeroToViewport();
  private zone = inject(NgZone);

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  /** /hotels reuses this page: give it hotel copy instead of the flights pitch */
  get isHotelsPage(): boolean {
    return this.router.url.split('?')[0].toLowerCase() === '/hotels';
  }
  private authService = inject(AuthService);
  private userProfileService = inject(UserProfileService);
  public flightSearchService = inject(FlightSearchService);
  public mostSearchedFlightsService = inject(MostSearchedFlightsService);
  public sharedService = inject(SharedService);

  error = false;
  email = '';
  token = '';

  constructor() {
    // Browser only: shrink the hero image (never grow past the design height) so the
    // whole search box fits above the fold with HERO_BOTTOM_GAP to spare.
    afterNextRender(() => {
      this.zone.runOutsideAngular(() => {
        this.heroResizeObserver = new ResizeObserver(() => this.fitHeroToViewport());
        this.heroResizeObserver.observe(this.heroRef.nativeElement);
        window.addEventListener('resize', this.onWindowResize, { passive: true });
        this.fitHeroToViewport();
      });
    });
  }

  private fitHeroToViewport(): void {
    const hero = this.heroRef?.nativeElement;
    const media = hero?.querySelector<HTMLElement>('.hero__media');
    const search = hero?.querySelector<HTMLElement>('.hero__search');
    if (!hero || !media || !search) {
      return;
    }

    const isMobile = window.matchMedia('(max-width: 1100px)').matches;
    const maxMedia = isMobile ? 232 : 560; // design heights
    const minMedia = isMobile ? 190 : 420; // keep room for the hero copy (mobile: CSS min-height, grows with the copy)

    const mediaRect = media.getBoundingClientRect();
    const heroTop = mediaRect.top + window.scrollY;
    // part of the search box that hangs below the image (independent of the image height)
    const searchBelowMedia = search.getBoundingClientRect().bottom - mediaRect.bottom;
    const viewportHeight = document.documentElement.clientHeight;

    const fitted = viewportHeight - heroTop - searchBelowMedia - HomeComponent.HERO_BOTTOM_GAP;
    const height = Math.round(Math.min(maxMedia, Math.max(minMedia, fitted)));

    if (media.style.getPropertyValue('--hero-media-h') !== `${height}px`) {
      media.style.setProperty('--hero-media-h', `${height}px`);
    }
  }

  ngOnInit(): void {
    this.subscription.add(
      this.route.queryParamMap.subscribe((params) => {
        this.email = params.get('email') ?? '';
        this.token = params.get('token') ? decodeURIComponent(params.get('token')!) : '';

        if (this.email && this.token) {
          this.sharedService.isForgetPasswordSheetShowed = true;
          this.authService.verifyResetPasswordToken(this.token, this.email);
        }
      }),
    );

    this.subscription.add(
      this.authService.notify.subscribe({
        next: (status: any) => {
          if (status === VERIFY_TOKEN_STATUS.faild) {
            console.error('Token is not valid');
            this.sharedService.isForgetPasswordSheetShowed = false;
          }
        },
      }),
    );

    this.subscription.add(
      this.userProfileService.notify.subscribe({
        next: () => {
          if (
            this.userProfileService.user?.email &&
            this.userProfileService.user.email.toLowerCase() !== this.email.toLowerCase() &&
            this.email.toLowerCase()
          ) {
            this.authService.removeToken();
            this.sharedService.isForgetPasswordSheetShowed = false;
          }
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.heroResizeObserver?.disconnect();
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onWindowResize);
    }
  }
}
