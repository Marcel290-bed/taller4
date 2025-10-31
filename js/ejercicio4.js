document.body.style.fontFamily = "Arial";
document.body.style.textAlign = "center";
document.body.style.backgroundColor = "#e8f0ff";

let estudiantes = [];

const titulo = document.createElement("h1");
titulo.textContent = "Sistema de Registro de Estudiantes";
document.body.appendChild(titulo);

// --- Formulario de registro ---
const form = document.createElement("div");
form.innerHTML = `
  <h3>Agregar Estudiante</h3>
  <input id="nombre" placeholder="Nombre"><br><br>
  <input id="edad" type="number" placeholder="Edad"><br><br>
  <input id="id" type="number" placeholder="Número de identificación"><br><br>
  <button id="agregar">Agregar</button>
`;
document.body.appendChild(form);

// --- Buscar estudiante ---
const buscarDiv = document.createElement("div");
buscarDiv.innerHTML = `
  <h3>Buscar Estudiante</h3>
  <input id="buscarId" type="number" placeholder="Ingrese identificación"><br><br>
  <button id="buscar">Buscar</button>
`;
document.body.appendChild(buscarDiv);

const resultado = document.createElement("p");
resultado.style.marginTop = "20px";
document.body.appendChild(resultado);

document.getElementById("agregar").onclick = () => {
  const nombre = document.getElementById("nombre").value;
  const edad = parseInt(document.getElementById("edad").value);
  const id = parseInt(document.getElementById("id").value);

  if (!nombre || isNaN(edad) || isNaN(id)) {
    resultado.textContent = "Todos los campos son obligatorios.";
    return;
  }

  estudiantes.push({nombre, edad, id});
  resultado.textContent = ` Estudiante ${nombre} agregado correctamente.`;
};

document.getElementById("buscar").onclick = () => {
  const buscarId = parseInt(document.getElementById("buscarId").value);
  const est = estudiantes.find(e => e.id === buscarId);

  if (est) {
    resultado.textContent = `Nombre: ${est.nombre}, Edad: ${est.edad}, ID: ${est.id}`;
  } else {
    resultado.textContent = "No se encontró ningún estudiante con ese ID.";
  }
};