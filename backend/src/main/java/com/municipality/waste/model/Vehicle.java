package com.municipality.waste.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;

@Data
@Document(collection = "vehicles")
public class Vehicle {
    @Id
    private String id;
    private String registrationNumber;
    private double capacity; // e.g., in cubic meters
    private String status; // e.g., AVAILABLE, IN_USE, MAINTENANCE
}
