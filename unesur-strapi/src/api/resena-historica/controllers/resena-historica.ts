/**
 * resena-historica controller
 *
 * Los controllers manejan las peticiones HTTP (GET, POST, PUT, DELETE)
 * En Strapi 5, el factory ya trae todas las operaciones CRUD básicas
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::resena-historica.resena-historica"
);
