# Blume Sports Center · Nak Muay

Web informativa migrada de la última demostración (versión del 27 de diciembre de 2026) a **Angular 22.3.2**. Es una aplicación de una sola página, con navegación interna por anclas. No depende de ChatGPT Sites ni de servicios externos para funcionar.

## 1. Arrancar en Windows / VS Code

Requisitos: Node.js **22.22.3 o superior dentro de la versión 22**, o Node.js 24.15.0+ (rama 24), o 26.x; npm. La versión 22.23.4 que ya tenías es compatible. No hace falta instalar Angular CLI globalmente ni modificar el PATH si Node y npm ya están disponibles.

1. Descomprime el ZIP.
2. En Visual Studio Code, selecciona **Archivo > Abrir carpeta** y abre `blume-sports-angular` (la carpeta que contiene `package.json`).
3. Abre Terminal > Nueva terminal.
4. Ejecuta:

```powershell
node -v
npm.cmd -v
npm.cmd ci
npm.cmd start
```

En CMD, Linux o macOS se puede usar `npm ci` y `npm start`. `npm ci` instala las versiones exactas del archivo package-lock.json y genera node_modules; no se incluye esa carpeta en el ZIP. Si el puerto 4200 está ocupado, utiliza `npm.cmd start -- --port 4201`.

Abre **http://localhost:4200/**. El servidor recompila automáticamente al guardar cambios. Para detenerlo, pulsa Ctrl+C.

### Compilar para producción

```powershell
npm.cmd run build
```

Los archivos estáticos finales aparecen en `dist/blume-sports-center/browser/`. No se necesita un servidor Node en producción para esta versión frontend: basta alojamiento estático en la raíz de un dominio.

## 2. Arquitectura del proyecto

```text
blume-sports-angular/
├── angular.json
├── package.json
├── package-lock.json
├── public/
│   └── assets/                 Fotos, logotipos y fuentes locales
└── src/
    ├── index.html              Metadatos de la web
    ├── main.ts                 Arranque de Angular
    ├── styles/
    │   ├── base.css            Base, estructura y reglas comunes
    │   ├── theme.css           Diseño general, colores y responsive
    │   └── sections/           Estilos específicos de Nak Muay, horarios, equipo, sedes y contacto
    └── app/
        ├── app.ts / app.html   Composición de la página
        ├── layout/
        │   ├── header/         Navegación, menú móvil, sección activa
        │   └── footer/         Pie de página
        ├── features/
        │   ├── hero/           Portada
        │   ├── quick-links/    Accesos a fitness y artes marciales
        │   ├── fitness/        Actividades y filtros
        │   ├── combat-intro/   Presentación de Nak Muay
        │   ├── disciplines/    Disciplinas marciales
        │   ├── schedule/       Horarios y filtros por sede/día/actividad
        │   │   └── session-card/
        │   ├── team/           Entrenadores por sede
        │   │   ├── coach-card/
        │   │   └── coach-group/
        │   ├── locations/      Sedes y enlaces a mapas
        │   ├── faq/            Preguntas frecuentes
        │   └── contact/        Formulario reactivo de consulta
        ├── shared/
        │   ├── activity-card/  Tarjeta para fitness y artes marciales
        │   └── activity-dialog/ Modal reutilizable de actividad/clase
        └── core/
            ├── data/           Contenido temporal separado de la UI
            ├── models/         Interfaces y tipos TypeScript
            └── services/       Comunicación entre secciones
```

Los componentes son standalone, con plantillas HTML separadas, entradas tipadas, signals para el estado y @for/@if para vistas dinámicas. Se mantienen los elementos semánticos originales (section, article, button, dialog...) mediante selectores de atributo, así no se añade HTML envolvente que pueda alterar el diseño. Angular Reactive Forms gestiona el formulario; se ha eliminado el JavaScript monolítico de la demostración.

Las hojas CSS son globales deliberadamente: preservan el orden y la especificidad de las reglas de la web original, incluidas las media queries y las clases compartidas. Se conserva la cascada original y se separan las últimas reglas específicas en `styles/sections/`: Nak Muay, horarios, equipo, sedes y contacto, en el mismo orden que en la demo. Todos los archivos están formateados y se pueden localizar por selector. Las imágenes y tipografías son las originales, no deben descargarse de terceros.

## 3. ¿Dónde cambio cada dato?

| Quiero cambiar... | Archivo |
|---|---|
| Horarios, días, monitores y niveles de clases | `src/app/core/data/schedule.data.ts` |
| Fichas y nombres de entrenadores | `src/app/core/data/coaches.data.ts` |
| Actividades, información, disciplinas y atributos | `src/app/core/data/activities.data.ts` |
| Nombres, direcciones y enlaces de sedes | `src/app/core/data/sites.data.ts` |
| Preguntas y respuestas | `src/app/core/data/faqs.data.ts` |
| Textos de portada | `src/app/features/hero/hero.html` |
| Menú | `src/app/layout/header/header.html` |
| Horario de apertura de la sala fitness | `src/app/features/schedule/schedule.html` |
| Selector de contacto y formulario | `src/app/features/contact/` |
| Diseño y colores | `src/styles/base.css`, `src/styles/theme.css` y `src/styles/sections/` |
| Imágenes y logotipos | `public/assets/` |

Los datos de entrenadores, clases y tarifas siguen siendo los provisionales de la demostración. Las fotografías ilustrativas se sustituirán por las reales. No se conectan formularios a servicios de correo ni se guardan datos; el botón prepara una consulta y permite copiarla, igual que en la demo.

## 4. Próxima fase: backend

Se puede añadir un servicio de API usando HttpClient cuando estén disponibles los endpoints de Spring Boot, conservando los modelos de TypeScript y las plantillas. El servicio `GymUiService` solamente coordina la interacción entre secciones (modal, horarios y contacto); no es un servicio de datos. Se ha evitado introducir rutas, SSR o una base de datos que no exige esta primera fase. Las anclas mantienen intacta la navegación original.

Las direcciones y los nombres utilizados por los selectores están centralizados; cuando se concrete la oferta comercial revisa también los textos informativos de las secciones y los datos de las sedes antes de publicar.
