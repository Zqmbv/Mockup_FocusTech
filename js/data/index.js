// Base de datos de productos con campo 'stock' asignado de forma realista y variada (0 = agotado, de 1 a 3 = stock crítico, > 3 = disponible)
// El orden de concatenación es el orden por defecto del catálogo (orden "popular").

import { camaras } from './camaras.js';
import { lentes } from './lentes.js';
import { flashes } from './flashes.js';
import { drones } from './drones.js';
import { accesorios } from './accesorios.js';

export const productsDatabase = [
    ...camaras,
    ...lentes,
    ...flashes,
    ...drones,
    ...accesorios
];
