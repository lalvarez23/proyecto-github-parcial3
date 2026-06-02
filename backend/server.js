const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Importar rutas
const proyectosRoutes = require('./routes/proyectos');
const usuariosRoutes = require('./routes/usuarios');

// Usar rutas
app.use('/api/proyectos', proyectosRoutes);
app.use('/api/usuarios', usuariosRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ 
    mensaje: 'Bienvenido a la API Full Stack',
    version: '1.0.0',
    endpoints: [
      'GET /api/proyectos',
      'GET /api/proyectos/:id',
      'POST /api/proyectos',
      'PUT /api/proyectos/:id',
      'DELETE /api/proyectos/:id',
      'GET /api/usuarios',
      'POST /api/usuarios'
    ]
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: err.message 
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});
