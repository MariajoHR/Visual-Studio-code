/*
Target Prevent Default

event.Target
event.currentTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarMensaje(event) {
    alert(event.target);
    // event.Target: Es el elemento que disparó el evento, en este caso el boton.
}

boton.addEventListener("click", mostrarMensaje);
// El mensaje de alerta mostrará el elemento que diparó el evento, en este caso el botón.
// El mensaje mostrará algo como:[object HTMLDivlement].

let div = document.getElementById("divBtn2");
function readMensaje(e) { // recibe el evento como parámetro
    alert(e.currentTarget); // Utiliza el parámetro del evento para acceder a currentTarget
    // event.currentTarget: Es el elemento al que se le asignó el evento, en este caso div.
}
div .addEventListener("click", readMensaje);
// El mensaje de alerta mostrará el elemento al que se le asignó el evento, en este caso el div.
// El mensaje mostrará algo como:[object HTMLDivlement].

let enlace = document.getElementById("enlace");