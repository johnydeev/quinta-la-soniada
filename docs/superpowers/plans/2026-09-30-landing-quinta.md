# Landing Quinta La Soñada Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Landing estática de alquiler de quinta con galería por áreas y consulta por WhatsApp.

**Architecture:** Astro 7 estático, una página. Datos del negocio en `src/data/quinta.ts`. Fotos locales en `src/assets/fotos/<area>/`, optimizadas en build. Lógica de WhatsApp en función pura testeada (`src/lib/whatsapp.ts`), usada por el form y el botón flotante.

**Tech Stack:** Astro 7, Tailwind 4 (`@tailwindcss/vite`), PhotoSwipe 5, `@astrojs/sitemap`, Vitest, `@fontsource-variable` (Fraunces + Inter). npm.

**Reglas del usuario:** nunca `git commit` ni `git add`; trabajar sin ramas. Al terminar: avisar "listo para commitear".

---

## File map

| Archivo | Responsabilidad |
|---|---|
| `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore` | Config |
| `scripts/importar-fotos.py` | Copia única de fotos origen → `src/assets/fotos` + `public/og.jpg` |
| `src/data/quinta.ts` | Datos del negocio |
| `src/lib/whatsapp.ts` (+ `.test.ts`) | Armar mensaje y link `wa.me` |
| `src/styles/global.css` | Tailwind + tema |
| `src/layouts/Base.astro` | `<head>`, SEO, OG, JSON-LD |
| `src/components/*.astro` | Una sección por archivo |
| `src/pages/index.astro` | Composición |

---

### Task 1: Scaffold

**Files:** Create `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`

- [ ] **Step 1:** `npm init -y` y luego instalar:

```bash
npm i astro tailwindcss @tailwindcss/vite @astrojs/sitemap photoswipe @fontsource-variable/fraunces @fontsource-variable/inter
npm i -D vitest
```

- [ ] **Step 2:** En `package.json` dejar `"type": "module"` y scripts:

```json
"scripts": {
  "dev": "astro dev",
  "build": "astro build",
  "preview": "astro preview",
  "test": "vitest run"
}
```

- [ ] **Step 3:** `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://quinta-la-soniada.vercel.app',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
```

- [ ] **Step 4:** `tsconfig.json`

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

- [ ] **Step 5:** `.gitignore`

```
node_modules/
dist/
.astro/
.vercel/
.env
```

### Task 2: Importar fotos

**Files:** Create `scripts/importar-fotos.py`; genera `src/assets/fotos/**`, `public/og.jpg`

- [ ] **Step 1:** Script con mapeo fijo (duplicados exactos ya excluidos). Prefijo `NN-` define orden; el resto del nombre es el alt.

