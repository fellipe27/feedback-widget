package com.example.server.service;

import com.example.server.config.EmailConfig;
import com.example.server.dto.FeedbackRequest;
import com.example.server.dto.SendMailContent;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mail.javamail.JavaMailSender;

import static org.junit.jupiter.api.Assertions.assertTrue;

@ExtendWith(MockitoExtension.class)
public class EmailServiceTest {
    @Mock
    private JavaMailSender mailSender;
    @Mock
    private EmailConfig emailConfig;
    @InjectMocks
    private EmailService emailService;

    @Test
    void madeMailContent_shouldGenerateHtml() {
        FeedbackRequest request = new FeedbackRequest("IDEA", "Test comment.", null);
        SendMailContent content = emailService.madeMailContent(request);

        assertTrue(content.body().contains("Feedback type: IDEA"));
    }
}
