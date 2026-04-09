import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DestinationService } from '../../../service/destination/destination-service';

@Component({
  selector: 'app-add-destination',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink], 
  templateUrl: './add-destination.html',
  styleUrl: './add-destination.css',
})
export class AddDestination implements OnInit {
     destinationId: number | null = null;
     isEditMode = false;

     destination: any = { 
       country: '', 
       capital: '', 
       region: '', 
       population: 0, 
       currency: '', 
       flag: '', 
       description: '', 
       image: '' 
     };
   
     constructor(
       private route: ActivatedRoute, 
       private destinationService: DestinationService,
       private router: Router
     ) {}
   
     ngOnInit() {
       const id = this.route.snapshot.paramMap.get('id');
       if (id) {
         this.destinationId = +id;
         this.isEditMode = true;
         this.loadDestinationData(this.destinationId);
       }
     }
   
     loadDestinationData(id: number) {
       this.destinationService.getDestinationById(id).subscribe(response => {
          console.log('Edit Data:', response); 
         this.destination = response.data || response; 
       });
     }
   
     onSubmit() {
       if (this.isEditMode && this.destinationId) {
         this.destinationService.updateDestination(this.destinationId, this.destination).subscribe({
           next: () => this.router.navigate(['/admin/destinations']),
           error: (err) => console.error('Update failed', err)
         });
       } else {
     //     this.destinationService.addDestination(this.destination).subscribe({
     //       next: () => this.router.navigate(['/admin/destinations']),
     //       error: (err) => console.error('Add failed', err)
     //     });
       }
     }
   }