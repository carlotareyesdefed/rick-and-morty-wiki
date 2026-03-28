// =========================
// INTERACTIVIDAD EN INDEX.HTML
// =========================
const favButtons = document.querySelectorAll(".fav-btn");

const textoFavsCards = document.createElement("p");
textoFavsCards.classList.add("contador-favs");
textoFavsCards.textContent = "Tarjetas favoritas: 0";

if (document.body.id == "home") {
  const container = document.querySelector(".container");
  container.prepend(textoFavsCards);
}

favButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const tarjeta = btn.closest(".card");

    if (btn.classList.contains("fav-btn--active")) {
      btn.classList.remove("fav-btn--active");
      tarjeta.classList.remove("card--fav");
      btn.innerHTML = "☆ Añadir";
    } else {
      btn.classList.add("fav-btn--active");
      tarjeta.classList.add("card--fav");
      btn.innerHTML = "★ Guardado";
    }

    const favCards = document.querySelectorAll(".card--fav");
    textoFavsCards.textContent = "Tarjetas favoritas: " + favCards.length;
  });
});

const botonesDetalle = document.querySelectorAll(".btn-detalle");

botonesDetalle.forEach((boton) => {
  boton.addEventListener("click", () => {
    const idElemento = boton.dataset.id;
    window.location.href = `detalle.html?id=${idElemento}`;
  });
});

// =========================
// INTERACTIVIDAD EN DETALLE.HTML
// =========================
const elementos = [
  {
    id: "1",
    nombre: "Rick Sanchez",
    imagen: "img/rickDetalle.png",
    descripcion1:
      "Rick Sanchez es un científico brillante pero extremadamente irresponsable. Es el abuelo de Morty y el creador de múltiples inventos capaces de viajar entre dimensiones. Su inteligencia casi infinita lo convierte en uno de los personajes más importantes del multiverso, aunque su comportamiento caótico suele causar problemas en cada aventura.",
    descripcion2:
      "Vive con la familia Smith y arrastra a Morty en aventuras peligrosas a través de universos paralelos, planetas extraños y realidades alternativas.",
    Categoria: "Personaje",
    Especie: "Humano",
    Estado: "Vivo",
    Extra: "Dimensión C-137",
  },

  {
    id: "2",
    nombre: "Morty Smith",
    imagen: "img/mortyDetalle.png",
    descripcion1:
      " Morty Smith es el nieto de Rick y su principal compañero de aventuras. A pesar de ser inseguro, nervioso y fácilmente influenciable, suele demostrar una gran humanidad y sentido moral frente a las decisiones extremas de su abuelo.",
    descripcion2:
      " A lo largo de sus viajes por el multiverso, Morty se enfrenta a situaciones peligrosas que lo obligan a madurar rápidamente. Aunque al principio depende de Rick, poco a poco desarrolla más independencia y criterio propio.",
    Categoría: "Personaje",
    Especie: "Humano",
    Estado: "Vivo",
    Extra: "Nieto de Rick",
  },

  {
    id: "3",
    nombre: "Pickle Rick",
    imagen: "img/pickleRickDetalle.png",
    descripcion1:
      "'Pickle Rick' es uno de los episodios más icónicos de la serie, en el que Rick se transforma a sí mismo en un pepinillo para evitar ir a terapia familiar. Lo que comienza como una simple excusa se convierte en una violenta y absurda aventura llena de acción.",
    descripcion2:
      "Durante el episodio, Rick utiliza su ingenio para sobrevivir en las alcantarillas, creando exoesqueletos improvisados y enfrentándose a múltiples enemigos, lo que demuestra su capacidad para adaptarse a cualquier situación.",
    Categoría: "Episodio",
    Temporada: "3",
    Episodio: "3",
    Frase: "I'm a Pickle Rick!",
  },

  {
    id: "4",
    nombre: "Pistola de Portales",
    imagen: "img/portalGunDetalle.png",
    descripcion1:
      "El Arma de Portal es uno de los inventos más importantes de Rick Sanchez. Este dispositivo permite abrir portales interdimensionales que conectan distintos puntos del espacio y realidades alternativas.",
    descripcion2:
      " Gracias a esta pistola, Rick y Morty pueden viajar entre dimensiones, explorar universos paralelos y escapar de situaciones peligrosas. Es una herramienta clave en la mayoría de sus aventuras.",
    Categoría: "Objeto",
    Inventor: "Rick Sanchez",
    Función: "Viajar entre dimensiones",
    Portal: "Verde",
  },

  {
    id: "5",
    nombre: "La Ciudadela",
    imagen: "img/ciudadelaDetalle.png",
    descripcion1:
      "  Es una enorme estructura interdimensional habitada por múltiples versiones de Rick y Morty provenientes de diferentes realidades. Funciona como una sociedad organizada dentro del multiverso.",
    descripcion2:
      " En la Ciudadela existen sistemas políticos, económicos y sociales propios, lo que refleja una versión más estructurada (aunque igualmente caótica) del universo de Rick. Es un lugar clave para entender la escala del multiverso.",
    Categoría: "Lugar",
    Habitantes: "Ricks y Mortys",
    Gobierno: "Consejo de Ricks",
  },
];

