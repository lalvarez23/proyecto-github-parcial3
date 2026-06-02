import { useState } from 'react'

function ListaProyectos({ proyectos, onEliminar, onActualizar }) {
  const [editando, setEditando] = useState(null)
  const [formData, setFormData] = useState({})

  const handleEdit = (proyecto) => {
    setEditando(proyecto.id)
    setFormData(proyecto)
  }

  const handleCancelEdit = () => {
    setEditando(null)
    setFormData({})
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/proyectos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) throw new Error('Error al actualizar')
      
      onActualizar()
      setEditando(null)
      alert('✅ Proyecto actualizado')
    } catch (error) {
      console.error('Error:', error)
      alert('Error al actualizar el proyecto')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este proyecto?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/proyectos/${id}`, {
          method: 'DELETE'
        })

        if (!response.ok) throw new Error('Error al eliminar')
        
        onEliminar(id)
        alert('✅ Proyecto eliminado')
      } catch (error) {
        console.error('Error:', error)
        alert('Error al eliminar el proyecto')
      }
    }
  }

  const getEstadoBadge = (estado) => {
    const colors = {
      'Planificación': 'secondary',
      'En progreso': 'warning',
      'Completado': 'success',
      'Pausado': 'danger'
    }
    return colors[estado] || 'secondary'
  }

  return (
    <div>
      <h3 className="mb-4">📁 Proyectos ({proyectos.length})</h3>
      {proyectos.length === 0 ? (
        <div className="alert alert-info" role="alert">
          No hay proyectos aún. ¡Crea uno para empezar!
        </div>
      ) : (
        <div className="row">
          {proyectos.map(proyecto => (
            <div key={proyecto.id} className="col-md-6 col-lg-4 mb-4">
              {editando === proyecto.id ? (
                <div className="card">
                  <div className="card-body">
                    <div className="mb-2">
                      <label className="form-label">Título</label>
                      <input
                        type="text"
                        className="form-control"
                        name="titulo"
                        value={formData.titulo}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Descripción</label>
                      <textarea
                        className="form-control"
                        name="descripcion"
                        rows="2"
                        value={formData.descripcion}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Estado</label>
                      <select
                        className="form-select"
                        name="estado"
                        value={formData.estado}
                        onChange={handleChange}
                      >
                        <option value="Planificación">Planificación</option>
                        <option value="En progreso">En progreso</option>
                        <option value="Completado">Completado</option>
                        <option value="Pausado">Pausado</option>
                      </select>
                    </div>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => handleSave(proyecto.id)}
                    >
                      ✅ Guardar
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={handleCancelEdit}
                    >
                      ❌ Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="card h-100">
                  <img
                    src={proyecto.imagen}
                    className="card-img-top"
                    alt={proyecto.titulo}
                    style={{ height: '150px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{proyecto.titulo}</h5>
                    <p className="card-text">{proyecto.descripcion}</p>
                    <div className="mb-2">
                      <span className={`badge bg-${getEstadoBadge(proyecto.estado)}`}>
                        {proyecto.estado}
                      </span>
                    </div>
                    {proyecto.tecnologias && proyecto.tecnologias.length > 0 && (
                      <div className="mb-3">
                        <small className="text-muted">
                          Tecnologías: {proyecto.tecnologias.join(', ')}
                        </small>
                      </div>
                    )}
                  </div>
                  <div className="card-footer bg-light">
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(proyecto)}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(proyecto.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ListaProyectos
