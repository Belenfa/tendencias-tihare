
const modelos = [

    ["True Religion blanca con rosado", "blanco"],
    ["Baby Phat negra con rosado", "negro"],
    ["Baby Phat negra con dorado", "negro"],
    ["True Religion negra con rosado", "negro"],
    ["True Religion ojo negra", "negro"],
    ["True Religion ojo blanca", "blanco"],
    ["Tommy Hilfiger roja", "rojo"],
    ["True Religion cerezas blanca", "blanco"],
    ["True Religion cerezas negra", "negro"],
    ["CK roja", "rojo"],
    ["True Religion floral blanca", "blanco"],
    ["CK blanca", "blanco"],
    ["EA7 roja con blanco", "rojo"],
    ["EA7 blanca con negro", "blanco"],
    ["Tommy Hilfiger blanca", "blanco"],
    ["Jordan blanca con rojo", "blanco"],
    ["True Religion World Tour negra", "negro"],
    ["Jordan negra con blanco", "negro"],
    ["Jordan negra con rojo", "negro"],
    ["True Religion floral roja", "rojo"],
    ["EA7 roja con negro", "rojo"],
    ["Jordan blanca con negro", "blanco"],
    ["EA7 blanca con rosado", "blanco"],
    ["EA7 negra", "negro"],
    ["Tommy Hilfiger negra", "negro"]

];

const productos = modelos.map((modelo, indice) => {

    const numero = String(indice + 1).padStart(2, "0");

    return {
        codigo: "P" + numero,
        nombre: modelo[0],
        color: modelo[1],
        imagen: "imagenes/polera-" + numero + ".png"
    };

});

const tallaGeneral = "Estándar pequeña";

