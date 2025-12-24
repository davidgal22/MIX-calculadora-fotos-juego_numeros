//Se guarda el numero
let operacionActual = "";
// se guarda el operador
let operador = "";
// se guarda el resultado final
let resultadoFinal = 0;

//muestra los numeros por pantalla que vas poniendo y los va concatenando(12)
function digitos(numero) {
    const resultadoInput = document.getElementById("resultado");
    resultadoInput.value += numero;
}
//
function signos(signo) {
    const resultadoInput = document.getElementById("resultado");

    if (resultadoInput.value !== "") {
         // Guarda el número que ya habías escrito (el primer número)
        operacionActual = resultadoInput.value;
        // Guarda el operador que elegiste 
        operador = signo;
        // Limpia la pantalla para que puedas ingresar el segundo número
        resultadoInput.value = "";
    }
}

function calcularResultado() {
    const resultadoInput = document.getElementById("resultado");

    if (operacionActual !== "" && operador !== "" && resultadoInput.value !== "") {
        const numero1 = parseFloat(operacionActual);
        const numero2 = parseFloat(resultadoInput.value);

        switch (operador) {
            case "+":
                resultadoFinal = numero1 + numero2;
                break;
            case "-":
                resultadoFinal = numero1 - numero2;
                break;
            case "*":
                resultadoFinal = numero1 * numero2;
                break;
            case "/":
                resultadoFinal = numero2 !== 0 ? numero1 / numero2 : "Error"; 
                break;
            case "%":
                resultadoFinal = numero2 !== 0 ? numero1 % numero2 : "Error"; 
                    break;
            default:
                resultadoFinal = "Error";
        }
        resultadoInput.value = resultadoFinal;
        operacionActual = "";
        operador = "";
    }
    
}
function calcularFactorial() {
    const resultadoInput = document.getElementById("resultado");
    // Convertir el valor actual en un número entero
    let numero = parseInt(resultadoInput.value);

    // Verificar que el número sea válido y no negativo
    if (isNaN(numero) || numero < 0) {
        resultadoInput.value = "Error";
        return;
    }

    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }
    resultadoInput.value = factorial;
}

function limpiarCalculadora() {
    const resultadoInput = document.getElementById("resultado");
    resultadoInput.value = "";
    operacionActual = "";
    operador = "";
    resultadoFinal = 0;
}
function cambiarFondo(imagen) {
    document.body.style.backgroundImage = "url(" + imagen + ")";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";

    
    if (imagen.includes("cascada1") || imagen.includes("playa")) {
        document.body.style.color = "white"; 
    } else {
        document.body.style.color = "black"; 
    }
}

function mostrarGrande(imagen) {
    let imgGrande = document.getElementById("imagenGrande");
    imgGrande.src = imagen.src;
    imgGrande.style.display = "block";
}
function ocultarGrande() {
    let imgGrande = document.getElementById("imagenGrande");
    imgGrande.style.display = "none";
}
function cambiarIdioma(){
    let idioma = document.getElementById("traductor").value;
    let descripcion = document.getElementById("descripcion");
    if (idioma === "español") {
        descripcion.innerHTML = "Silicon Valley es una comedia que sigue a un grupo de programadores que crean una startup de tecnología en el competitivo y caótico mundo de Silicon Valley. La serie explora sus luchas para lanzar su innovador software mientras enfrentan obstáculos empresariales, personales y éticos.A través de situaciones absurdas y personajes excéntricos, satiriza la cultura de la tecnología y el emprendimiento."   
    }else if (idioma === "ingles") {
        descripcion.innerHTML = "Silicon Valley is a comedy that follows a group of programmers who create a tech startup in the competitive and chaotic world of Silicon Valley. The show explores their struggles to launch their innovative software while facing business, personal, and ethical obstacles. Through absurd situations and eccentric characters, it satirizes the culture of technology and entrepreneurship.";
    } else if (idioma === "frances") 
        { descripcion.innerHTML = "Silicon Valley est une comédie qui suit un groupe de programmeurs qui créent une startup technologique dans le monde compétitif et chaotique de Silicon Valley. La série explore leurs luttes pour lancer leur logiciel innovant tout en faisant face à des obstacles commerciaux, personnels et éthiques. À travers des situations absurdes et des personnages excentriques, elle satirise la culture de la technologie et de l'entrepreneuriat.";
    } else if (idioma === "chino") {
      descripcion.innerHTML = "硅谷是一部喜剧，讲述了一群程序员在竞争激烈和混乱的硅谷世界中创建技术初创公司的故事。该剧探讨了他们在推出创新软件时面临的商业、个人和伦理障碍。通过荒诞的情境和古怪的角色，它讽刺了科技和创业文化。";
    }
}
//juego calculadora
let numeroAleatorio;
let intentos = 0;

function iniciarJuego() {
    // Genera el número aleatorio entre 0 y 100
    numeroAleatorio = Math.floor(Math.random() * 101);
    intentos = 0;

    // Muestra el mensaje y los botones
    document.getElementById("mensaje").innerText = "Adivina el número entre 0 y 100";
    document.getElementById("inicioBtn").style.display = "none";
    document.getElementById("verificarBtn").style.display = "inline-block";
    document.getElementById("nuevoJuegoBtn").style.display = "none";
    document.body.style.backgroundColor = "white"; // Reiniciar el color de fondo
}

function verificarIntento() {
    let intento = document.getElementById("intento").value;
    intentos++;

    if (intento == numeroAleatorio) {
        // Si el número es correcto
        document.body.style.backgroundColor = "green";
        document.getElementById("mensaje").innerText = "¡Felicidades! Adivinaste el número en" + intentos + "intentos.";
        document.getElementById("nuevoJuegoBtn").style.display = "inline-block";
    } else if (intento > numeroAleatorio) {
        // Si el número ingresado es mayor
        document.body.style.backgroundColor = "red";
        document.getElementById("mensaje").innerText = "El número es menor, intenta de nuevo.";
    } else {
        // Si el número ingresado es menor
        document.body.style.backgroundColor = "blue";
        document.getElementById("mensaje").innerText = "El número es mayor, intenta de nuevo.";
    }
}

function nuevoJuego() {
    // Reinicia el juego
    document.getElementById("intento").value = "";
    document.getElementById("inicioBtn").style.display = "inline-block";
    document.getElementById("verificarBtn").style.display = "none";
    document.getElementById("mensaje").innerText = "";
    document.getElementById("nuevoJuegoBtn").style.display = "none";
    document.body.style.backgroundColor = "white";
}
