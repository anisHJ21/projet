package com.municipality.waste.controller;

import com.municipality.waste.model.*;
import com.municipality.waste.service.WasteManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Allow frontend access
public class ApiController {

    @Autowired
    private WasteManagementService service;

    // Collection Points
    @GetMapping("/points")
    public List<CollectionPoint> getPoints() {
        return service.getAllCollectionPoints();
    }

    @PostMapping("/points")
    public CollectionPoint addPoint(@RequestBody CollectionPoint point) {
        return service.saveCollectionPoint(point);
    }

    @DeleteMapping("/points/{id}")
    public void deletePoint(@PathVariable String id) {
        service.deleteCollectionPoint(id);
    }

    // Vehicles
    @GetMapping("/vehicles")
    public List<Vehicle> getVehicles() {
        return service.getAllVehicles();
    }

    @PostMapping("/vehicles")
    public Vehicle addVehicle(@RequestBody Vehicle vehicle) {
        return service.saveVehicle(vehicle);
    }

    // Employees
    @GetMapping("/employees")
    public List<Employee> getEmployees() {
        return service.getAllEmployees();
    }

    @PostMapping("/employees")
    public Employee addEmployee(@RequestBody Employee employee) {
        return service.saveEmployee(employee);
    }

    // Tours
    @GetMapping("/tours")
    public List<Tour> getTours() {
        return service.getAllTours();
    }

    @PostMapping("/tours/optimize")
    public Tour optimizeTour() {
        return service.optimizeTour();
    }
}
