document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.textAlign = "center";
document.body.style.backgroundColor = "#f0f4f8";
document.body.style.padding = "40px";

const titulo = document.createElement("h1");
titulo.textContent = "Menú Principal - Taller #4";
titulo.style.color = "#003366";
document.body.appendChild(titulo);

const descripcion = document.createElement("p");
descripcion.textContent = "Selecciona el ejercicio que deseas ejecutar:";
document.body.appendChild(descripcion);

const lista = document.createElement("ul");
lista.style.listStyle = "none";
lista.style.padding = "0";
lista.style.display = "inline-block";
lista.style.textAlign = "left";
document.body.appendChild(lista);


const ejercicios = [
  { nombre: "Ejercicio 1 - HTML Lenguaje de Contenido", enlace: "html/ejercicio1.html" },
  { nombre: "Ejercicio 3 - Adivina el número", enlace: "html/ejercicio3.html" },
  { nombre: "Ejercicio 4 - Registro de estudiantes", enlace: "html/ejercicio4.html" },
];

ejercicios.forEach(e => {
  const li = document.createElement("li");
  li.style.marginBottom = "15px";

  const link = document.createElement("a");
  link.href = e.enlace;
  link.textContent = e.nombre;
  link.style.display = "block";
  link.style.padding = "12px 20px";
  link.style.background = "#007bff";
  link.style.color = "#fff";
  link.style.borderRadius = "8px";
  link.style.textDecoration = "none";
  link.style.transition = "0.3s";


  link.onmouseover = () => link.style.background = "#0056b3";
  link.onmouseout = () => link.style.background = "#007bff";

  li.appendChild(link);
  lista.appendChild(li);
});


