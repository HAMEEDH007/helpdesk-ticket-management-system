import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { TicketService } from '../../services/ticket.service';
import { TicketResponse } from '../../models/ticket.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  tickets: TicketResponse[] = [];

  loading = false;
  errorMessage = '';

  constructor(
    private ticketService: TicketService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;

    const role = this.authService.getUserRole();

    const ticketRequest =
      role === 'EMPLOYEE'
        ? this.ticketService.getMyTickets()
        : this.ticketService.getAllTickets();

    ticketRequest.subscribe({
      next: (response) => {
        this.tickets = response;
        this.loading = false;
      },

      error: (error) => {
        console.error('Dashboard loading error:', error);
        this.errorMessage = 'Unable to load dashboard data.';
        this.loading = false;
      },
    });
  }

  get totalTickets(): number {
    return this.tickets.length;
  }

  get openTickets(): number {
    return this.tickets.filter((ticket) => ticket.status === 'OPEN').length;
  }

  get inProgressTickets(): number {
    return this.tickets.filter((ticket) => ticket.status === 'IN_PROGRESS')
      .length;
  }

  get closedTickets(): number {
    return this.tickets.filter((ticket) => ticket.status === 'CLOSED').length;
  }

  get recentTickets(): TicketResponse[] {
    return [...this.tickets]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 5);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
