function mostrarFlores() {
    const bouquet = document.getElementById("bouquet");
    const mensaje = document.getElementById("mensaje");

    bouquet.style.display = "block";

    // Mostrar mensaje después de 2.5 segundos
    setTimeout(() => {
        mensaje.style.display = "block";
        mensaje.scrollIntoView({ behavior: "smooth" });
    }, 2500);
}
