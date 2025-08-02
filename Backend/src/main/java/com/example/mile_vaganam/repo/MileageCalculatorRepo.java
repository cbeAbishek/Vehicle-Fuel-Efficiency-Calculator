package com.example.mile_vaganam.repo;

import com.example.mile_vaganam.schema.MileageCalculator;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MileageCalculatorRepo extends JpaRepository<MileageCalculator, Long> {
}
