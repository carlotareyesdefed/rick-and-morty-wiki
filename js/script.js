const favButtons = document.querySelectorAll(".fav-btn");

const textoFavsCards = document.createElement("p");
textoFavsCards.classList.add("contador-favs");
textoFavsCards.textContent = "Tarjetas favoritas: 0";

const container = document.querySelector(".container");
container.prepend(textoFavsCards);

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
