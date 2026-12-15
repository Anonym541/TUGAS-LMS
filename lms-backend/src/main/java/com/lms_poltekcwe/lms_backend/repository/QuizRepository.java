package com.lms_poltekcwe.lms_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms_poltekcwe.lms_backend.entity.Quiz;

public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByClassIdOrderByOpenAtAsc(Long classId);
}
