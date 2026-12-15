package com.lms_poltekcwe.lms_backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms_poltekcwe.lms_backend.entity.LmsClass;

public interface LmsClassRepository extends JpaRepository<LmsClass, Long> {
    List<LmsClass> findByDosenId(Long dosenId);
    Optional<LmsClass> findByKodeKelas(String kodeKelas);
}
