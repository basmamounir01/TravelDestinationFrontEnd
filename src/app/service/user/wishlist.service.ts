import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private wishlistItems = signal<any[]>([]);
  
  wishlistCount = computed(() => this.wishlistItems().length);
  items = computed(() => this.wishlistItems());

  constructor(private router: Router) {}

  toggleWishlist(item: any) {
    const current = this.wishlistItems();
    const index = current.findIndex(i => i.name === item.name);

    if (index === -1) {
      this.wishlistItems.set([...current, item]);
    } else {
      this.wishlistItems.set(current.filter(i => i.name !== item.name));
    }
  }

  isInWishlist(name: string) {
    return this.wishlistItems().some(i => i.name === name);
  }

  navigateToWishlist() {
    this.router.navigate(['/user/wishlist']);
  }

  private likedItems = new Set<string>();

  addToWishlist(itemName: string) {
    if (!this.likedItems.has(itemName)) {
      this.likedItems.add(itemName);
     //  this.wishlistCount.update(count => count + 1);
      return true;
    }
    return false;
  }

  isItemLiked(itemName: string): boolean {
    return this.likedItems.has(itemName);
  }
}