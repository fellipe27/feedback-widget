package com.example.server.service;

import com.example.server.config.EmailConfig;
import com.example.server.dto.FeedbackRequest;
import com.example.server.dto.SendMailContent;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    private final JavaMailSender mailSender;
    private final EmailConfig emailConfig;

    public EmailService(JavaMailSender mailSender, EmailConfig emailConfig) {
        this.mailSender = mailSender;
        this.emailConfig = emailConfig;
    }

    public void sendMail(SendMailContent mailContent) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        helper.setTo(mailContent.to());
        helper.setSubject(mailContent.subject());
        helper.setText(mailContent.body(), true);
        helper.setFrom(emailConfig.emailUser);

        mailSender.send(message);
    }

    public SendMailContent madeMailContent(FeedbackRequest request) {
        String screenshot = request.screenshot() != null ?
                "<img src='" + request.screenshot() +"' alt='Screenshot image' />"
                : "";
        String html = "<div style='font-family: sans-serif; font-size: 16px; color: #111'>"
                + "<p>Feedback type: " + request.type() + "</p>"
                + "<p>Comment: " + request.comment() + "</p>"
                + screenshot
                + "</div>";

        return new SendMailContent(emailConfig.emailUser, "New feedback", html);
    }
}
