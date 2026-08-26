import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  isRegister = false;
  username = '';
  email = '';
  password = '';

  // ADD THIS LINE:
  errorMessage: string | null = null;

  onSubmit(): void {
    // Clear previous errors on submit attempt
    this.errorMessage = null;

    const action = this.isRegister
      ? this.authService.register({ username: this.username, email: this.email, password: this.password })
      : this.authService.login({ username: this.username, password: this.password });

    action.subscribe({
      next: () => this.router.navigate(['/game']),
      error: (err) => {
        console.log('error', err);
        // Catches the error message sent by Spring Boot's GlobalExceptionHandler
        this.errorMessage = err.error?.message || 'Authentication failed!';
        this.cdr.detectChanges();
      }
    });
  }
}