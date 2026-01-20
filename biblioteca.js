// FUNCIÓN PARA CONVERTIR TEXTO A MINÚSCULAS SIN TILDE
function limpiaLetra(letra_bruta) {
    let letra_a_limpiar = letra_bruta.toLowerCase();
    let letra_limpia = '';
    switch (letra_a_limpiar) {
        case 'á':
        case 'à':
        case 'ä':    
            letra_limpia = 'a';
            break;
        case 'é':
        case 'è':
        case 'ë':    
            letra_limpia = 'e';
            break;
        case 'í':
        case 'ì':
        case 'ï':    
            letra_limpia = 'i';
            break;
        case 'ó':
        case 'ò':
        case 'ö':    
            letra_limpia = 'o';
            break;
        case 'ú':
        case 'ù':
        case 'ü':    
            letra_limpia = 'u';
            break;
        default:
            letra_limpia = letra_a_limpiar;
            break;
    }
    return letra_limpia;
}
// ELIMINA ESPACIOS REDUNDANTES Y COMPRUEBA QUE LA CADENA TENGA AL MENOS 3 CARACTERES
function validaTxt(texto) {
    let txt_limpio = texto.trim()
    while (txt_limpio.indexOf('  ') != -1) {
        txt_limpio = txt_limpio.replaceAll('  ', ' ');
    }
    if (txt_limpio.length < 3) {
        return false;
    }
    return txt_limpio;
}
// FUNCIÓNN PARA ELIMINAR ESPACIOS REDUNDANTES
function textoTrim(texto) {
    let txt_limpio = texto.trim()
    while (txt_limpio.indexOf('  ') != -1) {
        txt_limpio = txt_limpio.replaceAll('  ', ' ');
    }
    return txt_limpio;
}
// FUNCIÓN PARA CREAR UN NODO A PARTIR DE 3 PARAMETROS: TIPO DE NODO, CLASE CSS, Y CONTENIDO
function creaNodo(tipo, clase, contenido) {
    if (tipo === null || tipo === '') {
        tipo = 'span';
    }
    let nodo = document.createElement(tipo);
    nodo.className = clase;
    nodo.textContent = contenido;
    return nodo;
}
// FUNCIÓN PARA GENERAR NÚMEROS ALEATORIOS
function aleatorioEntre(min, max) {
    // no es necesario comprobar si la diferencia entre los parámetros es positiva o negativa o valor cero, siempre devuelve un valor aleatorio
    if (isNaN(min) || isNaN(max) || max === null || min === null) {
        return false;
    }
    let rango = max - min;
    let aleatorio = Math.random() * rango;
    let suma = aleatorio + min;
    let redondeo = Math.floor(suma);
    return redondeo;
}
// FUNCIÓN ORDENAR ARRAYS
// ordenar un array de 1 dimensión en ambos sentidos (si es acendente , orden = 1, descedente = -1)
function ordenaArray(datos, orden) {
    datos.sort((a,b) => {
        if (a === b) {
            return 0;
        } else {
            return (a > b ? 1 : -1) * orden;
        }
    })
    return datos;
}
// ordenar un array de 2 dimensión en ambos sentidos (si es acendente , orden = 1, descedente = -1)
function ordenaArrayMultiple(datos, orden, posicion) {
    datos.sort((a,b) => {
        if (a[posicion] === b[posicion]) {
            return 0;
        } else {
            return (a[posicion] < b[posicion] ? 1 : -1) * orden;
        }
    })
    return datos;
}
//función para comprobar que un valor recibido no excede de sus límites mínimo y máximo, si los sobrepasa devuelve el límite, y si es correcto devuelve el valor
function limitaNumero(valor, min, max) {
    if (valor < min) {
        return min
    } else if (valor > max) {
        return max
    }
    return valor
}
//función que dibuja un cubo con perspectiva sobre un elemento canvas, recibe parámetros largo, ancho, alto y color y devuelve el objeto canvas con él. El tamaño del lienzo sobre el que dibuja está definido por una constante en la primera línea, puede cambiarse si es necesario. Si las medidas del objeto a dibujar son mayores que el lienzo el objeto se escala en el lienzo, y si es más pequeño que el lienzo queda centrado sobre él. La segunda constante cambia la perspectiva del objeto
function dibujaCubo(largo, ancho, alto, color) {
    const lienzo = 200
    const perspectiva = 3
    const limite = lienzo - (lienzo / perspectiva)
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    let grosor = 2
    const mayor = Math.max(largo, ancho, alto)
    if (mayor > limite) {
        const coef = limite / mayor
        largo *= coef
        ancho *= coef
        alto *= coef
        grosor *= coef
    }
    canvas.width = lienzo;
    canvas.height = lienzo;
    largo = largo / perspectiva
    const x = (lienzo - (ancho + largo)) / 2
    const y = (lienzo - (alto + largo)) / 2
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.translate(x, y)
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.6;
    ctx.moveTo(0, 0)
    ctx.lineTo(largo, largo)
    ctx.lineTo(ancho + largo, largo)
    ctx.lineTo(ancho, 0)
    ctx.lineTo(0, 0)
    ctx.lineTo(0, alto)
    ctx.lineTo(largo, largo + alto)
    ctx.lineTo(ancho + largo, largo + alto)
    ctx.lineTo(ancho + largo, largo)
    ctx.lineWidth = 2;
    ctx.stroke()
    ctx.fill()
    ctx.fillRect(0, 0, ancho, alto);
    ctx.translate(largo, largo);
    ctx.fillRect(0, 0, ancho, alto);
    return canvas
}