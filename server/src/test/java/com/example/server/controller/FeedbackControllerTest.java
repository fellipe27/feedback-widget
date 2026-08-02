package com.example.server.controller;

import com.example.server.dto.FeedbackRequest;
import com.example.server.service.FeedbackService;
import jakarta.mail.MessagingException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class FeedbackControllerTest {
    @Mock
    private FeedbackService feedbackService;
    @InjectMocks
    private FeedbackController feedbackController;

    @Test
    void submitFeedback_shouldReturnCreated() throws MessagingException {
        FeedbackRequest request = new FeedbackRequest("PROBLEM", "Test comment.", null);

        when(feedbackService.submitFeedback(any())).thenReturn(ResponseEntity.status(HttpStatus.CREATED).build());

        ResponseEntity<?> response = feedbackController.submitFeedback(request);
        assertEquals(HttpStatus.CREATED, response.getStatusCode());
    }
}
