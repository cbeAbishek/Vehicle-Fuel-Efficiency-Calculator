package com.example.mile_vaganam.service;

import com.example.mile_vaganam.dto.MileageCalculatorDto;

import java.util.List;

public interface MileageCalculatorService {
    MileageCalculatorDto createCalculation(MileageCalculatorDto mileageCalculatorDto);

    MileageCalculatorDto getCalculationById(long id);

    List<MileageCalculatorDto> getAllCalculations();

    MileageCalculatorDto updateCalculation(long id, MileageCalculatorDto mileageCalculatorDto);

    void deleteCalculation(long id); // Add this method
}