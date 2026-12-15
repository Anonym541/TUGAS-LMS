package com.lms_poltekcwe.lms_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms_poltekcwe.lms_backend.entity.ClassEnrollment;

public interface ClassEnrollmentRepository extends JpaRepository<ClassEnrollment, Long> {
    List<ClassEnrollment> findByMahasiswaId(Long mahasiswaId);
    boolean existsByClassIdAndMahasiswaId(Long classId, Long mahasiswaId);
}
