package com.municipality.waste.service;

import com.municipality.waste.model.*;
import com.municipality.waste.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class WasteManagementService {
    @Autowired
    private CollectionPointRepository collectionPointRepository;
    @Autowired
    private VehicleRepository vehicleRepository;
    @Autowired
    private EmployeeRepository employeeRepository;
    @Autowired
    private TourRepository tourRepository;

    // Collection Points
    public List<CollectionPoint> getAllCollectionPoints() {
        return collectionPointRepository.findAll();
    }

    public CollectionPoint saveCollectionPoint(CollectionPoint point) {
        return collectionPointRepository.save(point);
    }

    public void deleteCollectionPoint(String id) {
        collectionPointRepository.deleteById(id);
    }

    // Vehicles
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    public Vehicle saveVehicle(Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    // Employees
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee saveEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    // Tours
    public List<Tour> getAllTours() {
        return tourRepository.findAll();
    }

    public Tour optimizeTour() {
        // Placeholder for optimization logic
        // In a real scenario, this would use an algorithm to plan routes based on fill
        // levels
        Tour tour = new Tour();
        tour.setStatus("PLANNED");
        // Logic to select points and assign vehicle/employees
        return tourRepository.save(tour);
    }
}
