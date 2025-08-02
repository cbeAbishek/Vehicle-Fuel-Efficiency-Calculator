package com.example.mile_vaganam.service;

import com.example.mile_vaganam.dto.Vehiclesdto;

import java.util.List;

public interface VehiclesService {
    Vehiclesdto createVehicle(Vehiclesdto vehiclesDto);

    Vehiclesdto getVehicleById(long id);

    List<Vehiclesdto> getAllVehicles();

    Vehiclesdto updateVehicle(long id, Vehiclesdto vehiclesDto);

    void deleteVehicle(long id);
}