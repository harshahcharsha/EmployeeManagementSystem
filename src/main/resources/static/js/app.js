
const API_URL = "/api/v1/employees";

let deleteEmployeeId = null;
let isUpdating = false;

document.addEventListener("DOMContentLoaded", function () {

    // Set today's date as the maximum joining date
    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    document.getElementById("doj").max = localToday;

    // Start at Home screen
    showFrame("homeFrame");


    // EMPLOYEE NAME VALIDATION USING EVENT LISTENER
    const empNameInput = document.getElementById("empName");

    // Block numbers and special characters while typing
    empNameInput.addEventListener("keydown", function (event) {

        // Allow Backspace, Delete, Arrow keys, Tab, Ctrl and other control keys
        if (
            event.key.length > 1 ||
            event.ctrlKey ||
            event.metaKey
        ) {
            return;
        }

        // Allow English letters and a single space between names
        if (!/^[a-zA-Z ]$/.test(event.key)) {
            event.preventDefault();
        }

        // Prevent spaces at the beginning or consecutive spaces
        if (event.key === " ") {
            const position = this.selectionStart;

            if (
                position === 0 ||
                this.value[position - 1] === " "
            ) {
                event.preventDefault();
            }
        }
    });


    // Remove invalid characters when pasted
    empNameInput.addEventListener("input", function () {

        let value = this.value.replace(/[^a-zA-Z ]/g, "");

        // Remove leading spaces and replace multiple spaces with one
        value = value.replace(/^\s+/, "").replace(/ {2,}/g, " ");

        this.value = value;
    });


    // Home card navigation
    document.querySelectorAll(".menu-card").forEach(card => {

        card.addEventListener("click", function () {

            const frameId = this.dataset.frame;

            showFrame(frameId);

            if (frameId === "addFrame" && !isUpdating) {
                loadNextEmpno();
            }

            if (frameId === "manageFrame") {
                loadEmployees();
            }
        });
    });


    // Add or update employee
    document.getElementById("employeeForm")
        .addEventListener("submit", saveEmployee);


    // Reset form
    document.getElementById("resetBtn")
        .addEventListener("click", resetForm);


    // Refresh Manage Employees
    document.getElementById("refreshEmployees")
        .addEventListener("click", loadEmployees);


    // Report buttons
    document.getElementById("searchByPrefix")
        .addEventListener("click", searchByPrefix);

    document.getElementById("searchByExperience")
        .addEventListener("click", searchByExperience);

    document.getElementById("searchBySalary")
        .addEventListener("click", searchBySalary);

    document.getElementById("showAllReportEmployees")
        .addEventListener("click", showAllReportEmployees);


    // Delete confirmation
    document.getElementById("confirmDeleteBtn")
        .addEventListener("click", confirmDelete);


    // Edit and Delete buttons in employee table
    document.getElementById("employeeTableBody")
        .addEventListener("click", function (event) {

            const button = event.target.closest("button");

            if (!button) return;

            const id = button.dataset.id;

            if (button.classList.contains("edit-btn")) {
                editEmployee(id);
            }

            if (button.classList.contains("delete-btn")) {
                deleteEmployee(id);
            }
        });
});


// Show a particular screen
function showFrame(frameId) {

    document.querySelectorAll(".frame").forEach(frame => {
        frame.classList.remove("active-frame");
    });

    document.getElementById(frameId).classList.add("active-frame");
}


// Return to Home
function goHome() {

    isUpdating = false;

    showFrame("homeFrame");
}


// Display messages
function showMessage(message, type = "success") {

    const messageDiv = document.getElementById("message");

    messageDiv.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show">
            ${message}
            <button type="button" class="btn-close"
                    data-bs-dismiss="alert"></button>
        </div>
    `;

    setTimeout(() => {
        messageDiv.innerHTML = "";
    }, 4000);
}


// Load next employee number preview
async function loadNextEmpno() {

    try {

        const response = await fetch(API_URL + "/next-empno");

        if (!response.ok) {
            throw new Error("Unable to get employee number");
        }

        const nextNumber = await response.json();

        document.getElementById("empno").value = nextNumber;

    } catch (error) {

        console.error(error);
        document.getElementById("empno").value = "";
    }
}


// Load all employees
async function loadEmployees() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        const employees = await response.json();

        displayEmployees(employees);

    } catch (error) {

        console.error(error);
        showMessage("Unable to load employees.", "danger");
    }
}


// Format date as dd-mm-yyyy
function formatDate(dateString) {

    if (!dateString) return "";

    const parts = dateString.split("-");

    if (parts.length !== 3) return dateString;

    return parts[2] + "-" + parts[1] + "-" + parts[0];
}


// Display Manage Employees table
function displayEmployees(employees) {

    const tbody = document.getElementById("employeeTableBody");

    tbody.innerHTML = "";

    if (employees.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No employees found
                </td>
            </tr>
        `;

        return;
    }

    employees.forEach(employee => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.empno}</td>
            <td>${escapeHTML(employee.empName)}</td>
            <td>${formatDate(employee.doj)}</td>
            <td>${escapeHTML(employee.gender)}</td>
            <td>${employee.bsalary}</td>
            <td>
                <button class="btn btn-warning btn-sm edit-btn"
                        data-id="${employee.empno}">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm delete-btn"
                        data-id="${employee.empno}">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(row);
    });
}


// Display report results
function displayReportEmployees(employees) {

    const tbody = document.getElementById("reportTableBody");

    tbody.innerHTML = "";

    if (employees.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    No employees found
                </td>
            </tr>
        `;

        return;
    }

    employees.forEach(employee => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.empno}</td>
            <td>${escapeHTML(employee.empName)}</td>
            <td>${formatDate(employee.doj)}</td>
            <td>${escapeHTML(employee.gender)}</td>
            <td>${employee.bsalary}</td>
        `;

        tbody.appendChild(row);
    });
}


