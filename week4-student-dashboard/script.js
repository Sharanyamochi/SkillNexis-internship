const STORAGE_KEY = "week4_student_records";

const defaultStudents = [
    { rollNo: "24WH1A0590", name: "Sharanya Mochi", dept: "CSE", year: "2nd Year", marks: 88 },
    { rollNo: "24WH1A0594", name: "Sanjana K", dept: "CSE", year: "2nd Year", marks: 91 },
    { rollNo: "24WH1A0580", name: "Asritha R", dept: "CSE", year: "2nd Year", marks: 84 },
    { rollNo: "24WH1A0412", name: "Priya Reddy", dept: "ECE", year: "3rd Year", marks: 76 }
];

let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultStudents;

// DOM Elements
const studentForm = document.getElementById("studentForm");
const formTitle = document.getElementById("formTitle");
const editIndexInput = document.getElementById("editIndex");
const rollNoInput = document.getElementById("rollNo");
const nameInput = document.getElementById("studentName");
const deptInput = document.getElementById("department");
const yearInput = document.getElementById("year");
const marksInput = document.getElementById("marks");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

const searchInput = document.getElementById("searchInput");
const filterDept = document.getElementById("filterDept");
const filterYear = document.getElementById("filterYear");

const tableBody = document.getElementById("studentTableBody");
const emptyState = document.getElementById("emptyState");
const totalCountEl = document.getElementById("totalCount");
const avgMarksEl = document.getElementById("avgMarks");

function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function updateStats() {
    totalCountEl.textContent = students.length;
    if (students.length === 0) {
        avgMarksEl.textContent = "0%";
        return;
    }
    const total = students.reduce((sum, s) => sum + Number(s.marks), 0);
    avgMarksEl.textContent = `${Math.round(total / students.length)}%`;
}

function renderTable() {
    const query = searchInput.value.trim().toLowerCase();
    const deptFilter = filterDept.value;
    const yearFilter = filterYear.value;

    const filtered = students
        .map((student, originalIndex) => ({ ...student, originalIndex }))
        .filter((s) => {
            const matchesSearch =
                s.name.toLowerCase().includes(query) ||
                s.rollNo.toLowerCase().includes(query);
            const matchesDept = deptFilter === "ALL" || s.dept === deptFilter;
            const matchesYear = yearFilter === "ALL" || s.year === yearFilter;
            return matchesSearch && matchesDept && matchesYear;
        });

    tableBody.innerHTML = "";

    if (filtered.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        filtered.forEach((s) => {
            const marksClass = s.marks >= 80 ? "marks-high" : s.marks >= 60 ? "marks-mid" : "marks-low";
            const row = document.createElement("tr");
            row.innerHTML = `
                <td><strong>${s.rollNo}</strong></td>
                <td>${s.name}</td>
                <td><span class="badge">${s.dept}</span></td>
                <td>${s.year}</td>
                <td class="${marksClass}">${s.marks}%</td>
                <td class="action-cell">
                    <button class="btn btn-edit" onclick="editStudent(${s.originalIndex})">Edit</button>
                    <button class="btn btn-delete" onclick="deleteStudent(${s.originalIndex})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    updateStats();
}

studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const record = {
        rollNo: rollNoInput.value.trim().toUpperCase(),
        name: nameInput.value.trim(),
        dept: deptInput.value,
        year: yearInput.value,
        marks: Number(marksInput.value)
    };

    const editIndex = Number(editIndexInput.value);
    if (editIndex >= 0) {
        students[editIndex] = record;
    } else {
        students.unshift(record);
    }

    saveToLocalStorage();
    resetForm();
    renderTable();
});

function editStudent(index) {
    const s = students[index];
    editIndexInput.value = index;
    rollNoInput.value = s.rollNo;
    nameInput.value = s.name;
    deptInput.value = s.dept;
    yearInput.value = s.year;
    marksInput.value = s.marks;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.classList.remove("hidden");
    rollNoInput.focus();
}

function deleteStudent(index) {
    if (!confirm(`Delete record for ${students[index].name}?`)) return;
    students.splice(index, 1);
    saveToLocalStorage();
    if (Number(editIndexInput.value) === index) {
        resetForm();
    }
    renderTable();
}

function resetForm() {
    studentForm.reset();
    editIndexInput.value = -1;
    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.classList.add("hidden");
}

cancelBtn.addEventListener("click", resetForm);
searchInput.addEventListener("input", renderTable);
filterDept.addEventListener("change", renderTable);
filterYear.addEventListener("change", renderTable);

// Initial render
saveToLocalStorage();
renderTable();
