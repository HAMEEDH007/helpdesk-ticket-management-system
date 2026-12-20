
package com.helpdesk.controller;

import org.springframework.security.core.Authentication;
import com.helpdesk.dto.TicketRequest;
import com.helpdesk.dto.TicketResponse;
import com.helpdesk.service.TicketService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.helpdesk.dto.AssignTicketRequest;
import org.springframework.web.bind.annotation.PutMapping;
import com.helpdesk.dto.UpdateTicketStatusRequest;


import java.util.List;
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    // Create ticket
    @PostMapping
    public ResponseEntity<TicketResponse> createTicket(
            @RequestBody TicketRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        TicketResponse response =
                ticketService.createTicket(request, email);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    // Assign ticket to Support Agent
    @PutMapping("/{id}/assign")
    public ResponseEntity<TicketResponse> assignTicket(
            @PathVariable Long id,
            @RequestBody AssignTicketRequest request) {

        TicketResponse response = ticketService.assignTicket(
                id,
                request.getSupportAgentId()
        );

        return ResponseEntity.ok(response);
    }

    // Update ticket status
    @PutMapping("/{id}/status")
    public ResponseEntity<TicketResponse> updateTicketStatus(
            @PathVariable Long id,
            @RequestBody UpdateTicketStatusRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        String role = authentication.getAuthorities()
                .stream()
                .map(authority -> authority.getAuthority())
                .filter(authority -> authority.startsWith("ROLE_"))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("User role not found"))
                .replace("ROLE_", "");
                System.out.println("Logged-in email: " + email);
                System.out.println("Logged-in role: " + role);

        TicketResponse response = ticketService.updateTicketStatus(
                id,
                request.getStatus(),
                email,
                role
        );

        return ResponseEntity.ok(response);
    }

    // Get tickets assigned to the logged-in Support Agent
    @GetMapping("/assigned-tickets")
    public ResponseEntity<List<TicketResponse>> getAssignedTickets(
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                ticketService.getAssignedTickets(email)
        );
    }

    // Get all tickets
    @GetMapping
    public ResponseEntity<List<TicketResponse>> getAllTickets() {

        return ResponseEntity.ok(
                ticketService.getAllTickets());
    }


    // Get tickets belonging to the logged-in user
    @GetMapping("/my-tickets")
    public ResponseEntity<List<TicketResponse>> getMyTickets(
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                ticketService.getTicketsByUserEmail(email)
        );
    }


    // Get a specific ticket belonging to the logged-in employee
    @GetMapping("/my-tickets/{id}")
    public ResponseEntity<TicketResponse> getMyTicketById(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                ticketService.getEmployeeTicketById(id, email)
        );
    }



    // Get ticket by ID
    @GetMapping("/{id}")
    public ResponseEntity<TicketResponse> getTicketById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                ticketService.getTicketById(id));
    }

    // Update ticket
    @PutMapping("/{id}")
    public ResponseEntity<TicketResponse> updateTicket(
            @PathVariable Long id,
            @RequestBody TicketRequest request) {

        return ResponseEntity.ok(
                ticketService.updateTicket(id, request));
    }

    // Delete ticket
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(
            @PathVariable Long id) {

        ticketService.deleteTicket(id);

        return ResponseEntity.noContent().build();
    }
}
