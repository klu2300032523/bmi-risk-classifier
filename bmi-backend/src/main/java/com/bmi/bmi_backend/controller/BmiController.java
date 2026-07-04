package com.bmi.bmi_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.bmi.bmi_backend.dto.BmiRequest;
import com.bmi.bmi_backend.model.PatientRecord;
import com.bmi.bmi_backend.service.BmiService;

@RestController
@RequestMapping("/api/bmi")
@CrossOrigin(origins = "http://localhost:5173")
public class BmiController {

    private final BmiService bmiService;

    public BmiController(BmiService bmiService) {
        this.bmiService = bmiService;
    }

    @PostMapping("/calculate")
    public ResponseEntity<?> calculateBmi(
            @RequestBody BmiRequest request,
            @RequestParam Long userId
    ) {
        if (userId == null) {
            return ResponseEntity.badRequest().body("User ID is required.");
        }

        return ResponseEntity.ok(bmiService.calculateAndSave(request, userId));
    }

    @GetMapping("/records")
    public ResponseEntity<List<PatientRecord>> getUserRecords(
            @RequestParam Long userId
    ) {
        return ResponseEntity.ok(bmiService.getRecordsByUserId(userId));
    }

    @DeleteMapping("/records/{id}")
    public ResponseEntity<String> deleteRecord(
            @PathVariable Long id,
            @RequestParam Long userId
    ) {
        boolean deleted = bmiService.deleteRecord(id, userId);

        if (deleted) {
            return ResponseEntity.ok("Record deleted successfully.");
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body("Record not found or you do not have permission.");
    }
}