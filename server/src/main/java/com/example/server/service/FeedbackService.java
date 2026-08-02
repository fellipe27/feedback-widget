package com.example.server.service;

import com.example.server.domain.FeedbackType;
import com.example.server.dto.FeedbackRequest;
import com.example.server.dto.SendMailContent;
import com.example.server.model.Feedback;
import com.example.server.repository.FeedbackRepository;
import jakarta.mail.MessagingException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import java.util.Arrays;

@Service
public class FeedbackService {
    private final FeedbackRepository feedbackRepository;
    private final EmailService emailService;

    public FeedbackService(FeedbackRepository feedbackRepository, EmailService emailService) {
        this.feedbackRepository = feedbackRepository;
        this.emailService = emailService;
    }

    public ResponseEntity<?> submitFeedback(FeedbackRequest request) throws MessagingException {
        if (request.type() == null || request.type().trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Type is required.");
        }

        boolean isTypeValid = Arrays.stream(FeedbackType.values()).anyMatch(
                ft -> ft.name().equals(request.type())
        );

        if (!isTypeValid) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Type must be PROBLEM, IDEA or OTHER.");
        }
        if (request.comment() == null || request.comment().trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Comment is required");
        }
        if (request.screenshot() != null && !request.screenshot().startsWith("data:image/png;base64")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid screenshot format.");
        }

        Feedback feedback = new Feedback(request);
        feedbackRepository.save(feedback);

        SendMailContent mailContent = emailService.madeMailContent(request);
        emailService.sendMail(mailContent);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