```python
import shutil
from pathlib import Path
from PIL import Image, ImageOps

ORIGEN = Path(r"C:\Users\jony\Desktop\imagenes la soniada")
DESTINO = Path(__file__).resolve().parent.parent / "src" / "assets" / "fotos"
P = "WhatsApp Image 2026-09-29 at "

MAPEO = {
    "pileta": [
        ("portada.jpeg", "pileta-con-escalera"),
        (P + "19.04.12 (2).jpeg", "pileta-y-glorieta"),
        (P + "19.04.14.jpeg", "pileta-al-atardecer"),
        (P + "19.04.07 (2).jpeg", "parque-pileta-y-glorieta"),
        (P + "19.04.08.jpeg", "vista-de-la-pileta"),
        (P + "19.04.11.jpeg", "glorieta-de-paja"),
        (P + "19.04.19.jpeg", "glorieta-y-jardin"),
        (P + "19.04.18 (1).jpeg", "glorieta-y-senderos"),
        (P + "19.04.11 (1).jpeg", "sendero-a-la-glorieta"),
        (P + "19.04.22 (1).jpeg", "glorieta-junto-a-la-pileta"),
    ],
    "quincho": [
        (P + "19.04.23 (1).jpeg", "quincho-con-mesa"),
        (P + "19.04.12.jpeg", "quincho-y-parrilla"),
        (P + "19.04.11 (2).jpeg", "parrilla"),
        (P + "19.04.12 (1).jpeg", "horno-de-barro"),
        (P + "19.04.28 (2).jpeg", "frente-del-quincho"),
        (P + "19.04.09 (1).jpeg", "quincho-y-jardin"),
        (P + "19.04.22 (3).jpeg", "galeria-del-quincho"),
        (P + "19.04.22.jpeg", "galeria-hacia-la-pileta"),
    ],
    "casa": [
        (P + "19.04.17.jpeg", "comedor"),
        (P + "19.04.18.jpeg", "comedor-y-estufa-a-leña"),
        (P + "19.04.16 (2).jpeg", "living"),
        (P + "19.04.16 (1).jpeg", "cocina"),
        (P + "19.04.16.jpeg", "galeria-cerrada"),
        (P + "19.04.27.jpeg", "exterior-de-la-casa"),
        (P + "19.04.28 (1).jpeg", "frente-de-la-casa"),
        (P + "19.04.09.jpeg", "pergola"),
        (P + "19.04.07 (1).jpeg", "patio-iluminado-de-noche"),
    ],
    "parque": [
        (P + "19.04.07 (3).jpeg", "parque-hacia-la-pileta"),
        (P + "19.04.08 (1).jpeg", "parque-con-juegos"),
        (P + "19.04.15 (1).jpeg", "cancha-de-voley"),
        (P + "19.04.15.jpeg", "red-de-voley"),
        (P + "19.04.15 (2).jpeg", "cancha-de-futbol"),
        (P + "19.04.26 (1).jpeg", "farol-y-canteros"),
        (P + "19.04.26 (2).jpeg", "arboleda"),
        (P + "19.04.27 (3).jpeg", "parque-arbolado"),
        (P + "19.04.24 (1).jpeg", "jardin"),
        (P + "19.04.25 (1).jpeg", "jardin-y-glorieta"),
        (P + "19.04.27 (4).jpeg", "rincon-del-parque"),
        (P + "19.04.28.jpeg", "frutales"),
    ],
}

for area, fotos in MAPEO.items():
    carpeta = DESTINO / area
    carpeta.mkdir(parents=True, exist_ok=True)
    for i, (origen, nombre) in enumerate(fotos, 1):
        shutil.copy2(ORIGEN / origen, carpeta / f"{i:02d}-{nombre}.jpeg")

shutil.copy2(ORIGEN / "portada.jpeg", DESTINO / "hero.jpeg")

og = ImageOps.fit(ImageOps.exif_transpose(Image.open(ORIGEN / "portada.jpeg")).convert("RGB"), (1200, 630))
og.save(DESTINO.parent.parent.parent / "public" / "og.jpg", quality=85)
print("ok")
```

- [ ] **Step 2:** `mkdir -p public && python scripts/importar-fotos.py` → Expected: `ok`; 39 archivos en `src/assets/fotos/*/` + `hero.jpeg`.

### Task 3: Lógica WhatsApp (TDD)

**Files:** Create `src/lib/whatsapp.ts`, `src/lib/whatsapp.test.ts`

- [ ] **Step 1: Test**

```ts
import { describe, expect, it } from 'vitest';
import { armarMensaje, formatearFecha, linkWhatsApp } from './whatsapp';

describe('formatearFecha', () => {
  it('pasa yyyy-mm-dd a dd/mm/yyyy', () => {
    expect(formatearFecha('2026-11-15')).toBe('15/11/2026');
  });
});

describe('armarMensaje', () => {
  it('incluye todos los campos completos', () => {
    const msg = armarMensaje('Quinta La Soñada', {
      tipo: 'Evento', fecha: '2026-11-15', personas: '80', nombre: 'Juan', comentario: 'Cumple de 40',
    });
    expect(msg).toBe(
      'Hola! Quiero consultar disponibilidad en Quinta La Soñada.\n' +
      'Tipo: Evento\nFecha: 15/11/2026\nPersonas: 80\nNombre: Juan\nComentario: Cumple de 40',
    );
  });

  it('omite campos opcionales vacíos o con espacios', () => {
    const msg = armarMensaje('Quinta La Soñada', {
      tipo: 'Día de campo', fecha: '2026-12-01', personas: '', nombre: '  ', comentario: '',
    });
    expect(msg).toBe(
      'Hola! Quiero consultar disponibilidad en Quinta La Soñada.\nTipo: Día de campo\nFecha: 01/12/2026',
    );
  });
});

describe('linkWhatsApp', () => {
  it('arma link wa.me con texto codificado', () => {
    expect(linkWhatsApp('5491169000860', 'Hola! ¿Hay lugar?')).toBe(
      'https://wa.me/5491169000860?text=Hola!%20%C2%BFHay%20lugar%3F',
    );
  });
});
```

