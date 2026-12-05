let form = document.getElementById("studentForm");
let list = document.getElementById("studentList");
let students = JSON.parse(localStorage.getItem("students")) || [];

form.onsubmit = function (event) {
    event.preventDefault();

    let skills = [];
    let boxes = document.getElementsByName("skill");

    for (let box of boxes) {
        if (box.checked) {
            skills.push(box.value);
        }
    }

    let student = {
        name: document.getElementById("studentName").value,
        roll: document.getElementById("roll").value,
        email: document.getElementById("email").value,
        branch: document.getElementById("branch").value,
        skills: skills.join(", ")
    };

    students.push(student);
    saveAndShow();
    form.reset();
};

function saveAndShow() {
    localStorage.setItem("students", JSON.stringify(students));
    showStudents();
}

function showStudents() {
    list.textContent = "";

    for (let i = 0; i < students.length; i++) {
        let student = students[i];
        let item = document.createElement("li");

        item.textContent = student.name + " (" + student.roll + ") | "
            + student.email + " | " + student.branch + " | Skills: "
            + (student.skills || "None") + " ";

        let button = document.createElement("button");
        button.textContent = "Remove";

        button.onclick = function () {
            students.splice(i, 1);
            saveAndShow();
        };

        item.appendChild(button);
        list.appendChild(item);
    }
}

showStudents();