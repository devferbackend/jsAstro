// Un objeto guarda datos con nombre (propiedades).
const persona = {
  nombre: 'Fernando',
  edad: 30,
  ciudad: 'Madrid',
  saludar() {
    return `Hola, soy ${this.nombre}.`;
  },
};

console.log(persona.nombre);
console.log(persona['ciudad']); // forma alternativa
console.log(persona.saludar());

// Añadir o cambiar propiedades
persona.profesion = 'desarrollador';
persona.edad = 31;
console.log(persona);

// Combinar array + objetos: el patrón más común del mundo real
const alumnos = [
  { nombre: 'Ana', nota: 9 },
  { nombre: 'Luis', nota: 5 },
  { nombre: 'Marta', nota: 7 },
];

const aprobados = alumnos.filter((a) => a.nota >= 5).map((a) => a.nombre);
console.log('Aprobados:', aprobados.join(', '));
