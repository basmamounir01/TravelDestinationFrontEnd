import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { DestinationService } from '../../../service/destination/destination-service';

@Component({
  selector: 'app-bulk-upload',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, DecimalPipe],
  templateUrl: './bulk-upload.html',
  styleUrl: './bulk-upload.css'
})
export class BulkUpload {
  private destinationService = inject(DestinationService);
  private cdr = inject(ChangeDetectorRef);
  
  allFetchedDestinations: any[] = []; 
  destinations: any[] = [];           
  isLoading = false;
  isImporting = false;

  currentPage = 1;
  pageSize = 10; 
  totalPages = 0;

  get selectedCount(): number {
    return this.allFetchedDestinations.filter(d => d.selected).length;
  }

  selectAll() {
    this.allFetchedDestinations.forEach(d => d.selected = true);
    this.updateDisplayList();
  }

  deselectAll() {
    this.allFetchedDestinations.forEach(d => d.selected = false);
    this.updateDisplayList();
  }

  onFetch() {
    this.isLoading = true;
    this.destinationService.fetchExternalDestinations().subscribe({
      next: (response) => {
        if (response && response.data) {
          this.allFetchedDestinations = response.data.map((dest: any) => ({
            code: dest.flag || dest.flags?.png,
            name: dest.name?.common || dest.country,
            city: Array.isArray(dest.capital) ? dest.capital[0] : dest.capital,
            region: dest.region,
            selected: false,
            image: dest.flags?.png || dest.image,
            population: dest.population
          }));
          
          this.totalPages = Math.ceil(this.allFetchedDestinations.length / this.pageSize);
          this.currentPage = 1;
          this.updateDisplayList();
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  updateDisplayList() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.destinations = this.allFetchedDestinations.slice(startIndex, endIndex);
    this.cdr.detectChanges();
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updateDisplayList();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updateDisplayList();
    }
  }

  onImport() {
    const selectedDestinations = this.allFetchedDestinations.filter(d => d.selected);
    if (selectedDestinations.length === 0) return;

    this.isImporting = true;
    
    const importRequests = selectedDestinations.map(dest => 
      this.destinationService.importDestinationByCountry(dest.name)
    );

    forkJoin(importRequests).subscribe({
      next: (results) => {
        alert('Import Successful!');
        this.deselectAll();
        this.isImporting = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isImporting = false;
        this.cdr.detectChanges();
      }
    });
  }
}