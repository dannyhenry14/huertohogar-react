const API_URL = import.meta.env.VITE_API_URL


async function peticion(ruta, opciones = {}) {
  const { metodo = 'GET', cuerpo, token } = opciones

  const encabezados = { 'Content-Type': 'application/json' }
  if (token) {
    encabezados.Authorization = `Bearer ${token}`
  }

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: metodo,
    headers: encabezados,
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  })

  if (!respuesta.ok) {
    const error = new Error(`Error ${respuesta.status}`)
    error.estado = respuesta.status
    throw error
  }

  const texto = await respuesta.text()
  return texto ? JSON.parse(texto) : null
}


export function iniciarSesionApi(correo, contrasena) {
  return peticion('/auth/login', { metodo: 'POST', cuerpo: { correo, contrasena } })
}

export function registrarApi(usuario) {
  return peticion('/auth/registro', { metodo: 'POST', cuerpo: usuario })
}

export function renovarTokenApi(token) {
  return peticion('/auth/refresh', { metodo: 'POST', token })
}


export function obtenerProductos() {
  return peticion('/producto')
}

export function obtenerProducto(id) {
  return peticion(`/producto/${id}`)
}

export function crearProducto(producto, token) {
  return peticion('/producto', { metodo: 'POST', cuerpo: producto, token })
}

export function actualizarProducto(id, producto, token) {
  return peticion(`/producto/${id}`, { metodo: 'PUT', cuerpo: producto, token })
}

export function eliminarProducto(id, token) {
  return peticion(`/producto/${id}`, { metodo: 'DELETE', token })
}


export function obtenerCategorias() {
  return peticion('/categoria')
}