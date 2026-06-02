import { useState, useEffect } from 'react'
import './App.css'
import ListaProyectos from './components/ListaProyectos'
import FormularioProyecto from './components/FormularioProyecto'
import ListaUsuarios from './components/ListaUsuarios'

function App() {
  const [activeTab, setActiveTab] = useState('proyectos')
  const [proyectos, setProyectos] = useState([])
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(false)

  // Cargar proyectos
  useEffect(() => {
    if (activeTab === 'proyectos') {
      cargarProyectos()
    }
  }, [activeTab])

  // Cargar usuarios
  useEffect(() => {
    if (activeTab === 'usuarios') {
      cargarUsuarios()
    }
  }, [activeTab])

  const cargarProyectos = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/api/proyectos')
      if (!response.ok) throw new Error('Error al cargar proyectos')
      const data = await response.json()
      setProyectos(data)
    } catch (error) {
      console.error('Error:', error)
      alert('Error al conectar con el servidor')
    } finally {
      setLoading(false)
    }
  }

  const cargarUsuarios = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/api/usuarios')
      if (!response.ok) throw new Error('Error al cargar usuarios')
      const data = await response.json()
      setUsuarios(data)
    } catch (error) {
      console.error('Error:', error)
      alert('Error al conectar con el servidor')
    } finally {
      setLoading(false)
    }
  }

  const handleNuevoProyecto = (nuevoProyecto) => {
    setProyectos([...proyectos, nuevoProyecto])
  }

  const handleEliminarProyecto = (id) => {
    setProyectos(proyectos.filter(p => p.id !== id))
  }

  return (
    <div className="app">
      <nav className="navbar navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            🚀 Full Stack App
          </span>
          <small className="text-muted">API consumida en tiempo real</small>
        </div>
      </nav>

      <div className="container mt-4">
        <ul className="nav nav-tabs mb-4" role="tablist">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'proyectos' ? 'active' : ''}`}
              onClick={() => setActiveTab('proyectos')}
            >
              📁 Proyectos
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'usuarios' ? 'active' : ''}`}
              onClick={() => setActiveTab('usuarios')}
            >
              👥 Usuarios
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'documentacion' ? 'active' : ''}`}
              onClick={() => setActiveTab('documentacion')}
            >
              📚 Documentación
            </button>
          </li>
        </ul>

        {loading && (
          <div className="alert alert-info" role="alert">
            ⏳ Cargando datos...
          </div>
        )}

        {activeTab === 'proyectos' && (
          <div className="tab-content">
            <FormularioProyecto onProyectoAgregado={handleNuevoProyecto} />
            <ListaProyectos
              proyectos={proyectos}
              onEliminar={handleEliminarProyecto}
              onActualizar={cargarProyectos}
            />
          </div>
        )}

        {activeTab === 'usuarios' && (
          <div className="tab-content">
            <ListaUsuarios usuarios={usuarios} />
          </div>
        )}

        {activeTab === 'documentacion' && (
          <div className="tab-content">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">📚 Documentación de la API</h5>
                <p className="card-text">
                  Esta es una aplicación Full Stack que consume una API REST.
                </p>
                <h6>Endpoints disponibles:</h6>
                <ul>
                  <li><code>GET /api/proyectos</code> - Obtener todos los proyectos</li>
                  <li><code>GET /api/proyectos/:id</code> - Obtener proyecto por ID</li>
                  <li><code>POST /api/proyectos</code> - Crear nuevo proyecto</li>
                  <li><code>PUT /api/proyectos/:id</code> - Actualizar proyecto</li>
                  <li><code>DELETE /api/proyectos/:id</code> - Eliminar proyecto</li>
                  <li><code>GET /api/usuarios</code> - Obtener todos los usuarios</li>
                  <li><code>POST /api/usuarios</code> - Crear nuevo usuario</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
