import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { obtenerProducto } from '../servicios/api'

function DetalleProducto({ onAgregar }) {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setCargando(true)
    setError(null)
    obtenerProducto(id)
      .then((datos) => setProducto(datos))
      .catch((err) => {
        setProducto(null)
        setError(err)
      })
      .finally(() => setCargando(false))
  }, [id])

  if (cargando) {
    return (
      <section className="container py-5">
        <p>Cargando producto...</p>
      </section>
    )
  }

  if (error && error.estado !== 404) {
    return (
      <section className="container py-5">
        <h1 className="text-danger">No se pudo cargar el producto</h1>
        <p>Hubo un problema al conectar con el servidor. Intenta de nuevo.</p>
        <Link to="/productos" className="btn btn-success">
          Volver a productos
        </Link>
      </section>
    )
  }

  if (!producto) {
    return (
      <section className="container py-5">
        <h1 className="text-success">Producto no encontrado</h1>
        <p>No se pudo encontrar el producto seleccionado.</p>
        <Link to="/productos" className="btn btn-success">
          Volver a productos
        </Link>
      </section>
    )
  }

  return (
    <section className="container py-5">
      <div className="row g-4 align-items-center">
        <div className="col-12 col-md-6">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-12 col-md-6">
          <h1 className="text-success">{producto.nombre}</h1>
          <p className="lead">{producto.descripcion}</p>
          <p className="fs-4 fw-bold">
            ${producto.precio.toLocaleString('es-CL')} / {producto.unidad}
          </p>
          <button
            className="btn btn-success me-2"
            onClick={() => onAgregar(producto)}
          >
            Agregar al carrito
          </button>
          <Link to="/productos" className="btn btn-outline-secondary">
            Volver
          </Link>
        </div>
      </div>
    </section>
  )
}

export default DetalleProducto