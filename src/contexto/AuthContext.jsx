import { createContext, useContext, useEffect, useState } from 'react'
import { iniciarSesionApi, renovarTokenApi } from '../servicios/api'

const CLAVE_SESION = 'sesion'

const MARGEN_RENOVACION_MS = 2 * 60 * 1000

const AuthContext = createContext(null)

function armarSesion(respuesta) {
  return {
    id: respuesta.id,
    nombre: respuesta.nombre,
    apellidos: respuesta.apellidos,
    correo: respuesta.correo,
    rol: respuesta.rol,
    token: respuesta.token,
    expiraEnMs: Date.now() + respuesta.expiraEn * 1000,
  }
}

function leerSesionGuardada() {
  try {
    const guardada = localStorage.getItem(CLAVE_SESION)
    if (!guardada) return null
    const sesion = JSON.parse(guardada)
    if (!sesion.token || !sesion.expiraEnMs || sesion.expiraEnMs <= Date.now()) {
      localStorage.removeItem(CLAVE_SESION)
      return null
    }
    return sesion
  } catch {
    localStorage.removeItem(CLAVE_SESION)
    return null
  }
}

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(leerSesionGuardada)

  function guardar(nuevaSesion) {
    localStorage.setItem(CLAVE_SESION, JSON.stringify(nuevaSesion))
    setSesion(nuevaSesion)
  }

  async function iniciarSesion(correo, contrasena) {
    const respuesta = await iniciarSesionApi(correo, contrasena)
    const nuevaSesion = armarSesion(respuesta)
    guardar(nuevaSesion)
    return nuevaSesion
  }

  function cerrarSesion() {
    localStorage.removeItem(CLAVE_SESION)
    setSesion(null)
  }

  useEffect(() => {
    if (!sesion) return undefined

    const espera = Math.max(
      sesion.expiraEnMs - Date.now() - MARGEN_RENOVACION_MS,
      0
    )

    const temporizador = setTimeout(async () => {
      try {
        const respuesta = await renovarTokenApi(sesion.token)
        guardar(armarSesion(respuesta))
      } catch {
        cerrarSesion()
      }
    }, espera)

    return () => clearTimeout(temporizador)
  }, [sesion])

  const valor = {
    sesion,
    estaLogueado: sesion !== null,
    esAdmin: sesion?.rol === 'ADMIN',
    iniciarSesion,
    cerrarSesion,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}