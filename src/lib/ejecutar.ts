import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

export const CARPETA_EJEMPLOS = path.resolve(process.cwd(), 'src/ejemplos');

export type Resultado = {
  codigo: string;
  salida: string;
  huboError: boolean;
};

/** Cache por contenido: si el archivo no cambió, no se vuelve a ejecutar. */
const cache = new Map<string, Resultado>();

/**
 * Deja el error tal y como le sirve a quien está aprendiendo: sin rutas
 * absolutas de la máquina ni frames internos de Node.
 */
function limpiarError(texto: string): string {
  return texto
    .replaceAll(`file://${CARPETA_EJEMPLOS}${path.sep}`, '')
    .replaceAll(`${CARPETA_EJEMPLOS}${path.sep}`, '')
    .split('\n')
    .filter((linea) => !/\bnode:internal\//.test(linea))
    .join('\n')
    .replace(/\n+Node\.js v[\d.]+\s*$/, '')
    .replace(/\s+$/, '');
}

/**
 * Lee un ejemplo de `src/ejemplos/` y lo ejecuta con Node durante el build,
 * capturando lo que imprime por consola. Así, lo que programas en VSCode
 * es literalmente lo que se publica en la web.
 */
export function ejecutarEjemplo(src: string, ejecutar = true): Resultado {
  const rutaAbsoluta = path.resolve(CARPETA_EJEMPLOS, src);

  if (!rutaAbsoluta.startsWith(CARPETA_EJEMPLOS)) {
    throw new Error(`Ruta de ejemplo fuera de src/ejemplos/: ${src}`);
  }

  let codigo: string;
  try {
    codigo = readFileSync(rutaAbsoluta, 'utf-8').replace(/\s+$/, '');
  } catch {
    throw new Error(
      `No se encontró el ejemplo "${src}". Créalo en src/ejemplos/${src}`
    );
  }

  if (!ejecutar) {
    return { codigo, salida: '', huboError: false };
  }

  const clave = `${src}::${codigo}`;
  const enCache = cache.get(clave);
  if (enCache) return enCache;

  let resultado: Resultado;
  try {
    const salida = execFileSync(process.execPath, [rutaAbsoluta], {
      encoding: 'utf-8',
      timeout: 5000,
      maxBuffer: 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    resultado = { codigo, salida: salida.replace(/\s+$/, ''), huboError: false };
  } catch (e: any) {
    const texto = `${e?.stdout ?? ''}${e?.stderr ?? ''}`.replace(/\s+$/, '');
    resultado = {
      codigo,
      salida: limpiarError(texto || String(e?.message ?? 'Error desconocido')),
      huboError: true,
    };
  }

  cache.set(clave, resultado);
  return resultado;
}
