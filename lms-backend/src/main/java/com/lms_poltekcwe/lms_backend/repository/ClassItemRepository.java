package com.lms_poltekcwe.lms_backend.repository;

import com.lms_poltekcwe.lms_backend.entity.ClassItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ClassItemRepository extends JpaRepository<ClassItem, String> {
    List<ClassItem> findByClassId(String classId);
}
