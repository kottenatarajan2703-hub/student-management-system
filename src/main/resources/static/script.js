
let editingStudentId = null;
let allStudents = [];

const studentForm = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

// Load students from backend
async function loadStudents() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        if (!Array.isArray(students)) {
            throw new Error("Invalid student data received");
        }

        allStudents = students;

        displayStudents(allStudents);
        updateStudentCount();

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to load students. Please check the backend.");
    }
}

// Display student records
function displayStudents(students) {
    tableBody.innerHTML = "";

    document.getElementById("emptyMessage").hidden =
        students.length !== 0;

    students.forEach(student => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent =
            `${student.firstName || ""} ${student.lastName || ""}`;

        const values = [
            student.studentId,
            nameCell,
            student.email,
            student.phone,
            student.address
        ];

        values.forEach(value => {
            const cell = document.createElement("td");

            if (value instanceof HTMLElement) {
                cell.appendChild(value);
            } else {
                cell.textContent = value ?? "";
            }

            row.appendChild(cell);
        });

        // Edit and Delete buttons
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";

        editButton.addEventListener("click", () => {
            editStudent(student.studentId);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.studentId);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });
}

// Update total student count
function updateStudentCount() {
    document.getElementById("totalStudents").textContent =
        allStudents.length;
}

// Search students
searchInput.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase().trim();

    const filteredStudents = allStudents.filter(student => {
        return (
            String(student.studentId).includes(searchValue) ||
            (student.firstName || "").toLowerCase().includes(searchValue) ||
            (student.lastName || "").toLowerCase().includes(searchValue) ||
            (student.email || "").toLowerCase().includes(searchValue) ||
            (student.phone || "").toLowerCase().includes(searchValue)
        );
    });

    displayStudents(filteredStudents);
});

// Reset form
function resetStudentForm() {
    studentForm.reset();

    editingStudentId = null;

    document.getElementById("formTitle").textContent =
        "Add New Student";

    submitButton.textContent = "Add Student";

    cancelButton.hidden = true;
}

// Add or update student
studentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        dateOfBirth: document.getElementById("dateOfBirth").value,
        gender: document.getElementById("gender").value,
        address: document.getElementById("address").value.trim()
    };

    const url = editingStudentId === null
        ? "/api/students"
        : `/api/students/${editingStudentId}`;

    const method = editingStudentId === null ? "POST" : "PUT";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(errorText);
            alert("Unable to save student. Please try again.");
            return;
        }

        alert(editingStudentId === null
            ? "Student added successfully!"
            : "Student updated successfully!");

        resetStudentForm();

        searchInput.value = "";

        await loadStudents();

    } catch (error) {
        console.error("Save error:", error);
        alert("Something went wrong while saving.");
    }
});

// Edit student
async function editStudent(id) {
    try {
        const response = await fetch(`/api/students/${id}`);

        if (!response.ok) {
            throw new Error("Unable to get student details");
        }

        const student = await response.json();

        editingStudentId = id;

        document.getElementById("firstName").value =
            student.firstName || "";

        document.getElementById("lastName").value =
            student.lastName || "";

        document.getElementById("email").value =
            student.email || "";

        document.getElementById("phone").value =
            student.phone || "";

        document.getElementById("dateOfBirth").value =
            student.dateOfBirth || "";

        document.getElementById("gender").value =
            student.gender || "";

        document.getElementById("address").value =
            student.address || "";

        document.getElementById("formTitle").textContent =
            "Update Student";

        submitButton.textContent = "Update Student";

        cancelButton.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        console.error("Edit error:", error);
        alert("Unable to load student details.");
    }
}

// Cancel editing
cancelButton.addEventListener("click", function() {
    resetStudentForm();
});

// Delete student
async function deleteStudent(id) {
    const confirmation = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmation) {
        return;
    }

    try {
        const response = await fetch(`/api/students/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        alert("Student deleted successfully!");

        await loadStudents();

    } catch (error) {
        console.error("Delete error:", error);
        alert("Unable to delete student.");
    }
}

// Load records when page opens
loadStudents();

