// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];
let indiceAleatorio = 0;

function obtenerNombres() {
    let nombreAmigo = document.getElementById('amigo').value;
    return nombreAmigo;
}

function agregarAmigo() {
    let nombre = obtenerNombres();
    if (nombre !== "") {
        amigos.push(nombre);
        limpiarCajaTexto();
        console.log(amigos);
        mostrarLista();
    } else {
        alert("Digite el nombre de un amigo");
    }
}

function mostrarLista() {
    let listaNombresHTML = document.getElementById('listaAmigos');
    listaNombresHTML.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        listaNombresHTML.innerHTML += `<li>${amigos[i]}</li>`;
    }
}

function limpiarCajaTexto() {
    document.querySelector('#amigo').value = "";
    return;
}

function sortearAmigo() {
    if (amigos.length > 0){
        indiceAleatorio = Math.floor(Math.random() * amigos.length);
        let amigoSorteado = amigos[indiceAleatorio];
        document.querySelector('#resultado').innerHTML = `El amigo secreto sorteado es: ${amigoSorteado}`;
    }else{
        document.querySelector('#resultado').innerHTML = "No hay amigos para sortear";
    }
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = "";
}

console.log(obtenerNombres());

