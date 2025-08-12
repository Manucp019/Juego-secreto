//let titulo = document.querySelector('h1');
//titulo.innerHTML = '¡Juego del numero secreto!'; se armo una funcion para no repetir el codigo

//let parrafo = document.querySelector('p');
//parrafo.innerHTML = 'Adivina un número entre 1 y 10';

let numeroSecreto = 0;
let listaNumeroSorteado = []; //Genera un número secreto al iniciar el juego
let intentos = 0; //Contador de intentos del usuario
console.log(numeroSecreto); //Muestra el número secreto en la consola para depuración

function asignarTextoElemento(elemento, texto){  //puede reccibir parametros
    let elementotml = document.querySelector(elemento);
    elementotml.innerHTML = texto;
    return;
}

function verificarIntentoUsuario() 
{
let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //Obtiene el valor del input y lo convierte a número entero
  

 if(numeroDeUsuario === numeroSecreto)
    {
    asignarTextoElemento('p', `Adivinaste el número secreto en: ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
    document.querySelector('#reiniciar').disabled = false; //Habilita el botón de reiniciar
}
 else {
    if (numeroDeUsuario > numeroSecreto)
        asignarTextoElemento('p', 'El número secreto es menor que ' + numeroDeUsuario);
    else
        asignarTextoElemento('p', 'El número secreto es mayor que ' + numeroDeUsuario);
      }
intentos++;
limpiarCaja(); //Limpia el input después de cada intento
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = ''; //Limpia el input
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * 10) + 1; //Genera un número entre 1 y 10
    //si el numero generado esta en la lista esta generado
    if (listaNumeroSorteado.includes(numeroGenerado)) {
       return generarNumeroSecreto(); //Si el número ya fue generado, llama a la función
    } else {
        listaNumeroSorteado.push(numeroGenerado);
        return numeroGenerado;
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', '¡Juego del número secreto!');
    asignarTextoElemento('p', 'Adivina un número entre 1 y 10');
    numeroSecreto = generarNumeroSecreto(); 
    intentos = 1;
}

function reiniciarJuego(){
    limpiarCaja(); //Limpia el input
    //indicar mensaje de reinicio
    condicionesIniciales(); //Reinicia los mensajes iniciales
    //generar un nuevo numero secreto 
    //inicializar el contador de intentos
     //Reinicia el contador de intentos
    //deshabilitar el boton de reinicio
    document.querySelector('#reiniciar').disabled = true; //Deshabilita el botón de reiniciar
}

condicionesIniciales(); //Llama a la función para establecer las condiciones iniciales del juego
//asignarTextoElemento('h1', '¡Juego del número secreto!');
//asignarTextoElemento('p', 'Adivina un número entre 1 y 10');