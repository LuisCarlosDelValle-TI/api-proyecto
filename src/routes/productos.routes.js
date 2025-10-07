const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productos.controller');

// GET /api/productos - Obtener todos
router.get('/', productosController.obtenerTodos);

// GET /api/productos/buscar?q=termino - Buscar productos
router.get('/buscar', productosController.buscar);

// GET /api/productos/categoria/:categoria_id - Por categoría
router.get('/categoria/:categoria_id', productosController.obtenerPorCategoria);

// GET /api/productos/:id - Obtener uno por ID
router.get('/:id', productosController.obtenerPorId);

// POST /api/productos - Crear nuevo
router.post('/', productosController.crear);

// PUT /api/productos/:id - Actualizar
router.put('/:id', productosController.actualizar);

// DELETE /api/productos/:id - Eliminar
router.delete('/:id', productosController.eliminar);

module.exports = router;