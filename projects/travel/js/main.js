document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.querySelector(".formulario");
    const selectDestino = document.getElementById("destino");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", (e) => {

        // Evitar que la página se recargue
        e.preventDefault();

        // Obtener los campos
        const nombreInput = document.getElementById("nombre");
        const correoInput = document.getElementById("correo");
        const mensajeInput = document.getElementById("mensaje");

        const nombre = nombreInput
            ? nombreInput.value.trim()
            : "";

        const correo = correoInput
            ? correoInput.value.trim()
            : "";

        const mensaje = mensajeInput
            ? mensajeInput.value.trim()
            : "";

        const destinoSeleccionado = selectDestino
            ? selectDestino.value
            : "";

        // Validación básica
        if (nombre === "" || correo === "") {
            alert(
                "Por favor, completa tu nombre y correo electrónico."
            );
            return;
        }

        // Validar formato del correo
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(correo)) {
            alert(
                "Por favor, ingresa un correo electrónico válido."
            );
            correoInput.focus();
            return;
        }

        // Determinar el destino
        const destino =
            destinoSeleccionado !== ""
                ? destinoSeleccionado
                : "un destino por seleccionar";

        // Mensaje de éxito
        alert(
            `¡Excelente noticia, ${nombre}! 🌎✈️\n\n` +
            `Tu solicitud para ${destino} ` +
            `ha sido registrada con éxito.\n\n` +
            `Te contactaremos pronto a ${correo}.` +
            (mensaje
                ? "\n\n¡Gracias por compartir tu idea de viaje!"
                : "")
        );

        // Limpiar formulario
        formulario.reset();

    });

});

/* ==========================================
   ANIMACIONES DE APARICIÓN
========================================== */

const elementosReveal = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entradas) => {
        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("active");
            }

        });
    },
    {
        threshold: 0.15
    }
);

elementosReveal.forEach((elemento) => {
    observer.observe(elemento);
});


/* ==========================================
   BRILLO DEL CURSOR
========================================== */

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow) {

    document.addEventListener("mousemove", (e) => {

        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;

    });

}


/* ==========================================
   EFECTO 3D SUAVE EN TARJETAS
========================================== */