- [ ] **Step 2:** `npm test` → Expected: FAIL (módulo no existe).

- [ ] **Step 3: Implementación**

```ts
export interface Consulta {
  tipo: string;
  fecha: string;
  personas?: string;
  nombre?: string;
  comentario?: string;
}

export function formatearFecha(iso: string): string {
  const [anio, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${anio}`;
}

export function armarMensaje(nombreQuinta: string, c: Consulta): string {
  const lineas = [
    `Hola! Quiero consultar disponibilidad en ${nombreQuinta}.`,
    `Tipo: ${c.tipo}`,
    `Fecha: ${formatearFecha(c.fecha)}`,
  ];
  const opcionales: [string, string | undefined][] = [
    ['Personas', c.personas],
    ['Nombre', c.nombre],
    ['Comentario', c.comentario],
  ];
  for (const [etiqueta, valor] of opcionales) {
    if (valor?.trim()) lineas.push(`${etiqueta}: ${valor.trim()}`);
  }
  return lineas.join('\n');
}

export function linkWhatsApp(numero: string, texto: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}
```

- [ ] **Step 4:** `npm test` → Expected: 4 passed.

### Task 4: Datos

**Files:** Create `src/data/quinta.ts`

- [ ] **Step 1:**

```ts
export const quinta = {
  nombre: 'Quinta La Soñada',
  eslogan: 'Pileta, glorieta, quincho y un parque enorme para tus eventos, días de campo y escapadas.',
  descripcion:
    'Quinta La Soñada: alquiler para eventos de hasta 150 personas, días de campo y estadías de fin de semana. Consultá disponibilidad por WhatsApp.',
  whatsapp: '5491169000860',
  whatsappVisible: '+54 9 11 6900-0860',
  mensajeGenerico: 'Hola! Quiero consultar por Quinta La Soñada.',
  zona: 'Ranchos, provincia de Buenos Aires',
  mapsUrl: 'https://maps.app.goo.gl/qqSQBgk9tGUWazyE6',
  geo: { lat: -35.504398, lng: -58.304743 },
};

export type TipoId = 'evento' | 'dia' | 'estadia';

export const usos: { id: TipoId; titulo: string; etiqueta: string; descripcion: string; capacidad: string }[] = [
  {
    id: 'evento',
    titulo: 'Eventos',
    etiqueta: 'Evento',
    descripcion: 'Cumpleaños, casamientos, quinces y reuniones de empresa, con quincho, glorieta y parque.',
    capacidad: 'Hasta 150 personas',
  },
  {
    id: 'dia',
    titulo: 'Día de campo',
    etiqueta: 'Día de campo',
    descripcion: 'Pileta, parrilla y parque para disfrutar el día completo. Sin pernocte.',
    capacidad: 'Hasta 30 personas',
  },
  {
    id: 'estadia',
    titulo: 'Fin de semana / estadía',
    etiqueta: 'Estadía',
    descripcion: 'La casa y todo el predio para quedarse: living, comedor, cocina y parque.',
    capacidad: 'Hasta 20 personas',
  },
];

