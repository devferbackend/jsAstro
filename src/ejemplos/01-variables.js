// `let` crea una variable que PUEDE cambiar de valor.
let puntos = 0;
console.log('Puntos al empezar:', puntos);

puntos = 10;
console.log('Puntos después de ganar:', puntos);

// `const` crea una constante: su valor NO se puede reasignar.
const nombreDelJuego = 'Aventura JS';
console.log('Juego:', nombreDelJuego);

// Regla práctica: usa siempre `const`.
// Cambia a `let` solo cuando compruebes que necesitas reasignar.
