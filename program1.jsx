import { createRoot } from "react-dom/client";

function StudentCard(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>Branch: {props.branch}</p>
        </div>
    );
}

function Program1() {
    return (
        <div>
            <h1>Student Dashboard</h1>

            <StudentCard name="Arjun" branch="CSE" />
            <StudentCard name="Priya" branch="ECE" />
        </div>
    );
}

createRoot(document.getElementById("root")).render(
    <Program1 />
);