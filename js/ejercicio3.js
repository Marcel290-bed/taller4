document.body.style.fontFamily = "Arial";
document.body.style.textAlign = "center";
document.body.style.backgroundColor = "#fff3cd";

const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

const titulo = document.createElement("h1");
titulo.textContent = " Adivina el número (1 al 100)";
document.body.appendChild(titulo);

const input = document.createElement("input");
input.type = "number";
input.placeholder = "Escribe tu número";
document.body.appendChild(input);

const boton = document.createElement("button");
boton.textContent = "Adivinar";
boton.style.marginLeft = "10px";
document.body.appendChild(boton);

const resultado = document.createElement("p");
resultado.style.marginTop = "20px";
document.body.appendChild(resultado);

boton.onclick = () => {
  const valor = parseInt(input.value);
  if (isNaN(valor)) return resultado.textContent = "Ingresa un número válido.";
  intentos++;
  if (valor === numeroSecreto) {
    resultado.textContent = `¡Correcto! Lo adivinaste en ${intentos} intentos.`;
  } else if (valor < numeroSecreto) {
    resultado.textContent = "El número es más alto.";
  } else {
    resultado.textContent = "El número es más bajo.";
  }
};