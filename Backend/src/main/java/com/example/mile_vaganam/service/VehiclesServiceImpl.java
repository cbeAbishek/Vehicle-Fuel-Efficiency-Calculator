package com.example.mile_vaganam.service;

import com.example.mile_vaganam.dto.Vehiclesdto;
import com.example.mile_vaganam.mapper.VehiclesMapper;
import com.example.mile_vaganam.repo.VehicleRepo;
import com.example.mile_vaganam.schema.Vehicles;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class VehiclesServiceImpl implements VehiclesService {

    private final VehicleRepo vehicleRepo;

    @Override
    public Vehiclesdto createVehicle(Vehiclesdto vehiclesDto) {
        Vehicles vehicle = VehiclesMapper.mapToVehicles(vehiclesDto);
        Vehicles savedVehicle = vehicleRepo.save(vehicle);
        return VehiclesMapper.mapToVehiclesDto(savedVehicle);
    }

    @Override
    public Vehiclesdto getVehicleById(long vehicleId) {
        Optional<Vehicles> vehicleOptional = vehicleRepo.findById(vehicleId);
        if (vehicleOptional.isPresent()) {
            return VehiclesMapper.mapToVehiclesDto(vehicleOptional.get());
        } else {
            throw new RuntimeException("Vehicle not found with ID: " + vehicleId); // Handle not found
        }
    }

    @Override
    public List<Vehiclesdto> getAllVehicles() {
        return vehicleRepo.findAll().stream()
                .map(VehiclesMapper::mapToVehiclesDto)
                .collect(Collectors.toList());
    }

    @Override
    public Vehiclesdto updateVehicle(long vehicleId, Vehiclesdto vehiclesDto) {
        Vehicles existingVehicle = vehicleRepo.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found with ID: " + vehicleId)); // Handle not found

        // Update fields
        existingVehicle.setVehicleType(vehiclesDto.getVehicleType());
        existingVehicle.setVehicleName(vehiclesDto.getVehicleName());
        existingVehicle.setVariant(vehiclesDto.getVariant());
        existingVehicle.setFuelType(vehiclesDto.getFuelType());
        existingVehicle.setCc(vehiclesDto.getCc());
        existingVehicle.setMileage(vehiclesDto.getMileage());
        existingVehicle.setTankCapacity(vehiclesDto.getTankCapacity());

        Vehicles updatedVehicle = vehicleRepo.save(existingVehicle);
        return VehiclesMapper.mapToVehiclesDto(updatedVehicle);
    }

    @Override
    public void deleteVehicle(long vehicleId) {
        vehicleRepo.deleteById(vehicleId); // Handle deletion
    }
}