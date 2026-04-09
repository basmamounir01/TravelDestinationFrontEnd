import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Destination } from '../../models/destination/destination-module';

@Injectable({
  providedIn: 'root',
})
export class DestinationService {
  private apiUrl = 'http://localhost:8080/destinations'; 
  private externalUrl = 'http://localhost:8080/externalDestinations';

  constructor(private http: HttpClient) {}

  fetchExternalDestinations(): Observable<any> {
    return this.http.get(this.externalUrl);
  }

  importDestinations(data: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/bulk`, data);
  }

  getDestinations(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  deleteDestination(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
   
  getDestinationById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
   
  updateDestination(id: number, dest: Destination): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, dest);
  }
}