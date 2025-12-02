package com.municipality.waste.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;

@Data
@Document(collection = "collection_points")
public class CollectionPoint {
    @Id
    private String id;
    private double latitude;
    private double longitude;
    private String type; // e.g., PLASTIC, ORGANIC, GLASS
    private int fillLevel; // Percentage 0-100
    private String status; // e.g., ACTIVE, FULL, MAINTENANCE
}
