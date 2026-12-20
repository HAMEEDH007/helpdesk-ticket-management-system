import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  email = '';
  password = '';
  showPassword = false;
  message = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onLogin(): void {
    this.message = '';
    this.isLoading = true;

    this.authService
      .login({
        email: this.email,
        password: this.password,
      })
      .subscribe({
        next: (response) => {
          this.isLoading = false;

          if (response.role === 'ADMIN') {
            this.router.navigate(['/admin-dashboard']);
          } else if (response.role === 'SUPPORT_AGENT') {
            this.router.navigate(['/support-dashboard']);
          } else {
            this.router.navigate(['/dashboard']);
          }
        },

        error: (error) => {
          this.isLoading = false;
          this.message = 'Invalid email or password. Please try again.';
        },
      });
  }
}