export const areas: { slug: string; titulo: string; descripcion: string }[] = [
  { slug: 'pileta', titulo: 'Pileta y glorieta', descripcion: 'Pileta con solárium y glorieta de paja rodeada de jardín.' },
  { slug: 'quincho', titulo: 'Quincho y parrilla', descripcion: 'Quincho con parrilla, horno de barro y mesa para compartir.' },
  { slug: 'casa', titulo: 'La casa', descripcion: 'Living, comedor con estufa a leña, cocina y galería.' },
  { slug: 'parque', titulo: 'Parque y deportes', descripcion: 'Parque arbolado con cancha de vóley, arco de fútbol y juegos.' },
];

export const instalaciones: string[] = [
  'Pileta con solárium',
  'Glorieta de paja',
  'Quincho con parrilla',
  'Horno de barro',
  'Living y comedor',
  'Estufa a leña',
  'Cocina equipada',
  'Galería',
  'Parque arbolado',
  'Cancha de vóley',
  'Arco de fútbol',
  'Juegos infantiles',
];
```

### Task 5: Estilos y layout

**Files:** Create `src/styles/global.css`, `src/layouts/Base.astro`

- [ ] **Step 1:** `global.css`

```css
@import "tailwindcss";
@import "@fontsource-variable/fraunces";
@import "@fontsource-variable/inter";

@theme {
  --font-sans: "Inter Variable", system-ui, sans-serif;
  --font-display: "Fraunces Variable", Georgia, serif;
  --color-crema: #f7f3ea;
  --color-bosque: #2f4a36;
  --color-bosque-oscuro: #1f3325;
  --color-terracota: #c0643c;
  --color-wa: #25d366;
}

