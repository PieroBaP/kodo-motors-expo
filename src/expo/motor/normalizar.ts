/**
 * Limpia lo que escribe el público para comparar sin castigar detalles de tipeo:
 * espacios de más, comillas alrededor y punto y coma final.
 * El texto del público nunca se ejecuta: solo se compara.
 */
export function normalizarRespuesta(texto: string): string {
  let limpio = texto.trim().replace(/\s+/g, ' ');
  limpio = limpio.replace(/;+$/, '').trim();
  const comillas = /^(['"`])(.*)\1$/;
  const coincidencia = comillas.exec(limpio);
  if (coincidencia?.[2] !== undefined) limpio = coincidencia[2].trim();
  return limpio;
}

export function esRespuestaValida(
  texto: string,
  validas: readonly string[],
  ignorarMayusculas = false,
): boolean {
  const normal = normalizarRespuesta(texto);
  if (normal === '') return false;
  return validas.some((valida) => {
    const esperada = normalizarRespuesta(valida);
    return ignorarMayusculas
      ? esperada.toLowerCase() === normal.toLowerCase()
      : esperada === normal;
  });
}
