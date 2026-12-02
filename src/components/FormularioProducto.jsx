import { useState } from 'react'

function validar(datos) {
  const errores = {}

  if (datos.nombre.trim() === '') {
    errores.nombre = 'El nombre es obligatorio.'
  }

  if (datos.precio === '' || Number(datos.precio) <= 0) {
    errores.precio = 'El precio debe ser un número mayor que 0.'
  }

  if (datos.unidad.trim() === '') {
    errores.unidad = 'La unidad es obligatoria.'
  }

  if (datos.imagen.trim() === '') {
    errores.imagen = 'La imagen es obligatoria.'
  }

  if (datos.descripcion.trim() === '') {
    errores.descripcion = 'La descripción es obligatoria.'
  } else if (datos.descripcion.length > 500) {
    errores.descripcion = 'La descripción no puede pasar de 500 caracteres.'
  }

  if (datos.categoriaId === '') {
    errores.categoriaId = 'Debes seleccionar una categoría.'
  }

  return errores
}

function FormularioProducto({ producto, categorias, guardando, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState({
    nombre: producto?.nombre ?? '',
    precio: producto?.precio ?? '',
    unidad: producto?.unidad ?? '',
    imagen: producto?.imagen ?? '',
    descripcion: producto?.descripcion ?? '',
    categoriaId: producto?.categoria?.id ?? '',
  })
  const [errores, setErrores] = useState({})

  const manejarCambio = (evento) => {
    const { name, value } = evento.target
    setDatos({ ...datos, [name]: value })
  }

  const manejarEnvio = (evento) => {
    evento.preventDefault()
    const nuevosErrores = validar(datos)
    setErrores(nuevosErrores)

    if (Object.keys(nuevosErrores).length > 0) {
      return
    }

    onGuardar({
      nombre: datos.nombre.trim(),
      precio: Number(datos.precio),
      unidad: datos.unidad.trim(),
      imagen: datos.imagen.trim(),
      descripcion: datos.descripcion.trim(),
      categoria: { id: Number(datos.categoriaId) },
    })
  }

  return (
    <form noValidate onSubmit={manejarEnvio} className="card card-body mb-4">
      <h2 className="h4 text-success">
        {producto ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      <div className="mb-3">
        <label htmlFor="nombre" className="form-label">Nombre</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
          value={datos.nombre}
          onChange={manejarCambio}
        />
        <div className="invalid-feedback">{errores.nombre}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="precio" className="form-label">Precio (CLP)</label>
        <input
          type="number"
          id="precio"
          name="precio"
          className={`form-control ${errores.precio ? 'is-invalid' : ''}`}
          value={datos.precio}
          onChange={manejarCambio}
        />
        <div className="invalid-feedback">{errores.precio}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="unidad" className="form-label">Unidad</label>
        <input
          type="text"
          id="unidad"
          name="unidad"
          className={`form-control ${errores.unidad ? 'is-invalid' : ''}`}
          value={datos.unidad}
          onChange={manejarCambio}
        />
        <div className="invalid-feedback">{errores.unidad}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="imagen" className="form-label">Imagen (ruta)</label>
        <input
          type="text"
          id="imagen"
          name="imagen"
          className={`form-control ${errores.imagen ? 'is-invalid' : ''}`}
          value={datos.imagen}
          onChange={manejarCambio}
        />
        <div className="invalid-feedback">{errores.imagen}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="descripcion" className="form-label">Descripción</label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows="3"
          className={`form-control ${errores.descripcion ? 'is-invalid' : ''}`}
          value={datos.descripcion}
          onChange={manejarCambio}
        />
        <div className="invalid-feedback">{errores.descripcion}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="categoriaId" className="form-label">Categoría</label>
        <select
          id="categoriaId"
          name="categoriaId"
          className={`form-select ${errores.categoriaId ? 'is-invalid' : ''}`}
          value={datos.categoriaId}
          onChange={manejarCambio}
        >
          <option value="">Selecciona una categoría</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
        <div className="invalid-feedback">{errores.categoriaId}</div>
      </div>

      <div>
        <button type="submit" className="btn btn-success me-2" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default FormularioProducto