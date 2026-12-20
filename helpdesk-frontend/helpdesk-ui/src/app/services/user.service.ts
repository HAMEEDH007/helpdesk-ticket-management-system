import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SupportAgent {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getSupportAgents(): Observable<SupportAgent[]> {
    return this.http.get<SupportAgent[]>(
      `${this.apiUrl}/support-agents`
    );
  }
}