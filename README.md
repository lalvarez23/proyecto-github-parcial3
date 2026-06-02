# 🚀 Full Stack Application

Aplicación web Full Stack moderna con Express.js (Backend) y React (Frontend).

## 📋 Descripción

Esta es una aplicación completa que demuestra una arquitectura cliente-servidor con:

- **Backend**: API RESTful con Express.js
- **Frontend**: Interfaz con React
- **Consumo de APIs**: Comunicación HTTP entre cliente y servidor
- **CRUD Operations**: Crear, leer, actualizar y eliminar proyectos
- **Gestión de usuarios**: Visualización y gestión de usuarios

## 🏗️ Estructura del Proyecto

```
proyecto-github/
├── backend/              # Servidor Express
│   ├── controllers/      # Lógica de negocio
│   ├── routes/          # Rutas de la API
│   ├── server.js        # Archivo principal
│   ├── package.json     # Dependencias
│   └── .env             # Variables de entorno
│
└── frontend/            # Aplicación React
    ├── src/
    │   ├── components/  # Componentes React
    │   ├── App.jsx      # Componente principal
    │   └── main.jsx     # Punto de entrada
    ├── package.json     # Dependencias
    └── index.html       # HTML principal
```

## 🛠️ Requisitos

- Node.js (v14 o superior)
- npm o yarn
- Git

## 📦 Instalación

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## ▶️ Ejecutar la Aplicación

### En dos terminales diferentes:

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# O para desarrollo con auto-recarga:
npm run dev
```

El servidor estará disponible en `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📡 API Endpoints

### Proyectos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/proyectos` | Obtener todos los proyectos |
| GET | `/api/proyectos/:id` | Obtener proyecto por ID |
| POST | `/api/proyectos` | Crear nuevo proyecto |
| PUT | `/api/proyectos/:id` | Actualizar proyecto |
| DELETE | `/api/proyectos/:id` | Eliminar proyecto |

### Usuarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/usuarios` | Obtener todos los usuarios |
| GET | `/api/usuarios/:id` | Obtener usuario por ID |
| POST | `/api/usuarios` | Crear nuevo usuario |

## 🎯 Características

✅ **CRUD Completo**: Crear, leer, actualizar y eliminar proyectos
✅ **Consumo de APIs**: El frontend consume la API del backend
✅ **Componentes Reutilizables**: Componentes React modulares
✅ **Interfaz Responsiva**: Diseño adaptable a dispositivos
✅ **Gestión de Estado**: Uso de hooks de React
✅ **Manejo de Errores**: Validación y error handling
✅ **Estilos Modernos**: Bootstrap 5 + CSS personalizado

## 💻 Desarrollo

### Estructura de Componentes React

- `App.jsx`: Componente raíz
- `FormularioProyecto.jsx`: Formulario para crear proyectos
- `ListaProyectos.jsx`: Lista de proyectos con CRUD
- `ListaUsuarios.jsx`: Lista de usuarios

### Consumo de API

El frontend usa `fetch()` para consumir los endpoints del backend:

```javascript
// Ejemplo de GET
const response = await fetch('http://localhost:5000/api/proyectos')
const data = await response.json()

// Ejemplo de POST
const response = await fetch('http://localhost:5000/api/proyectos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(nuevoProyecto)
})
```

## 🚀 Despliegue

### Opción 1: Vercel (Frontend) + Heroku (Backend)

**Backend en Heroku:**
1. Crear cuenta en heroku.com
2. `npm install -g heroku`
3. `heroku login`
4. `heroku create tu-app`
5. `git push heroku main`

**Frontend en Vercel:**
1. Conectar repositorio en vercel.com
2. Configurar variables de entorno
3. Desplegar automáticamente

### Opción 2: Railway

```bash
npm install -g railway
railway link
railway up
```

### Opción 3: Docker

Crear `Dockerfile` en backend:
```dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 5000
CMD ["npm", "start"]
```

## 📝 Variables de Entorno

Backend (`.env`):
```
PORT=5000
NODE_ENV=development
```

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia ISC.

## 📞 Soporte

Para reportar problemas o sugerencias, abre un issue en el repositorio.

---

**Desarrollado con ❤️ usando Express.js y React**
