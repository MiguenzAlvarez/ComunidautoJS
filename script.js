//array de autos
const autos = [
      { marca: "Ford", modelo: "Fiesta", precio: 2500000 },
      { marca: "Chevrolet", modelo: "Onix", precio: 3000000 },
      { marca: "Toyota", modelo: "Corolla", precio: 6000000 },
      { marca: "Renault", modelo: "Kangoo", precio: 4200000 },
      { marca: "Honda", modelo: "Civic", precio: 7000000 }
    ];

const cotizacion = 900;
const ul = document.getElementById("listaAutos");
const input = document.getElementById("buscador");

function mostrarLista(busqueda = "") {
    //limpia el contenido previo de la lista 
    ul.innerHTML = "";
    //recorre la lista
    autos.forEach(auto => {
        const texto = `${auto.marca} ${auto.modelo}`.toUpperCase();
        //si la busqueda se encuentra entre las marcas o modelos, se muestra
        if (texto.includes(busqueda.toUpperCase())) {
            //creamos el elemento donde va a ser mostrada nuestra busqueda
            const li = document.createElement("li");
            //divide el valor del auto con el valo del dola(900), y toFixed deja solo los dos ultimos decimales
            const usd = (auto.precio / cotizacion).toFixed(2);
            //mostramos el texto buscado
            li.textContent = `${auto.marca} ${auto.modelo} — $${auto.precio} ARS ≈ USD ${usd}`;
            //agregamos el elemento a mostrar a la lista
            ul.appendChild(li);
        }
    });
}

//cada vez que escribimos en el buscado se filtra la lista
input.addEventListener("input", () => mostrarLista(input.value));
//mostramos la lista completa desde un inicio
mostrarLista();
