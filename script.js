let numeros = [];
let usados = [];

function generarNumeros(min, max) {
  numeros = [];
  for (let i = min; i <= max; i++) {
    numeros.push(i);
  }
}

function generarCarton() {
  let min = parseInt(document.getElementById("min").value);
  let max = parseInt(document.getElementById("max").value);

  generarNumeros(min, max);

  let carton = document.getElementById("carton");
  carton.innerHTML = "";

  let seleccion = numeros.sort(() => 0.5 - Math.random()).slice(0, 9);

  seleccion.forEach(n => {
    let div = document.createElement("div");
    div.className = "casilla";
    div.textContent = n;

    div.onclick = () => {
      div.classList.toggle("marcada");
    };

    carton.appendChild(div);
  });

  usados = [];
}

function sacarBola() {
  let disponibles = numeros.filter(n => !usados.includes(n));

  if (disponibles.length === 0) {
    alert("No quedan números");
    return;
  }

  let bola = disponibles[Math.floor(Math.random() * disponibles.length)];
  usados.push(bola);

  document.getElementById("bola").textContent = bola;
}
