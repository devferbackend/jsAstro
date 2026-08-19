// Un array es una lista ordenada de valores.
const numeros = [4, 8, 15, 16, 23, 42];

console.log('El array:', numeros);
console.log('Cuántos hay:', numeros.length);
console.log('El primero:', numeros[0]);   // ¡se empieza a contar en 0!
console.log('El último:', numeros[numeros.length - 1]);

// Añadir y quitar
const colores = ['rojo', 'verde'];
colores.push('azul');       // añade al final
console.log('Después de push:', colores);

// Los 3 métodos que más vas a usar:
const dobles = numeros.map((n) => n * 2);
console.log('map (transformar):', dobles);

const grandes = numeros.filter((n) => n > 15);
console.log('filter (quedarse con):', grandes);

const total = numeros.reduce((suma, n) => suma + n, 0);
console.log('reduce (resumir):', total);
