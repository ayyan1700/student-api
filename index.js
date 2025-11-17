const { a:name, b:sec, add } = require('./add.js');
const { a:name1, b:sec1, sum } = require('./sum.js');

console.log("bunch is ready");


const express = require("express");
const app = express();

app.use(express.json());  // allows JSON body



// Fake Database
let students = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Sara" }
];

app.get("/", (req, res) => {
    res.send("API is working!");
});

// -------- GET ALL ----------
app.get("/students", (req, res) => {
    res.json(students);
});

// -------- GET ONE ----------
app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).send("Student not found");
    res.json(student);
});

// -------- POST CREATE ----------
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
    console.log(students)
});

// -------- PATCH UPDATE ----------
app.patch("/students/:id", (req, res) => {
    let student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).send("Not found");

    student.name = req.body.name;
    res.json(student);
});

// -------- DELETE ----------
app.delete("/students/:id", (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.send("Deleted successfully");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
