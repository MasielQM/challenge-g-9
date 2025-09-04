let amigos = [];

function agregarAmigo() {
    const input = document.querySelector("#amigo");
    const nombre = input.value || "";

    if (!nombre) {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);
    console.log("Lista de amigos:", amigos);

    input.value = "";
    mostrarAmigos();
}

function mostrarAmigos() {
    const lista = document.querySelector("#listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        lista.innerHTML += `<li>${amigos[i]}</li>`;
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Primero debes agregar al menos un amigo.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    const resultado = document.querySelector("#resultado");
    resultado.innerHTML = `<li>Tu amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
