import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Destination } from '../../../models/destination/destination-module';
import { DestinationService } from '../../../service/destination/destination-service';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './destinations.html',
  styleUrl: './destinations.css',
})
export class Destinations implements OnInit {
  destinations: Destination[] = [];
  isLoading = true;

  constructor(
    private router: Router,
    private destinationService: DestinationService,
  ) {}

  ngOnInit(): void {
    this.loadDestinations();
  }

  loadDestinations(): void {
    this.isLoading = true;
    this.destinationService.getDestinations().subscribe({
      next: (response: any) => {
        console.log('Raw Data Received:', response);

        if (response && response.success && response.data) {
          this.destinations = response.data;
        } else {
          this.destinations = [];
        }

        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching destinations', err);
        this.isLoading = false;
      },
    });
  }

  onAddDestination() {
    this.router.navigate(['/admin/add-destination']);
  }

  onFetchFromAPI() {
    this.router.navigate(['/admin/bulk-upload']);
  }

  onEdit(id: number | undefined) {
    if (id) {
      this.router.navigate(['/admin/add-destination', id]);
    }
  }

  onDelete(id: number | undefined) {
    if (id && confirm('Are you sure you want to delete this destination?')) {
      this.destinationService.deleteDestination(id).subscribe({
        next: () => {
          this.destinations = this.destinations.filter((d) => d.id !== id);
        },
        error: (err) => console.error('Delete failed', err),
      });
    }
  }
}
