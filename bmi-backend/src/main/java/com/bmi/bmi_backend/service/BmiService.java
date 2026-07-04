package com.bmi.bmi_backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.bmi.bmi_backend.dto.BmiRequest;
import com.bmi.bmi_backend.model.PatientRecord;
import com.bmi.bmi_backend.repository.PatientRecordRepository;

@Service
public class BmiService {

    private final PatientRecordRepository repository;

    public BmiService(PatientRecordRepository repository) {
        this.repository = repository;
    }

    public PatientRecord calculateAndSave(BmiRequest request, Long userId) {
        double heightInMeters = request.getHeightCm() / 100.0;
        double bmi = request.getWeightKg() / (heightInMeters * heightInMeters);

        String bmiCategory;

        if ("Asian".equalsIgnoreCase(request.getPopulationType())) {
            if (bmi < 18.5) {
                bmiCategory = "Underweight";
            } else if (bmi < 23) {
                bmiCategory = "Normal";
            } else if (bmi < 25) {
                bmiCategory = "Overweight";
            } else {
                bmiCategory = "Obese";
            }
        } else {
            if (bmi < 18.5) {
                bmiCategory = "Underweight";
            } else if (bmi < 25) {
                bmiCategory = "Normal";
            } else if (bmi < 30) {
                bmiCategory = "Overweight";
            } else {
                bmiCategory = "Obese";
            }
        }

        String riskLevel;
        String recommendation;

        if ("Obese".equals(bmiCategory) || request.getWaistCm() >= 102) {
            riskLevel = "High Metabolic Risk";
            recommendation = "Consult a healthcare professional for further assessment.";
        } else if ("Overweight".equals(bmiCategory) || request.getWaistCm() >= 90) {
            riskLevel = "Elevated Metabolic Risk";
            recommendation = "Improve diet, physical activity, and monitor health regularly.";
        } else if ("Underweight".equals(bmiCategory)) {
            riskLevel = "Nutritional Risk";
            recommendation = "Consider consulting a healthcare professional or nutritionist.";
        } else {
            riskLevel = "Low Metabolic Risk";
            recommendation = "Maintain healthy food habits and regular exercise.";
        }

        PatientRecord record = new PatientRecord();
        record.setName(request.getName());
        record.setAge(request.getAge());
        record.setGender(request.getGender());
        record.setHeightCm(request.getHeightCm());
        record.setWeightKg(request.getWeightKg());
        record.setWaistCm(request.getWaistCm());
        record.setPopulationType(request.getPopulationType());
        record.setBmi(Math.round(bmi * 100.0) / 100.0);
        record.setBmiCategory(bmiCategory);
        record.setRiskLevel(riskLevel);
        record.setRecommendation(recommendation);
        record.setUserId(userId);

        return repository.save(record);
    }

    public List<PatientRecord> getRecordsByUserId(Long userId) {
        return repository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public boolean deleteRecord(Long recordId, Long userId) {
        Optional<PatientRecord> recordOptional = repository.findById(recordId);

        if (recordOptional.isEmpty()) {
            return false;
        }

        PatientRecord record = recordOptional.get();

        if (record.getUserId() == null || !record.getUserId().equals(userId)) {
            return false;
        }

        repository.delete(record);
        return true;
    }
}