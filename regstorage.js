let form = document.getElementById("studentForm");
let list = document.getElementById("studentList");
let students = JSON.parse(localStorage.getItem("students")) || [];

form.onsubmit = function (event) {
    event.preventDefault();

    let skills = [];
    for (let box of document.getElementsByName("skill")) {
        if (box.checked) {
            skills.push(box.value);
        }
    }

    let name = document.getElementById("studentName").value;
    let roll = document.getElementById("roll").value;
    let email = document.getElementById("email").value;
    let branch = document.getElementById("branch").value;

    students.push([name, roll, email, branch, skills.join(", ") || "None"]);
    saveStudents();
    form.reset();
};

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
    showStudents();
}

function showStudents() {
    list.textContent = "";

    for (let i = 0; i < students.length; i++) {
        let student = students[i];

        // Read entries saved by the earlier version too.
        if (!Array.isArray(student)) {
            student = [student.name, student.roll, student.email,
                       student.branch, student.skills];
        }

        let item = document.createElement("li");

        let name = document.createElement("strong");
        name.textContent = student[0] + " (" + student[1] + ")";
        item.appendChild(name);

        let details = document.createElement("div");
        details.textContent = student[2] + " | " + student[3];
        item.appendChild(details);

        let skills = document.createElement("div");
        skills.textContent = "Skills: " + (student[4] || "None");
        item.appendChild(skills);

        let remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = function () {
            students.splice(i, 1);
            saveStudents();
        };

        item.appendChild(remove);
        list.appendChild(item);
    }
}

showStudents();