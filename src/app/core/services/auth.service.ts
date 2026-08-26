import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly API_URL = 'http://localhost:8080/api/auth';

  token = signal<string | null>(localStorage.getItem('jwt_token'));
  currentUser = signal<string | null>(localStorage.getItem('username'));

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, credentials).pipe(
      tap(res => this.handleSuccess(res))
    );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register`, userData).pipe(
      tap(res => this.handleSuccess(res))
    );
  }

  logout(): void {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('username');
    this.token.set(null);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.token();
  }

  private handleSuccess(res: AuthResponse): void {
    localStorage.setItem('jwt_token', res.token);
    localStorage.setItem('username', res.username);
    this.token.set(res.token);
    this.currentUser.set(res.username);
  }

  // Method to retrieve token for the HTTP interceptor
  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }
}