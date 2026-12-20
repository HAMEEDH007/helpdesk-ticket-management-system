
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { TicketService } from '../../services/ticket.service';
import { TicketResponse } from '../../models/ticket.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ticket-list.component.html',
  styleUrl: './ticket-list.component.scss'
})
export class TicketListComponent implements OnInit {

  tickets: TicketResponse[] = [];

  searchText = '';
  statusFilter = 'ALL';
  priorityFilter = 'ALL';

  loading = false;
  errorMessage = '';

  constructor(
    private ticketService: TicketService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {

    this.loading = true;
    this.errorMessage = '';

    const role = this.authService.getUserRole();

    const ticketRequest =
      role === 'EMPLOYEE'
        ? this.ticketService.getMyTickets()
        : role === 'SUPPORT_AGENT'
          ? this.ticketService.getAssignedTickets()
          : this.ticketService.getAllTickets();

    ticketRequest.subscribe({

      next: (response) => {
        this.tickets = response;
        this.loading = false;
      },

      error: (error) => {
        console.error('Error loading tickets:', error);
        this.errorMessage = 'Unable to load tickets.';
        this.loading = false;
      }

    });
  }

  get filteredTickets(): TicketResponse[] {

    const search = this.searchText.trim().toLowerCase();

    return this.tickets.filter(ticket => {

      const matchesSearch =
        !search ||
        ticket.id.toString().includes(search) ||
        ticket.title.toLowerCase().includes(search) ||
        ticket.priority.toLowerCase().includes(search) ||
        ticket.status.toLowerCase().includes(search);

      const matchesStatus =
        this.statusFilter === 'ALL' ||
        ticket.status === this.statusFilter;

      const matchesPriority =
        this.priorityFilter === 'ALL' ||
        ticket.priority === this.priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;

    });
  }

  resetFilters(): void {
    this.searchText = '';
    this.statusFilter = 'ALL';
    this.priorityFilter = 'ALL';
  }
}
