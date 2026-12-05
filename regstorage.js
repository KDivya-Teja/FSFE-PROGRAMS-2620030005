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
    students.push([name, roll, email, branch, skills.join(", ")]);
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
        let item = document.createElement("li");
        if (Array.isArray(student)) {
            item.textContent = student.join(" | ") + " ";
        } else {
            item.textContent = student.name + " | " + student.roll + " | "
                + student.email + " | " + student.branch + " | " + student.skills + " ";
        }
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