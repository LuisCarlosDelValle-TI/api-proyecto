const pool = require('../config/database');
const bcrypt = require('bcrypt');

const Usuario = {
    obtenerTodos: async () => {
        const result = await pool.query(`
      SELECT id, nombre, email, telefono, direccion, fecha_registro 
      FROM usuarios 
      ORDER BY fecha_registro DESC
    `);
        return result.rows;
    },

    obtenerPorId: async (id) => {
        const result = await pool.query(`
      SELECT id, nombre, email, telefono, direccion, fecha_registro 
      FROM usuarios 
      WHERE id = $1
    `, [id]);
        return result.rows[0];
    },

    obtenerPorEmail: async (email) => {
        const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        return result.rows[0];
    },

    crear: async (usuario) => {
        const { nombre, email, password, telefono, direccion } = usuario;
        const passwordHash = await bcrypt.hash(password, 10);

        const result = await pool.query(`
      INSERT INTO usuarios (nombre, email, password, telefono, direccion)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, nombre, email, telefono, direccion, fecha_registro
    `, [nombre, email, passwordHash, telefono, direccion]);

        return result.rows[0];
    },

    actualizar: async (id, usuario) => {
        const { nombre, email, telefono, direccion } = usuario;
        const result = await pool.query(`
      UPDATE usuarios 
      SET nombre = $1, email = $2, telefono = $3, direccion = $4
      WHERE id = $5
      RETURNING id, nombre, email, telefono, direccion, fecha_registro
    `, [nombre, email, telefono, direccion, id]);

        return result.rows[0];
    },

    eliminar: async (id) => {
        const result = await pool.query(`
      DELETE FROM usuarios 
      WHERE id = $1 
      RETURNING id, nombre, email
    `, [id]);
        return result.rows[0];
    }
};

module.exports = Usuario;