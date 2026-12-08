// FUNCIÓN PARA ABRIR LA INVITACIÓN

function abrirInvitacion() {
    const musica = document.getElementById("musica");
    musica.scrollIntoView({ behavior: "smooth" });
}
// CONTADOR REGRESIVO

function actualizarContador() {
    const fechaXV = new Date("January 16, 2027 20:00:00").getTime();
    const ahora = new Date().getTime();

    const diferencia = fechaXV - ahora;

    if (diferencia <= 0) {
        document.querySelector(".contador h2").textContent = "¡Hoy es el gran día!";
        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}

actualizarContador();
setInterval(actualizarContador, 1000);
// GALERÍA INTERACTIVA

const fotografias = document.querySelectorAll(".galeria img");

const visor = document.getElementById("visorFotos");

const imagenAmpliada = document.getElementById("imagenAmpliada");

const botonCerrar = document.getElementById("cerrarVisor");

// Abrir fotografía
fotografias.forEach(function(foto) {

    foto.addEventListener("click", function() {

        imagenAmpliada.src = foto.src;

        visor.classList.add("activo");

    });

});

// Cerrar con el botón X
botonCerrar.addEventListener("click", function() {

    visor.classList.remove("activo");

});

// Cerrar al tocar fuera de la fotografía
visor.addEventListener("click", function(evento) {

    if (evento.target === visor) {

        visor.classList.remove("activo");

    }

});

// Cerrar con la tecla Escape
document.addEventListener("keydown", function(evento) {

    if (evento.key === "Escape") {

        visor.classList.remove("activo");

    }

});
// REPRODUCTOR DE MÚSICA

const cancion = document.getElementById("cancionXV");
const botonMusica = document.getElementById("botonMusica");

botonMusica.addEventListener("click", function() {

    if (cancion.paused) {

        cancion.play();

        botonMusica.textContent = "Ⅱ PAUSAR CANCIÓN";

    } else {

        cancion.pause();

        botonMusica.textContent = "▶ REPRODUCIR CANCIÓN";

    }

});

cancion.addEventListener("ended", function() {

    botonMusica.textContent = "▶ REPRODUCIR CANCIÓN";

});
// ANIMACIONES AL DESPLAZARSE

const elementos = document.querySelectorAll(".aparecer");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("visible");

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {

    observador.observe(elemento);

});