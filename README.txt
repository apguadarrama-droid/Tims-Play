TIMS PLAY - PROTOTIPO WEB
=========================

Contenido:
- index.html: estructura y contenido de la página.
- style.css: diseño adaptable a computadora y celular.
- script.js: interacciones, puntos, retos y canjes simulados.

CÓMO ABRIRLO EN TU COMPUTADORA
1. Descarga y descomprime tims_play_web.zip.
2. Abre la carpeta.
3. Haz doble clic en index.html. Se abrirá en tu navegador.

CÓMO PUBLICARLO CON GITHUB PAGES
1. Entra a https://github.com e inicia sesión.
2. Crea un repositorio nuevo llamado tims-play.
3. Déjalo en Public y crea el repositorio.
4. En el repositorio, selecciona Add file > Upload files.
5. Sube index.html, style.css y script.js (puedes subir también README.txt).
6. Presiona Commit changes.
7. En Settings > Pages, busca Build and deployment.
8. En Source elige Deploy from a branch. Selecciona main y /(root), y guarda.
9. Espera a que GitHub Pages publique el sitio. La dirección aparecerá en esa misma sección.

NOTAS:
- Es un prototipo académico, no una app oficial de Tim Hortons.
- Los puntos, retos y recompensas son demostrativos.
- El avance se guarda en el navegador mediante localStorage.
- Para reiniciar la demostración, abre la consola del navegador y ejecuta:
  localStorage.removeItem("timsPlayDemo"); location.reload();
