import { useState } from 'react'

function FormularioProyecto({ onProyectoAgregado }) {
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    tecnologias: '',
    estado: 'Planificación'
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.titulo || !formData.descripcion) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/api/proyectos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          tecnologias: formData.tecnologias.split(',').map(t => t.trim()).filter(t => t)
        })
      })

      if (!response.ok) throw new Error('Error al crear proyecto')
      
      const nuevoProyecto = await response.json()
      onProyectoAgregado(nuevoProyecto)
      
      setFormData({
        titulo: '',
        descripcion: '',
        tecnologias: '',
        estado: 'Planificación'
      })
      alert('✅ Proyecto creado exitosamente')
    } catch (error) {
      console.error('Error:', error)
      alert('Error al crear el proyecto')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">➕ Crear Nuevo Proyecto</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="titulo" className="form-label">Título *</label>
            <input
              type="text"
              className="form-control"
              id="titulo"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              placeholder="Nombre del proyecto"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="descripcion" className="form-label">Descripción *</label>
            <textarea
              className="form-control"
              id="descripcion"
              name="descripcion"
              rows="3"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Descripción del proyecto"
            ></textarea>
          </div>

          <div className="mb-3">
            <label htmlFor="tecnologias" className="form-label">Tecnologías (separadas por comas)</label>
            <input
              type="text"
              className="form-control"
              id="tecnologias"
              name="tecnologias"
              value={formData.tecnologias}
              onChange={handleChange}
              placeholder="Node.js, React, MongoDB"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="estado" className="form-label">Estado</label>
            <select
              className="form-select"
              id="estado"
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
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '⏳ Guardando...' : '💾 Guardar Proyecto'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default FormularioProyecto
