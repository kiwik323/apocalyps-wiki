document.addEventListener("DOMContentLoaded", function () {
    mostrarJugadores(); 
});

// FORMULARIO DE REGISTRO / EDICIÓN
const formulario = document.getElementById("formRegistro");

if (formulario) {
    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        let nombre = document.getElementById("nombre").value.trim();
        let personaje = document.getElementById("personaje").value.trim();
        let clase = document.getElementById("clase").value.trim();

        let editando = localStorage.getItem("editando");

        if (editando) {
            // ACTUALIZAR FICHA
            localStorage.setItem(editando, JSON.stringify({
                personaje,
                clase
            }));

            localStorage.removeItem("editando");
            document.getElementById("nombre").disabled = false;
            document.getElementById("mensaje").innerText = "Ficha actualizada!";
        } else {
            // REGISTRAR NUEVO
            if (!localStorage.getItem(nombre)) {
                localStorage.setItem(nombre, JSON.stringify({
                    personaje,
                    clase
                }));
                document.getElementById("mensaje").innerText = "Jugador registrado!";
            } else {
                document.getElementById("mensaje").innerText = "Ese nombre ya existe!";
            }
        }
        formulario.reset();
    });
}

// LISTAR JUGADORES
function mostrarJugadores() {
    let lista = document.getElementById("listaJugadores");

    if (!lista) return;

    lista.innerHTML = "";

    for (let i = 0; i < localStorage.length; i++) {
        let nombre = localStorage.key(i);
        if (nombre === "editando") continue;

        let datos = JSON.parse(localStorage.getItem(nombre));

        let li = document.createElement("li");
        li.innerHTML = `
            <strong>${nombre}</strong> - ${datos.personaje} (${datos.clase})
            <button onclick="editarJugador('${nombre}')">Editar</button>
            <button onclick="eliminarJugador('${nombre}')">Eliminar</button>
        `;

        lista.appendChild(li);
    }
}

// EDITAR JUGADOR
function editarJugador(nombre) {
    localStorage.setItem("editando", nombre);
    window.location.href = "registro.html";
}

// CARGAR FICHA EN FORMULARIO
if (formulario) {
    let editando = localStorage.getItem("editando");

    if (editando) {
        let datos = JSON.parse(localStorage.getItem(editando));

        document.getElementById("nombre").value = editando;
        document.getElementById("nombre").disabled = true;
        document.getElementById("personaje").value = datos.personaje;
        document.getElementById("clase").value = datos.clase;

        document.getElementById("mensaje").innerText = "Editando ficha...";
    }
}

// ELIMINAR
function eliminarJugador(nombre) {
    localStorage.removeItem(nombre);
    mostrarJugadores();
}
// Fondo animado de estrellas
function generarEstrellas() {
  const fondo = document.getElementById("fondo");
  for (let i = 0; i < 60; i++) {
    let estrella = document.createElement("div");
    estrella.classList.add("stars");
    estrella.style.left = Math.random() * 100 + "vw";
    estrella.style.animationDuration = (3 + Math.random() * 4) + "s";
    estrella.style.opacity = Math.random();
    fondo.appendChild(estrella);
  }
}

document.addEventListener("DOMContentLoaded", generarEstrellas);

function mostrarPopup(mensaje) {
    document.getElementById("popupMensaje").innerText = mensaje;
    document.getElementById("popup").classList.remove("hidden");
}

function cerrarPopup() {
    document.getElementById("popup").classList.add("hidden");
}
document.getElementById("btnEntrar").addEventListener("click", function() {
    const intro = document.getElementById("intro");
    intro.style.opacity = "0";
    intro.style.transition = "opacity 1s";

    setTimeout(() => {
        intro.style.display = "none";
    }, 1000);
});
document.getElementById("btnEntrar").addEventListener("click", function() {
  document.getElementById("music").play();
});


