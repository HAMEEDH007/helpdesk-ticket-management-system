
package com.helpdesk.dto;

import java.time.LocalDateTime;

public class TicketResponse {

    private Long id;
    private String title;
    private String description;
    private String priority;
    private String status;
    private LocalDateTime createdAt;
    private String employeeName;
    private String categoryName;
    private Long assignedToId;
    private String assignedToName;

    public TicketResponse(
            Long id,
            String title,
            String description,
            String priority,
            String status,
            LocalDateTime createdAt,
            String employeeName,
            String categoryName,
            Long assignedToId,
            String assignedToName) {

        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.status = status;
        this.createdAt = createdAt;
        this.employeeName = employeeName;
        this.categoryName = categoryName;
        this.assignedToId = assignedToId;
        this.assignedToName = assignedToName;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getPriority() {
        return priority;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public Long getAssignedToId() {
        return assignedToId;
    }

    public String getAssignedToName() {
        return assignedToName;
    }
}
