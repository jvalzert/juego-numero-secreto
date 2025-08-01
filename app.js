let intentos = 1;
let numeroMaximo = 10;
let numeroSecreto = generarNumeroSecreto();					// Variable global
limpiarCaja();
condicionesIniciales();

function generarNumeroSecreto(){
	let numeroSecreto = Math.floor(Math.random()*numeroMaximo)+1;		// Variable local
	return numeroSecreto;		// Esta función sí devuelve un valor.
}

function verificarIntento() {
	let numeroDeUsuario = Number(document.getElementById("valorUsuario").value);
							// Función de JS para buscar el valor del "id" en el HTML y traer el valor
	if (numeroDeUsuario == numeroSecreto){
		asignarTextoElemento("p",`¡Felicidades, acertaste el número en ${intentos} ${(intentos==1) ? 'intento' : 'intentos'}!`);
																					// Operador ternario
		document.getElementById("reiniciar").removeAttribute("disabled");
												// Para habilitar el botón "Nuevo juego"
	}
	else {
		if (numeroDeUsuario > numeroSecreto){
			asignarTextoElemento("p", "El número secreto es menor.");
		}
		else {asignarTextoElemento("p","El número secreto es mayor.");
		}
	intentos++;
	limpiarCaja();
	}
}

function condicionesIniciales(){
	asignarTextoElemento("h1","Juego del Número Secreto");
	asignarTextoElemento("p","Adivina el número (entre 1 y 10):");
	numeroSecreto = generarNumeroSecreto();
	intentos = 1;
}

function reiniciarJuego(){
	// 1. Limpiar caja
	limpiarCaja();
	// 2. Reescribir el mensaje de inicio
	// 3. Regenerar el número secreto
	// 4. Reiniciar [intentos]
	condicionesIniciales();
	// 5. Deshabilitar el botón "Nuevo juego"
	document.querySelector("#reiniciar").setAttribute("disabled","true");
}

function limpiarCaja(){
	/* ver. 1
	let valorCaja = document.querySelector("#valorUsuario");
										 // # es lo mismo que ().value
	valorCaja.value = '';	*/
	/* ver. 2 */
	document.querySelector("#valorUsuario").value = '';
}

// Función para asignar texto a cualquier elemento de la página
// Esta función hace escalable la página
function asignarTextoElemento(elemento,texto){
	let elementoHTML = document.querySelector(elemento);
	elementoHTML.innerHTML = texto;
	return;		// Buena práctica, aunque esta función no devuelve un valor
}


