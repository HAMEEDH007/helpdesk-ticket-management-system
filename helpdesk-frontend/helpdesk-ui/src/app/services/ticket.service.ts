
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketRequest, TicketResponse } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private apiUrl = 'http://localhost:8080/api/tickets';

  constructor(private http: HttpClient) {}

  // Get all tickets (Admin and Support Agent)
  getAllTickets(): Observable<TicketResponse[]> {
    return this.http.get<TicketResponse[]>(this.apiUrl);
  }

  // Get tickets created by the logged-in Employee
  getMyTickets(): Observable<TicketResponse[]> {
    return this.http.get<TicketResponse[]>(
      `${this.apiUrl}/my-tickets`
    );
  }

  // Get tickets assigned to the logged-in Support Agent
  getAssignedTickets(): Observable<TicketResponse[]> {
    return this.http.get<TicketResponse[]>(
      `${this.apiUrl}/assigned-tickets`
    );
  }

  // Get ticket details by ID (Admin and Support Agent)
  getTicketById(id: number): Observable<TicketResponse> {
    return this.http.get<TicketResponse>(
      `${this.apiUrl}/${id}`
    );
  }

  // Get a ticket belonging to the logged-in Employee
  getMyTicketById(id: number): Observable<TicketResponse> {
    return this.http.get<TicketResponse>(
      `${this.apiUrl}/my-tickets/${id}`
    );
  }

  // Create a new ticket
  createTicket(ticket: TicketRequest): Observable<TicketResponse> {
    return this.http.post<TicketResponse>(
      this.apiUrl,
      ticket
    );
  }

  // Assign a ticket to a Support Agent (Admin only)
  assignTicket(
    ticketId: number,
    supportAgentId: number
  ): Observable<TicketResponse> {

    return this.http.put<TicketResponse>(
      `${this.apiUrl}/${ticketId}/assign`,
      { supportAgentId: supportAgentId }
    );
  }

  // Update ticket status (Support Agent and Admin)
  updateTicketStatus(
    ticketId: number,
    status: string
  ): Observable<TicketResponse> {

    return this.http.put<TicketResponse>(
      `${this.apiUrl}/${ticketId}/status`,
      { status: status }
    );
  }

    deleteTicket(ticketId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${ticketId}`);
  }
}
