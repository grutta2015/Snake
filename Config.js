// esto era STANDARTS.js
/* La regla es que BOARD sea múltiplo de TILE, para que CELLS dé un número entero.
BOARD = 450 con TILE = 15 o 30 (30 × 30 o 15 × 15 casillas).
BOARD = 600 con TILE = 20 o 30.
BOARD = 500 con TILE = 20 o 25. */

const BOARD = 400;
const TILE = 20;
const CELLS = BOARD / TILE;


// esta mierda es porque no puede leer css esta globales
document.documentElement.style.setProperty("--board", BOARD + "px");
document.documentElement.style.setProperty("--tile", TILE + "px");


