import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexto/AuthContext'

function RutaProtegida({ soloAdmin = false, children }) {
  const { estaLogueado, esAdmin } = useAuth()

  if (!estaLogueado) {
    return <Navigate to="/iniciar-sesion" replace />
  }

  if (soloAdmin && !esAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}

export default RutaProtegida