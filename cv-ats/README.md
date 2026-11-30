# CV de una columna (ATS)

Versión del CV pensada para enviar a empresas: una sola columna, sin tablas,
iconos ni imágenes, títulos de sección estándar y enlaces visibles, para que los
sistemas de selección (ATS) lo lean bien. No se publica en la web; los PDF de
dos columnas que descarga el portfolio están en `public/cv/`.

- `es.html` y `en.html`: el contenido de cada idioma.
- `cv.css`: el diseño compartido (A4, Calibri, sin espaciado entre letras en
  los títulos, para que no se extraigan como «E D U C A T I O N»).
- `CV_Ignacio_Molina_Gutierrez_ATS_ES.pdf` / `_EN.pdf`: los PDF generados.

## Regenerar los PDF

Con Microsoft Edge (viene con Windows), desde esta carpeta, en Git Bash:

```sh
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
for l in es en; do
  L=$(echo $l | tr a-z A-Z)
  "$EDGE" --headless --disable-gpu --no-pdf-header-footer --generate-pdf-document-outline \
    --print-to-pdf="$(cygpath -w "$PWD/CV_Ignacio_Molina_Gutierrez_ATS_$L.pdf")" \
    "file:///$(cygpath -m "$PWD/$l.html")"
done
```

Para comprobar cómo lo leería un ATS, extrae el texto en bruto y revisa el
orden y los títulos: `pdftotext CV_Ignacio_Molina_Gutierrez_ATS_ES.pdf -`.
