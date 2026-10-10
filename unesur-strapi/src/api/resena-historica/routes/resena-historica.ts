/**
 * resena-historica router
 *
 * Define las rutas HTTP disponibles para este content type.
 * El factory genera automáticamente las rutas CRUD estándar:
 * - GET    /api/resena-historicas        (listar todos)
 * - GET    /api/resena-historicas/:id    (obtener uno)
 * - POST   /api/resena-historicas        (crear)
 * - PUT    /api/resena-historicas/:id    (actualizar)
 * - DELETE /api/resena-historicas/:id    (eliminar)
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreRouter(
  "api::resena-historica.resena-historica"
);
