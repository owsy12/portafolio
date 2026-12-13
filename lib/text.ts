/** Evita que nombres como «EXANI-I» se partan en el guion (usa un guion no separable). */
export const nb = (s: string) => s.replace(/(\w)-(\w)/g, '$1‑$2');

/** Primera letra en minúscula, para insertar una frase dentro de otra. */
export const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
