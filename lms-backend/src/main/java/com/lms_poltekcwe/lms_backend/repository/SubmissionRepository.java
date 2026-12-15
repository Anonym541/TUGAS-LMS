package com.lms_poltekcwe.lms_backend.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.lms_poltekcwe.lms_backend.entity.Submission;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByClassIdAndItemId(String classId, String itemId);
    Optional<Submission> findByClassIdAndItemIdAndStudentEmailIgnoreCase(String classId, String itemId, String studentEmail);
}
