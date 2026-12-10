# Contenido de Reseña Histórica

Pack de las cuatro entradas cronológicas de la colección `resena-historica`, extraídas de
`Universidad.docx` sin reescribir el texto.

## Cómo cargarlas

Para cada archivo `NN-*.md`, en el admin de Strapi (**Content Manager → Reseña Histórica → Create new entry**):

1. `titulo` ← valor de `titulo` del frontmatter.
2. `orden` ← valor de `orden` del frontmatter.
3. `contenido` ← todo el markdown que está **debajo** del segundo `---` (sin el frontmatter).
4. `imagenPrincipal` ← opcional; solo si hay una imagen que ilustre ese capítulo.
5. `slug` ← se genera solo desde el título; dejarlo así.
6. **Publish**.

## Por qué no hay script de seed

Un bootstrap que inserta estas entradas podría resucitar contenido que la institución borre
deliberadamente en el futuro. El contenido histórico es un acto editorial de la universidad:
se carga una vez desde el admin y desde ahí manda el CMS.

## Orden publicado

| Orden | Archivo | Título |
| --- | --- | --- |
| 1 | `01-antecedentes-unisur.md` | Antecedentes: Universidad Sur del Lago (UNISUR) |
| 2 | `02-creacion-universidad-nacional-experimental.md` | Creación de la Universidad Nacional Experimental |
| 3 | `03-reorganizacion-institucional.md` | Reorganización institucional |
| 4 | `04-consolidacion-y-crecimiento.md` | Consolidación y crecimiento |

La página `/universidad/resena-historica` los muestra como `Capítulo 01`–`04` en ese orden.
