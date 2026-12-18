package com.lms_poltekcwe.lms_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "class_items")
public class ClassItem {
    @Id
    @Column(length = 100)
    private String id;

    @Column(nullable = false, length = 100)
    private String classId;

    private String type;
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String deadlineRaw;
    private String note;

    @Column(columnDefinition = "LONGTEXT")
    private String attachmentJson;

    @Column(columnDefinition = "LONGTEXT")
    private String quizConfigJson;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getClassId() { return classId; }
    public void setClassId(String classId) { this.classId = classId; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getDeadlineRaw() { return deadlineRaw; }
    public void setDeadlineRaw(String deadlineRaw) { this.deadlineRaw = deadlineRaw; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public String getAttachmentJson() { return attachmentJson; }
    public void setAttachmentJson(String attachmentJson) { this.attachmentJson = attachmentJson; }
    public String getQuizConfigJson() { return quizConfigJson; }
    public void setQuizConfigJson(String quizConfigJson) { this.quizConfigJson = quizConfigJson; }
}
