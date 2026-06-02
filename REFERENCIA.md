# 🎯 REFERENCIA RÁPIDA - COMANDOS ESENCIALES

## ⚡ START (Comenzar)

```bash
# En Windows - Automático
start-windows.bat

# En Linux/Mac - Automático
bash start.sh

# Manual - Terminal 1 (Backend)
cd backend && npm install && npm start

# Manual - Terminal 2 (Frontend)
cd frontend && npm install && npm run dev
```

## 🔍 TEST (Probar)

```bash
# Ver backend
curl http://localhost:5000

# Ver proyectos
curl http://localhost:5000/api/proyectos

# Ver usuarios
curl http://localhost:5000/api/usuarios

# Crear proyecto
curl -X POST http://localhost:5000/api/proyectos \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Test","descripcion":"Prueba"}'
```

## 🗂️ ARCHIVOS CLAVE

### Backend
- `backend/server.js` - Servidor
- `backend/controllers/` - Lógica
- `backend/.env` - Configuración

### Frontend
- `frontend/src/App.jsx` - App principal
- `frontend/src/components/` - Componentes
- `frontend/index.html` - HTML

### Documentación
- `GUIA_RAPIDA.md` - Empezar rápido ⭐
- `README.md` - Descripción general
- `DEPLOYMENT.md` - Desplegar
- `TESTING.md` - Probar

## 📦 DEPENDENCIAS

### Backend
```bash
npm install  # Instala: express, cors, dotenv
```

### Frontend
```bash
npm install  # Instala: react, vite, axios
```

## 🐛 ERRORES COMUNES

| Error | Solución |
|-------|----------|
| `npm: command not found` | Instala Node.js |
| `Port 5000 in use` | Cambiar PORT en `.env` |
| `Cannot find module` | Ejecutar `npm install` |
| `CORS error` | Backend debe estar corriendo |
| `Cannot GET /api` | Verifica URL en código |

## 📍 URLs

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- API Base: `http://localhost:5000/api`

## 📚 DOCUMENTACIÓN

| Documento | Para |
|-----------|------|
| INICIO.md | Resumen completo |
| GUIA_RAPIDA.md | Empezar en 5 min |
| DOCUMENTACION.md | Índice maestro |
| DEPLOYMENT.md | Desplegar |
| TESTING.md | Probar |
| VERIFICACION.md | Checklist |

## 🎯 FLUJO TÍPICO

1. Clone/descarga proyecto
2. `cd proyecto-github`
3. Ejecuta start script
4. Abre `http://localhost:3000`
5. Prueba crear/editar/eliminar proyectos

## 💡 DESARROLLO

```bash
# Backend con auto-reload
npm install -g nodemon
cd backend && npm run dev

# Frontend (Vite ya lo hace)
cd frontend && npm run dev
```

## 🚀 DESPLIEGUE

```bash
# Con Docker
docker-compose up

# Con Vercel (Frontend)
vercel deploy

# Con Railway (Backend)
railway up
```

---

Más información en documentación completa →
