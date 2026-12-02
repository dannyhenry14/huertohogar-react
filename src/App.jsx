import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Carrito from './components/Carrito'
import Footer from './components/Footer'
import Productos from './paginas/Productos'
import DetalleProducto from './paginas/DetalleProducto'
import IniciarSesion from './paginas/IniciarSesion';
import CrearUsuario from './paginas/CrearUsuario';
import Contacto from './paginas/Contacto';
import Nosotros from './paginas/Nosotros';
import Blog from './paginas/Blog';
import DetalleArticulo from './paginas/DetalleArticulo';
import RutaProtegida from './components/RutaProtegida'
import AdministrarProductos from './paginas/AdministrarProductos'
import { obtenerProductos } from './servicios/api'

function App() {
  const [productos, setProductos] = useState([])
  const [cargandoProductos, setCargandoProductos] = useState(true)
  const [errorProductos, setErrorProductos] = useState(null)

  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('carrito')
    return guardado ? JSON.parse(guardado) : []
  })

  useEffect(() => {
    obtenerProductos()
      .then((datos) => setProductos(datos))
      .catch((err) => setErrorProductos(err))
      .finally(() => setCargandoProductos(false))
  }, [])

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito))
  }, [carrito])

  function agregarAlCarrito(producto) {
    const existe = carrito.find((item) => item.id === producto.id)

    if (existe) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      )
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }])
    }
  }

  function eliminarDelCarrito(id) {
    setCarrito(carrito.filter((item) => item.id !== id))
  }

  function cambiarCantidad(id, cambio) {
    setCarrito(
      carrito
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + cambio } : item
        )
        .filter((item) => item.cantidad > 0)
    )
  }

  function vaciarCarrito() {
    setCarrito([])
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/productos"
            element={
              cargandoProductos ? (
                <section className="container py-5">
                  <p>Cargando productos...</p>
                </section>
              ) : errorProductos ? (
                <section className="container py-5">
                  <h1 className="text-danger">No se pudieron cargar los productos</h1>
                  <p>Hubo un problema al conectar con el servidor. Intenta de nuevo más tarde.</p>
                </section>
              ) : (
                <Productos productos={productos} onAgregar={agregarAlCarrito} />
              )
            }
          />
          <Route
            path="/producto/:id"
            element={<DetalleProducto onAgregar={agregarAlCarrito} />}
          />

          <Route
            path="/iniciar-sesion" element={<IniciarSesion />}
          />

          <Route
            path="/crear-usuario" element={<CrearUsuario />}
          />

          <Route
            path="/contacto" element={<Contacto />}
          />

          <Route
            path="/nosotros" element={<Nosotros />}
          />
          <Route
            path="/blog" element={<Blog />}
          />
          <Route
            path="/blog/:id" element={<DetalleArticulo />}
          />
          <Route
            path="/admin/productos"
            element={
              <RutaProtegida soloAdmin>
                <AdministrarProductos />
              </RutaProtegida>
            }
          />
          <Route
            path="/carrito"
            element={
              <Carrito
                carrito={carrito}
                onEliminar={eliminarDelCarrito}
                onCambiarCantidad={cambiarCantidad}
                onVaciar={vaciarCarrito}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App