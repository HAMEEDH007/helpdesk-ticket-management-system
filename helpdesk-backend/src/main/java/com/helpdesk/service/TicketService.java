
package com.helpdesk.service;

import com.helpdesk.dto.TicketRequest;
import com.helpdesk.dto.TicketResponse;
import com.helpdesk.entity.*;
import com.helpdesk.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;

    public TicketService(
            TicketRepository ticketRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository) {

        this.ticketRepository = ticketRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
    }

    // Convert Ticket entity into response DTO
    private TicketResponse convertToResponse(Ticket ticket) {

        Long assignedToId = null;
        String assignedToName = null;

        if (ticket.getAssignedTo() != null) {
            assignedToId = ticket.getAssignedTo().getId();
            assignedToName = ticket.getAssignedTo().getName();
        }

        return new TicketResponse(
                ticket.getId(),
                ticket.getTitle(),
                ticket.getDescription(),
                ticket.getPriority(),
                ticket.getStatus(),
                ticket.getCreatedAt(),
                ticket.getUser().getName(),
                ticket.getCategory().getName(),
                assignedToId,
                assignedToName
        );
    }

    // Create ticket
    public TicketResponse createTicket(TicketRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        Category category = categoryRepository
                .findById(request.getCategoryId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        Ticket ticket = new Ticket();

        ticket.setTitle(request.getTitle());
        ticket.setDescription(request.getDescription());
        ticket.setPriority(request.getPriority());
        ticket.setUser(user);
        ticket.setCategory(category);

        Ticket savedTicket = ticketRepository.save(ticket);

        return convertToResponse(savedTicket);
    }

    // Get all tickets
    public List<TicketResponse> getAllTickets() {

        return ticketRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }


    // Get tickets belonging to a specific employee
    public List<TicketResponse> getTicketsByUserEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        return ticketRepository.findByUser_Id(user.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }


    // Get ticket by ID
    public TicketResponse getTicketById(Long id) {

        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Ticket not found"));

        return convertToResponse(ticket);
    }


    // Get employee ticket by ID
    public TicketResponse getEmployeeTicketById(Long id, String email) {

        Ticket ticket = ticketRepository
                .findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Ticket not found"));

        return convertToResponse(ticket);
    }


    // Update ticket
    public TicketResponse updateTicket(
            Long id, TicketRequest request) {

        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Ticket not found"));

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        Category category = categoryRepository
                .findById(request.getCategoryId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        ticket.setTitle(request.getTitle());
        ticket.setDescription(request.getDescription());
        ticket.setPriority(request.getPriority());
        ticket.setUser(user);
        ticket.setCategory(category);

        Ticket updatedTicket = ticketRepository.save(ticket);

        return convertToResponse(updatedTicket);
    }

    // Assign ticket to a Support Agent
    public TicketResponse assignTicket(Long ticketId, Long supportAgentId) {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Ticket not found"));

        User supportAgent = userRepository.findById(supportAgentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Support Agent not found"));

        if (!"SUPPORT_AGENT".equals(supportAgent.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not a Support Agent");
        }

        ticket.setAssignedTo(supportAgent);

        Ticket updatedTicket = ticketRepository.save(ticket);

        return convertToResponse(updatedTicket);
    }

    // Get tickets assigned to a Support Agent
    public List<TicketResponse> getAssignedTickets(String email) {

        return ticketRepository.findByAssignedTo_Email(email)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update ticket status
    public TicketResponse updateTicketStatus(
            Long ticketId, String status, String email, String role) {

        Ticket ticket;

        if ("ADMIN".equals(role)) {
            ticket = ticketRepository.findById(ticketId)
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Ticket not found"));
        } else {
            ticket = ticketRepository
                    .findByIdAndAssignedTo_Email(ticketId, email)
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.FORBIDDEN,
                            "You are not authorized to update this ticket"));        }

        if (!List.of("OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED")
                .contains(status)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid ticket status");
        }

        ticket.setStatus(status);

        Ticket updatedTicket = ticketRepository.save(ticket);

        return convertToResponse(updatedTicket);
    }

    // Delete ticket
    public void deleteTicket(Long id) {

        if (!ticketRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Ticket not found");
        }

        ticketRepository.deleteById(id);
    }
}
