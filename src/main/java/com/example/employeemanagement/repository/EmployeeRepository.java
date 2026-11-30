
package com.example.employeemanagement.repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.employeemanagement.entity.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    // Find employees whose names start with a given letter
    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    // Find employees who joined on or before a given date
    List<Employee> findByDojLessThanEqual(LocalDate cutoffDate);

    // Find employees with salary greater than or equal to a given amount
    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}

