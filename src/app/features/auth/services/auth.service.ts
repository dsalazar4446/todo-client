import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { LoginUserResponse, User } from '../model/user.model';
import { environment } from '../../../../environments/environment';
import { ApiResponse } from '../../../shared/model/api-response.model';
import { ApiError } from '../../../shared/model/api-error.model';



type LoginResponse = { user: User; token?: string };

const STORAGE_KEYS = {
  USER: "app_user",
  TOKEN: "auth_token",
};

@Injectable({ providedIn: "root" })
export class AuthService {
  private readonly baseUrl = `${environment.apiUrl}/users`;

  currentUser = signal<User | null>(this.restoreUser());

  constructor(private http: HttpClient) {}

  getUserByEmail(email: string): Observable<LoginUserResponse | null> {
    return this.http.get<LoginUserResponse>(`${this.baseUrl}/${email}`).pipe(
      map((res) => res ?? null),
      catchError((err: ApiError) => throwError(() => err))
    );
  }

  createUser(email: string): Observable<LoginUserResponse | null> {
    return this.http.post<LoginResponse>(this.baseUrl, { email }).pipe(
      map((res) => {
        console.log(res);

        if (res) this.persistSession(res);
        return res as LoginUserResponse;
      }),
      catchError((err: ApiError) => throwError(() => err))
    );
  }

  // ---------- Session ----------
  saveSession(user: User, token?: string) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    if (token) localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    this.currentUser.set(user);
  }

  private persistSession(res: LoginResponse) {
    if (res.user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(res.user));
      this.currentUser.set(res.user);
    }
    if (res.token) localStorage.setItem(STORAGE_KEYS.TOKEN, res.token);
  }

  getToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.TOKEN);
  }

  getUser(): User | null {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    return !this.isTokenExpired(token);
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    this.currentUser.set(null);
  }

  private restoreUser(): User | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }

  private decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch {
      return null;
    }
  }

  private isTokenExpired(token: string): boolean {
    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) return true;
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp < now;
  }
}