# ⚡ Guía Rápida de Inicio

## 🎯 En 5 minutos tienes la app funcionando

### Paso 1: Instalación del Backend

```bash
# Ir a la carpeta backend
cd proyecto-github/backend

# Instalar dependencias
npm install

# Iniciar servidor (en terminal 1)
npm start
```

✅ Backend corriendo en `http://localhost:5000`

### Paso 2: Instalación del Frontend

En una **nueva terminal**:

```bash
# Ir a la carpeta frontend
cd proyecto-github/frontend

# Instalar dependencias
npm install

# Iniciar app (en terminal 2)
npm run dev
```

✅ Frontend corriendo en `http://localhost:3000`

## 🎨 Primeros pasos

1. Abre `http://localhost:3000` en tu navegador
2. Verás 3 pestañas: **Proyectos**, **Usuarios**, **Documentación**
3. Prueba:
   - ✏️ Crear un nuevo proyecto
   - 👁️ Ver la lista de proyectos
   - 🔄 Editar un proyecto
   - 🗑️ Eliminar un proyecto
   - 👥 Ver usuarios del equipo

## 📡 ¿Cómo funciona?

```
FRONTEND (React)          BACKEND (Express)
http://localhost:3000  ←→  http://localhost:5000

Componentes UI -----→ API REST -----→ Controladores
                ←------- JSON ←------
```

## 🔍 Prueba los Endpoints

### Con cURL:

```bash
# Ver todos los proyectos
curl http://localhost:5000/api/proyectos

# Ver un proyecto específico
curl http://localhost:5000/api/proyectos/1

# Ver todos los usuarios
curl http://localhost:5000/api/usuarios

# Crear un proyecto
curl -X POST http://localhost:5000/api/proyectos \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Mi App",
    "descripcion": "Una aplicación increíble",
    "tecnologias": ["React", "Node.js"],
    "estado": "En progreso"
  }'
```

## 📁 Estructura Entendida

```
proyecto-github/
│
├── backend/           ← Servidor Node.js + Express
│   ├── server.js      ← Inicia el servidor
│   ├── controllers/   ← Lógica de negocio
│   ├── routes/        ← Endpoints de la API
│   └── package.json   ← Dependencias
│
└── frontend/          ← Aplicación React
    ├── src/
    │   ├── App.jsx    ← Componente principal
    │   ├── components/ ← Componentes reutilizables
    │   └── main.jsx   ← Punto de entrada
    └── package.json   ← Dependencias
```

## 🚀 Próximos Pasos

1. **Agregar Base de Datos**
   - MongoDB
   - PostgreSQL
   - Firebase

2. **Autenticación**
   - JWT tokens
   - OAuth

3. **Despliegue**
   - Ver `DEPLOYMENT.md`
   - Opciones: Vercel, Railway, Heroku, AWS

4. **Mejorar la App**
   - Agregar más features
   - Mejorar el diseño
   - Optimizar rendimiento

## 🐛 Problemas Comunes

### ❌ "Cannot GET /api/proyectos"
**Solución**: Verifica que el backend esté corriendo en terminal 1

### ❌ "Failed to fetch"
**Solución**: El backend no está disponible. Reinicia:
```bash
cd backend
npm start
```

### ❌ "Port 5000 already in use"
**Solución**: 
```bash
# Cambiar puerto en .env
PORT=5001
```

### ❌ "npm: command not found"
**Solución**: Instala Node.js desde https://nodejs.org

## 💡 Tips Útiles

### Modo Desarrollo con Auto-reload

Backend:
```bash
npm install -g nodemon
npm run dev  # En lugar de npm start
```

Frontend ya lo tiene incluido con Vite.

### Debuggear el Frontend

1. Abre DevTools: `F12` o `Ctrl+Shift+I`
2. Pestaña "Network" para ver las peticiones
3. Pestaña "Console" para ver errores

### Ver datos del Backend

```bash
# Terminal 1 (Backend)
node -e "console.log(require('./controllers/proyectosController'))"
```

## 📚 Recursos

- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MDN Fetch API](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)
- [Bootstrap 5](https://getbootstrap.com/)

## ✨ ¡Listo!

Ya tienes una **aplicación Full Stack funcional**. Ahora puedes:
- ✅ Consumir APIs
- ✅ Usar arquitectura cliente-servidor
- ✅ Hacer CRUD operations
- ✅ Desplegar tu app

¡Felicidades! 🎉

---

**Necesitas ayuda?** Lee la documentación completa en los archivos README.md de cada carpeta.
