#!/bin/bash
# Script de inicio automático para proyecto Full Stack
# Para Linux/Mac

echo ""
echo "========================================"
echo "  Fullstack Application Starter"
echo "========================================"
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js no está instalado"
    echo "Descárgalo desde: https://nodejs.org"
    exit 1
fi

echo "Node.js versión:"
node --version
echo ""

# Verificar si estamos en la carpeta correcta
if [ ! -d "backend" ]; then
    echo "ERROR: Carpeta 'backend' no encontrada"
    echo "Asegúrate de estar en la carpeta 'proyecto-github'"
    exit 1
fi

if [ ! -d "frontend" ]; then
    echo "ERROR: Carpeta 'frontend' no encontrada"
    echo "Asegúrate de estar en la carpeta 'proyecto-github'"
    exit 1
fi

echo "========================================"
echo "  INSTALANDO DEPENDENCIAS"
echo "========================================"
echo ""

# Backend
echo "[1/4] Instalando dependencias del backend..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Backend ya tiene node_modules"
fi
cd ..
echo ""

# Frontend
echo "[2/4] Instalando dependencias del frontend..."
cd frontend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Frontend ya tiene node_modules"
fi
cd ..
echo ""

echo "========================================"
echo "  INICIANDO APLICACIÓN"
echo "========================================"
echo ""

echo "Necesitas 2 terminales para ejecutar la aplicación:"
echo ""
echo "TERMINAL 1 (Backend):"
echo "  cd backend"
echo "  npm start"
echo ""
echo "TERMINAL 2 (Frontend):"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "========================================"
echo ""
echo "Abre http://localhost:3000 en tu navegador"
echo ""
