// `while` repite MIENTRAS la condición sea verdadera.
// Úsalo cuando no sabes cuántas vueltas harán falta.

let vidas = 3;

while (vidas > 0) {
  console.log(`Te quedan ${vidas} vidas.`);
  vidas--; // ⚠️ sin esta línea el bucle sería infinito
}

console.log('Fin de la partida.');

console.log('---');

// `for...of` recorre los elementos de una lista
const frutas = ['manzana', 'pera', 'plátano'];

for (const fruta of frutas) {
  console.log('Me gusta la', fruta);
}
