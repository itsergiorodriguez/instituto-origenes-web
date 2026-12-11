# Instituto Orígenes — Página web

Página del preuniversitario de ciencias **Instituto Orígenes**, hecha con **React + Vite**.

## Cómo correrla en tu compu

1. Abrí esta carpeta en VS Code (`Archivo → Abrir carpeta…`).
2. Abrí la terminal de VS Code (`Ver → Terminal`).
3. La primera vez, instalá las dependencias:
   ```
   npm install
   ```
4. Levantá la página en modo desarrollo:
   ```
   npm run dev
   ```
5. Abrí el link que aparece (por ejemplo `http://localhost:5173`). Cada vez que guardes un cambio, la página se actualiza sola.

## Cómo está organizada

```
origenes-web/
├── index.html              ← título, descripción para Google, ícono
├── public/                 ← archivos que se copian tal cual (favicon)
└── src/
    ├── main.jsx            ← punto de arranque de React (no hace falta tocarlo)
    ├── App.jsx             ← arma la página: el orden de las secciones
    ├── index.css           ← colores, tipografías y estilos generales
    ├── data/
    │   └── site.js         ← ★ TODOS los textos, links y cursos
    ├── hooks/
    │   └── useReveal.js    ← animación de aparición al hacer scroll
    ├── assets/
    │   └── logo-origenes.webp
    └── components/         ← una sección = un componente (.jsx + .css)
        ├── Navbar          ← barra superior
        ├── Hero            ← primera pantalla con el átomo
        ├── Diferencia      ← "No somos el típico curso"
        ├── Motivos         ← "La secundaria y la universidad no son lo mismo"
        ├── ParaQuien       ← los 3 perfiles de alumno
        ├── Curso           ← materias + ficha del curso
        ├── Metodo          ← las 4 etapas + cómo es una clase
        ├── Experiencias    ← videos de alumnos (links a Instagram)
        ├── Campus          ← adelanto del campus / membresía
        ├── Preguntas       ← preguntas frecuentes
        └── Contacto        ← contacto, pie de página y botón de WhatsApp
```

## Cambios más comunes

| Quiero cambiar…                     | Archivo                     |
|-------------------------------------|-----------------------------|
| Un texto, una pregunta, un curso    | `src/data/site.js`          |
| El link de WhatsApp o Instagram     | `src/data/site.js` → `contacto` |
| Un color de toda la página          | `src/index.css` → `:root`   |
| El orden de las secciones           | `src/App.jsx`               |
| El diseño de una sección            | `src/components/Seccion.css` |

## Comandos

| Comando                 | Qué hace |
|-------------------------|----------|
| `npm run dev`           | Página en tu compu, se recarga sola |
| `npm run build`         | Genera la carpeta `dist/` lista para subir al hosting |
| `npm run build:preview` | Genera un único HTML (`dist-preview/`) para compartir una vista previa |

## Próximos pasos

- [ ] Logo original en alta calidad (pedido a Julián)
- [ ] Fotos de las clases y videos de testimonios
- [ ] Dirección y mapa (cuando termine la mudanza)
- [ ] Subir el proyecto a GitHub
- [ ] Publicar en Netlify o Vercel + conectar el dominio propio
- [ ] Más adelante: backend (Node + Express + PostgreSQL) para el campus y la membresía
