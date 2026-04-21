let nombres = JSON.parse(localStorage.getItem("nombres")) || [];

function mostrarLista() {
    let texto = "";

    for (let i = 0; i < nombres.length; i++) {
        texto += nombres[i] + "\n";
    }

    document.getElementById("listaNombres").innerText = texto;
}

function limpiarInput() {
    document.getElementById("nombreInput").value = "";
    document.getElementById("nombreInput").focus();
}

function limpiarMensaje() {
    document.getElementById("mensajeEstado").innerText = "";
}

function mostrarNombre() {
    limpiarMensaje();

    let nombre = document.getElementById("nombreInput").value.trim();

    if (nombre === "") {
        document.getElementById("mensajeEstado").innerText = "Ingrese un nombre";
        return;
    }

    let existe = false;

    for (let i = 0; i < nombres.length; i++) {
        if (nombres[i].toLowerCase() === nombre.toLowerCase()) {
            existe = true;
        }
    }

    if (!existe) {
        nombres.push(nombre);
        localStorage.setItem("nombres", JSON.stringify(nombres));
        mostrarLista();
        document.getElementById("mensajeEstado").innerText = "Nombre agregado con éxito";
    } else {
        document.getElementById("mensajeEstado").innerText = "El nombre ya existe";
    }

    limpiarInput();
}

function eliminarNombre() {
    limpiarMensaje();

    let nombre = document.getElementById("nombreInput").value.trim();

    if (nombre === "") {
        document.getElementById("mensajeEstado").innerText = "Ingrese un nombre";
        return;
    }

    let nuevaLista = [];
    let existe = false;

    for (let i = 0; i < nombres.length; i++) {
        if (nombres[i].toLowerCase() !== nombre.toLowerCase()) {
            nuevaLista.push(nombres[i]);
        } else {
            existe = true;
        }
    }

    nombres = nuevaLista;
    localStorage.setItem("nombres", JSON.stringify(nombres));

    if (existe) {
        mostrarLista();
        document.getElementById("mensajeEstado").innerText = "Nombre eliminado con éxito";
    } else {
        document.getElementById("mensajeEstado").innerText = "El nombre no existe";
    }

    limpiarInput();
}

function buscarNombre() {
    limpiarMensaje();

    let nombre = document.getElementById("nombreInput").value.trim();

    if (nombre === "") {
        document.getElementById("mensajeEstado").innerText = "Ingrese un nombre";
        return;
    }

    let existe = false;

    for (let i = 0; i < nombres.length; i++) {
        if (nombres[i].toLowerCase() === nombre.toLowerCase()) {
            existe = true;
        }
    }

    if (existe) {
        document.getElementById("mensajeEstado").innerText = "El nombre existe";
    } else {
        document.getElementById("mensajeEstado").innerText = "El nombre no existe";
    }

    limpiarInput();
}

mostrarLista();

document.getElementById("nombreInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        mostrarNombre();
    }
});