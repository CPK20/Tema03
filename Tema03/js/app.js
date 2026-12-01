/*
  Tarea 3 · DWEC · Carlos Posadas Kalman
  Variables, tipos y conversiones.

  Cómo usar esta plantilla:
  · Hay una función por ejercicio. Cada una se ejecuta al pulsar su botón «Ejecutar» de index.html.
  · Escribe tu código DENTRO de cada función, donde pone TODO. Cuando lo hagas, borra el TODO.
  · Solo console.log() y alert(): el JavaScript no escribe nada dentro de la página.
  · let y const, nunca var. Comillas rectas (" o ').
*/

console.log("app.js cargado: pulsa «Ejecutar» en cada ejercicio");



// Ejercicio 1 · Variables y typeof
function ejercicio1() {
  console.log("--- Ejercicio 1 · Variables y typeof ---");

  const edad = 20;   // number
  const nombre = "Carlos";
  const esEstudiante = true;
  const coche = null;
  let nota;
  const numeroGrande = 100n;
  
  console.log("edad =", edad, "→", typeof edad);
  console.log("nombre =", nombre, "→", typeof nombre);
  console.log("esEstudiante =", esEstudiante, "→", typeof esEstudiante);
  console.log("coche =", coche, "→", typeof coche);
  console.log("nota =", nota, "→", typeof nota);
  console.log("numeroGrande =", numeroGrande, "→", typeof numeroGrande);

  nota = 8;
  console.log("nota =", nota, "→", typeof nota);

}



// Ejercicio 2 · Conversiones explícitas
// Escribe el comentario «espero …» ANTES de ejecutar. Si fallas, no lo cambies: márcalo en la tabla de la página.
function ejercicio2() {
  console.log("--- Ejercicio 2 · Conversiones explícitas ---");

  // Ejemplo: una conversión, tu predicción y el resultado con su tipo
  const a = String(123);   // Resultado: "123"
  console.log("String(123) →", a, typeof a);

  const b = Number("123"); // Resultado: 123
  console.log('Number("123") →', b, typeof b);

  const c = Number("12abc"); // Resultado: NaN
  console.log('Number("12abc") →', c, typeof c);

  const d = Number(""); // Resultado: 0
  console.log('Number("") →', d, typeof d);

  const e = Number(true); // Resultado: 1
  console.log("Number(true) →", e, typeof e);

  const f = Boolean(0); // Resultado: false
  console.log("Boolean(0) →", f, typeof f);

  const g = Boolean("texto"); // Resultado: true
  console.log('Boolean("texto") →', g, typeof g);

  const h = Boolean(""); // Resultado: false
  console.log('Boolean("") →', h, typeof h);

}



// Ejercicio 3 · Coerción y comparaciones

function ejercicio3() {
  console.log("--- Ejercicio 3 · Coerción y comparaciones ---");

  // Expresiones que mezclan tipos
  console.log('"5" - 2 →', "5" - 2);
  console.log('"5" + 2 →', "5" + 2);
  console.log('"4" * 3 →', "4" * 3);
  console.log('"10" / 2 →', "10" / 2);
  console.log('true + 5 →', true + 5);
  console.log('"Hola" + 10 →', "Hola" + 10);

  // Comparaciones con ==
  console.log('5 == "5" →', 5 == "5");
  console.log("0 == false →", 0 == false);
  console.log("null == undefined →", null == undefined);

  // Comparaciones con ===
  console.log('5 === "5" →', 5 === "5");
  console.log("0 === false →", 0 === false);
  console.log("null === undefined →", null === undefined);
}



// Ejercicio 4 · Tu ficha con plantillas de cadena
function ejercicio4() {
  console.log("--- Ejercicio 4 · Tu ficha personal ---");

  // Datos personales
  const nombre = "Carlos";
  const ciclo = "DAW";
  const curso = "2º";
  const aficion = "Videojuegos";

  // Variable que cambia de valor
  let horasEstudio = 5;
  horasEstudio += 2;

  // Mensaje con plantilla de cadena
  const mensaje = `Me llamo ${nombre}, estudio ${curso} de ${ciclo}, mi afición es ${aficion} y esta semana he estudiado ${horasEstudio} horas.`;

  alert(mensaje);
  console.log(mensaje);

  // Mensaje mediante concatenación
  const mensajeConcatenado = "Me llamo " + nombre +
    ", estudio " + curso + " de " + ciclo +
    ", mi afición es " + aficion +
    " y esta semana he estudiado " + horasEstudio + " horas.";

  console.log(mensajeConcatenado);

  // Comprobamos si los mensajes son iguales
  console.log("¿Son iguales?", mensaje === mensajeConcatenado);
}
