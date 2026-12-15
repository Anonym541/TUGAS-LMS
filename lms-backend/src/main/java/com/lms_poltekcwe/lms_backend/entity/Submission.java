package com.lms_poltekcwe.lms_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "submissions")
@Data
public class Submission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String classId;
    private String itemId;
    private String studentEmail;
    private String studentName;
    private String status;
    private String submittedAt;

    @Column(columnDefinition = "TEXT")
    private String answerText;

    @Column(columnDefinition = "LONGTEXT")
    private String attachmentsJson;

    private String grade;
}
