 Employee Management System

Deploy Link:https://employeemanagementsystem-production-35852a81.up.railway.app/


 1. Project Overview

The **Employee Management System** is a full-stack web application developed using Spring Boot, Java, MySQL, HTML, CSS, Bootstrap and JavaScript.

The application helps organizations manage employee information efficiently. It provides functionalities to add, view, update and delete employee records, along with different employee reports.

The system uses a REST API to communicate between the frontend and backend, while MySQL is used to store employee information.

 2. Objectives

- To simplify employee record management.
- To store employee details in a centralized database.
- To perform CRUD operations efficiently.
- To generate employee reports based on different conditions.
- To provide a simple and user-friendly interface.

 3. Technologies Used

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend application development |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| MySQL | Database |
| HTML5 | Web page structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive user interface |
| JavaScript | Frontend functionality |
| Fetch API | Frontend-backend communication |
| Maven | Dependency management |
| Eclipse IDE | Development environment |

 4. Features

 Add Employee
- Add new employee details.
- Automatically generate employee number.
- Enter employee name, date of joining, gender and basic salary.
- Validate employee name to accept English letters and spaces.

Employee Reports
- Search employees by name prefix.
- Search employees based on years of experience.
- Search employees based on minimum salary.
- Display all employee records.

Manage Employees
- View all employee details.
- Update existing employee information.
- Delete employee records with confirmation.
- Refresh the employee list.

5. Employee Details

The system maintains the following employee information:

| Field | Description |
|---|---|
| Empno | Employee number (auto-generated) |
| EmpName | Employee name |
| DoJ | Date of joining |
| Gender | Male, Female or Other |
| Bsalary | Basic salary |

 6. Application Architecture

The application follows a layered architecture.

- **Controller Layer:** Handles HTTP requests and REST API endpoints.
- **Service Layer:** Contains business logic.
- **Repository Layer:** Communicates with the database using Spring Data JPA.
- **Entity Layer:** Represents employee data in the database.
- **Frontend Layer:** Provides the user interface using HTML, CSS, Bootstrap and JavaScript.
 7. REST API Endpoints

Base URL: `/api/v1/employees`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/employees` | Retrieve all employees |
| GET | `/api/v1/employees/{id}` | Retrieve employee by ID |
| POST | `/api/v1/employees` | Add a new employee |
| PUT | `/api/v1/employees/{id}` | Update employee details |
| DELETE | `/api/v1/employees/{id}` | Delete an employee |
| GET | `/api/v1/employees/next-empno` | Get next employee number |
| GET | `/api/v1/employees/reports/prefix?letter=A` | Search by name prefix |
| GET | `/api/v1/employees/reports/experience?years=5` | Search by experience |
| GET | `/api/v1/employees/reports/salary?minSalary=30000` | Search by minimum salary |

 8. Database Configuration

Database Name: `employeedb`

Create the database in MySQL:

```sql
CREATE DATABASE employeedb;
```

Configure the database connection in:

`src/main/resources/application.properties`

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employeedb
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Replace the username and password with your local MySQL credentials.

 9. Project Structure

```text
EmployeeManagementSystem/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/employeemanagement/
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       └── entity/
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/
│           │   │   └── style.css
│           │   ├── js/
│           │   │   └── app.js
│           │   └── index.html
│           │
│           └── application.properties
│
├── pom.xml
└── README.md
```

 10. How to Run the Project

1. Install Java, Maven and MySQL.
2. Clone or download this repository.
3. Open the project in Eclipse IDE.
4. Create the `employeedb` database in MySQL.
5. Configure the database credentials in `application.properties`.
6. Update Maven dependencies if required.
7. Run `EmployeeManagementSystemApplication.java` as a Spring Boot application.
8. Open your browser and visit:

```text
http://localhost:8080
```

11. Future Enhancements

- Implement user authentication and authorization.
- Add employee profile management.
- Generate downloadable employee reports.
- Add pagination and sorting.
- Improve dashboard analytics.

 12. Conclusion

The Employee Management System provides an efficient way to manage employee records through a web-based application. It demonstrates the integration of Spring Boot, REST APIs, Spring Data JPA, MySQL and frontend technologies to develop a full-stack application.

---

**Project:** Employee Management System  
**Domain:** Full Stack Web Development  
**Repository:** [GitHub - Employee Management System](https://github.com/harshahcharsha/EmployeeManagementSystem)


Deploy Link:https://employeemanagementsystem-production-35852a81.up.railway.app/


Output1:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E1.png
<img width="1897" height="921" alt="E1" src="https://github.com/user-attachments/assets/54584d17-2648-47d4-b615-073be9653521" />


Output2:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E2.png
<img width="1871" height="862" alt="E2" src="https://github.com/user-attachments/assets/e215b510-a85d-4f5e-a787-f999508b3c44" />



Output3:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E3.png

<img width="1886" height="900" alt="E3" src="https://github.com/user-attachments/assets/2a0711b7-be15-4600-b585-60b5a61a22e5" />



Output4:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E4.png
<img width="1877" height="922" alt="E4" src="https://github.com/user-attachments/assets/8e769f77-4332-4dd0-beeb-decfcd1cdb7f" />



Output5:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E5.png
<img width="1865" height="910" alt="E5" src="https://github.com/user-attachments/assets/20eebf5c-7247-4ea3-9bfb-57037c78cec9" />



Output6:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E6.png
<img width="1912" height="887" alt="E6" src="https://github.com/user-attachments/assets/a82645b0-139f-4323-abda-c3047feabe6f" />



Output7:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E7.png
<img width="1875" height="777" alt="E7" src="https://github.com/user-attachments/assets/619df40e-f176-4f09-ade9-ef3e06cb59c0" />



Output8:https://github.com/harshahcharsha/EmployeeManagementSystem/blob/master/E8.png
<img width="1882" height="902" alt="E8" src="https://github.com/user-attachments/assets/c45859ba-895b-4034-94b0-4e53c435d134" />



