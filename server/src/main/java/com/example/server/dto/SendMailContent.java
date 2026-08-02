package com.example.server.dto;

public record SendMailContent(
        String to,
        String subject,
        String body
) {}
