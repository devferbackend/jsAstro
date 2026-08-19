// Los tipos básicos de JavaScript.
// `typeof` nos dice de qué tipo es un valor.

const texto = 'Hola';           // string  → texto
const numero = 42;              // number  → números (enteros y decimales)
const decimal = 3.14;           // number  → no hay un tipo aparte
const activo = true;            // boolean → true o false
const nada = null;              // null    → "vacío a propósito"
let sinAsignar;                 // undefined → declarado pero sin valor

console.log(texto, '→', typeof texto);
console.log(numero, '→', typeof numero);
console.log(decimal, '→', typeof decimal);
console.log(activo, '→', typeof activo);
console.log(nada, '→', typeof nada);
console.log(sinAsignar, '→', typeof sinAsignar);
