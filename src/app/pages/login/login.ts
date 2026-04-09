import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../service/auth/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(Auth);
  private router = inject(Router);

  loginUser = {
    email: '',
    password: ''
  };

  onLogin() {
     this.authService.login(this.loginUser).subscribe({
       next: (response: any) => {
         const token = response.data;
         localStorage.setItem('token', token);
 
         this.authService.getUserRole().subscribe({
           next: (roleRes: any) => {
             const userRole = roleRes.data;
 
             Swal.fire({
               title: 'Welcome Back!',
               text: response.message || 'Logged in successfully',
               icon: 'success',
               timer: 1500,
               showConfirmButton: false
             });
 
             if (userRole === 'ADMIN') {
               this.router.navigate(['admin/destinations'], { replaceUrl: true });
             } else {
               this.router.navigate(['user/explore'], { replaceUrl: true });
             }
           },
           error: (roleErr) => {
             console.error('Role Fetch Error:', roleErr);
             Swal.fire({
               title: 'Role Error',
               text: 'Could not fetch user role. Check your backend.',
               icon: 'error'
             });
           }
         });
       },
       error: (err) => {
         const errorMsg = err.error?.message || 'Invalid email or password';
         Swal.fire({
           title: 'Login Failed',
           text: errorMsg,
           icon: 'error',
           confirmButtonColor: '#ff4d4d'
         });
       }
     });
   }
}