package com.example.mile_vaganam.schema;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "mileage_calculator")
public class MileageCalculator {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(name = "search_id", nullable = false, updatable = false)
    private UUID searchId = UUID.randomUUID(); // Auto-generate a unique UUID

    @Column(name = "timestamp", nullable = false)
    private LocalDateTime timestamp = LocalDateTime.now(); // Auto-generate timestamp

    @Column(name = "vehicle_name")
    private String vehicleName;

    @Column(name = "fuel_type")
    private String fuelType;

    @Column(name = "variant")
    private String variant;

    @Column(name = "tank_capacity")
    private float tankCapacity;

    @Column(name = "mileage")
    private float mileage;

    @Column(name = "trip_distance")
    private float tripDistance;

    @Column(name = "vehicle_type")
    private String vehicleType;

    @Column(name = "city")
    private String city;

    @Column(name = "state")
    private String state;

    @Column(name = "pincode")
    private String pincode;

    @Column(name = "latitude")
    private double latitude;

    @Column(name = "longitude")
    private double longitude;

    @Column(name = "fuel_price")
    private double fuelPrice;
}

// We need like this 

// package com.example.mile_vaganam.schema;

// import jakarta.persistence.*;
// import lombok.*;

// import java.time.LocalDateTime;
// import java.util.UUID;

// @Entity
// @Table(name = "vehicle_details")
// @Getter
// @Setter
// @AllArgsConstructor
// @NoArgsConstructor
// @Builder
// public class VehicleDetails {

//     @Id
//     @GeneratedValue(strategy = GenerationType.UUID) // Auto-generate a unique UUID for Search_id
//     @Column(name = "search_id", nullable = false, updatable = false)
//     private UUID searchId;

//     @Column(name = "time_stamp", nullable = false, updatable = false)
//     private LocalDateTime timeStamp;

//     @Column(name = "vehicle_name", nullable = false, length = 100)
//     private String vehicleName;

//     @Column(name = "fuel_type", nullable = false, length = 50)
//     private String fuelType;

//     @Column(name = "variant", nullable = false, length = 100)
//     private String variant;

//     @Column(name = "tank_capacity", nullable = false)
//     private Float tankCapacity;

//     @Column(name = "mileage", nullable = false)
//     private Float mileage;

//     @Column(name = "trip_distance", nullable = false)
//     private Float tripDistance;

//     @Column(name = "vehicle_type", nullable = false, length = 50)
//     private String vehicleType;

//     @Column(name = "city", nullable = false, length = 100)
//     private String city;

//     @Column(name = "state", nullable = false, length = 100)
//     private String state;

//     @Column(name = "pincode", nullable = false, length = 10)
//     private String pincode;

//     @Column(name = "latitude", nullable = false)
//     private Double latitude;

//     @Column(name = "longitude", nullable = false)
//     private Double longitude;

//     @Column(name = "fuel_price", nullable = false)
//     private Double fuelPrice;

//     // Lifecycle callback to automatically set the timestamp
//     @PrePersist
//     protected void onCreate() {
//         this.timeStamp = LocalDateTime.now();
//     }
// }