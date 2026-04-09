import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { Destinations } from './pages/admin/destinations/destinations';
import { AddDestination } from './pages/admin/add-destination/add-destination';
import { BulkUpload } from './pages/admin/bulk-upload/bulk-upload';
import { ExploreComponent } from './pages/user/explore-component/explore-component';
import { UserComponent } from './pages/user/user-component/user-component';
import { WishlistComponent } from './pages/user/wishlist.component/wishlist.component';
import { UsersManagement } from './pages/admin/users-management/users-management';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    {path: 'admin', 
    component: Dashboard,
    children: [
      { path: 'destinations', component: Destinations },
      { path: 'add-destination', component: AddDestination },
      { path: 'add-destination/:id', component: AddDestination },
      { path: 'bulk-upload', component: BulkUpload },
      { path: 'users', component: UsersManagement },
      { path: '', redirectTo: 'destinations', pathMatch: 'full' } 
    ]
  },
{
  path: 'user',
  component: UserComponent,
  children: [
    { path: 'explore', component: ExploreComponent },
    { path: 'wishlist', component: WishlistComponent },
    { path: '', redirectTo: 'explore', pathMatch: 'full' }
  ]
},
{ path: '', redirectTo: 'user/explore', pathMatch: 'full' }
]
