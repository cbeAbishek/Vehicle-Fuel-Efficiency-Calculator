package com.example.mile_vaganam.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class MileageCalculatorDto {
    private long id;
    private LocalDateTime timestamp;
    private String vehicleName;
    private String fuelType;
    private String variant;
    private float tankCapacity;
    private float mileage;
    private float tripDistance;
    private String vehicleType;
    private String city;
    private String state;
    private String pincode;
    private double latitude;
    private double longitude;
    private double fuelPrice;
}