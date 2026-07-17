gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {

    // Intro

    setTimeout(() => {

        gsap.to("#intro", {

            opacity: 0,
            duration: 1.2,

            onComplete: () => {

                document.getElementById("intro").style.display = "none";

            }

        });

    }, 2500);

    // Hero

    gsap.from(".hero-box", {

        opacity: 0,
        y: 40,
        duration: 1.2,
        delay: 3,
        ease: "power3.out"

    });

    // Tarjetas

    gsap.utils.toArray(".reveal").forEach((element)=>{

    gsap.from(element,{

        scrollTrigger:{
            trigger:element,
            start:"top 92%",
            toggleActions:"play none none none"
        },

        y:80,
        opacity:0,
        scale:0.97,
        duration:1.1,
        ease:"power3.out"

    });

});

// =====================
// CONTADOR
// =====================

const destino = new Date("2027-02-13T00:00:00");

function actualizarContador(){

    const ahora = new Date();

    const diferencia = destino - ahora;

    if(diferencia <= 0){

        return;

    }

    const dias = Math.floor(diferencia / (1000*60*60*24));

    const horas = Math.floor((diferencia / (1000*60*60)) % 24);

    const minutos = Math.floor((diferencia / (1000*60)) % 60);

    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("dias").textContent = dias;

    document.getElementById("horas").textContent = String(horas).padStart(2,"0");

    document.getElementById("minutos").textContent = String(minutos).padStart(2,"0");

    document.getElementById("segundos").textContent = String(segundos).padStart(2,"0");

}

actualizarContador();

setInterval(actualizarContador,1000);

// =====================
// NAVBAR
// =====================

const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 250){

        navbar.classList.add("visible");

    }else{

        navbar.classList.remove("visible");

    }

});

// =====================
// MÚSICA
// =====================

const botonMusica = document.querySelector(".musica");
const audioBoda = document.getElementById("audioBoda");
audioBoda.volume = 0.35;

botonMusica.addEventListener("click", async () => {

    try {

        if(audioBoda.paused){

            await audioBoda.play();

            botonMusica.textContent = "❚❚ Pausar música";

        }else{

            audioBoda.pause();

            botonMusica.textContent = "♫ Ambientación";

        }

    }catch(error){

        console.error("No se pudo reproducir el audio:", error);

    }

});

// =====================
// BOTÓN HACIA HISTORIA
// =====================

const btnHistoria = document.getElementById("btnHistoria");

btnHistoria.addEventListener("click", (evento) => {

    evento.preventDefault();

    document.getElementById("historia").scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 700);

});

// =====================
// GALERÍA
// =====================

const fotos = Array.from(
    document.querySelectorAll(".foto-galeria")
);

if (fotos.length) {

    // Animación de entrada
    const observador = new IntersectionObserver(
        entradas => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    const indice = fotos.indexOf(entrada.target);

                    entrada.target.style.transitionDelay =
                        `${indice * 70}ms`;

                    entrada.target.classList.add("visible");

                    observador.unobserve(entrada.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    fotos.forEach(foto => observador.observe(foto));


    // Crear visor
    const visor = document.createElement("div");

    visor.className = "visor-galeria";

    visor.innerHTML = `
        <button
            class="visor-cerrar"
            type="button"
            aria-label="Cerrar imagen"
        >
            ×
        </button>

        <button
            class="visor-flecha visor-anterior"
            type="button"
            aria-label="Imagen anterior"
        >
            &#10094;
        </button>

        <div class="visor-contenido">

            <img
                class="visor-imagen"
                src=""
                alt=""
            >

            <p class="visor-contador"></p>

        </div>

        <button
            class="visor-flecha visor-siguiente"
            type="button"
            aria-label="Imagen siguiente"
        >
            &#10095;
        </button>
    `;

    document.body.appendChild(visor);

    const imagenVisor =
        visor.querySelector(".visor-imagen");

    const contadorVisor =
        visor.querySelector(".visor-contador");

    const botonCerrar =
        visor.querySelector(".visor-cerrar");

    const botonAnterior =
        visor.querySelector(".visor-anterior");

    const botonSiguiente =
        visor.querySelector(".visor-siguiente");

    let indiceActual = 0;
    let inicioTactilX = 0;


    function mostrarFoto(indice) {

        if (indice < 0) {
            indiceActual = fotos.length - 1;
        } else if (indice >= fotos.length) {
            indiceActual = 0;
        } else {
            indiceActual = indice;
        }

        const imagen =
            fotos[indiceActual].querySelector("img");

        if (!imagen) return;

        imagenVisor.src = imagen.src;
        imagenVisor.alt = imagen.alt;

        contadorVisor.textContent =
            `${indiceActual + 1} / ${fotos.length}`;
    }


    function abrirVisor(indice) {

        mostrarFoto(indice);

        visor.classList.add("activo");

        document.body.classList.add("visor-abierto");
    }


    function cerrarVisor() {

        visor.classList.remove("activo");

        document.body.classList.remove("visor-abierto");
    }


    fotos.forEach((foto, indice) => {

        foto.addEventListener("click", () => {
            abrirVisor(indice);
        });

    });


    botonCerrar.addEventListener(
        "click",
        cerrarVisor
    );


    botonAnterior.addEventListener("click", () => {
        mostrarFoto(indiceActual - 1);
    });


    botonSiguiente.addEventListener("click", () => {
        mostrarFoto(indiceActual + 1);
    });


    visor.addEventListener("click", evento => {

        if (evento.target === visor) {
            cerrarVisor();
        }

    });


    document.addEventListener("keydown", evento => {

        if (!visor.classList.contains("activo")) return;

        if (evento.key === "Escape") {
            cerrarVisor();
        }

        if (evento.key === "ArrowLeft") {
            mostrarFoto(indiceActual - 1);
        }

        if (evento.key === "ArrowRight") {
            mostrarFoto(indiceActual + 1);
        }

    });


    visor.addEventListener(
        "touchstart",
        evento => {

            inicioTactilX =
                evento.changedTouches[0].screenX;

        },
        {
            passive: true
        }
    );


    visor.addEventListener(
        "touchend",
        evento => {

            const finalTactilX =
                evento.changedTouches[0].screenX;

            const diferencia =
                finalTactilX - inicioTactilX;

            if (Math.abs(diferencia) < 50) return;

            if (diferencia < 0) {
                mostrarFoto(indiceActual + 1);
            } else {
                mostrarFoto(indiceActual - 1);
            }

        },
        {
            passive: true
        }
    );

}

});