import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';

@Component({
  imports: [CommonModule],
  selector: 'app-trip-card',
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {
  trip = input.required<Trip>();

  // Setup services
  constructor(
    private router: Router,
    private tripDataService: TripData,
    private authenticationService: Authentication
  ) {}

  // Check if the user is logged in
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // Open the selected trip for editing
  public editTrip(trip: Trip): void {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  // Delete the selected trip
  public deleteTrip(trip: Trip): void {
    this.tripDataService.deleteTrip(trip.code)
      .subscribe({
        next: () => {
          window.location.reload();
        },
        error: (error) => {
          console.log('Error:', error);
        }
      });
  }
}
