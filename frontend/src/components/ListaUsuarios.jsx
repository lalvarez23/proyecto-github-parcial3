function ListaUsuarios({ usuarios }) {
  return (
    <div>
      <h3 className="mb-4">👥 Equipo de Desarrollo ({usuarios.length})</h3>
      {usuarios.length === 0 ? (
        <div className="alert alert-info" role="alert">
          No hay usuarios registrados aún.
        </div>
      ) : (
        <div className="row">
          {usuarios.map(usuario => (
            <div key={usuario.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <img
                    src={usuario.imagen}
                    alt={usuario.nombre}
                    className="rounded-circle mb-3"
                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  />
                  <h5 className="card-title">{usuario.nombre}</h5>
                  <p className="card-text text-muted">{usuario.rol}</p>
                  <a href={`mailto:${usuario.email}`} className="btn btn-primary btn-sm">
                    📧 {usuario.email}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ListaUsuarios
