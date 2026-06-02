# 🧪 Testing Guide

## Testing del Backend

### Tests Manuales con cURL

```bash
# 1. Verificar servidor está activo
curl http://localhost:5000

# 2. GET - Obtener todos los proyectos
curl http://localhost:5000/api/proyectos

# 3. GET - Obtener proyecto específico
curl http://localhost:5000/api/proyectos/1

# 4. POST - Crear proyecto
curl -X POST http://localhost:5000/api/proyectos \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Test Proyecto",
    "descripcion": "Descripción de prueba",
    "tecnologias": ["React", "Node"],
    "estado": "En progreso"
  }'

# 5. PUT - Actualizar proyecto
curl -X PUT http://localhost:5000/api/proyectos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "estado": "Completado",
    "descripcion": "Descripción actualizada"
  }'

# 6. DELETE - Eliminar proyecto
curl -X DELETE http://localhost:5000/api/proyectos/1

# 7. GET - Obtener usuarios
curl http://localhost:5000/api/usuarios

# 8. POST - Crear usuario
curl -X POST http://localhost:5000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "rol": "Desarrollador"
  }'
```

## Testing del Frontend

### Pruebas Manuales

1. **Verificar Conexión a API**
   - Abre DevTools (F12)
   - Pestaña "Network"
   - Actualiza la página
   - Deberías ver peticiones a `/api/proyectos` y `/api/usuarios`

2. **Crear un Proyecto**
   - Rellena el formulario
   - Haz clic en "Guardar Proyecto"
   - Debe aparecer en la lista debajo

3. **Editar un Proyecto**
   - Haz clic en "Editar" en una tarjeta
   - Modifica los datos
   - Haz clic en "Guardar"
   - Verifica los cambios

4. **Eliminar un Proyecto**
   - Haz clic en "Eliminar"
   - Confirma en el diálogo
   - El proyecto debe desaparecer

5. **Ver Usuarios**
   - Cambia a la pestaña "Usuarios"
   - Debes ver las tarjetas de usuarios

## Testing Automatizado

### Para Backend (Próximamente)

```bash
npm install --save-dev jest supertest
```

Ejemplo test:
```javascript
// tests/proyectos.test.js
const request = require('supertest');
const app = require('../server');

describe('GET /api/proyectos', () => {
  it('debe retornar un array de proyectos', async () => {
    const res = await request(app).get('/api/proyectos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
```

### Para Frontend (Próximamente)

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

Ejemplo test:
```javascript
// src/components/ListaProyectos.test.jsx
import { render, screen } from '@testing-library/react';
import ListaProyectos from './ListaProyectos';

test('debe mostrar lista de proyectos', () => {
  const proyectos = [
    { id: 1, titulo: 'Test', descripcion: 'Test' }
  ];
  render(<ListaProyectos proyectos={proyectos} />);
  expect(screen.getByText('Test')).toBeInTheDocument();
});
```

## Checklist de Testing

### Backend ✅
- [ ] Servidor inicia sin errores
- [ ] GET /api/proyectos retorna array
- [ ] GET /api/proyectos/:id retorna proyecto
- [ ] POST /api/proyectos crea proyecto nuevo
- [ ] PUT /api/proyectos/:id actualiza proyecto
- [ ] DELETE /api/proyectos/:id elimina proyecto
- [ ] GET /api/usuarios retorna array
- [ ] CORS está habilitado
- [ ] Errores se manejan correctamente
- [ ] Variables de entorno se cargan

### Frontend ✅
- [ ] App carga sin errores
- [ ] Se conecta al backend
- [ ] Pestaña Proyectos muestra datos
- [ ] Pestaña Usuarios muestra datos
- [ ] Formulario valida campos
- [ ] Crear proyecto funciona
- [ ] Editar proyecto funciona
- [ ] Eliminar proyecto funciona
- [ ] Mensajes de éxito/error aparecen
- [ ] Diseño es responsivo (móvil, tablet, desktop)

## Herramientas de Testing

### Postman
1. Descargar desde [postman.com](https://www.postman.com/downloads/)
2. Crear colección con endpoints
3. Guardar requests para reutilizar

### REST Client (VS Code)
1. Instalar extensión "REST Client"
2. Crear archivo `api.rest`:
```
### GET todos los proyectos
GET http://localhost:5000/api/proyectos

### Crear proyecto
POST http://localhost:5000/api/proyectos
Content-Type: application/json

{
  "titulo": "Test",
  "descripcion": "Prueba"
}
```
3. Hacer clic en "Send Request"

## Performance Testing

```bash
# Simular múltiples requests
ab -n 100 -c 10 http://localhost:5000/api/proyectos

# O usar wrk
wrk -t12 -c400 -d30s http://localhost:5000/api/proyectos
```

## Logs y Debugging

### Backend
```javascript
// En server.js agregar logging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});
```

### Frontend
```javascript
// En components
console.log('Datos recibidos:', data);
console.error('Error:', error);
```

Ver logs en:
- Backend: Terminal donde está npm start
- Frontend: DevTools Console (F12)

---

¡Ahora puedes testear tu aplicación Full Stack! 🎉
