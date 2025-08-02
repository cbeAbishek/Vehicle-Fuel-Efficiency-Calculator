package com.example.mile_vaganam.mapper;

import com.example.mile_vaganam.dto.Vehiclesdto;
import com.example.mile_vaganam.schema.Vehicles;

public class VehiclesMapper {
    public static Vehiclesdto mapToVehiclesDto(Vehicles vehicles) {
        return new Vehiclesdto(
                vehicles.getVehicleId(),
                vehicles.getVehicleType(),
                vehicles.getVehicleName(),
                vehicles.getVariant(),
                vehicles.getFuelType(),
                vehicles.getCc(),
                vehicles.getMileage(),
                vehicles.getTankCapacity(),
                vehicles.getImgUrl()

        );
    }

    public static Vehicles mapToVehicles(Vehiclesdto dto) {
        return new Vehicles(
                dto.getVehicleId(),
                dto.getVehicleType(),
                dto.getVehicleName(),
                dto.getVariant(),
                dto.getFuelType(),
                dto.getCc(),
                dto.getMileage(),
                dto.getTankCapacity(),
                dto.getImgurl()
        );
    }
}
