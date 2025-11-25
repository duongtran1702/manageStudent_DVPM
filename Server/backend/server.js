import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// ===============================
// 📌 DỮ LIỆU MẪU
// ===============================
let students = [
    { id: 1, name: "Nguyen Van A", age: 20, gender: "Nam", className: "CNTT1" },
    { id: 2, name: "Tran Thi B", age: 21, gender: "Nữ", className: "CNTT2" }
];

// ===============================
// 📌 REST API
// ===============================
app.get("/students", (req, res) => {
    console.log('[GET] /students -> returning', students.length, 'students');
    res.json(students);
});

app.post("/students", (req, res) => {
    const newStu = {
        id: req.body.id || Date.now(),
        name: req.body.name,
        age: Number(req.body.age),
        gender: req.body.gender,
        className: req.body.className
    };
    console.log('[POST] /students -> payload:', req.body);
    students.push(newStu);
    console.log('[POST] /students -> added', newStu);
    res.status(201).json(newStu);
});

app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        console.log('[PUT] /students/' + id + ' -> payload:', req.body);
        students[index] = { ...students[index], ...req.body };
        console.log('[PUT] /students/' + id + ' -> updated', students[index]);
        res.json(students[index]);
    } else {
        res.status(404).json({ error: "Student not found" });
    }
});

app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    console.log('[DELETE] /students/' + id);
    students = students.filter(s => s.id !== id);
    res.json({ status: "deleted" });
});

// ===============================
// 📌 WSDL & SOAP SERVICE (Optional - commented out for now)
// ===============================
// const service = {
//     StudentService: {
//         StudentPort: {
//             GetStudents(args, cb) {
//                 cb({ students });
//             },
//             AddStudent(args, cb) {
//                 const newStu = { id: Number(args.id), name: args.name, age: Number(args.age), gender: args.gender, className: args.className };
//                 students.push(newStu);
//                 cb({ status: "success" });
//             },
//             DeleteStudent(args, cb) {
//                 students = students.filter((s) => s.id !== Number(args.id));
//                 cb({ status: "deleted" });
//             }
//         }
//     }
// };

// ===============================
// 📌 START SERVER
// ===============================
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`✅ REST API server running at http://localhost:${PORT}`);
    console.log(`📌 GET/POST/PUT/DELETE http://localhost:${PORT}/students`);
});
