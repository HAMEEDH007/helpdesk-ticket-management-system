
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TicketService } from '../../services/ticket.service';
import { TicketResponse } from '../../models/ticket.model';

@Component({
  selector: 'app-support-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support-dashboard.component.html',
  styleUrl: './support-dashboard.component.scss'
})
export class SupportDashboardComponent implements OnInit {

  tickets: TicketResponse[] = [];

  searchText = '';
  statusFilter = 'ALL';
  priorityFilter = 'ALL';

  selectedStatuses: { [ticketId: number]: string } = {};
  statusMessage = '';

  loading = false;
  errorMessage = '';

  totalTickets = 0;
  openTickets = 0;
  inProgressTickets = 0;
  resolvedTickets = 0;

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadAssignedTickets();
  }

  // Load tickets assigned to the logged-in Support Agent
  loadAssignedTickets(): void {

    this.loading = true;
    this.errorMessage = '';

    this.ticketService.getAssignedTickets().subscribe({

      next: (response) => {
        this.tickets = response;
        this.calculateStatistics();
        this.loading = false;
      },

      error: (error) => {
        console.error('Error loading assigned tickets:', error);
        this.errorMessage = 'Unable to load assigned tickets.';
        this.loading = false;
      }

    });
  }

  // Calculate dashboard statistics
  calculateStatistics(): void {

    this.totalTickets = this.tickets.length;

    this.openTickets = this.tickets.filter(
      ticket => ticket.status === 'OPEN'
    ).length;

    this.inProgressTickets = this.tickets.filter(
      ticket => ticket.status === 'IN_PROGRESS'
    ).length;

    this.resolvedTickets = this.tickets.filter(
      ticket => ticket.status === 'RESOLVED'
    ).length;
  }

  // Search and filter tickets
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

  // Reset search and filters
  resetFilters(): void {
    this.searchText = '';
    this.statusFilter = 'ALL';
    this.priorityFilter = 'ALL';
  }

  onStatusSelect(ticketId: number, status: string): void {
    this.selectedStatuses[ticketId] = status;
  }

  // Update ticket status
  updateStatus(ticketId: number): void {

    const status = this.selectedStatuses[ticketId];

    if (!status) {
      this.statusMessage = 'Please select a status.';
      return;
    }

    this.statusMessage = '';

    this.ticketService.updateTicketStatus(ticketId, status).subscribe({

      next: () => {
        this.statusMessage = 'Ticket status updated successfully.';
        this.loadAssignedTickets();
      },

      error: (error) => {
        console.error('Error updating ticket status:', error);
        this.statusMessage = 'Unable to update ticket status.';
      }

    });
  }

}
