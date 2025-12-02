package com.municipality.waste.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import java.util.List;

@Data
@Document(collection = "tours")
public class Tour {
    @Id
    private String id;
    private String vehicleId;
    private List<String> employeeIds;
    private List<String> collectionPointIds;
    private String status; // e.g., PLANNED, IN_PROGRESS, COMPLETED
    private double totalDistance;
}
