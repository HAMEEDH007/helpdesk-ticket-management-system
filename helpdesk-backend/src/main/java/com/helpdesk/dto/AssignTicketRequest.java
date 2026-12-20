package com.helpdesk.dto;

public class AssignTicketRequest {

    private Long supportAgentId;

    public Long getSupportAgentId() {
        return supportAgentId;
    }

    public void setSupportAgentId(Long supportAgentId) {
        this.supportAgentId = supportAgentId;
    }
}