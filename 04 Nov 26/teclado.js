/*
Eventos del teclado: Keypress, Keydown y Keyup
Cada tecla tiene asignado un código ASCII, el cual es un número que representa a cada tecla.
*/

let texto1 = document.getElementById("mitexto");

function vernumero(event) {
    if (event.keyCode < 48 || event.keyCode > 57) {
        //Propiedad obsoleta, no se recomienda su uso, pero aún funciona en todos los navegadores.
        event.preventDefault(); // E
    };
};

texto1.addEventListener("keydown", vernumero);
// El carácter es un número, pero es imprimible, se previene su entrada con preventDefault().
let numero = document.getElementById("mynumber");
function verificarNumero(event) {
    const regex = /^[0-9]$/;
    if (!regex.test(event.key) && event.Key.length === 1){
        event.preventDefault();
    };
};

numeros.addEventListener("keydown", verificarNumero);

//Función validar campos numéricos, permite borrar y mover el cursor con las flechas.
let documentNUIP = document.getElementById("identificacion");
function validarNUIP(event){
    const teclaspermitidas = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
    if ((event.key < '0' || event.key > '9') && !teclaspermitidas.includes(event.key)) {
        event.preventDefault();
    }
}
documentNUIP.addEventListener("keydown", validarNUIP);

//función para verificar las teclas que oprimió al usuario.
documentNUIP.addEventListener("keyup",function(event) {
    console.log("Tecla oprimida: " + event.target.value);
// Con esto se obtiene el valor del input, es decir, después  de que se oprime la tecla y antes de que se suelte.
});

documentNUIP.addEventListener("keypress",function(event) {
    console.log("Carácter ingresado por el usuario: " + event.key);
    // Con esto se obtiene el carácter que se ingresó en el input, es decir, después de que se oprime la tecla y antes de que se suelte.
});

// Funciones para capturar las teclas pulsadas por el usuario.
let textArea = document.getElementById("catchKey");
let textUser = "";
let readOnlyArea = document.getElementById("readKey");

function validarTexto(event){
    const regex = /^[a-zA-Z\s]$/; // Letras mayúsulas, minúsculas y espacios.
    const teclaspermitidas = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter"];

    // Bloquear la entrada de caracteres que no sean letras, espacios o teclas permitidas
    if (!regex.test(event.key) && !teclaspermitidas.includes(event.key)) {
        event.preventDefault();
    } 
}

// Escuchar el evento keydown para capturar las teclas pulsadas
textArea.addEventListener("keydown", validarTexto);

textArea.addEventListener("keyup", function(event){
    textUser = event.target.value; // Almacenar el texto ingreado en el área de solo lectura.
    console.log("Texto ingresado por el usuario: ", event.target.value);
    readOnlyArea.value = textUser; // Mostrar el texto ingresado en el área de solo lectura.
});

//Mostrar la tecla presionada en tiempo real
textArea.addEventListener("keypress", function(event){
    console.log("Carácter ingresado por el usuario: ", event.key);
});
