// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let listaAmigos = [];

function agregarAmigo(){

    let nombreDeAmigo = document.getElementById("amigo").value;

    if (nombreDeAmigo == ""){

        alert("Por favor, ingresa un nombre.");

    } else if (listaAmigos.includes(nombreDeAmigo)) {
        alert("El nombre ya está en la lista de amigos.");

    }else{

        listaAmigos.push(nombreDeAmigo);
    }

    limpiarCaja();
    console.log(listaAmigos);
}

//limpiarCaja() es una función que limpia el campo de entrada de texto
//para que el usuario pueda ingresar un nuevo nombre de amigo.
function limpiarCaja(){

    document.getElementById("amigo").value = "";

}