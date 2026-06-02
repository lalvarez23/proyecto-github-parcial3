# Backend - Express.js API

## Descripción

API RESTful desarrollada con Express.js que proporciona endpoints para gestionar proyectos y usuarios.

## Tecnologías Utilizadas

- **Express.js**: Framework web minimalista
- **CORS**: Para permitir solicitudes entre dominios
- **dotenv**: Para variables de entorno
- **Node.js**: Entorno de ejecución

## Estructura

```
backend/
├── controllers/
│   ├── proyectosController.js  # Lógica de proyectos
│   └── usuariosController.js   # Lógica de usuarios
├── routes/
│   ├── proyectos.js            # Rutas de proyectos
│   └── usuarios.js             # Rutas de usuarios
├── server.js                   # Servidor principal
├── package.json                # Dependencias
└── .env                        # Variables de entorno
```

## Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start
```

El servidor se ejecutará en `http://localhost:5000`

## Endpoints

### Proyectos

**GET /api/proyectos**
- Obtiene todos los proyectos
- Respuesta: Array de proyectos

**GET /api/proyectos/:id**
- Obtiene un proyecto específico
- Parámetros: id (número)

**POST /api/proyectos**
- Crea un nuevo proyecto
- Body: `{ titulo, descripcion, tecnologias[], estado, imagen }`

**PUT /api/proyectos/:id**
- Actualiza un proyecto
- Parámetros: id (número)
- Body: Campos a actualizar

**DELETE /api/proyectos/:id**
- Elimina un proyecto
- Parámetros: id (número)

### Usuarios

**GET /api/usuarios**
- Obtiene todos los usuarios

**POST /api/usuarios**
- Crea un nuevo usuario
- Body: `{ nombre, email, rol, imagen }`

**GET /api/usuarios/:id**
- Obtiene un usuario específico

## Ejemplo de Uso

```bash
# Obtener todos los proyectos
curl http://localhost:5000/api/proyectos

# Crear un nuevo proyecto
curl -X POST http://localhost:5000/api/proyectos \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Mi Proyecto",
    "descripcion": "Descripción del proyecto",
    "tecnologias": ["Node.js", "Express"],
    "estado": "En progreso"
  }'

# Actualizar un proyecto
curl -X PUT http://localhost:5000/api/proyectos/1 \
  -H "Content-Type: application/json" \
  -d '{"estado": "Completado"}'

# Eliminar un proyecto
curl -X DELETE http://localhost:5000/api/proyectos/1
```

## Características

- ✅ CORS habilitado para solicitudes del frontend
- ✅ Manejo de errores centralizado
- ✅ Almacenamiento simulado en memoria
- ✅ Validación de datos básica
- ✅ Respuestas JSON estructuradas
