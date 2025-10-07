
require('dotenv').config();
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📝 API: http://localhost:${PORT}/api`);
    console.log(`👤 Usuarios: http://localhost:${PORT}/api/usuarios`);
    console.log(`📦 Categorías: http://localhost:${PORT}/api/categorias`);
    console.log(`💎 Productos: http://localhost:${PORT}/api/productos`);
});