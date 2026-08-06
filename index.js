function Main(longitud, cantidad) {
    let caracteres = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "u", "p", "q",
         "r", "s", "t", "v", "w", "x", "y", "z", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
    let combinaMax = 1;

    for(a = 0; a < longitud; a++){
        combinaMax *= (36 - a)
    }
    if(combinaMax < cantidad){
        console.log(`La cantidad maxima de combinaciones para la longitud solicitada es de ${combinaMax}, prueba a incrementar la longitud`);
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
        console.log(`${i + 1}. ${cadenas[i]}`);
    }
}

Main("2", "2000"); 