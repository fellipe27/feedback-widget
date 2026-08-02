package com.example.server.model;

import com.example.server.dto.FeedbackRequest;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "feedbacks")
public class Feedback {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    @Column(nullable = false)
    private String type;
    @Column(nullable = false)
    private String comment;
    @Lob
    private String screenshot;

    public Feedback(FeedbackRequest request) {
        this.type = request.type();
        this.comment = request.comment();
        this.screenshot = request.screenshot();
    }

    public Feedback() {}
}
