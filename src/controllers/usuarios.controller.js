const Usuario = require('../models/usuarios.model');

const usuariosController = {
    obtenerTodos: async (req, res) => {
        try {
            const usuarios = await Usuario.obtenerTodos();
            res.json({
                exito: true,
                cantidad: usuarios.length,
                datos: usuarios
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al obtener usuarios',
                error: error.message
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const usuario = await Usuario.obtenerPorId(req.params.id);

            if (!usuario) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Usuario no encontrado'
                });
            }

            res.json({
                exito: true,
                datos: usuario
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al obtener el usuario',
                error: error.message
            });
        }
    },

    crear: async (req, res) => {
        try {
            const { nombre, email, password } = req.body;

            if (!nombre || !email || !password) {
                return res.status(400).json({
                    exito: false,
                    mensaje: 'Nombre, email y password son obligatorios'
                });
            }

            // Verificar si el email ya existe
            const usuarioExistente = await Usuario.obtenerPorEmail(email);
            if (usuarioExistente) {
                return res.status(400).json({
                    exito: false,
                    mensaje: 'El email ya está registrado'
                });
            }

            const nuevoUsuario = await Usuario.crear(req.body);

            res.status(201).json({
                exito: true,
                mensaje: 'Usuario creado exitosamente',
                datos: nuevoUsuario
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al crear usuario',
                error: error.message
            });
        }
    },

    actualizar: async (req, res) => {
        try {
            const usuarioActualizado = await Usuario.actualizar(req.params.id, req.body);

            if (!usuarioActualizado) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Usuario no encontrado'
                });
            }

            res.json({
                exito: true,
                mensaje: 'Usuario actualizado exitosamente',
                datos: usuarioActualizado
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al actualizar usuario',
                error: error.message
            });
        }
    },

    eliminar: async (req, res) => {
        try {
            const usuarioEliminado = await Usuario.eliminar(req.params.id);

            if (!usuarioEliminado) {
                return res.status(404).json({
                    exito: false,
                    mensaje: 'Usuario no encontrado'
                });
            }

            res.json({
                exito: true,
                mensaje: 'Usuario eliminado exitosamente',
                datos: usuarioEliminado
            });
        } catch (error) {
            res.status(500).json({
                exito: false,
                mensaje: 'Error al eliminar usuario',
                error: error.message
            });
        }
    }
};

module.exports = usuariosController;