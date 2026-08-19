// Las funciones flecha son una forma más corta de escribir funciones.

// Forma clásica
function doblarClasica(n) {
  return n * 2;
}

// Función flecha equivalente
const doblar = (n) => n * 2;

console.log(doblarClasica(5));
console.log(doblar(5));

// Con más de una línea necesitas llaves y `return`
const describir = (nombre, edad) => {
  const etiqueta = edad >= 18 ? 'adulto' : 'menor';
  return `${nombre} es ${etiqueta}.`;
};

console.log(describir('Marta', 30));
console.log(describir('Iker', 12));
