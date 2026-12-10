# Contenido de la sección Universidad

Valores iniciales de los dos tipos de contenido dinámicos del landing de Universidad, extraídos de
`Universidad.docx`. Las secciones de texto fijo (hero, datos generales, misión/visión, objetivos,
símbolos, importancia regional) viven en el frontend y no necesitan nada de este directorio.

## `sedes.json` — colección **Sedes** (6 registros)

En el admin: **Content Manager → Sedes → Create new entry**, un registro por elemento del arreglo,
respetando `orden` (1 a 6). Después **Publish** cada uno.

| orden | nombre | tipo | ubicacion |
| --- | --- | --- | --- |
| 1 | Santa Bárbara del Zulia | Sede principal | Santa Bárbara del Zulia, municipio Colón, estado Zulia |
| 2 | Santa Cruz de Mora | Núcleo | — |
| 3 | Marco Tulio Carrillo | Núcleo | — |
| 4 | Jesús María Semprúm | Sede | — |
| 5 | Miguel Ángel Prado | Sede | — |
| 6 | Francisco Javier Pulgar | Sede | — |

`ubicacion` SOLO existe para la sede principal: el documento fuente no indica municipio para los
núcleos ni para las otras sedes. No completar por inferencia; si la universidad lo precisa, se
agrega desde el admin.

## `contacto.json` — single type **Contacto Institucional** (1 registro)

Campos:

- `direccionPrincipal`: Vía Aeropuerto, Hacienda La Glorieta, Santa Bárbara del Zulia, Municipio Colón, Estado Zulia.
- `direccionRectorado`: Avenida 8, antes de Santo Domingo, edificio Rectorado, Santa Bárbara del Zulia, municipio Colón, estado Zulia.
- `telefonos`: dos líneas, exactamente
  ```
  +58 (275) 555 1036
  +58 (275) 555 1087
  ```
- `instagram`: `@unesuroficial`
- `facebook`: `Unesur`
- `youtube`: `UnesurTv`
- `email`: **vacío**. El documento fuente no trae correo institucional.

Las redes se guardan como handle, no como URL: el frontend las muestra como texto y solo las
convierte en enlace cuando el valor empieza con `http://` o `https://`. No se deducen URLs desde
el handle.

## Por qué no hay script de seed

Un bootstrap que reinserta registros al arrancar podría resucitar contenido que la institución
borre deliberadamente, y un error ahí impide que Strapi levante. La carga inicial es un acto
editorial: se hace una vez desde el admin.

## Estado mientras no esté cargado

El landing no se rompe: muestra una tarjeta de "Sedes no publicadas" y otra de "Contacto no
disponible" en esos dos bloques, y el resto de la página funciona con normalidad.
