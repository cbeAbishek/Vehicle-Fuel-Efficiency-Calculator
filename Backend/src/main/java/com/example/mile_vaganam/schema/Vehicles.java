package com.example.mile_vaganam.schema;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "vehicles")
public class Vehicles {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long vehicleId;

    @Column(name = "vehicle_type")
    private String vehicleType;

    @Column(name = "vehicle_name")
    private String vehicleName;

    @Column(name = "variant")
    private String variant;

    @Column(name = "fuel_type")
    private String fuelType;

    @Column(name = "vehicle_cc")
    private int cc;

    @Column(name = "mileage")
    private float mileage;

    @Column(name = "tank_capacity")
    private float tankCapacity;
    
    @Column(name = "Imgurl")
    private String imgUrl;
}
