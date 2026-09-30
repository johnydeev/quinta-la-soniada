# Landing Quinta La Soñada — Diseño

Fecha: 2026-09-30

## Objetivo

Landing page rápida para alquilar la quinta. Muestra instalaciones con fotos por área y lleva al cliente a consultar por WhatsApp. Sin precios, sin reservas online, sin backend.

## Datos reales

- Nombre: Quinta La Soñada
- WhatsApp: +54 9 11 6900-0860 → `5491169000860`
- Maps: https://maps.app.goo.gl/qqSQBgk9tGUWazyE6
- Capacidad: Eventos hasta 150 personas · Día de campo (sin pernocte) hasta 30 · Estadía hasta 20
- Servicios: no hay servicios definidos. La sección se llama **Instalaciones** y lista lo que se ve en las fotos: pileta, glorieta de paja, quincho con parrilla, horno de barro, casa con living, cocina y comedor, estufa a leña, galería, parque arbolado, cancha de vóley, arco de fútbol, juegos infantiles.
- Redes: ninguna (footer sin redes).
- Fotos origen: `C:\Users\jony\Desktop\imagenes la soniada` (44 archivos, 5 duplicados exactos descartados → 39). Portada: `portada.jpeg`.
- Áreas de galería: `pileta` (Pileta y glorieta), `quincho` (Quincho y parrilla), `casa` (La casa), `parque` (Parque y deportes). Las fotos se copian renombradas `NN-descripcion.jpeg`.
- No hay fotos de habitaciones: la tarjeta Estadía no promete detalle de dormitorios.

## Stack

- Astro 5 (output estático) + Tailwind CSS 4 + TypeScript
- Sin UI framework (sin React)
- Lightbox: PhotoSwipe
- Hosting: Vercel (static)
- Imágenes: locales en el repo, optimizadas en build con `astro:assets`

Descartado: Next.js (runtime React y cuota de optimización de imágenes de Vercel innecesarios), HTML + Vite a mano (optimización de imágenes manual), imágenes en la nube (las fotos cambian rara vez y las cambia el desarrollador).

## Estructura

```
src/
  data/quinta.ts          datos del negocio (única fuente)
  assets/fotos/<area>/    fotos originales por área
  components/
    Hero.astro
    Usos.astro
    Galeria.astro
    Servicios.astro
    Consulta.astro
    Ubicacion.astro
    WhatsAppFlotante.astro
  layouts/Base.astro      head, meta, OG, JSON-LD
  pages/index.astro
public/                   favicon, og-image
```

### `src/data/quinta.ts`

Contiene: nombre, eslogan, número de WhatsApp (formato internacional sin `+`), zona (texto), link de Google Maps, usos (id, título, descripción, capacidad), servicios (ícono + texto), áreas de galería (slug de carpeta, título, descripción corta, orden).

### Fotos

- Una carpeta por área dentro de `src/assets/fotos/` (ej. `pileta/`, `quincho/`, `salon/`, `habitaciones/`, `parque/`).
- `Galeria.astro` carga cada carpeta con `import.meta.glob` (eager). Agregar/quitar foto = agregar/quitar archivo.
- Orden dentro del área: alfabético por nombre de archivo (prefijo `01-`, `02-` para controlar).
- Foto del hero: `src/assets/fotos/hero.jpg`.
- Salida: AVIF/WebP con `srcset`, `loading="lazy"` en todo salvo hero (`eager` + `fetchpriority="high"`).

## Secciones (orden)

1. **Hero**: foto de fondo, nombre, eslogan, CTA "Consultar disponibilidad" (scroll a Consulta).
2. **Usos**: 3 tarjetas — Eventos, Día de campo, Fin de semana / estadía. Cada una con capacidad y botón "Consultar" que hace scroll a Consulta y preselecciona el tipo.
3. **Galería**: una sub-sección por área; grilla responsive; click abre PhotoSwipe (swipe en mobile) con las fotos de esa área.
4. **Instalaciones**: grilla de íconos con la lista de "Datos reales".
5. **Consulta**: mini form → WhatsApp.
6. **Ubicación**: zona en texto + botón "Cómo llegar" (link a Google Maps, nueva pestaña). Sin mapa embebido.
7. **Footer**: nombre, WhatsApp, redes si hay.
8. **Botón flotante de WhatsApp**: siempre visible, mensaje genérico.

## Lógica de negocio (cliente)

Form de consulta:

| Campo | Tipo | Obligatorio |
|---|---|---|
| Tipo | select: Evento / Día de campo / Estadía | sí |
| Fecha tentativa | date (mín. hoy) | sí |
| Cantidad de personas | number (mín. 1) | no |
| Nombre | text | no |
| Comentario | textarea | no |

Al enviar:
1. Validación nativa HTML (`required`, `min`).
2. Armar mensaje, omitiendo líneas de campos vacíos:
   ```
   Hola! Quiero consultar disponibilidad en <Nombre quinta>.
   Tipo: Evento
   Fecha: 15/11/2026
   Personas: 80
   Nombre: Juan
   Comentario: ...
   ```
3. Abrir `https://wa.me/<numero>?text=<encodeURIComponent(mensaje)>` en nueva pestaña.

Preselección: los botones de Usos son links a `#consulta` con `data-tipo="<id>"`; un listener de click setea el select antes del scroll. Sin JS, el link igual lleva al form.

Botón flotante: `wa.me/<numero>?text=Hola! Quiero consultar por la quinta.`

No hay estado asíncrono ni llamadas a API: no aplica spinner.

## SEO / compartir

- `<title>`, meta description, `lang="es"`.
- Open Graph + Twitter card con imagen (preview al compartir por WhatsApp).
- JSON-LD `LodgingBusiness` (nombre, zona, teléfono, imagen).
- `@astrojs/sitemap`.

## Performance

- JS total < 20KB (PhotoSwipe + script del form).
- Fuentes self-hosted (`@fontsource`), `font-display: swap`.
- Objetivo Lighthouse mobile ≥ 95 en Performance.

## Fuera de alcance

Panel admin, calendario de disponibilidad, precios, backend, formularios con email, analytics (sumable después con Vercel Analytics).

## Verificación

- `npm run build` sin errores.
- Lighthouse mobile sobre `npm run preview`.
- Prueba manual: link de WhatsApp desde el form en mobile y desktop, mensaje correcto con y sin campos opcionales, preselección de tipo desde Usos, lightbox con swipe.
