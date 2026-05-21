const btnCambiar = document.getElementById("btn-cambiar");
const parrafoDom = document.getElementById("parrafo-dom");

btnCambiar.onclick = function() {
    parrafoDom.innerHTML = "Has usado el DOM para cambiar este texto";
    parrafoDom.style.color = "blue";
    parrafoDom.style.fontWeight = "bold";
};

const zonaRaton = document.getElementById("zona-raton");

zonaRaton.onmouseenter = function() {
    zonaRaton.style.backgroundColor = "#ffeb3b";
    zonaRaton.innerHTML = "Cuidado que estás dentro";
};

zonaRaton.onmouseleave = function() {
    zonaRaton.style.backgroundColor = "transparent";
    zonaRaton.innerHTML = "Pasa el ratón por aquí";
};

const btnForm = document.getElementById("btn-form");
const campoNombre = document.getElementById("campo-nombre");
const resultadoForm = document.getElementById("resultado-form");

btnForm.onclick = function() {
    let nombre = campoNombre.value;
    if (nombre === "") {
        resultadoForm.innerHTML = "Escribe algo va, no seas vago";
        resultadoForm.style.color = "red";
    } else {
        resultadoForm.innerHTML = "Hola " + nombre + ", ya funciona el formulario.";
        resultadoForm.style.color = "green";
    }
};