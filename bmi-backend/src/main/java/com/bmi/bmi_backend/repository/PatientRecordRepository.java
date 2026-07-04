package com.bmi.bmi_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bmi.bmi_backend.model.PatientRecord;

public interface PatientRecordRepository extends JpaRepository<PatientRecord, Long> {
    List<PatientRecord> findByUserIdOrderByCreatedAtDesc(Long userId);
}