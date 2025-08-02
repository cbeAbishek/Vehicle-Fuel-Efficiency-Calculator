package com.example.mile_vaganam.service;

import com.example.mile_vaganam.dto.MileageCalculatorDto;
import com.example.mile_vaganam.mapper.MileageCalculatorMapper;
import com.example.mile_vaganam.repo.MileageCalculatorRepo;
import com.example.mile_vaganam.schema.MileageCalculator;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class MileageCalculatorServiceImpl implements MileageCalculatorService {

    private final MileageCalculatorRepo mileageCalculatorRepo;

    @Override
    public MileageCalculatorDto createCalculation(MileageCalculatorDto mileageCalculatorDto) {
        MileageCalculator m = MileageCalculatorMapper.mapToEntity(mileageCalculatorDto);
        // Ensure `searchId` and `timestamp` are auto-generated
        m.setSearchId(UUID.randomUUID());
        m.setTimestamp(LocalDateTime.now());
        MileageCalculator saved = mileageCalculatorRepo.save(m);
        return MileageCalculatorMapper.mapToDto(saved);
    }

    @Override
    public MileageCalculatorDto getCalculationById(long id) {
        MileageCalculator m = mileageCalculatorRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Calculation not found with ID: " + id));
        return MileageCalculatorMapper.mapToDto(m);
    }

    @Override
    public List<MileageCalculatorDto> getAllCalculations() {
        List<MileageCalculator> calculations = mileageCalculatorRepo.findAll();
        return calculations.stream()
                .map(MileageCalculatorMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public MileageCalculatorDto updateCalculation(long id, MileageCalculatorDto mileageCalculatorDto) {
        MileageCalculator existing = mileageCalculatorRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Calculation not found with ID: " + id));
        MileageCalculator updated = MileageCalculatorMapper.mapToEntity(mileageCalculatorDto);
        updated.setId(existing.getId()); // Preserve the ID
        updated.setSearchId(existing.getSearchId()); // Preserve the auto-generated searchId
        updated.setTimestamp(existing.getTimestamp()); // Preserve the original timestamp
        MileageCalculator saved = mileageCalculatorRepo.save(updated);
        return MileageCalculatorMapper.mapToDto(saved);
    }

    @Override
    public void deleteCalculation(long id) {
        MileageCalculator calculation = mileageCalculatorRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Calculation not found with ID: " + id));
        mileageCalculatorRepo.delete(calculation);
    }
}