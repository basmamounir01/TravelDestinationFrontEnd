import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private wishlistItems = signal<any[]>([]);
  
  wishlistCount = computed(() => this.wishlistItems().length);
  items = computed(() => this.wishlistItems());

  loadFavorites() {
    this.http.get<any[]>('/favorites').subscribe({
      next: (data) => {
        this.wishlistItems.set(data || []);
      },
      error: (err) => console.error('Error loading favorites:', err)
    });
  }

  toggleWishlist(item: any) {
    const current = this.wishlistItems();
    const exists = this.isInWishlist(item);
    const itemId = item.id || item._id; 

    if (exists) {
      this.wishlistItems.set(current.filter(i => {
        if (i.id && itemId) return i.id !== itemId;
        return i.country !== item.country;
      }));
      
      if (itemId) {
        this.http.delete(`/favorites/${itemId}`).subscribe({
          error: (err) => {
            console.error('API Error: Reverting UI', err);
            this.wishlistItems.set(current); 
          }
        });
      }
    } else {
      this.wishlistItems.set([...current, item]);

      if (itemId) {
        this.http.post(`/favorites/${itemId}`, {}).subscribe({
          error: (err) => {
            console.error('API Error: Reverting UI', err);
            this.wishlistItems.set(current); 
          }
        });
      }
    }
  }

  isInWishlist(item: any): boolean {
    if (!item) return false;
    return this.wishlistItems().some(i => {
      if (i.id && item.id) return i.id === item.id;
      return i.country === item.country;
    });
  }

  navigateToWishlist() {
    this.router.navigate(['/user/wishlist']);
  }
}