const pool = require('../config/database');

const Producto = {
    obtenerTodos: async () => {
        const result = await pool.query(`
      SELECT p.*, c.nombre as categoria_nombre 
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      ORDER BY p.fecha_creacion DESC
    `);
        return result.rows;
    },

    obtenerPorId: async (id) => {
        const result = await pool.query(`
      SELECT p.*, c.nombre as categoria_nombre 
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      WHERE p.id = $1
    `, [id]);
        return result.rows[0];
    },

    crear: async (producto) => {
        const { nombre, descripcion, precio, stock, categoria_id, material, imagen_url } = producto;
        const result = await pool.query(`
      INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, material, imagen_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [nombre, descripcion, precio, stock, categoria_id, material, imagen_url]);
        return result.rows[0];
    },

    actualizar: async (id, producto) => {
        const { nombre, descripcion, precio, stock, categoria_id, material, imagen_url } = producto;
        const result = await pool.query(`
      UPDATE productos 
      SET nombre = $1, descripcion = $2, precio = $3, stock = $4, 
          categoria_id = $5, material = $6, imagen_url = $7
      WHERE id = $8
      RETURNING *
    `, [nombre, descripcion, precio, stock, categoria_id, material, imagen_url, id]);
        return result.rows[0];
    },

    eliminar: async (id) => {
        const result = await pool.query(`
      DELETE FROM productos 
      WHERE id = $1 
      RETURNING *
    `, [id]);
        return result.rows[0];
    },

    obtenerPorCategoria: async (categoria_id) => {
        const result = await pool.query(`
      SELECT p.*, c.nombre as categoria_nombre
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      WHERE p.categoria_id = $1
    `, [categoria_id]);
        return result.rows;
    },

    buscar: async (termino) => {
        const result = await pool.query(`
      SELECT p.*, c.nombre as categoria_nombre 
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      WHERE p.nombre ILIKE $1 OR p.descripcion ILIKE $1 OR p.material ILIKE $1
    `, [`%${termino}%`]);
        return result.rows;
    }
};

module.exports = Producto;