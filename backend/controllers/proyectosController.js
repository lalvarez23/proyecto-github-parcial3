// Base de datos simulada en memoria
let proyectos = [
  {
    id: 1,
    titulo: 'Proyecto Full Stack',
    descripcion: 'Aplicación web con Express y React',
    tecnologias: ['Node.js', 'Express', 'React', 'MongoDB'],
    estado: 'En progreso',
    imagen: 'https://via.placeholder.com/300x200?text=Full+Stack'
  },
  {
    id: 2,
    titulo: 'API REST',
    descripcion: 'API RESTful con Express.js',
    tecnologias: ['Node.js', 'Express', 'PostgreSQL'],
    estado: 'Completado',
    imagen: 'https://via.placeholder.com/300x200?text=API+REST'
  },
  {
    id: 3,
    titulo: 'Dashboard Interactivo',
    descripcion: 'Dashboard con React y gráficos',
    tecnologias: ['React', 'Chart.js', 'Bootstrap'],
    estado: 'En progreso',
    imagen: 'https://via.placeholder.com/300x200?text=Dashboard'
  }
];

// Obtener todos los proyectos
const obtenerProyectos = (req, res) => {
  res.json(proyectos);
};

// Obtener proyecto por ID
const obtenerProyectoPorId = (req, res) => {
  const { id } = req.params;
  const proyecto = proyectos.find(p => p.id === parseInt(id));
  
  if (!proyecto) {
    return res.status(404).json({ error: 'Proyecto no encontrado' });
  }
  
  res.json(proyecto);
};

// Crear nuevo proyecto
const crearProyecto = (req, res) => {
  const { titulo, descripcion, tecnologias, estado, imagen } = req.body;
  
  if (!titulo || !descripcion) {
    return res.status(400).json({ error: 'Título y descripción son requeridos' });
  }
  
  const nuevoProyecto = {
    id: proyectos.length > 0 ? Math.max(...proyectos.map(p => p.id)) + 1 : 1,
    titulo,
    descripcion,
    tecnologias: tecnologias || [],
    estado: estado || 'Planificación',
    imagen: imagen || 'https://via.placeholder.com/300x200?text=Nuevo'
  };
  
  proyectos.push(nuevoProyecto);
  res.status(201).json(nuevoProyecto);
};

// Actualizar proyecto
const actualizarProyecto = (req, res) => {
  const { id } = req.params;
  const proyecto = proyectos.find(p => p.id === parseInt(id));
  
  if (!proyecto) {
    return res.status(404).json({ error: 'Proyecto no encontrado' });
  }
  
  Object.assign(proyecto, req.body);
  res.json(proyecto);
};

// Eliminar proyecto
const eliminarProyecto = (req, res) => {
  const { id } = req.params;
  const index = proyectos.findIndex(p => p.id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'Proyecto no encontrado' });
  }
  
  const proyectoEliminado = proyectos.splice(index, 1);
  res.json({ mensaje: 'Proyecto eliminado', proyecto: proyectoEliminado[0] });
};

module.exports = {
  obtenerProyectos,
  obtenerProyectoPorId,
  crearProyecto,
  actualizarProyecto,
  eliminarProyecto
};
