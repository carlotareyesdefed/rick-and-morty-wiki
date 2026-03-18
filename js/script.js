const favButtons = document.querySelectorAll(".fav-btn");

favButtons.forEach(btn => {

  btn.addEventListener("click", function () {

    const tarjeta = btn.closest(".card");
   
    if (btn.classList.contains("fav-btn--active")) {
      // quitar favorito
      btn.classList.remove("fav-btn--active");
      tarjeta.classList.remove("card--fav");
      btn.innerHTML = '☆  <span>Añadir</span>';
    } else {
      // añadir favorito
      btn.classList.add("fav-btn--active");
      tarjeta.classList.add("card--fav");
      btn.innerHTML = '★ <span>Guardado</span>';
    }
  });
});