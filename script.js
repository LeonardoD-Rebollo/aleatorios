let button = document.getElementById("generateButton");
let resetButton = document.getElementById("resetButton");
let lengthInput = document.getElementById("lengthInput");
let quantityInput = document.getElementById("quantityInput");

function Main() {
    let longitud = parseInt(document.getElementById("lengthInput").value);
    let cantidad = parseInt(document.getElementById("quantityInput").value);

    let outputLabel = document.getElementById("outputLabel");

    if (isNaN(longitud) || isNaN(cantidad) || longitud <= 0 || cantidad <= 0) {
        outputLabel.textContent = "Rellena los campos correctamente";
        outputLabel.hidden = false;
        return;
    }

    let caracteres = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "u", "p", "q",
        "r", "s", "t", "v", "w", "x", "y", "z", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
    let combinaMax = 1;

    for (a = 0; a < longitud; a++) {
        combinaMax *= (36 - a)
    }
    if (combinaMax < cantidad) {
        outputLabel.textContent = `La cantidad maxima de combinaciones para la longitud solicitada es de ${combinaMax}, prueba a incrementar la longitud`;
        outputLabel.hidden = false;
        return;
    }

    let cadenas = [];
    for (let i = 0; i < cantidad; i++) {
        let cadena = "";
        for (let j = 0; j < longitud; j++) {
            let random = Math.floor(Math.random() * caracteres.length);
            cadena += caracteres[random];


        }
        if (cadenas.includes(cadena)) {
            i--;
        } else {
            cadenas.push(cadena);
        }
    }

    for (let i = 0; i < cadenas.length; i++) {
        addRowToTable(i, cadenas);
    }
    outputLabel.hidden = true;
    resetAction();

}

button.addEventListener("click", Main);
resetButton.addEventListener("click", resetPage);


function addRowToTable(index, cadenas) {
    let row = document.createElement("tr");
    let cell1 = document.createElement("td");
    let cell2 = document.createElement("td");
    cell1.textContent = index + 1;
    cell2.textContent = cadenas[index];
    row.appendChild(cell1);
    row.appendChild(cell2);
    document.getElementById("outputBody").appendChild(row);
}

function resetAction() {
    lengthInput.disabled = true;
    quantityInput.disabled = true;

    resetButton.hidden = false;
    button.hidden = true;
}

function resetPage() {
    location.reload();
}