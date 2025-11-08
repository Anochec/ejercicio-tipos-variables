// tipos-variables.js

// Tipos primitivos
let nombre = "Ignacio";     // String
let edad = 25;              // Number
let esEstudiante = true;    // Boolean
let indefinido;             // Undefined
let nulo = null;            // Null
let simbolo = Symbol("id"); // Symbol
let big = 123456789012345678901234567890n; // BigInt

console.log("Tipos primitivos:");
console.log(typeof nombre, nombre);
console.log(typeof edad, edad);
console.log(typeof esEstudiante, esEstudiante);
console.log(typeof indefinido, indefinido);
console.log(typeof nulo, nulo);
console.log(typeof simbolo, simbolo);
console.log(typeof big, big);

// Tipo de referencia
let persona = { nombre: "Ignacio", edad: 25 };
let frutas = ["manzana", "pera", "uva"];
let saludar = function() { return "Hola mundo"; };

console.log("\nTipos de referencia:");
console.log(typeof persona, persona);
console.log(typeof frutas, frutas);
console.log(typeof saludar, saludar());
