# Frontend - React Application

## Descripción

Aplicación web desarrollada con React que consume la API Express del backend.

## Tecnologías Utilizadas

- **React**: Librería para UI
- **Vite**: Build tool moderno
- **Fetch API**: Para consumir endpoints
- **Bootstrap 5**: Framework CSS
- **CSS3**: Estilos personalizados

## Estructura

```
frontend/
├── src/
│   ├── components/
│   │   ├── FormularioProyecto.jsx    # Componente de formulario
│   │   ├── ListaProyectos.jsx        # Componente de lista
│   │   └── ListaUsuarios.jsx         # Componente de usuarios
│   ├── App.jsx                       # Componente raíz
│   ├── App.css                       # Estilos principales
│   ├── index.css                     # Estilos globales
│   └── main.jsx                      # Punto de entrada
├── index.html                        # HTML base
├── package.json                      # Dependencias
└── vite.config.js                    # Configuración Vite
```

## Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview de producción
npm run preview
```

La aplicación estará disponible en `http://localhost:3000`

## Componentes

### App.jsx
Componente principal que:
- Gestiona el estado global
- Cambia entre pestañas (Proyectos, Usuarios, Documentación)
- Realiza peticiones a la API
- Carga datos al cambiar de pestaña

### FormularioProyecto.jsx
Componente para crear nuevos proyectos:
- Formulario con validación
- Envía datos al backend
- Actualiza la lista al agregar proyecto

### ListaProyectos.jsx
Componente para mostrar proyectos:
- Visualiza todos los proyectos
- Permite editar proyectos
- Permite eliminar proyectos
- Utiliza CRUD operations

### ListaUsuarios.jsx
Componente para mostrar usuarios:
- Visualiza equipo de desarrollo
- Muestra información de contacto
- Diseño responsivo con tarjetas

## Consumo de API

El frontend consume los siguientes endpoints:

```javascript
// Obtener proyectos
GET http://localhost:5000/api/proyectos

// Crear proyecto
POST http://localhost:5000/api/proyectos

// Actualizar proyecto
PUT http://localhost:5000/api/proyectos/:id

// Eliminar proyecto
DELETE http://localhost:5000/api/proyectos/:id

// Obtener usuarios
GET http://localhost:5000/api/usuarios
```

## Características

- ✅ Interfaz moderna y responsiva
- ✅ Operaciones CRUD completas
- ✅ Consumo de APIs REST
- ✅ Gestión de estado con Hooks
- ✅ Manejo de errores
- ✅ Animaciones suaves
- ✅ Diseño mobile-first

## Estilos

La aplicación utiliza:
- Bootstrap 5 para componentes base
- CSS personalizado para estilos adicionales
- Gradientes y transiciones suaves

## Prueba de la Aplicación

1. Asegúrate de que el backend esté ejecutándose en `http://localhost:5000`
2. Abre la aplicación en `http://localhost:3000`
3. Prueba las siguientes funciones:
   - Crear un nuevo proyecto
   - Ver la lista de proyectos
   - Editar un proyecto
   - Eliminar un proyecto
   - Ver la lista de usuarios

## Variables de Entorno

No requiere variables de entorno, pero puedes agregar:

```
VITE_API_URL=http://localhost:5000
```

Y usarla en el código:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
```
