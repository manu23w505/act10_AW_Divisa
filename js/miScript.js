const dinero={
    mxn:{usd:0.055, eur:0.047, cop:230.62, yen:8.42 },
    usd:{mxn:18.31, eur:0.86, cop:3731.50, yen:154.31 },
    eur:{mxn:21.20, usd:1.16, cop:4319.58, yen:178.61 },
    cop:{mxn:0.0049, usd:0.00027, eur:0.00023, yen:0.041 },
    yen:{mxn:0.12, usd:0.0065, eur:0.0056, cop:24.18 }
};

const simbolos = {
    mxn: "$",
    usd: "US$",
    eur: "€",
    cop: "COL$",
    yen: "¥"
};

const imagen= {
    mxn: "images/monedaMexico.jpg",
    usd: "images/cuartoDeDolar.jpg",
    eur: "images/euro.jpg",
    cop: "images/monedaColombiana.jpg",
    yen: "images/yen.jpg"
}

const convertirDivisa = (cantidad, origen, destino) => {
    if (origen === destino) return cantidad;
    const tasaCambio = dinero[origen][destino];
    return cantidad * tasaCambio;
};

document.getElementById("forma").addEventListener("submit", function(event){
    event.preventDefault();
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;
    const resultado = convertirDivisa(cantidad, origen, destino);
    const mensaje = resultado === null ? "Conversión no disponible."
        : `${simbolos[origen]}${cantidad.toFixed(2)} son ${simbolos[destino]}${resultado.toFixed(2)}`;
    
    const resultadoE=document.getElementById("conversion");
    resultadoE.textContent=mensaje;
    const imagenM=imagen[destino];
    if(imagenM){
        const img=document.createElement("img");
        img.src=imagenM;
        img.alt=`${destino}`;
        const imagenU=document.getElementById("imagenMoneda");
        if(imagenU){
            imagenU.remove();
        }
        img.id="imagenMoneda";
        resultadoE.appendChild(img);
    }
});