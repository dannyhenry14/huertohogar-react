import { useEffect, useState } from 'react'
import { obtenerProductos } from '../servicios/api'

function AdministrarProductos() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    obtenerProductos()
      .then((datos) => setProductos(datos))
      .catch((err) => setError(err))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) {
    return (
      <section className="container py-5">
        <p>Cargando productos...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="container py-5">
        <h1 className="text-danger">No se pudieron cargar los productos</h1>
        <p>Hubo un problema al conectar con el servidor.</p>
      </section>
    )
  }

  return (
    <section className="container py-5">
      <h1 className="text-success">Administrar productos</h1>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Unidad</th>
              <th>Categoría</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.nombre}</td>
                <td>${p.precio.toLocaleString('es-CL')}</td>
                <td>{p.unidad}</td>
                <td>{p.categoria?.nombre}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AdministrarProductos