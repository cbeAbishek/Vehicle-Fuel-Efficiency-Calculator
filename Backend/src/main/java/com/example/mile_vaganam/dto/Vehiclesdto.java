package com.example.mile_vaganam.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Vehiclesdto {
    private long vehicleId;
    private String vehicleType;
    private String vehicleName;
    private String variant;
    private String fuelType;
    private int cc;
    private float mileage;
    private float tankCapacity;
    private String imgurl;
}