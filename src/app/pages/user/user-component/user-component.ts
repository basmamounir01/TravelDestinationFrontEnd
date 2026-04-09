import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { WishlistService } from '../../../service/user/wishlist.service';

@Component({
  selector: 'app-user-component',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive
  ],
  templateUrl: './user-component.html',
  styleUrl: './user-component.css',
})
export class UserComponent {
     constructor(private router: Router) { }
     wishlistService = inject(WishlistService);

     onSignOut() {
          console.log('User signed out');
          this.router.navigate(['/login']);
        }
}
