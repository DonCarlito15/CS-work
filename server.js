const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("client"));

let students = [
    {
        id:'1',
        nom:'Dupont',
        prenom:'Alice',
        filiere:'SMI',
        module:'Programmation Client-Serveur',
        note: '17'
    },

    {
        id:'2',
        nom:'Martin',
        prenom:'Bob',
        filiere:'SMI',
        module:'Programmation Client-Serveur',
        note: '14'
    },

];

app.get("/", (requette, reponse) => {
  reponse.send("Bienvenue sur l'API de Etudiants !");
});

app.get("/students", (requette, reponse) => {
  reponse.json(students);
});

app.post("/students", (req, res) => {
  const student = req.body;

  student.id = String(students.length + 1);

  students.push(student);

  res.status(201).json({
    message: "Etudiant ajoute avec succes !",
    student: student
  });
});

app.get("/student/:identifant", (requette, reponse) => {
  let id = requette.params.identifant;
  let student = students.find((student) => {
    if (student.id == id) {
      return student;
    }
  });

  if (student) {
    reponse.json(student);
  } else {
    reponse.status(404).json({
      message: "Etudiant non trouve!"
    });
  }
});

app.listen(3500, () => {
  console.log("Server running on http://localhost:3500");
});