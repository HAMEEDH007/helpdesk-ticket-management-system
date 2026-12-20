package com.helpdesk.repository;

import java.util.List;
import java.util.Optional;
import com.helpdesk.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketRepository
        extends JpaRepository<Ticket, Long> {
    List<Ticket> findByUser_Id(Long userId);
    Optional<Ticket> findByIdAndUser_Email(Long id, String email);
    List<Ticket> findByAssignedTo_Email(String email);
    Optional<Ticket> findByIdAndAssignedTo_Email(Long id, String email);
}