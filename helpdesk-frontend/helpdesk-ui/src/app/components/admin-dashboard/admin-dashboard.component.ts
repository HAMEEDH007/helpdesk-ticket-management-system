
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';

import { TicketService } from '../../services/ticket.service';
import { TicketResponse } from '../../models/ticket.model';
import { UserService, SupportAgent } from '../../services/user.service';

import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule,FormsModule, BaseChartDirective],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {

  supportAgents: SupportAgent[] = [];
  selectedAgents: { [ticketId: number]: number | null } = {};
  assignmentMessage = '';
  searchTerm = '';
  statusFilter = 'ALL';
  priorityFilter = 'ALL';
  currentPage = 1;
  itemsPerPage = 5;

  tickets: TicketResponse[] = [];
  loading = false;
  errorMessage = '';

  totalTickets = 0;
  openTickets = 0;
  inProgressTickets = 0;
  resolvedTickets = 0;

  // Ticket Status Chart
  statusChartData: ChartData<'doughnut', number[], string> = {
    labels: ['Open', 'In Progress', 'Resolved', 'Closed'],
    datasets: [
      {
        data: [0, 0, 0, 0],
        backgroundColor: [
          '#3B82F6',
          '#F59E0B',
          '#10B981',
          '#64748B'
        ],
        hoverOffset: 8,
        borderWidth: 3,
        borderColor: '#ffffff'
      }
    ]
  };

  // Ticket Priority Chart
  priorityChartData: ChartData<'doughnut', number[], string> = {
    labels: ['Low', 'Medium', 'High', 'Critical'],
    datasets: [
      {
        data: [0, 0, 0, 0],
        backgroundColor: [
          '#10B981',
          '#F59E0B',
          '#F97316',
          '#EF4444'
        ],
        hoverOffset: 8,
        borderWidth: 3,
        borderColor: '#ffffff'
      }
    ]
  };

  // Common Chart Options
  chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      }
    }
  };

  constructor(
    private ticketService: TicketService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadAllTickets();
    this.loadSupportAgents();
  }

  loadAllTickets(): void {
    this.loading = true;
    this.errorMessage = '';

    this.ticketService.getAllTickets().subscribe({
      next: (response) => {
        this.tickets = response;
        this.calculateStatistics();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading tickets:', error);
        this.errorMessage = 'Unable to load tickets.';
        this.loading = false;
      }
    });
  }

  loadSupportAgents(): void {
    this.userService.getSupportAgents().subscribe({
      next: (response) => {
        this.supportAgents = response;
      },
      error: (error) => {
        console.error('Error loading support agents:', error);
        this.errorMessage = 'Unable to load support agents.';
      }
    });
  }

  onAgentSelect(ticketId: number, agentId: string): void {
    this.selectedAgents[ticketId] = agentId ? Number(agentId) : null;
  }

  assignTicket(ticketId: number): void {
    const agentId = this.selectedAgents[ticketId];

    if (!agentId) {
      this.assignmentMessage = 'Please select a Support Agent.';
      return;
    }

    this.assignmentMessage = '';

    this.ticketService.assignTicket(ticketId, agentId).subscribe({
      next: () => {
        this.assignmentMessage = 'Ticket assigned successfully.';
        this.loadAllTickets();
        this.selectedAgents[ticketId] = null;
      },
      error: (error) => {
        console.error('Error assigning ticket:', error);
        this.assignmentMessage = 'Unable to assign ticket.';
      }
    });
  }

  deleteTicket(ticketId: number): void {
    const confirmed = confirm('Are you sure you want to delete this ticket?');

    if (!confirmed) {
      return;
    }

    this.ticketService.deleteTicket(ticketId).subscribe({
      next: () => {
        this.assignmentMessage = 'Ticket deleted successfully.';
        this.loadAllTickets();
      },
      error: (error) => {
        console.error('Error deleting ticket:', error);
        this.assignmentMessage = 'Unable to delete ticket.';
      }
    });
  }

  calculateStatistics(): void {
    this.totalTickets = this.tickets.length;

    this.openTickets = this.tickets.filter(
      t => t.status === 'OPEN'
    ).length;

    this.inProgressTickets = this.tickets.filter(
      t => t.status === 'IN_PROGRESS'
    ).length;

    this.resolvedTickets = this.tickets.filter(
      t => t.status === 'RESOLVED'
    ).length;

    // Calculate Status Chart Data
    const open = this.tickets.filter(
      t => t.status === 'OPEN'
    ).length;

    const inProgress = this.tickets.filter(
      t => t.status === 'IN_PROGRESS'
    ).length;

    const resolved = this.tickets.filter(
      t => t.status === 'RESOLVED'
    ).length;

    const closed = this.tickets.filter(
      t => t.status === 'CLOSED'
    ).length;

    this.statusChartData = {
      ...this.statusChartData,
      datasets: [
        {
          ...this.statusChartData.datasets[0],
          data: [open, inProgress, resolved, closed]
        }
      ]
    };

    // Calculate Priority Chart Data
    const low = this.tickets.filter(
      t => t.priority === 'LOW'
    ).length;

    const medium = this.tickets.filter(
      t => t.priority === 'MEDIUM'
    ).length;

    const high = this.tickets.filter(
      t => t.priority === 'HIGH'
    ).length;

    const critical = this.tickets.filter(
      t => t.priority === 'CRITICAL'
    ).length;

    this.priorityChartData = {
      ...this.priorityChartData,
      datasets: [
        {
          ...this.priorityChartData.datasets[0],
          data: [low, medium, high, critical]
        }
      ]
    };
  }
  
get filteredTickets(): TicketResponse[] {
  const search = this.searchTerm.trim().toLowerCase();

  return this.tickets.filter(ticket => {

    const matchesSearch =
      !search ||
      ticket.id.toString().includes(search) ||
      ticket.title.toLowerCase().includes(search) ||
      ticket.employeeName.toLowerCase().includes(search);

    const matchesStatus =
      this.statusFilter === 'ALL' ||
      ticket.status === this.statusFilter;

    const matchesPriority =
      this.priorityFilter === 'ALL' ||
      ticket.priority === this.priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });
}
get paginatedTickets(): TicketResponse[] {
  const startIndex = (this.currentPage - 1) * this.itemsPerPage;

  return this.filteredTickets.slice(
    startIndex,
    startIndex + this.itemsPerPage
  );
}

get totalPages(): number {
  return Math.ceil(this.filteredTickets.length / this.itemsPerPage);
}

get pageNumbers(): number[] {
  return Array.from(
    { length: this.totalPages },
    (_, index) => index + 1
  );
}

changePage(page: number): void {
  if (page >= 1 && page <= this.totalPages) {
    this.currentPage = page;
  }
}
}
