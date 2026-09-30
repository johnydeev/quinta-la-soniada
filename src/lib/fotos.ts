import type { ImageMetadata } from 'astro';

const archivos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/fotos/**/*.{jpeg,jpg,png,webp}', { eager: true });

/** Foto por ruta relativa a src/assets/fotos, ej. 'casa/01-comedor.jpeg'. */
export function foto(ruta: string): ImageMetadata {
  const archivo = archivos[`/src/assets/fotos/${ruta}`];
  if (!archivo) throw new Error(`No existe la foto "${ruta}" en src/assets/fotos`);
  return archivo.default;
}

/** Fotos de un área ordenadas por nombre de archivo (prefijo NN-). */
export function fotosDeArea(slug: string): { ruta: string; img: ImageMetadata }[] {
  return Object.keys(archivos)
    .filter((r) => r.startsWith(`/src/assets/fotos/${slug}/`))
    .sort()
    .map((ruta) => ({ ruta, img: archivos[ruta].default }));
}

/** Texto alternativo a partir del nombre: '02-pileta-y-glorieta.jpeg' → 'Pileta y glorieta'. */
export function altDesdeRuta(ruta: string): string {
  const base = ruta.split('/').pop()!.replace(/\.\w+$/, '').replace(/^\d+-/, '').replaceAll('-', ' ');
  return base.charAt(0).toUpperCase() + base.slice(1);
}
