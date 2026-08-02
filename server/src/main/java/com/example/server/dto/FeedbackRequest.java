package com.example.server.dto;

public record FeedbackRequest(
        String type,
        String comment,
        String screenshot
) {}
