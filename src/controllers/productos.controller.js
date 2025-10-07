const Producto = require('../models/productos.model');

const productosController = {
    obtenerTodos: async (req, res) => {
        try {
            const productos = await Producto.obtenerTodos();
            res.json({
                exito: true,
                cantidad: productos.length,
                datos: productos
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al obtener productos',
                error: error.message
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const producto = await Producto.obtenerPorId(req.params.id);

            if (!producto) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Producto no encontrado'
                });
            }

            res.json({
                exito: true,
                datos: producto
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al obtener el producto',
                error: error.message
            });
        }
    },

    crear: async (req, res) => {
        try {
            const { nombre, precio } = req.body;

            if (!nombre || !precio) {
                return res.status(400).json({
                    exito: false,
                    mensaje: 'Nombre y precio son obligatorios'
                });
            }

            const nuevoProducto = await Producto.crear(req.body);

            res.status(201).json({
                exito: true,
                mensaje: 'Producto creado exitosamente',
                datos: nuevoProducto
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al crear producto',
                error: error.message
            });
        }
    },

    actualizar: async (req, res) => {
        try {
            const productoActualizado = await Producto.actualizar(req.params.id, req.body);

            if (!productoActualizado) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Producto no encontrado'
                });
            }

            res.json({
                exito: true,
                mensaje: 'Producto actualizado exitosamente',
                datos: productoActualizado
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al actualizar producto',
                error: error.message
            });
        }
    },

    eliminar: async (req, res) => {
        try {
            const productoEliminado = await Producto.eliminar(req.params.id);

            if (!productoEliminado) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Producto no encontrado'
                });
            }

            res.json({
                exito: true,
                mensaje: 'Producto eliminado exitosamente',
                datos: productoEliminado
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al eliminar producto',
                error: error.message
            });
        }
    },

    buscar: async (req, res) => {
        try {
            const { q } = req.query;

            if (!q) {
                return res.status(400).json({
                    exito: false,
                    mensaje: 'Parámetro de búsqueda "q" es requerido'
                });
            }

            const productos = await Producto.buscar(q);

            res.json({
                exito: true,
                cantidad: productos.length,
                datos: productos
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al buscar productos',
                error: error.message
            });
        }
    },

    obtenerPorCategoria: async (req, res) => {
        try {
            const productos = await Producto.obtenerPorCategoria(req.params.categoria_id);

            res.json({
                exito: true,
                cantidad: productos.length,
                datos: productos
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al obtener productos por categoría',
                error: error.message
            });
        }
    }
};

module.exports = productosController;