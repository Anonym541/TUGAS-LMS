package com.lms_poltekcwe.lms_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms_poltekcwe.lms_backend.entity.Discussion;

public interface DiscussionRepository extends JpaRepository<Discussion, Long> {
    List<Discussion> findByClassIdOrderByCreatedAtDesc(Long classId);
}
