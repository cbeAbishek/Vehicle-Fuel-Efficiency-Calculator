package com.example.mile_vaganam.mapper;

import com.example.mile_vaganam.dto.MileageCalculatorDto;
import com.example.mile_vaganam.schema.MileageCalculator;

public class MileageCalculatorMapper {
    public static MileageCalculatorDto mapToDto(MileageCalculator entity) {
        return new MileageCalculatorDto(
            entity.getId(),
            entity.getTimestamp(),
            entity.getVehicleName(),
            entity.getFuelType(),
            entity.getVariant(),
            entity.getTankCapacity(),
            entity.getMileage(),
            entity.getTripDistance(),
            entity.getVehicleType(),
            entity.getCity(),
            entity.getState(),
            entity.getPincode(),
            entity.getLatitude(),
            entity.getLongitude(),
            entity.getFuelPrice()
        );
    }

    public static MileageCalculator mapToEntity(MileageCalculatorDto dto) {
        MileageCalculator entity = new MileageCalculator();
        entity.setId(dto.getId());
        entity.setTimestamp(dto.getTimestamp());
        entity.setVehicleName(dto.getVehicleName());
        entity.setFuelType(dto.getFuelType());
        entity.setVariant(dto.getVariant());
        entity.setTankCapacity(dto.getTankCapacity());
        entity.setMileage(dto.getMileage());
        entity.setTripDistance(dto.getTripDistance());
        entity.setVehicleType(dto.getVehicleType());
        entity.setCity(dto.getCity());
        entity.setState(dto.getState());
        entity.setPincode(dto.getPincode());
        entity.setLatitude(dto.getLatitude());
        entity.setLongitude(dto.getLongitude());
        entity.setFuelPrice(dto.getFuelPrice());
        return entity;
    }
}