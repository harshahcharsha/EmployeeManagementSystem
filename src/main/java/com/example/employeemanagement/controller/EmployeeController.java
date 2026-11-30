package com.example.employeemanagement.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Add employee
    @PostMapping
    public ResponseEntity<Employee> addEmployee(
            @Valid @RequestBody Employee employee) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(employeeService.addEmployee(employee));
    }

    // Get all employees
    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    // Get employee by ID
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable Integer id) {
        return ResponseEntity.ok(employeeService.getEmployeeById(id));
    }

    // Get next employee number
    @GetMapping("/next-empno")
    public ResponseEntity<Integer> getNextEmpno() {
        return ResponseEntity.ok(employeeService.getNextEmpno());
    }

    // Update employee
    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(
            @PathVariable Integer id,
            @Valid @RequestBody Employee employee) {
        return ResponseEntity.ok(employeeService.updateEmployee(id, employee));
    }

    // Delete employee
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Integer id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.noContent().build();
    }

    // Report: Search by name prefix
    @GetMapping("/reports/prefix")
    public ResponseEntity<List<Employee>> getEmployeesByPrefix(
            @RequestParam String letter) {
        return ResponseEntity.ok(employeeService.getEmployeesByPrefix(letter));
    }

    // Report: Search by experience
    @GetMapping("/reports/experience")
    public ResponseEntity<List<Employee>> getEmployeesByExperience(
            @RequestParam int years) {
        return ResponseEntity.ok(employeeService.getEmployeesByExperience(years));
    }

    // Report: Search by minimum salary
    @GetMapping("/reports/salary")
    public ResponseEntity<List<Employee>> getEmployeesBySalary(
            @RequestParam BigDecimal minSalary) {
        return ResponseEntity.ok(employeeService.getEmployeesBySalary(minSalary));
    }
}