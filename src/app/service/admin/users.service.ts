import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private apiUrl = 'http://localhost:8080/users';
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);

  private getAuthHeaders(): HttpHeaders {
    let token = '';
    if (typeof window !== 'undefined') {
      token = localStorage.getItem('token') || '';
      console.log('Current Token in Service:', token ? 'Found' : 'Not Found');
    }
    return new HttpHeaders({
      'Authorization': `Bearer ${token.trim()}`
    });
  }
  getAllUsers(): Observable<any> {
     return this.http.get(this.apiUrl);
   }
   
   deleteUser(userId: number): Observable<any> {
     return this.http.delete(`${this.apiUrl}/${userId}`, { headers: this.getAuthHeaders() });
   }
   
   updateStatus(userId: number, status: boolean): Observable<any> {
     const params = new HttpParams().set('status', status.toString());
     return this.http.put(`${this.apiUrl}/${userId}`, null, { 
       headers: this.getAuthHeaders(),
       params: params 
     });
   }
   
   updateRole(userId: number, role: string): Observable<any> {
     const params = new HttpParams().set('role', role);
     return this.http.patch(`${this.apiUrl}/${userId}`, null, { 
       headers: this.getAuthHeaders(),
       params: params 
     });
   }
}