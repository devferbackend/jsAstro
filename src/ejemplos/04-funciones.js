// Una función es un bloque de código con nombre que puedes reutilizar.

function saludar(nombre) {
  return `¡Hola, ${nombre}!`;
}

console.log(saludar('Ana'));
console.log(saludar('Luis'));

// Varios parámetros
function sumar(a, b) {
  return a + b;
}

console.log('3 + 4 =', sumar(3, 4));

// Valor por defecto si no se pasa el argumento
function precioConIva(precio, iva = 0.21) {
  return precio * (1 + iva);
}

console.log('100 € con IVA:', precioConIva(100));
console.log('100 € con IVA reducido:', precioConIva(100, 0.1));
