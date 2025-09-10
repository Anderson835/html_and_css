// JS para ocultar el loader después de la animación
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    document.getElementById("content").style.display = "block";
  }, 3000); // coincide con la animación de 3s
});
