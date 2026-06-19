let url = "http://localhost:3500";

// Create form dynamically
let form = document.createElement("form");

form.innerHTML = `
<h2>Add Student</h2>

<label>Nom</label>
<input type="text" id="nom">

<label>Prenom</label>
<input type="text" id="prenom">

<label>Filiere</label>
<input type="text" id="filiere">

<label>Module</label>
<input type="text" id="module">

<label>Note</label>
<input type="number" id="note">

<button type="submit">
Ajouter
</button>
`;

document.getElementById("addForm").appendChild(form);

// GET students
async function getStudents() {
  const display = document.getElementById("showForm");

  display.innerHTML = "<h2>Students List</h2>";

  const response = await fetch(url + "/students");

  const students = await response.json();

  students.forEach((student) => {
    const div = document.createElement("div");

    div.classList.add("studentCard");

    div.innerHTML = `
      <h3>${student.nom} ${student.prenom}</h3>
      <p>Filiere: ${student.filiere}</p>
      <p>Module: ${student.module}</p>
      <p>Note: ${student.note}</p>
    `;

    display.appendChild(div);
  });
}

getStudents();

// POST student
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const student = {
    nom: document.getElementById("nom").value,
    prenom: document.getElementById("prenom").value,
    filiere: document.getElementById("filiere").value,
    module: document.getElementById("module").value,
    note: document.getElementById("note").value
  };

  const response = await fetch(url + "/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  if (response.ok) {
    form.reset();
    getStudents();
  }
});