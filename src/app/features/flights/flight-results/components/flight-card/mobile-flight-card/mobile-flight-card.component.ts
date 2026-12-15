import { Component } from '@angular/core';
import { trigger, transition, query, style, stagger, animate } from '@angular/animations';
import { FlightCardBase } from '../flight-card.base';

@Component({
  standalone: false,
  selector: 'app-mobile-flight-card',
  templateUrl: './mobile-flight-card.component.html',
  styleUrl: './mobile-flight-card.component.scss',
    animations: [
    trigger('flightAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-10px)' }),
          stagger(100, [
            animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query(':leave', [
          animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
        ], { optional: true })
      ])
    ])
  ]
})
export class MobileFlightCardComponent extends FlightCardBase {}
