package com.helpdesk.dto;

import com.helpdesk.dto.SupportAgentResponse;
import java.util.List;

public class SupportAgentResponse {

    private Long id;
    private String name;
    private String email;

    public SupportAgentResponse(Long id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}