// Escape text for safe HTML display
function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


// ADD OR UPDATE EMPLOYEE
async function saveEmployee(event) {

    event.preventDefault();

    // Get selected Gender radio button
    const selectedGender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const employee = {

        empName: document.getElementById("empName").value.trim(),

        doj: document.getElementById("doj").value,

        gender: selectedGender ? selectedGender.value : "",

        bsalary: document.getElementById("bsalary").value
    };


    // Validate all fields
    if (!employee.empName || !employee.doj ||
        !employee.gender || !employee.bsalary) {

        showMessage("Please fill all fields.", "warning");
        return;
    }


    // Validate employee name: letters with single spaces between words
    if (!/^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(employee.empName)) {

        showMessage(
            "Employee name must contain only English letters and single spaces between words.",
            "warning"
        );

        return;
    }


    const empId = document.getElementById("empno").value;

    let url = API_URL;
    let method = "POST";

    if (isUpdating) {

        url = API_URL + "/" + empId;
        method = "PUT";
    }

    try {

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)
        });

        if (!response.ok) {

            const errorText = await response.text();

            throw new Error(errorText || "Request failed");
        }

        if (isUpdating) {

            showMessage("Employee updated successfully!");

        } else {

            showMessage("Employee added successfully!");
        }

        resetForm();

        loadNextEmpno();

    } catch (error) {

        console.error(error);

        showMessage(
            "Unable to save employee. Check your data.",
            "danger"
        );
    }
}


// EDIT EMPLOYEE
async function editEmployee(id) {

    try {

        const response = await fetch(API_URL + "/" + id);

        if (!response.ok) {
            throw new Error("Employee not found");
        }

        const employee = await response.json();

        isUpdating = true;

        document.getElementById("empno").value = employee.empno;

        document.getElementById("empName").value =
            employee.empName;

        document.getElementById("doj").value =
            employee.doj;


        // Select the correct Gender radio button
        document.querySelectorAll('input[name="gender"]')
            .forEach(radio => {

                radio.checked = radio.value === employee.gender;

            });


        document.getElementById("bsalary").value =
            employee.bsalary;

        document.getElementById("formTitle").textContent =
            "Update Employee";

        document.getElementById("saveBtn").textContent =
            "Update Employee";

        showFrame("addFrame");

    } catch (error) {

        console.error(error);
        showMessage("Unable to load employee details.", "danger");
    }
}


// RESET FORM
function resetForm() {

    document.getElementById("employeeForm").reset();

    isUpdating = false;

    document.getElementById("formTitle").textContent =
        "Add Employee";

    document.getElementById("saveBtn").textContent =
        "Save Employee";

    loadNextEmpno();
}


// Open delete confirmation
function deleteEmployee(id) {

    deleteEmployeeId = id;

    const modal = new bootstrap.Modal(
        document.getElementById("deleteModal")
    );

    modal.show();
}


// DELETE EMPLOYEE
async function confirmDelete() {

    if (deleteEmployeeId === null) return;

    try {

        const response = await fetch(
            API_URL + "/" + deleteEmployeeId,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        bootstrap.Modal.getInstance(
            document.getElementById("deleteModal")
        ).hide();

        showMessage("Employee deleted successfully!");

        deleteEmployeeId = null;

        loadEmployees();

    } catch (error) {

        console.error(error);
        showMessage("Unable to delete employee.", "danger");
    }
}


// NAME PREFIX REPORT
async function searchByPrefix() {

    const letter = document.getElementById("prefixInput")
        .value.trim();

    if (!letter) {

        showMessage("Enter a name prefix.", "warning");
        return;
    }

    try {

        const params = new URLSearchParams({
            letter: letter
        });

        const response = await fetch(
            API_URL + "/reports/prefix?" + params
        );

        if (!response.ok) {
            throw new Error("Prefix report failed");
        }

        const employees = await response.json();

        displayReportEmployees(employees);

    } catch (error) {

        console.error(error);
        showMessage("Unable to search by prefix.", "danger");
    }
}


// EXPERIENCE REPORT
async function searchByExperience() {

    const years = document.getElementById("experienceInput")
        .value;

    if (years === "" || Number(years) < 0) {

        showMessage("Enter valid experience years.", "warning");
        return;
    }

    try {

        const params = new URLSearchParams({
            years: years
        });

        const response = await fetch(
            API_URL + "/reports/experience?" + params
        );

        if (!response.ok) {
            throw new Error("Experience report failed");
        }

        const employees = await response.json();

        displayReportEmployees(employees);

    } catch (error) {

        console.error(error);
        showMessage("Unable to search by experience.", "danger");
    }
}


// SALARY REPORT
async function searchBySalary() {

    const salary = document.getElementById("salaryInput")
        .value;

    if (salary === "" || Number(salary) < 0) {

        showMessage("Enter valid minimum salary.", "warning");
        return;
    }

    try {

        const params = new URLSearchParams({
            minSalary: salary
        });

        const response = await fetch(
            API_URL + "/reports/salary?" + params
        );

        if (!response.ok) {
            throw new Error("Salary report failed");
        }

        const employees = await response.json();

        displayReportEmployees(employees);

    } catch (error) {

        console.error(error);
        showMessage("Unable to search by salary.", "danger");
    }
}


// SHOW ALL EMPLOYEES IN REPORT SCREEN
async function showAllReportEmployees() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        const employees = await response.json();

        displayReportEmployees(employees);

    } catch (error) {

        console.error(error);
        showMessage("Unable to load report.", "danger");
    }
}
