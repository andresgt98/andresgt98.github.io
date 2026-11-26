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
| Colores y tipografías | variables al inicio de `assets/css/styles.css` |
| Portadas | `assets/img/projects/` (808 x 632, WebP) |
| Imagen al compartir el enlace | `assets/img/og.png` (1200 x 630) |

`?lang=en` o `?lang=es` en la dirección fuerza un idioma.

## Créditos

Las imágenes, marcas y videos de cada proyecto pertenecen a sus respectivos dueños.
