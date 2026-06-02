# DEPLOYMENT.md - Guía de Despliegue

## 🚀 Opciones de Despliegue

### Opción 1: Vercel + Railway (Recomendado para Principiantes)

#### Frontend en Vercel

1. **Conectar repositorio**
   - Ir a [vercel.com](https://vercel.com)
   - Hacer clic en "New Project"
   - Conectar tu repositorio de GitHub

2. **Configurar variables de entorno**
   ```
   VITE_API_URL=https://tu-backend-url.com
   ```

3. **Desplegar**
   - Vercel desplegará automáticamente en cada push

#### Backend en Railway

1. **Crear proyecto**
   - Ir a [railway.app](https://railway.app)
   - Conectar repositorio

2. **Configurar**
   - Puerto: 5000
   - Variables de entorno desde `.env`

3. **Desplegar**
   ```bash
   npm install -g railway
   railway login
   railway link
   railway up
   ```

### Opción 2: Heroku (Clásico)

#### Preparar Procfile para Backend

Crear archivo `Procfile` en backend/:
```
web: npm start
```

#### Desplegar

```bash
# Instalar Heroku CLI
npm install -g heroku

# Login
heroku login

# Crear app
heroku create tu-app-name

# Desplegar
git push heroku main

# Ver logs
heroku logs --tail
```

### Opción 3: DigitalOcean App Platform

1. Crear una App Platform en DigitalOcean
2. Conectar repositorio
3. Configurar build commands:
   - Backend: `npm install && npm start`
   - Frontend: `npm install && npm run build`

### Opción 4: Docker + AWS / Azure / Google Cloud

#### Dockerfile para Backend

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

#### Dockerfile para Frontend

```dockerfile
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Build y Push a Docker Hub

```bash
# Backend
docker build -t tu-usuario/fullstack-backend:1.0 ./backend
docker push tu-usuario/fullstack-backend:1.0

# Frontend
docker build -t tu-usuario/fullstack-frontend:1.0 ./frontend
docker push tu-usuario/fullstack-frontend:1.0
```

### Opción 5: GitHub Pages + Netlify

#### Frontend en Netlify

1. Deploy directo: `netlify deploy --prod --dir=frontend/dist`
2. O conectar repositorio

#### Backend: Vercel Functions o Netlify Functions

Convertir endpoints a functions serverless:

```javascript
// api/proyectos.js (Vercel)
export default async (req, res) => {
  // Lógica de la API
}
```

## 📋 Checklist Pre-Despliegue

- [ ] Variables de entorno configuradas
- [ ] CORS configurado correctamente
- [ ] Base de datos conectada (si aplica)
- [ ] Build sin errores: `npm run build`
- [ ] Tests pasando
- [ ] Documentación actualizada
- [ ] README actualizado con URLs de producción

## 🔒 Consideraciones de Seguridad

1. **CORS**: Permitir solo dominios autorizados
2. **HTTPS**: Usar siempre en producción
3. **Variables secretas**: No commitear `.env` a git
4. **Rate limiting**: Implementar para prevenir abuso
5. **Validación**: Validar todos los inputs
6. **Autenticación**: Implementar JWT si es necesario

## 📊 Monitoreo

### Heroku
```bash
heroku logs --tail
heroku metrics
```

### Railway
Dashboard en railway.app

### DigitalOcean
Cloud Dashboard

## 🛠️ Troubleshooting

### Error: "Cannot find module 'express'"
```bash
npm install
npm ci
```

### Error: "Port already in use"
```bash
# Linux/Mac
lsof -i :5000
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### CORS Error
Verificar `server.js`:
```javascript
app.use(cors({
  origin: 'https://tu-frontend-url.com',
  credentials: true
}))
```

## 📝 Notas Importantes

- El frontend necesita conocer la URL del backend
- El backend debe estar corriendo antes que el frontend
- En producción, usar HTTPS obligatoriamente
- Implementar logging y monitoreo
- Tener plan de backup de datos

---

¡Tu aplicación está lista para el mundo! 🎉
