package com.example.server.service;

import com.example.server.dto.FeedbackRequest;
import com.example.server.dto.SendMailContent;
import com.example.server.model.Feedback;
import com.example.server.repository.FeedbackRepository;
import jakarta.mail.MessagingException;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class FeedbackServiceTest {
    @Mock
    private FeedbackRepository feedbackRepository;
    @Mock
    private EmailService emailService;
    @InjectMocks
    private FeedbackService feedbackService;

    @Test
    void submitFeedback_withValidData_shouldSaveAndSendEmail() throws MessagingException {
        FeedbackRequest request = new FeedbackRequest("IDEA", "Test comment.", null);
        SendMailContent mailContent = new SendMailContent(
                "test@test.com", "New feedback.", "<p>Test</p>"
        );

        when(emailService.madeMailContent(request)).thenReturn(mailContent);

        ResponseEntity<?> response = feedbackService.submitFeedback(request);

        verify(feedbackRepository, times(1)).save(any(Feedback.class));
        verify(emailService, times(1)).sendMail(mailContent);
        assertEquals(HttpStatus.CREATED, response.getStatusCode());
    }

    @Test
    void submitFeedback_withInvalidData_shouldReturnBadRequest() throws MessagingException {
        FeedbackRequest request = new FeedbackRequest("INVALID", "Test comment.", null);
        ResponseEntity<?> response = feedbackService.submitFeedback(request);

        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        Assertions.assertNotNull(response.getBody());
        assertTrue(response.getBody().toString().contains("Type must be PROBLEM, IDEA or OTHER."));
    }
}
