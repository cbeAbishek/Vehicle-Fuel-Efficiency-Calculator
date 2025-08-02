package com.example.mile_vaganam.controller;

import com.example.mile_vaganam.dto.Vehiclesdto; // Ensure this import is correct and the class exists in the specified package
import com.example.mile_vaganam.service.VehiclesService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin("*")
@RestController
@RequestMapping("/vehicles")
@AllArgsConstructor
public class VehiclesController {

    private final VehiclesService vehiclesService;

    // Create a new vehicle
    @PostMapping
    public ResponseEntity<Vehiclesdto> createVehicle(@RequestBody Vehiclesdto vehiclesDto) {
        Vehiclesdto createdVehicle = vehiclesService.createVehicle(vehiclesDto);
        return ResponseEntity.ok(createdVehicle);
    }

    // Get a vehicle by ID
    @GetMapping("/{vehicleId}")
    public ResponseEntity<Vehiclesdto> getVehicleById(@PathVariable long vehicleId) {
        Vehiclesdto vehicle = vehiclesService.getVehicleById(vehicleId);
        return ResponseEntity.ok(vehicle);
    }

    // Get all vehicles
    @GetMapping
    public ResponseEntity<List<Vehiclesdto>> getAllVehicles() {
        List<Vehiclesdto> vehicles = vehiclesService.getAllVehicles();
        return ResponseEntity.ok(vehicles);
    }

    // Update a vehicle
    @PutMapping("/{vehicleId}")
    public ResponseEntity<Vehiclesdto> updateVehicle(@PathVariable long vehicleId, @RequestBody Vehiclesdto vehiclesDto) {
        Vehiclesdto updatedVehicle = vehiclesService.updateVehicle(vehicleId, vehiclesDto);
        return ResponseEntity.ok(updatedVehicle);
    }

    // Delete a vehicle
    @DeleteMapping("/{vehicleId}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable long vehicleId) {
        vehiclesService.deleteVehicle(vehicleId);
        return ResponseEntity.noContent().build();
    }
}