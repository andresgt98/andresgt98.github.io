# Andrés Galvis, desarrollador de videojuegos y VR

Portafolio personal en español e inglés: **https://andresgt98.github.io**

Es un sitio estático (HTML, CSS y JavaScript), sin dependencias ni paso de compilación.

## Verlo en tu equipo

Abre `index.html` en el navegador, o levanta un servidor local:

```powershell
npx serve .
```

## Publicar

El sitio se publica con GitHub Pages desde la rama `main` del repositorio [andresgt98/andresgt98.github.io](https://github.com/andresgt98/andresgt98.github.io).

La primera vez:

1. Crea el repositorio en <https://github.com/new> con el nombre `andresgt98.github.io`, visibilidad **Public**, sin README, `.gitignore` ni licencia.
2. Desde esta carpeta, sube los archivos:

```powershell
git push -u origin main
```

3. En el repositorio, entra a **Settings > Pages** y comprueba que la fuente sea *Deploy from a branch*, rama `main`, carpeta `/ (root)`.

Si cambiaste algún archivo de `assets/css/` o `assets/js/`, sube en uno el número `?v=` de las cuatro referencias de `index.html` antes de publicar. Así el navegador no mezcla la página nueva con estilos o código que tenía guardados.

Para publicar cambios posteriores:

```powershell
git add .
```

```powershell
git commit -m "Actualiza el portafolio"
```

```powershell
git push
```

## Editar el contenido

| Qué cambiar | Dónde |
| --- | --- |
| Proyectos y textos en inglés | `assets/js/data.js` |
| Textos en español, contacto y tecnologías | `index.html` |
| Colores de la interfaz y tipografías | variables al inicio de `assets/css/styles.css` |
| Fondo de cada proyecto | `theme` en `assets/js/data.js`: `mode` elige el patrón y `colors` son base, principal y luz |
| Patrones animados (shaders) | `assets/js/background.js`: 0 sombras, 1 reflectores, 2 panal, 3 cómic, 4 carretera, 5 brasas, 6 rejilla VR, 7 células, 8 píxeles, 9 aurora, 10 campo de zombis |
| Portadas | `assets/img/projects/` (808 x 632, WebP) |
| Capturas de un proyecto | `gallery` en `assets/js/data.js` e imágenes en `assets/img/gallery/<id>/` (1280 x 720, WebP) |
| Imagen al compartir el enlace | `assets/img/og.png` (1200 x 630) |
| Reportes del celular (sección Software) | `PHONE_SCREENS` en `assets/js/data.js` e imágenes en `assets/img/pos/` |
| Foto del final de la página | `assets/img/andres.png` (480 x 705, fondo transparente) |

`?lang=en` o `?lang=es` en la dirección fuerza un idioma.

## Créditos

Las imágenes, marcas y videos de cada proyecto pertenecen a sus respectivos dueños.
