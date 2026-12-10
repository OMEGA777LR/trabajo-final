function alternarModoOscuro() {
    const activo = document.body.classList.toggle("modo-inclusivo");
    const boton = document.getElementById("boton-modo-oscuro");

    if (boton) {
        boton.textContent = activo ? "Desactivar modo oscuro" : "Activar modo oscuro";
        boton.setAttribute("aria-pressed", String(activo));
    }
}

function mostrarCopyright() {
    alert("Webmaster: OMEGA777L\nProyecto: Ramen Japonés\nCorreo de contacto: leandro.mariano.rolon3284@gmail.com\nTrabajo práctico de diseño web.");
}
