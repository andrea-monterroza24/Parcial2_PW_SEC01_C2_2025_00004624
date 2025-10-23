const express = require("express");
const router = express.Router();
const { listarCuentas, obtenerCuentaPorId, buscarCuenta, obtenerBalanceTotal } = require("../controladores/cuentas-controladores.js");

// GET /cuentas
router.get("/cuentas", listarCuentas);
/*
Ejemplo de Busqueda 
http://localhost:3130/cuentas
*/

// GET /cuenta/:id
router.get("/cuenta/:id", obtenerCuentaPorId);
/* 
Ejemplo de busqueda
http://localhost:3130/cuenta/68f863f0196d296c9e219f27
*/

// GET /cuentas?queryParam=valor
router.get("/cuentas/buscar/query", buscarCuenta);
/*
Ejemplo de busqueda 
http://localhost:3130/cuentas/buscar/query?queryParam=female 
solo cambie el valor "female" por otro para ver los demas casos 
*/

// GET /cuentasBalance
router.get("/cuentasBalance", obtenerBalanceTotal);
/* 
Ejemplo de busqueda 
http://localhost:3130/cuentasBalance

*/

module.exports = router;
