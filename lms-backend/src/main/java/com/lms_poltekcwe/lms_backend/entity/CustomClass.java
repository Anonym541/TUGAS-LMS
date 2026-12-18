package com.lms_poltekcwe.lms_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "custom_classes")
public class CustomClass {
    @Id
    @Column(length = 100)
    private String id;

    private String name;
    private String code;
    private String courseCode;
    private Integer students;
    private String teacher;
    private String bannerTheme;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public Integer getStudents() { return students; }
    public void setStudents(Integer students) { this.students = students; }
    public String getTeacher() { return teacher; }
    public void setTeacher(String teacher) { this.teacher = teacher; }
    public String getBannerTheme() { return bannerTheme; }
    public void setBannerTheme(String bannerTheme) { this.bannerTheme = bannerTheme; }
}
