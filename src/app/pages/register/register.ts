import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../service/auth/auth';
import Swal, { SweetAlertResult } from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private authService = inject(Auth);
  private router = inject(Router);

  registerUser = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: ''
  };

  onRegister() {
    this.authService.register(this.registerUser).subscribe({
      next: (response: any) => {
        const successMsg = response.message || 'Account Created Successfully!';
        Swal.fire({
          title: 'Success!',
          text: successMsg,
          icon: 'success',
          confirmButtonText: 'Go to Login',
          confirmButtonColor: '#3498db'
        }).then((result: SweetAlertResult) => {
          if (result.isConfirmed) {
            this.router.navigate(['/login']);
          }
        });
      },
      error: (err) => {
        const errorMsg = err.error?.message || err.error || 'Something went wrong.';
        Swal.fire({
          title: 'Error!',
          text: errorMsg,
          icon: 'error',
          confirmButtonText: 'Try Again',
          confirmButtonColor: '#ff4d4d'
        });
      }
    });
  }
}