import { useEffect, useState } from 'react'
import {
  obtenerProductos,
  obtenerCategorias,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from '../servicios/api'
import { useAuth } from '../contexto/AuthContext'
import FormularioProducto from '../components/FormularioProducto'

function AdministrarProductos() {
  const { sesion } = useAuth()
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [formulario, setFormulario] = useState(null)
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    Promise.all([obtenerProductos(), obtenerCategorias()])
      .then(([listaProductos, listaCategorias]) => {
        setProductos(listaProductos)
        setCategorias(listaCategorias)
      })
      .catch((err) => setError(err))
      .finally(() => setCargando(false))
  }, [])

  function textoDeError(err, accion) {
    if (err.estado === 401 || err.estado === 403) {
      return 'No tienes permiso para ' + accion + ' productos.'
    }
    return 'No se pudo ' + accion + ' el producto. Intenta de nuevo.'
  }

  async function manejarGuardar(datos) {
    setMensaje('')
    setGuardando(true)
    try {
      if (formulario === 'nuevo') {
        await crearProducto(datos, sesion.token)
      } else {
        await actualizarProducto(formulario.id, datos, sesion.token)
      }
      setProductos(await obtenerProductos())
      setFormulario(null)
    } catch (err) {
      setMensaje(textoDeError(err, formulario === 'nuevo' ? 'crear' : 'editar'))
    } finally {
      setGuardando(false)
    }
  }

  async function manejarEliminar(producto) {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) {
      return
    }
    setMensaje('')
    try {
      await eliminarProducto(producto.id, sesion.token)
      setProductos(productos.filter((p) => p.id !== producto.id))
    } catch (err) {
      if (err.estado === 401 || err.estado === 403) {
        setMensaje('No tienes permiso para eliminar productos.')
      } else {
        setMensaje('No se pudo eliminar el producto. Puede estar en un pedido.')
      }
    }
  }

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
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="text-success mb-0">Administrar productos</h1>
        {!formulario && (
          <button
            type="button"
            className="btn btn-success"
            onClick={() => setFormulario('nuevo')}
          >
            Nuevo producto
          </button>
        )}
      </div>

      {mensaje && (
        <div className="alert alert-danger" role="alert">
          {mensaje}
        </div>
      )}

      {formulario && (
        <FormularioProducto
          key={formulario === 'nuevo' ? 'nuevo' : formulario.id}
          producto={formulario === 'nuevo' ? undefined : formulario}
          categorias={categorias}
          guardando={guardando}
          onGuardar={manejarGuardar}
          onCancelar={() => setFormulario(null)}
        />
      )}

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Unidad</th>
              <th>Categoría</th>
              <th>Acciones</th>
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
                <td>
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm me-2"
                    onClick={() => {
                      setMensaje('')
                      setFormulario(p)
                    }}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => manejarEliminar(p)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AdministrarProductos