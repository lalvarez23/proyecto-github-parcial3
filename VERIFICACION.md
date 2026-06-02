# 🔍 VERIFICACIÓN DE LA INSTALACIÓN

Esta guía te ayudará a verificar que todo está correctamente instalado.

## ✅ Checklist Pre-Inicio

### 1. Verificar Node.js

```bash
node --version
npm --version
```

Deberían mostrar versiones (ej: v18.0.0, 9.0.0)

**Si no funciona:**
- Instala Node.js desde https://nodejs.org
- Reinicia la terminal

### 2. Verificar Estructura de Carpetas

```bash
# Desde proyecto-github/, verifica que existan:
ls -la backend/       # Debe mostrar carpetas y archivos
ls -la frontend/      # Debe mostrar carpetas y archivos
ls -la backend/controllers/
ls -la frontend/src/components/
```

### 3. Verificar package.json

```bash
# Backend
cat backend/package.json | grep -E "express|cors"

# Frontend
cat frontend/package.json | grep -E "react|vite"
```

Deberían mostrar las dependencias.

### 4. Instalar Dependencias

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

Espera a que terminen sin errores.

### 5. Verificar Puerto 5000 (Backend)

```bash
# En Windows:
netstat -ano | findstr :5000

# En Linux/Mac:
lsof -i :5000
```

Si hay output, el puerto está ocupado. Cambia en `backend/.env`

### 6. Verificar Puerto 3000 (Frontend)

```bash
# En Windows:
netstat -ano | findstr :3000

# En Linux/Mac:
lsof -i :3000
```

Si hay output, el puerto está ocupado.

## 🚀 Proceder a Inicio

Una vez verificado todo, ejecuta en 2 terminales:

```bash
# Terminal 1
cd backend
npm start

# Terminal 2
cd frontend
npm run dev
```

## 🧪 Pruebas Rápidas

### Test 1: Backend Responde

```bash
curl http://localhost:5000
```

Debe mostrar:
```json
{
  "mensaje": "Bienvenido a la API Full Stack",
  "version": "1.0.0"
}
```

### Test 2: API de Proyectos

```bash
curl http://localhost:5000/api/proyectos
```

Debe mostrar un array con 3 proyectos.

### Test 3: API de Usuarios

```bash
curl http://localhost:5000/api/usuarios
```

Debe mostrar un array con usuarios.

### Test 4: Frontend Carga

Abre en navegador: `http://localhost:3000`

Debe ver la interfaz con 3 pestañas: Proyectos, Usuarios, Documentación

### Test 5: Consumo de API

En DevTools (F12):
1. Pestaña "Network"
2. Actualiza la página
3. Deberías ver peticiones a `/api/proyectos` y `/api/usuarios`
4. Status debe ser 200

## 🐛 Troubleshooting

### ❌ "npm: command not found"
```bash
# Verifica Node.js
which node

# Si no existe, instala desde https://nodejs.org
```

### ❌ "Cannot find module 'express'"
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### ❌ "Port 5000 already in use"
```bash
# Cambiar en backend/.env
PORT=5001
```

### ❌ "fetch failed" en Frontend
- Verifica que backend esté corriendo
- Verifica que endpoint sea correcto: `http://localhost:5000`
- Comprueba CORS en `backend/server.js`

### ❌ "CORS error" en DevTools
```javascript
// Verificar en backend/server.js:
app.use(cors());  // Debe estar presente
```

### ❌ "Cannot GET /api/proyectos"
- Backend no está corriendo
- Puerto incorrecto
- Endpoint mal escrito

## 📊 Diagnóstico Completo

```bash
# Ejecutar desde proyecto-github/

echo "=== Node.js ===" 
node --version

echo "=== NPM ===" 
npm --version

echo "=== Backend package.json ===" 
cat backend/package.json | head -5

echo "=== Frontend package.json ===" 
cat frontend/package.json | head -5

echo "=== Archivos Backend ===" 
ls backend/

echo "=== Archivos Frontend/src ===" 
ls frontend/src/

echo "=== Componentes Frontend ===" 
ls frontend/src/components/

echo "=== Rutas Backend ===" 
ls backend/routes/

echo "=== Controladores Backend ===" 
ls backend/controllers/
```

## 🎯 Verificación Final

Todo está bien si:

✅ `npm --version` funciona
✅ Carpetas existen: `backend/`, `frontend/`
✅ Archivos existen: `backend/server.js`, `frontend/src/App.jsx`
✅ Backend inicia sin errores
✅ Frontend inicia sin errores
✅ Puedes acceder a `http://localhost:3000`
✅ DevTools Network muestra peticiones a API

## 📞 Ayuda

Si algo falla:

1. Lee el mensaje de error completo
2. Busca en Google el error específico
3. Revisa `GUIA_RAPIDA.md`
4. Revisa la documentación de dependencias
   - Express: https://expressjs.com/
   - React: https://react.dev/
   - Vite: https://vitejs.dev/

---

¿Todo verificado? ¡Adelante a desarrollar! 🚀
