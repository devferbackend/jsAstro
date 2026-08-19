const edad = 20;

if (edad >= 18) {
  console.log('Eres mayor de edad.');
} else {
  console.log('Eres menor de edad.');
}

// Varias condiciones encadenadas
const nota = 7;

if (nota >= 9) {
  console.log('Sobresaliente');
} else if (nota >= 7) {
  console.log('Notable');
} else if (nota >= 5) {
  console.log('Aprobado');
} else {
  console.log('Suspenso');
}

// Operadores lógicos: && (y), || (o), ! (no)
const tieneEntrada = true;
const esMayor = edad >= 18;

if (tieneEntrada && esMayor) {
  console.log('Puede pasar al concierto.');
}
