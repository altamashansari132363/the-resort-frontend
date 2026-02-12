package com.example.theresort.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/")
    public String home() {
        return "The Resort Backend is running successfully! Access the frontend at http://localhost:5173";
    }

    @GetMapping("/api/health")
    public String health() {
        return "Backend is healthy!";
    }
}
