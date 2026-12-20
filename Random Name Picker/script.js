
// DOM ELEMENTS

let addBtn = document.getElementById("addBtn");
let list = document.getElementById("studentList");
let studentCount = document.getElementById("studentCount");
let studentInput = document.getElementById("studentInput");

let resetBtn = document.getElementById("resetBtn");
let pickBtn = document.getElementById("pickBtn");
let removePicked = document.getElementById("removePicked");

let selectedStudent = document.getElementById("selectedStudent");
let status = document.getElementById("status");

let historyList = document.getElementById("historyList");
let clearHistoryBtn = document.getElementById("clearHistoryBtn");
let emptyHistory = document.getElementById("emptyHistory");

let timerProgress = document.getElementById("timerProgress");
let timerText = document.getElementById("timerText");
let message = document.getElementById("message");


// ARRAYS AND VARIABLES

let students = [];
let allStudents = [];
let history = [];

let studentId = 0;
let isPicking = false;


// ADD STUDENT

addBtn.addEventListener("click", addStudent);

studentInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addStudent();
    }
});

function addStudent() {

    let name = studentInput.value.trim();

    message.textContent = "";

    if (name === "") {
        message.textContent = "Please enter a student name!";
        return;
    }

    let student = {
        id: studentId++,
        name: name
    };

    students.push(student);
    allStudents.push(student);

    studentInput.value = "";

    displayStudents();
}


// REMOVE STUDENT

function removeStudent(id) {

    students = students.filter((student) => {
        return student.id !== id;
    });

    allStudents = allStudents.filter((student) => {
        return student.id !== id;
    });

    displayStudents();
}


// DISPLAY STUDENTS

function displayStudents() {

    list.innerHTML = "";

    students.forEach((student) => {

        let li = document.createElement("li");

        let name = document.createElement("span");
        name.textContent = student.name;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";
        deleteBtn.className = "delete-btn";
        deleteBtn.setAttribute("aria-label", "Remove " + student.name);

        deleteBtn.addEventListener("click", () => {
            removeStudent(student.id);
        });

        li.append(name, deleteBtn);

        list.append(li);

    });

    studentCount.textContent = students.length;

    pickBtn.disabled = students.length === 0;
}


// RANDOM STUDENT PICKER

pickBtn.addEventListener("click", pickRandomStudent);

function pickRandomStudent() {

    if (students.length === 0 || isPicking) {
        return;
    }

    isPicking = true;
    pickBtn.disabled = true;
    addBtn.disabled = true;
    resetBtn.disabled = true;

    status.textContent = "Selecting a winner...";
    selectedStudent.classList.remove("winner-animation");

    let startTime = performance.now();
    let duration = 3000;

    let animation = setInterval(() => {

        let randomIndex = Math.floor(Math.random() * students.length);

        selectedStudent.textContent = students[randomIndex].name;

        let elapsed = performance.now() - startTime;

        let progress = Math.min((elapsed / duration) * 100, 100);

        timerProgress.style.width = progress + "%";

        timerText.textContent = (elapsed / 1000).toFixed(1) + "s";

    }, 80);


    setTimeout(() => {

        clearInterval(animation);

        let randomIndex = Math.floor(Math.random() * students.length);

        let winner = students[randomIndex];

        let elapsed = performance.now() - startTime;

        selectedStudent.textContent = winner.name;

        status.textContent = "Winner Selected!";

        timerProgress.style.width = "100%";

        timerText.textContent = (elapsed / 1000).toFixed(2) + "s";

        selectedStudent.classList.add("winner-animation");

        // ADD TO HISTORY

        addToHistory(winner.name);

        // REMOVE PICKED STUDENT

        if (removePicked.checked) {

            students = students.filter((student) => {
                return student.id !== winner.id;
            });

            displayStudents();

        }

        isPicking = false;

        pickBtn.disabled = students.length === 0;
        addBtn.disabled = false;
        resetBtn.disabled = false;

    }, duration);

}


// ADD HISTORY

function addToHistory(name) {

    let record = {
        name: name,
        time: new Date()
    };

    history.unshift(record);

    displayHistory();

}


// DISPLAY HISTORY

function displayHistory() {

    historyList.innerHTML = "";

    emptyHistory.style.display =
        history.length === 0 ? "block" : "none";

    history.forEach((record, index) => {

        let li = document.createElement("li");

        let name = document.createElement("span");
        name.className = "history-name";
        name.textContent = `${index + 1}. ${record.name}`;

        let time = document.createElement("span");
        time.className = "history-time";

        time.textContent = record.time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

        li.append(name, time);

        historyList.append(li);

    });

}


// CLEAR HISTORY

clearHistoryBtn.addEventListener("click", () => {

    history = [];

    displayHistory();

});


// RESET POOL

resetBtn.addEventListener("click", () => {

    if (isPicking) {
        return;
    }

    students = [...allStudents];

    selectedStudent.textContent = "Ready to pick!";

    status.textContent = "Pool has been reset";

    timerProgress.style.width = "0%";

    timerText.textContent = "0.0s";

    displayStudents();

});


// INITIAL DISPLAY

displayStudents();
displayHistory();
