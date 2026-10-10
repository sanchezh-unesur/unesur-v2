/**
 * resena-historica service
 *
 * Los servicios contienen la lógica de negocio.
 * Útil para validaciones custom, transformaciones, o lógica compleja.
 * Por ahora usamos el factory que trae las operaciones básicas.
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreService(
  "api::resena-historica.resena-historica"
);