html { scroll-behavior: smooth; }
body { background: var(--color-crema); color: #22261f; }
```

- [ ] **Step 2:** `Base.astro`

```astro
---
import '../styles/global.css';
import { quinta } from '../data/quinta';

const url = new URL(Astro.url.pathname, Astro.site);
const og = new URL('/og.jpg', Astro.site);
const titulo = `${quinta.nombre} | Alquiler de quinta en ${quinta.zona.split(',')[0]}`;
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: quinta.nombre,
  description: quinta.descripcion,
  url: url.href,
  image: og.href,
  telephone: `+${quinta.whatsapp}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Ranchos', addressRegion: 'Buenos Aires', addressCountry: 'AR' },
  geo: { '@type': 'GeoCoordinates', latitude: quinta.geo.lat, longitude: quinta.geo.lng },
  hasMap: quinta.mapsUrl,
};
---
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{titulo}</title>
    <meta name="description" content={quinta.descripcion} />
    <link rel="canonical" href={url.href} />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="sitemap" href="/sitemap-index.xml" />
    <meta name="theme-color" content="#2f4a36" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:title" content={titulo} />
    <meta property="og:description" content={quinta.descripcion} />
    <meta property="og:url" content={url.href} />
    <meta property="og:image" content={og.href} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json" set:html={JSON.stringify(jsonLd)} />
  </head>
  <body class="font-sans antialiased">
    <slot />
  </body>
</html>
```

- [ ] **Step 3:** `public/favicon.svg` (hoja simple, color bosque):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#2f4a36"/><path d="M9 23c0-8 6-14 15-14-1 9-6 15-14 15" fill="#f7f3ea"/></svg>
```

### Task 6: Hero y Usos

**Files:** Create `src/components/Hero.astro`, `src/components/Usos.astro`

- [ ] **Step 1:** `Hero.astro`

```astro
---
import { Picture } from 'astro:assets';
import hero from '../assets/fotos/hero.jpeg';
import { quinta } from '../data/quinta';
---
<header class="relative isolate flex min-h-[92svh] items-end overflow-hidden">
  <Picture
    src={hero}
    formats={['avif', 'webp']}
    widths={[640, 1024, 1600]}
    sizes="100vw"
    alt="Pileta de Quinta La Soñada con la glorieta de paja al fondo"
    loading="eager"
    fetchpriority="high"
    class="absolute inset-0 -z-10 h-full w-full object-cover"
  />
  <div class="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-black/10"></div>
  <div class="mx-auto w-full max-w-6xl px-5 pb-16 text-white sm:pb-24">
    <p class="mb-3 text-sm font-medium tracking-[0.2em] uppercase text-white/80">{quinta.zona}</p>
    <h1 class="font-display text-5xl leading-none font-semibold sm:text-7xl">{quinta.nombre}</h1>
    <p class="mt-5 max-w-xl text-lg text-white/90 sm:text-xl">{quinta.eslogan}</p>
    <div class="mt-8 flex flex-wrap gap-3">
      <a href="#consulta" class="rounded-full bg-terracota px-6 py-3 font-semibold text-white shadow-lg transition hover:brightness-110">Consultar disponibilidad</a>
      <a href="#galeria" class="rounded-full border border-white/60 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">Ver fotos</a>
    </div>
  </div>
</header>
```

- [ ] **Step 2:** `Usos.astro`

```astro
---
import { usos } from '../data/quinta';
---
<section id="usos" class="mx-auto max-w-6xl px-5 py-20">
  <h2 class="font-display text-3xl font-semibold text-bosque-oscuro sm:text-4xl">¿Para qué la querés?</h2>
  <p class="mt-3 max-w-2xl text-neutral-600">Tres formas de disfrutar la quinta. Consultanos por WhatsApp y te respondemos con disponibilidad.</p>
  <div class="mt-10 grid gap-6 md:grid-cols-3">
    {usos.map((uso) => (
      <article class="flex flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-black/5">
        <h3 class="font-display text-2xl font-semibold text-bosque">{uso.titulo}</h3>
        <p class="mt-2 text-sm font-semibold text-terracota">{uso.capacidad}</p>
        <p class="mt-4 flex-1 text-neutral-700">{uso.descripcion}</p>
        <a href="#consulta" data-tipo={uso.id} class="mt-6 inline-flex justify-center rounded-full bg-bosque px-5 py-2.5 font-semibold text-white transition hover:bg-bosque-oscuro">Consultar</a>
      </article>
    ))}
  </div>
</section>
```

### Task 7: Galería

**Files:** Create `src/components/Galeria.astro`

- [ ] **Step 1:**

```astro
---
import type { ImageMetadata } from 'astro';
import { Image, getImage } from 'astro:assets';
import { areas } from '../data/quinta';

const archivos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/fotos/*/*.{jpeg,jpg,png,webp}', { eager: true });

function alt(ruta: string): string {
  const base = ruta.split('/').pop()!.replace(/\.\w+$/, '').replace(/^\d+-/, '').replaceAll('-', ' ');
  return base.charAt(0).toUpperCase() + base.slice(1);
}

const secciones = await Promise.all(
  areas.map(async (area) => {
    const rutas = Object.keys(archivos).filter((r) => r.startsWith(`/src/assets/fotos/${area.slug}/`)).sort();
    const fotos = await Promise.all(
      rutas.map(async (ruta) => {
        const img = archivos[ruta].default;
        const ancho = Math.min(img.width, 1600);
        const alto = Math.round((img.height * ancho) / img.width);
        const grande = await getImage({ src: img, width: ancho, format: 'webp' });
        return { img, alt: alt(ruta), grande: grande.src, ancho, alto };
      }),
    );
    return { ...area, fotos };
  }),
);
---
<section id="galeria" class="bg-white py-20">
  <div class="mx-auto max-w-6xl px-5">
    <h2 class="font-display text-3xl font-semibold text-bosque-oscuro sm:text-4xl">Conocé la quinta</h2>
    <p class="mt-3 max-w-2xl text-neutral-600">Tocá cualquier foto para verla en grande.</p>
    {secciones.map((s) => (
      <div class="mt-14">
        <h3 class="font-display text-2xl font-semibold text-bosque">{s.titulo}</h3>
        <p class="mt-1 text-neutral-600">{s.descripcion}</p>
        <div data-galeria class="mt-6 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
          {s.fotos.map((f, i) => (
            <a
              href={f.grande}
              data-pswp-width={f.ancho}
              data-pswp-height={f.alto}
              class={`group block overflow-hidden rounded-xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
            >
              <Image
                src={f.img}
                alt={f.alt}
                widths={i === 0 ? [480, 800, 1200] : [320, 480, 640]}
                sizes={i === 0 ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 1024px) 280px, 50vw'}
                class="aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>

<script>
  import PhotoSwipeLightbox from 'photoswipe/lightbox';
  import 'photoswipe/style.css';

  document.querySelectorAll<HTMLElement>('[data-galeria]').forEach((galeria) => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: galeria,
      children: 'a',
      pswpModule: () => import('photoswipe'),
    });
    lightbox.init();
  });
</script>
```

### Task 8: Instalaciones, Consulta, Ubicación, footer, flotante

**Files:** Create `src/components/Instalaciones.astro`, `Consulta.astro`, `Ubicacion.astro`, `Footer.astro`, `WhatsAppFlotante.astro`

- [ ] **Step 1:** `Instalaciones.astro`

```astro
---
import { instalaciones } from '../data/quinta';
---
<section id="instalaciones" class="mx-auto max-w-6xl px-5 py-20">
  <h2 class="font-display text-3xl font-semibold text-bosque-oscuro sm:text-4xl">Instalaciones</h2>
  <ul class="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
    {instalaciones.map((item) => (
      <li class="flex items-center gap-3 text-neutral-800">
        <svg class="h-5 w-5 shrink-0 text-terracota" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>
        {item}
      </li>
    ))}
  </ul>
</section>
```

- [ ] **Step 2:** `Consulta.astro`

```astro
---
import { quinta, usos } from '../data/quinta';
const campo = 'mt-1 w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-neutral-900 focus:border-bosque focus:ring-2 focus:ring-bosque/30 focus:outline-none';
---
<section id="consulta" class="bg-bosque py-20 text-white">
  <div class="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
    <div>
      <h2 class="font-display text-3xl font-semibold sm:text-4xl">Consultá disponibilidad</h2>
      <p class="mt-4 text-white/85">Completá estos datos y se abre WhatsApp con tu consulta lista para enviar. Te respondemos con disponibilidad y precio.</p>
      <p class="mt-6 text-white/70">O escribinos directo al <a class="underline" href={`https://wa.me/${quinta.whatsapp}`} target="_blank" rel="noopener">{quinta.whatsappVisible}</a></p>
    </div>
    <form id="form-consulta" data-nombre={quinta.nombre} data-numero={quinta.whatsapp} class="grid gap-4 rounded-2xl bg-crema p-6 text-neutral-800 sm:p-8">
      <label class="text-sm font-semibold">Tipo de alquiler *
        <select name="tipo" required class={campo}>
          <option value="">Elegí una opción</option>
          {usos.map((u) => <option value={u.id} data-etiqueta={u.etiqueta}>{u.titulo} ({u.capacidad.toLowerCase()})</option>)}
        </select>
      </label>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="text-sm font-semibold">Fecha tentativa *
          <input type="date" name="fecha" required class={campo} />
        </label>
        <label class="text-sm font-semibold">Cantidad de personas
          <input type="number" name="personas" min="1" max="150" inputmode="numeric" class={campo} />
        </label>
      </div>
      <label class="text-sm font-semibold">Tu nombre
        <input type="text" name="nombre" autocomplete="given-name" class={campo} />
      </label>
      <label class="text-sm font-semibold">Comentario
        <textarea name="comentario" rows="3" class={campo}></textarea>
      </label>
      <button type="submit" class="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-wa px-6 py-3.5 font-semibold text-neutral-900 transition hover:brightness-95">
        Enviar consulta por WhatsApp
      </button>
    </form>
  </div>
</section>

<script>
  import { armarMensaje, linkWhatsApp } from '../lib/whatsapp';

  const form = document.querySelector<HTMLFormElement>('#form-consulta')!;
  const selectTipo = form.querySelector<HTMLSelectElement>('select[name="tipo"]')!;
  const inputFecha = form.querySelector<HTMLInputElement>('input[name="fecha"]')!;

  const hoy = new Date();
  inputFecha.min = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  document.querySelectorAll<HTMLAnchorElement>('a[data-tipo]').forEach((link) => {
    link.addEventListener('click', () => {
      selectTipo.value = link.dataset.tipo!;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = new FormData(form);
    const etiqueta = selectTipo.selectedOptions[0].dataset.etiqueta!;
    const mensaje = armarMensaje(form.dataset.nombre!, {
      tipo: etiqueta,
      fecha: String(datos.get('fecha')),
      personas: String(datos.get('personas') ?? ''),
      nombre: String(datos.get('nombre') ?? ''),
      comentario: String(datos.get('comentario') ?? ''),
    });
    window.open(linkWhatsApp(form.dataset.numero!, mensaje), '_blank', 'noopener');
  });
</script>
```

- [ ] **Step 3:** `Ubicacion.astro`

```astro
---
import { quinta } from '../data/quinta';
---
<section id="ubicacion" class="mx-auto max-w-6xl px-5 py-20 text-center">
  <h2 class="font-display text-3xl font-semibold text-bosque-oscuro sm:text-4xl">Ubicación</h2>
  <p class="mt-3 text-lg text-neutral-700">{quinta.zona}</p>
  <a href={quinta.mapsUrl} target="_blank" rel="noopener" class="mt-8 inline-flex rounded-full bg-bosque px-6 py-3 font-semibold text-white transition hover:bg-bosque-oscuro">Cómo llegar (Google Maps)</a>
</section>
```

- [ ] **Step 4:** `Footer.astro`

```astro
---
import { quinta } from '../data/quinta';
---
<footer class="bg-bosque-oscuro px-5 py-10 text-center text-sm text-white/70">
  <p class="font-display text-lg text-white">{quinta.nombre}</p>
  <p class="mt-2">{quinta.zona} · WhatsApp <a class="underline" href={`https://wa.me/${quinta.whatsapp}`} target="_blank" rel="noopener">{quinta.whatsappVisible}</a></p>
</footer>
```

- [ ] **Step 5:** `WhatsAppFlotante.astro`

```astro
---
import { quinta } from '../data/quinta';
import { linkWhatsApp } from '../lib/whatsapp';
---
<a
  href={linkWhatsApp(quinta.whatsapp, quinta.mensajeGenerico)}
  target="_blank"
  rel="noopener"
  aria-label="Escribinos por WhatsApp"
  class="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-wa shadow-xl transition hover:scale-105 sm:right-6 sm:bottom-6"
>
  <svg viewBox="0 0 32 32" class="h-7 w-7 fill-white" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.2-.5-.2-.7.1l-1 1.2c-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6 0-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.6 5.8 5 2.8 1.2 3.4.9 4 .9.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.3Z"/></svg>
</a>
```

### Task 9: Página

**Files:** Create `src/pages/index.astro`

- [ ] **Step 1:**

```astro
---
import Base from '../layouts/Base.astro';
import Hero from '../components/Hero.astro';
import Usos from '../components/Usos.astro';
import Galeria from '../components/Galeria.astro';
import Instalaciones from '../components/Instalaciones.astro';
import Consulta from '../components/Consulta.astro';
import Ubicacion from '../components/Ubicacion.astro';
import Footer from '../components/Footer.astro';
import WhatsAppFlotante from '../components/WhatsAppFlotante.astro';
---
<Base>
  <Hero />
  <main>
    <Usos />
    <Galeria />
    <Instalaciones />
    <Consulta />
    <Ubicacion />
  </main>
  <Footer />
  <WhatsAppFlotante />
</Base>
```

### Task 10: Verificación

- [ ] **Step 1:** `npm test` → 4 passed.
- [ ] **Step 2:** `npx astro check` → 0 errors. (Si pide `@astrojs/check`, instalarlo como dev.)
- [ ] **Step 3:** `npm run build` → sin errores; `dist/` con imágenes `.avif`/`.webp`.
- [ ] **Step 4:** `npm run preview` y en navegador (desktop + mobile 375px): hero carga; botón "Consultar" de Eventos preselecciona tipo; submit abre `wa.me` con mensaje correcto; lightbox abre y navega; sin scroll horizontal.
- [ ] **Step 5:** Avisar "listo para commitear".