const parametros = new URLSearchParams(window.location.search);
const idElemento = parametros.get("id");

const elementoEncontrado = elementos.find(
  (elemento) => elemento.id === idElemento,
);

if (elementoEncontrado) {
  document.querySelector("#imagen").src = elementoEncontrado.imagen;
  document.querySelector("#imagen").alt = elementoEncontrado.nombre;
  document.querySelector("#titulo").textContent = elementoEncontrado.nombre;
  document.querySelector("#desc1").textContent =
    elementoEncontrado.descripcion1;
  document.querySelector("#desc2").textContent =
    elementoEncontrado.descripcion2;

  const ul = document.getElementById("facts");

  for (const atributo in elementoEncontrado) {
    if (
      atributo !== "id" &&
      atributo !== "nombre" &&
      atributo !== "imagen" &&
      atributo !== "descripcion1" &&
      atributo !== "descripcion2"
    ) {
      const li = document.createElement("li");

      li.innerHTML = `<strong>${atributo}:</strong> ${elementoEncontrado[atributo]}`;

      ul.appendChild(li);
    }
  }
}

const botonFicha = document.getElementById("btn-ficha");
const ficha = document.getElementById("ficha");

if (botonFicha) {
  botonFicha.addEventListener("click", function () {
    if (ficha.style.display == "none") {
      ficha.style.display = "block";
      botonFicha.textContent = "Ocultar ficha";
    } else {
      ficha.style.display = "none";
      botonFicha.textContent = "Mostrar ficha";
    }
  });
}

// =========================
// INTERACTIVIDAD EN CONTRIBUIR.HTML
// =========================
const form = document.getElementById("miFormulario");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
  });
}

// =========================
// INTERACTIVIDAD EN BUSCAR_PERSONAJE.HTML 
// =========================
async function obtenerPersonaje(nombreOId, tipo) {
  if (!nombreOId) {
    mostrarError("El campo está vacío", tipo);
  } else {
    let apiUrl = "";
    if (isNaN(nombreOId)) {
      apiUrl = "https://rickandmortyapi.com/api/character/?name=";
    } else {
      apiUrl = "https://rickandmortyapi.com/api/character/";
    }
    try {
      const respuesta = await fetch(`${apiUrl}${nombreOId}`);
      if (!respuesta.ok) {
        throw new Error("Personaje no encontrado");
      }
      const datos = await respuesta.json();

      if (datos.results) {
        mostrarPersonaje(datos.results[0], tipo);
      } else {
        mostrarPersonaje(datos, tipo);
      }
    } catch (error) {
      if (error.message === "Personaje no encontrado") {
        mostrarError(error.message, tipo);
      } else {
        mostrarError("Error de conexión", tipo);
      }
    }
  }
}

function mostrarPersonaje(datos, tipo) {
  let contenedor;
  let error;

  if (tipo === "busqueda") {
    contenedor = document.getElementById("resultado-busqueda");
    error = document.getElementById("error-busqueda");
  } else {
    contenedor = document.getElementById("resultado-aleatorio");
    error = document.getElementById("error-aleatorio");
  }

  error.textContent = "";

  contenedor.innerHTML = `
   <div class="card card--personaje">
   <img class="card__img" src="${datos.image}" alt="${datos.name}">
    
    <div class="card__body">
      <h2 class="card__title">${datos.name}</h2>
      <p class="card__meta"><strong>Especie:</strong> ${datos.species}</p>
      <p class="card__meta"><strong>Estado:</strong> ${datos.status}</p>
    </div>
  </div>
  `;
}

const botonPersonaje = document.getElementById("btn-buscar");

if (botonPersonaje) {
  botonPersonaje.addEventListener("click", () => {
    const input = document.getElementById("busqueda-personaje").value.trim();
    obtenerPersonaje(input, "busqueda");
  });
}

const btnPersonajeAleatorio = document.getElementById("btn-aleatorio");

if (btnPersonajeAleatorio) {
  btnPersonajeAleatorio.addEventListener("click", () => {
    let numeroAleatorio = Math.floor(Math.random() * 826) + 1;
    obtenerPersonaje(numeroAleatorio, "aleatorio");
  });
}

function mostrarError(mensaje, tipo) {
  let contenedor;
  let error;

  if (tipo === "busqueda") {
    contenedor = document.getElementById("resultado-busqueda");
    error = document.getElementById("error-busqueda");
  } else {
    contenedor = document.getElementById("resultado-aleatorio");
    error = document.getElementById("error-aleatorio");
  }

  contenedor.textContent = "";
  error.textContent = mensaje;
}
