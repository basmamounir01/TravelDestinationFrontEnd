import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';
import { Destination } from '../../models/destination/destination-module';

@Injectable({
  providedIn: 'root',
})
export class DestinationService {
  private apiUrl = 'http://localhost:8080/destinations';
  private externalUrl = 'http://localhost:8080/externalDestinations';
  
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);

  private getAuthHeaders(): HttpHeaders {
    let token = '';
    
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('token') || '';
    }

    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  importDestinationByCountry(countryName: string): Observable<any> {
    return this.http.post(`${this.externalUrl}/import?country=${countryName}`, {}, {
      headers: this.getAuthHeaders()
    });
  }

  fetchExternalDestinations(): Observable<any> {
    return this.http.get(this.externalUrl, {
      headers: this.getAuthHeaders()
    });
  }

  importDestinations(data: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/bulk`, data, {
      headers: this.getAuthHeaders()
    });
  }

  getDestinations(): Observable<any> {
    return this.http.get(this.apiUrl, {
      headers: this.getAuthHeaders()
    });
  }

  addDestination(dest: any): Observable<any> {
    return this.http.post(this.apiUrl, dest, {
      headers: this.getAuthHeaders()
    });
  }

  deleteDestination(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }
   
  getDestinationById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }
   
  updateDestination(id: number, dest: Destination): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}`, dest, {
      headers: this.getAuthHeaders()
    });
  }
}