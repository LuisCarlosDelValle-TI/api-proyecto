const Categoria = require('../models/categorias.model');

const categoriasController = {
    obtenerTodas: async (req, res) => {
        try {
            const categorias = await Categoria.obtenerTodas();
            res.json({
                exito: true,
                cantidad: categorias.length,
                datos: categorias
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al obtener categorías',
                error: error.message
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const categoria = await Categoria.obtenerPorId(req.params.id);

            if (!categoria) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Categoría no encontrada'
                });
            }

            res.json({
                exito: true,
                datos: categoria
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al obtener la categoría',
                error: error.message
            });
        }
    },

    crear: async (req, res) => {
        try {
            const { nombre } = req.body;

            if (!nombre) {
                return res.status(400).json({
                    exito: false,
                    mensaje: 'El nombre es obligatorio'
                });
            }

            const nuevaCategoria = await Categoria.crear(req.body);

            res.status(201).json({
                exito: true,
                mensaje: 'Categoría creada exitosamente',
                datos: nuevaCategoria
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al crear categoría',
                error: error.message
            });
        }
    },

    actualizar: async (req, res) => {
        try {
            const categoriaActualizada = await Categoria.actualizar(req.params.id, req.body);

            if (!categoriaActualizada) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Categoría no encontrada'
                });
            }

            res.json({
                exito: true,
                mensaje: 'Categoría actualizada exitosamente',
                datos: categoriaActualizada
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al actualizar categoría',
                error: error.message
            });
        }
    },

    eliminar: async (req, res) => {
        try {
            const categoriaEliminada = await Categoria.eliminar(req.params.id);

            if (!categoriaEliminada) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Categoría no encontrada'
                });
            }

            res.json({
                exito: true,
                mensaje: 'Categoría eliminada exitosamente',
                datos: categoriaEliminada
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al eliminar categoría',
                error: error.message
            });
        }
    }
};

module.exports = categoriasController;