package com.example.employeemanagement.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.repository.EmployeeRepository;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // Add employee
    public Employee addEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    // Get all employees
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Get employee by ID
    public Employee getEmployeeById(Integer id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with ID: " + id));
    }

    // Get next employee number
    public Integer getNextEmpno() {
        List<Employee> employees = employeeRepository.findAll();

        if (employees.isEmpty()) {
            return 1;
        }

        return employees.stream()
                .mapToInt(Employee::getEmpno)
                .max()
                .getAsInt() + 1;
    }

    // Update employee
    public Employee updateEmployee(Integer id, Employee employee) {
        Employee existing = getEmployeeById(id);

        existing.setEmpName(employee.getEmpName());
        existing.setDoj(employee.getDoj());
        existing.setGender(employee.getGender());
        existing.setBsalary(employee.getBsalary());

        return employeeRepository.save(existing);
    }

    // Delete employee
    public void deleteEmployee(Integer id) {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }

    // Report: Employees by starting letter
    public List<Employee> getEmployeesByPrefix(String letter) {
        return employeeRepository.findByEmpNameStartingWithIgnoreCase(letter);
    }

    // Report: Employees with specified years of service
    public List<Employee> getEmployeesByExperience(int years) {
        LocalDate cutoffDate = LocalDate.now().minusYears(years);
        return employeeRepository.findByDojLessThanEqual(cutoffDate);
    }

    // Report: Employees by minimum salary
    public List<Employee> getEmployeesBySalary(BigDecimal minSalary) {
        return employeeRepository.findByBsalaryGreaterThanEqual(minSalary);
    }
}