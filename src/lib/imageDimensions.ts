// Dimensiones intrínseas (px) de las imágenes de public/ que se pintan en
// tarjetas y artículos. Los <img> las usan como width/height para que el
// navegador reserve la proporción antes de descargar el archivo (anti-CLS);
// el tamaño final lo sigue mandando el CSS (width/height: auto).
// Medidas reales de los ficheros (parser de cabeceras PNG/JPEG/WebP/SVG).
const DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/banner.png': { width: 1600, height: 533 },
  '/images/bitacora-og.png': { width: 1200, height: 630 },
};

export function imageDimensions(
  src?: string
): { width: number; height: number } | undefined {
  return src ? DIMENSIONS[src] : undefined;
}
