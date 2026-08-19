# Bases de JavaScript

Sitio web hecho con [Astro](https://astro.build) para enseñar los fundamentos de
JavaScript. Su idea central:

> Escribes un archivo `.js` normal en VSCode → se ejecuta con Node durante el
> build → en la web aparece el código **y la salida real** de ese código.

Nada de copiar y pegar resultados a mano. Si el código cambia, la salida
publicada cambia sola.

---

## Cómo trabajar día a día

### 1. Arrancar el servidor de desarrollo

```bash
npm install     # solo la primera vez
npm run dev
```

Abre http://localhost:4321. Cada vez que guardes, se recarga sola.

### 2. Crear un ejemplo de código

Crea un archivo dentro de `src/ejemplos/`, por ejemplo `06-fechas.js`:

```js
const hoy = new Date('2026-01-01');
console.log('Año:', hoy.getFullYear());
```

Puedes probarlo directamente en la terminal de VSCode:

```bash
node src/ejemplos/06-fechas.js
```

### 3. Crear o editar una lección

Crea un archivo `.mdx` en `src/content/lecciones/`. La parte de arriba (entre
`---`) es obligatoria:

```mdx
---
titulo: Fechas
descripcion: Trabajar con fechas y horas en JavaScript.
orden: 6
nivel: básico
---

Texto normal en Markdown, con **negrita**, listas y `código en línea`.

<Ejemplo src="06-fechas.js" titulo="fechas.js" />
```

El orden de las lecciones lo marca el campo `orden`, no el nombre del archivo.

---

## Componentes disponibles dentro de las lecciones

No hace falta importarlos: ya están disponibles en cualquier `.mdx`.

### `<Ejemplo />` — código + salida real

```mdx
<Ejemplo src="01-variables.js" />
<Ejemplo src="01-variables.js" titulo="variables.js" />
<Ejemplo src="01-variables.js" ejecutar={false} />   {/* solo mostrar, sin ejecutar */}
```

Si el ejemplo lanza un error, el bloque se pinta en rojo y muestra el error de
Node tal cual — perfecto para enseñar a leer errores a propósito.

### `<Nota />` — avisos

```mdx
<Nota>Información general.</Nota>
<Nota tipo="truco">Un consejo práctico.</Nota>
<Nota tipo="cuidado">Un error típico que evitar.</Nota>
<Nota tipo="truco" titulo="Atajo de VSCode">Con título propio.</Nota>
```

### `<Reto />` — ejercicios

```mdx
<Reto titulo="FizzBuzz">
  Enunciado del ejercicio.
</Reto>
```

### Ocultar una lección sin borrarla

Añade `borrador: true` a la portada. Se verá en `npm run dev` pero **no** se
publicará en la web.

---

## Publicar en GitHub Pages (gratis)

### Una sola vez

1. **Configura tu usuario y repo** en `astro.config.mjs`:

   ```js
   const USUARIO_GITHUB = 'tu-usuario';
   const NOMBRE_REPO = 'jsAstro';
   ```

2. **Crea el repositorio en GitHub** y sube el código:

   ```bash
   git remote add origin https://github.com/TU-USUARIO/jsAstro.git
   git branch -M main
   git push -u origin main
   ```

3. **Activa Pages**: en GitHub, `Settings → Pages → Build and deployment →
   Source: GitHub Actions`.

### A partir de ahí

```bash
git add .
git commit -m "Nueva lección sobre fechas"
git push
```

En 1-2 minutos la web está actualizada en
`https://TU-USUARIO.github.io/jsAstro`. El progreso se ve en la pestaña
**Actions** del repositorio.

---

## Estructura del proyecto

```
src/
├── ejemplos/            ← tus archivos .js (se ejecutan en el build)
├── content/lecciones/   ← tus lecciones .mdx
├── components/          ← Ejemplo, Nota, Reto
├── layouts/Base.astro   ← cabecera, pie y estilos generales
├── lib/ejecutar.ts      ← ejecuta los .js y captura la salida
├── pages/               ← rutas de la web
└── styles/global.css    ← colores y tipografía
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local en http://localhost:4321 |
| `npm run build` | Genera la web en `dist/` |
| `npm run preview` | Previsualiza el resultado del build |

## Notas técnicas

- Los ejemplos se ejecutan con **el Node del build**, con un límite de 5
  segundos cada uno. Un bucle infinito corta el build con un error de timeout.
- El resultado se cachea por contenido: si el `.js` no cambia, no se vuelve a
  ejecutar.
- Los ejemplos son módulos ES (`import`/`export`), no CommonJS (`require`).
- Como se ejecutan en Node, **no hay `document` ni `window`**. Para enseñar DOM
  necesitarás un enfoque distinto (código en el navegador).
