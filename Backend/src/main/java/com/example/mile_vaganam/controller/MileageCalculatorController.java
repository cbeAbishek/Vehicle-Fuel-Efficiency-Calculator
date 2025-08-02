package com.example.mile_vaganam.controller;

import com.example.mile_vaganam.dto.MileageCalculatorDto;
import com.example.mile_vaganam.service.MileageCalculatorService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/mileage-calculator")
@AllArgsConstructor
public class MileageCalculatorController {

    private final MileageCalculatorService mileageCalculatorService;

    // Create a new mileage calculation
    @PostMapping
    public ResponseEntity<MileageCalculatorDto> createCalculation(@RequestBody MileageCalculatorDto dto) {
        MileageCalculatorDto createdCalculation = mileageCalculatorService.createCalculation(dto);
        return ResponseEntity.ok(createdCalculation);
    }

    // Get a mileage calculation by ID
    @GetMapping("/{id}")
    public ResponseEntity<MileageCalculatorDto> getCalculationById(@PathVariable long id) {
        MileageCalculatorDto calculation = mileageCalculatorService.getCalculationById(id);
        return ResponseEntity.ok(calculation);
    }

    // Get all mileage calculations
    @GetMapping
    public ResponseEntity<List<MileageCalculatorDto>> getAllCalculations() {
        List<MileageCalculatorDto> calculations = mileageCalculatorService.getAllCalculations();
        return ResponseEntity.ok(calculations);
    }

    // Update a mileage calculation
    @PutMapping("/{id}")
    public ResponseEntity<MileageCalculatorDto> updateCalculation(@PathVariable long id,
            @RequestBody MileageCalculatorDto dto) {
        MileageCalculatorDto updatedCalculation = mileageCalculatorService.updateCalculation(id, dto);
        return ResponseEntity.ok(updatedCalculation);
    }

    // Delete a mileage calculation
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCalculation(@PathVariable long id) {
        mileageCalculatorService.deleteCalculation(id);
        return ResponseEntity.noContent().build();
    }
}