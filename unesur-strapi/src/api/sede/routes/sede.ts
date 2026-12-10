/**
 * sede router
 *
 * Rutas generadas:
 * - GET    /api/sedes
 * - GET    /api/sedes/:id
 * - POST   /api/sedes
 * - PUT    /api/sedes/:id
 * - DELETE /api/sedes/:id
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreRouter("api::sede.sede");
