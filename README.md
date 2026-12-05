# Química General II — CUCEI

Simuladores y juegos interactivos de Química General II (CUCEI), en archivos HTML autocontenidos.

## Cómo usarlo

Abre **`index.html`** en el navegador: es la página única con el menú de todos los módulos. Cada actividad se abre ahí mismo, y tu avance se guarda en el navegador.

También puedes abrir cualquier actividad directamente desde su carpeta, o compartirla con su enlace directo (`index.html?actividad=<id>`, por ejemplo `?actividad=ph`).

El hub incluye: puntos, racha de días e insignias por módulo, "continuar donde ibas", nombre y código del estudiante (una sola vez), modo oscuro, panel del profesor (código de grupo y exportar avance a CSV) y un examen por módulo. Los 3 escapes de redox son los niveles 1-2-3 de una misma historia (algebraico → estado de oxidación → ion-electrón).

## Estructura

```
index.html                  ← página única (hub)
01-atomos-e-iones/
  simulador-atomico.html
  laboratorio-iones-formulas.html
02-formulacion-oxidacion/
  ahorcado-quimico.html
03-redox/
  simulador-redox-estado-oxidacion.html
  canon-electrones.html
  escape-asylum-algebraico.html
  escape-asylum-estado-oxidacion.html
  escape-samael-ion-electron.html
04-disoluciones/
  simulador-disoluciones.html
  propiedades-coligativas.html
  escape-laboratorio-maldito.html
05-acidos-bases/
  simulador-ph.html
06-equilibrio/
  simulador-equilibrio.html
assets/vendor/              ← librerías locales (Tailwind, Font Awesome, fuentes, React, Babel, MathJax)
```

## Ruta de aprendizaje

1. **Átomos e iones** — Simulador atómico, laboratorio de iones y fórmulas.
2. **Formulación y oxidación** — Ahorcado químico.
3. **Redox** — Simulador por estado de oxidación (21 reacciones), Cañón de Electrones y 3 escape rooms (método algebraico, estado de oxidación e ion-electrón).
4. **Disoluciones y coligativas** — Simulador de disoluciones, propiedades coligativas y escape room de concentraciones.
5. **Ácidos y bases** — Simulador de pH (ácidos y bases fuertes y débiles, con ejercicios).
6. **Equilibrio químico** — Simulador de equilibrio (Q vs K, tabla ICE, Le Châtelier, con ejercicios).

No requiere servidor ni instalación. **Funciona sin internet**: todas las librerías (Tailwind, Font Awesome, Google Fonts, React, Babel, canvas-confetti y MathJax con sus fuentes) están vendorizadas en `assets/vendor/` y las 11 actividades apuntan a esas copias locales, así que basta con abrir los archivos o servir la carpeta en local.
