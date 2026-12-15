package com.lms_poltekcwe.lms_backend.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.lms_poltekcwe.lms_backend.entity.Assignment;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByClassIdOrderByDeadlineAsc(Long classId);
}
