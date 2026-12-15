package com.lms_poltekcwe.lms_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms_poltekcwe.lms_backend.entity.WeeklyModule;

public interface WeeklyModuleRepository extends JpaRepository<WeeklyModule, Long> {
    List<WeeklyModule> findByClassIdOrderByWeekNumberAsc(Long classId);
}
