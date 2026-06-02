// Base de datos simulada de usuarios
let usuarios = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    email: 'juan@example.com',
    rol: 'Desarrollador Full Stack',
    imagen: 'https://via.placeholder.com/150?text=Juan'
  },
  {
    id: 2,
    nombre: 'María García',
    email: 'maria@example.com',
    rol: 'Diseñadora UX/UI',
    imagen: 'https://via.placeholder.com/150?text=Maria'
  }
];

// Obtener todos los usuarios
const obtenerUsuarios = (req, res) => {
  res.json(usuarios);
};

// Crear nuevo usuario
const crearUsuario = (req, res) => {
  const { nombre, email, rol, imagen } = req.body;
  
  if (!nombre || !email) {
    return res.status(400).json({ error: 'Nombre y email son requeridos' });
  }
  
  const nuevoUsuario = {
    id: usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1,
    nombre,
    email,
    rol: rol || 'Usuario',
    imagen: imagen || 'https://via.placeholder.com/150?text=Usuario'
  };
  
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
};

// Obtener usuario por ID
const obtenerUsuarioPorId = (req, res) => {
  const { id } = req.params;
  const usuario = usuarios.find(u => u.id === parseInt(id));
  
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  
  res.json(usuario);
};

module.exports = {
  obtenerUsuarios,
  crearUsuario,
  obtenerUsuarioPorId
};
