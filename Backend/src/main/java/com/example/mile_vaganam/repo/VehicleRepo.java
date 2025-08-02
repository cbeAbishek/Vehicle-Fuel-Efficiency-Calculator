package com.example.mile_vaganam.repo;

import com.example.mile_vaganam.schema.Vehicles;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VehicleRepo extends JpaRepository<Vehicles, Long> {
}
