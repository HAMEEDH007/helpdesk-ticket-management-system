
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { TicketService } from '../../services/ticket.service';
import { TicketResponse } from '../../models/ticket.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ticket-details.component.html',
  styleUrl: './ticket-details.component.scss'
})
export class TicketDetailsComponent implements OnInit {

  ticket: TicketResponse | null = null;

  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private ticketService: TicketService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || isNaN(id)) {
      this.errorMessage = 'Invalid ticket ID.';
      return;
    }

    this.loading = true;

    const role = this.authService.getUserRole();

    const ticketRequest =
      role === 'EMPLOYEE'
        ? this.ticketService.getMyTicketById(id)
        : this.ticketService.getTicketById(id);

    ticketRequest.subscribe({

      next: (response) => {
        this.ticket = response;
        this.loading = false;
      },

      error: (error) => {
        console.error('Error loading ticket:', error);

        if (error.status === 404) {
          this.errorMessage = 'Ticket not found or you do not have access to it.';
        } else {
          this.errorMessage = 'Unable to load ticket details.';
        }

        this.loading = false;
      }

    });
  }
}
