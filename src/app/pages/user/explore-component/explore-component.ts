import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { WishlistService } from '../../../service/user/wishlist.service';
import { DestinationService } from '../../../service/destination/destination-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-explore-component',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './explore-component.html',
  styleUrl: './explore-component.css',
})
export class ExploreComponent implements OnInit {
  wishlistService = inject(WishlistService);
  private destinationService = inject(DestinationService);

  destinations: any[] = [];
  filteredDestinations: any[] = []; 
  searchQuery: string = '';
  ngOnInit(): void {
    this.loadDestinations();
  }

  private cdr = inject(ChangeDetectorRef);

 
   onSearchChange() {
     const query = this.searchQuery.toLowerCase();
     this.filteredDestinations = this.destinations.filter(dest => 
       dest.country.toLowerCase().includes(query) || 
       dest.capital.toLowerCase().includes(query)
     );
   }

  loadDestinations() {
    this.destinationService.getDestinations().subscribe({
      next: (response: any) => {
        if (response && response.data) {
          this.destinations = [...response.data]; 
          this.filteredDestinations = response.data;
          console.log('Data assigned to variable:', this.destinations);
          
          this.cdr.detectChanges(); 
          console.log('UI update forced!');
        }
      },
      error: (err) => console.error('UI Error:', err)
    });
  }

  handleLike(name: string) {
    this.wishlistService.addToWishlist(name);
  }
}