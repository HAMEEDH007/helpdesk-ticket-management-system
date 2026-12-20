
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TicketRequest } from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-create-ticket',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-ticket.component.html',
  styleUrl: './create-ticket.component.scss'
})
export class CreateTicketComponent {

  ticket: TicketRequest = {
    title: '',
    description: '',
    priority: 'MEDIUM',
    categoryId: 1
  };

  message = '';

  constructor(private ticketService: TicketService) {}

  onSubmit() {

    this.ticketService.createTicket(this.ticket).subscribe({

      next: (response) => {
        console.log('Ticket created:', response);

        this.message = 'Ticket created successfully!';

        alert('Ticket created successfully!');

        this.ticket = {
          title: '',
          description: '',
          priority: 'MEDIUM',
          categoryId: 1
        };
      },

      error: (error) => {
        console.error('Error creating ticket:', error);

        this.message = 'Unable to create ticket. Please try again.';

        alert('Failed to create ticket. Please try again.');
      }

    });

  }
}
