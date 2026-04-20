import { gradeScore } from './q8.js';

function summarizeStudent(arr) {
    let newStudents = arr.map((student) => {
        return `${student.name} scored ${student.score} — Grade: ${gradeScore(student.score)}`;
    })
    return newStudents;
}

const Students = [
    {
        name: "Jeph",
        score: 90
    },
    {
        name: "Seun",
        score: 92
    }
]

let result = summarizeStudent(Students);
console.log(result);