const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach((tarjeta) => {

    tarjeta.addEventListener("mousemove", (e) => {

        const rect = tarjeta.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centroX = rect.width / 2;
        const centroY = rect.height / 2;

        const rotateX = ((y - centroY) / centroY) * -3;
        const rotateY = ((x - centroX) / centroX) * 3;

        tarjeta.style.transform =
            `perspective(700px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    tarjeta.addEventListener("mouseleave", () => {

        tarjeta.style.transform =
            "perspective(700px) rotateX(0) rotateY(0) translateY(0)";

    });

});

// =====================================================
    // EFECTO MÁQUINA DE ESCRIBIR (RÁPIDA)
    // =====================================================
    const titulo = document.getElementById("titulo-principal");

    if (titulo) {
        const nodos = Array.from(titulo.childNodes);
        
        const datosTexto = nodos.map(nodo => {
            return {
                nodo: nodo,
                texto: nodo.nodeType === Node.TEXT_NODE ? nodo.textContent : nodo.innerHTML
            };
        });

        nodos.forEach(nodo => {
            if (nodo.nodeType === Node.TEXT_NODE) {
                nodo.textContent = "";
            } else {
                nodo.innerHTML = "";
            }
        });

        let nodoIndex = 0;
        let charIndex = 0;
        const velocidad = 35; // <- ¡Reducido a la mitad para que sea mucho más rápido!

        function escribirEstructura() {
            if (nodoIndex < datosTexto.length) {
                const actual = datosTexto[nodoIndex];
                
                if (charIndex < actual.texto.length) {
                    const letra = actual.texto.charAt(charIndex);
                    
                    if (actual.nodo.nodeType === Node.TEXT_NODE) {
                        actual.nodo.textContent += letra;
                    } else {
                        actual.nodo.innerHTML += letra;
                    }
                    
                    charIndex++;
                    setTimeout(escribirEstructura, velocidad);
                } else {
                    nodoIndex++;
                    charIndex = 0;
                    setTimeout(escribirEstructura, 80); // Pausa más corta entre líneas
                }
            }
        }

        setTimeout(escribirEstructura, 300);
    }

    // =====================================================
    // MODO OSCURO / CLARO CON PARTÍCULAS AMARILLAS
    // =====================================================
    const btnTema = document.getElementById("btn-tema");
    const body = document.body;
    let intervaloParticulas = null;

    function crearParticulaAmarilla() {
        if (!body.classList.contains("modo-claro")) return;

        const particula = document.createElement("div");
        particula.classList.add("particula-amarilla");

        // Tamaño aleatorio entre 6px y 14px
        const tamaño = Math.random() * 8 + 6;
        particula.style.width = `${tamaño}px`;
        particula.style.height = `${tamaño}px`;

        // Posición horizontal aleatoria en la pantalla
        particula.style.left = `${Math.random() * window.innerWidth}px`;

        // Velocidad de animación aleatoria
        const duracion = Math.random() * 4 + 4; // Entre 4 y 8 segundos
        particula.style.animationDuration = `${duracion}s`;

        document.body.appendChild(particula);

        // Eliminar la partícula cuando termine la animación para no saturar la memoria
        setTimeout(() => {
            particula.remove();
        }, duracion * 1000);
    }

    function gestionarParticulas(activar) {
        if (activar) {
            // Crear una partícula cada 400 milisegundos
            if (!intervaloParticulas) {
                intervaloParticulas = setInterval(crearParticulaAmarilla, 400);
            }
        } else {
            if (intervaloParticulas) {
                clearInterval(intervaloParticulas);
                intervaloParticulas = null;
            }
            // Borrar cualquier partícula amarilla restante en pantalla
            document.querySelectorAll(".particula-amarilla").forEach(p => p.remove());
        }
    }

    // Comprobar si ya estaba guardado el tema claro al cargar la página
    if (localStorage.getItem("tema") === "claro") {
        body.classList.add("modo-claro");
        if (btnTema) btnTema.textContent = "☀️";
        gestionarParticulas(true);
    }

    if (btnTema) {
        btnTema.addEventListener("click", () => {
            body.classList.toggle("modo-claro");
            
            if (body.classList.contains("modo-claro")) {
                btnTema.textContent = "☀️";
                localStorage.setItem("tema", "claro");
                gestionarParticulas(true);
            } else {
                btnTema.textContent = "🌙";
                localStorage.setItem("tema", "oscuro");
                gestionarParticulas(false);
            }
        });
    }

    // =====================================================
// FUNCIONALIDAD DE ACCESIBILIDAD (LECTOR DE VOZ)
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
    // Verificamos si el navegador soporta síntesis de voz
    if ('speechSynthesis' in window) {
        console.log("Accesibilidad de voz lista.");
    }
});

// Función opcional para leer secciones en voz alta si deseas vincularla a un botón de accesibilidad
function leerTextoSeccion(idSeccion) {
    window.speechSynthesis.cancel(); // Detener cualquier lectura previa
    const seccion = document.getElementById(idSeccion);
    if (seccion) {
        const texto = seccion.innerText;
        const mensaje = new SpeechSynthesisUtterance(texto);
        mensaje.lang = 'es-ES';
        mensaje.rate = 1.0;
        window.speechSynthesis.speak(mensaje);
    }
}

// =====================================================
// FUNCIONALIDAD DE ACCESIBILIDAD (LECTOR DE VOZ PERSONALIZADO)
// =====================================================

function leerPaginaCompleta() {
    // Si ya está hablando, lo detenemos (sirve para pausar o cancelar)
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        console.log("Lectura detenida.");
        return;
    }

    // Cambiamos el saludo inicial con otro nombre (puedes ajustarlo si deseas)
    let textoCompleto = "Bienvenido a Explora Culturas. Permítenos guiarte por el planeta. ";

    // 1. Destinos principales
    textoCompleto += "Nuestros destinos principales están diseñados para enamorarte: Cartagena te espera con sus playas paradisíacas y su magia colonial; el Eje Cafetero te sumerge en imponentes montañas, cafetales y naturaleza pura; y París te invita a descubrir su hermosa arquitectura, su romance y una excelente conexión para recorrer toda la ciudad. ";

    // 2. Paquetes turísticos detallados uno a uno con sus precios y duración
    textoCompleto += "A continuación, te detallamos nuestros paquetes turísticos disponibles: ";
    
    textoCompleto += "Paquete 1: Aventura Caribe. Disfruta de las playas cristalinas, el sol radiante y la magia histórica de Cartagena. Su duración de estadía es de 5 días y 4 noches, y el precio especial es de 1.250.000 pesos. ";
    
    textoCompleto += "Paquete 2: Ruta de los Andes. Una experiencia inigualable rodeada de imponentes montañas, aire puro y total aventura en la naturaleza. Su duración de estadía es de 4 días y 3 noches, y el precio es de 980.000 pesos. ";
    
    textoCompleto += "Paquete 3: Europa Inolvidable. Descubre la magia y la elegancia de París, con una travesía maravillosa por el viejo continente. Su duración de estadía es de 8 días y 7 noches, y el precio es de 5.800.000 pesos. ";

    // 3. Mensaje inspirador final
    textoCompleto += "Recuerda que todo viaje comienza con un sueño. Anímate a viajar, explora el mundo y conoce nuevos lugares junto a nosotros. ¡Te esperamos!";

    // 4. Configurar la voz del navegador
    const mensaje = new SpeechSynthesisUtterance(textoCompleto);
    mensaje.lang = 'es-ES'; // Idioma español
    mensaje.rate = 0.93;    // Velocidad pausada y natural
    mensaje.pitch = 1.0;    // Tono normal

    mensaje.onstart = () => {
        console.log("Reproduciendo la guía de voz de Explora Mundos...");
    };

    window.speechSynthesis.speak(mensaje);
}