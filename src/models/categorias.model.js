const pool = require('../config/database');

const Categoria = {
    obtenerTodas: async () => {
        const result = await pool.query(`
      SELECT c.*, COUNT(p.id) as total_productos
      FROM categorias c
      LEFT JOIN productos p ON c.id = p.categoria_id
      GROUP BY c.id
      ORDER BY c.nombre
    `);
        return result.rows;
    },

    obtenerPorId: async (id) => {
        const result = await pool.query(`
      SELECT c.*, COUNT(p.id) as total_productos
      FROM categorias c
      LEFT JOIN productos p ON c.id = p.categoria_id
      WHERE c.id = $1
      GROUP BY c.id
    `, [id]);
        return result.rows[0];
    },

    crear: async (categoria) => {
        const { nombre, descripcion } = categoria;
        const result = await pool.query(`
      INSERT INTO categorias (nombre, descripcion)
      VALUES ($1, $2)
      RETURNING *
    `, [nombre, descripcion]);
        return result.rows[0];
    },

    actualizar: async (id, categoria) => {
        const { nombre, descripcion } = categoria;
        const result = await pool.query(`
      UPDATE categorias 
      SET nombre = $1, descripcion = $2
      WHERE id = $3
      RETURNING *
    `, [nombre, descripcion, id]);
        return result.rows[0];
    },

    eliminar: async (id) => {
        const result = await pool.query(`
      DELETE FROM categorias 
      WHERE id = $1 
      RETURNING *
    `, [id]);
        return result.rows[0];
    }
};

module.exports = Categoria;