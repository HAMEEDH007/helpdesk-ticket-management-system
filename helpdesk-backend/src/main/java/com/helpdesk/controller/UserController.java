package com.helpdesk.controller;

import com.helpdesk.dto.SupportAgentResponse;
import com.helpdesk.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/support-agents")
    public ResponseEntity<List<SupportAgentResponse>> getSupportAgents() {

        List<SupportAgentResponse> supportAgents =
                userService.getSupportAgents();

        return ResponseEntity.ok(supportAgents);
    }
}