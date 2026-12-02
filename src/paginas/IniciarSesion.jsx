import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexto/AuthContext';

function IniciarSesion() {
  const [datos, setDatos] = useState({ correo: '', contrasena: '' });
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    const nuevosErrores = {};

    if (datos.correo.trim() === '') {
      nuevosErrores.correo = 'El correo es obligatorio.';
    }

    if (datos.contrasena === '') {
      nuevosErrores.contrasena = 'La contraseña es obligatoria.';
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    setCargando(true);
    try {
      await iniciarSesion(datos.correo.trim(), datos.contrasena);
      navigate('/');
    } catch (error) {
      if (error.estado === 401) {
        nuevosErrores.general = 'Correo o contraseña incorrectos.';
      } else {
        nuevosErrores.general =
          'No se pudo conectar con el servidor. Intenta más tarde.';
      }
      setErrores(nuevosErrores);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container my-4">
      <h1>Iniciar sesión</h1>

      <form noValidate onSubmit={manejarEnvio}>
        {errores.general && (
          <div className="alert alert-danger">{errores.general}</div>
        )}

        <div className="mb-3">
          <label htmlFor="correo" className="form-label">
            Correo
          </label>
          <input
            type="email"
            id="correo"
            name="correo"
            className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
            value={datos.correo}
            onChange={manejarCambio}
          />
          <div className="invalid-feedback">{errores.correo}</div>
        </div>

        <div className="mb-3">
          <label htmlFor="contrasena" className="form-label">
            Contraseña
          </label>
          <input
            type="password"
            id="contrasena"
            name="contrasena"
            className={`form-control ${errores.contrasena ? 'is-invalid' : ''}`}
            value={datos.contrasena}
            onChange={manejarCambio}
          />
          <div className="invalid-feedback">{errores.contrasena}</div>
        </div>

        <button type="submit" className="btn btn-success" disabled={cargando}>
          {cargando ? 'Ingresando...' : 'Iniciar sesión'}
        </button>
      </form>

      <hr />

      <p>¿Todavía no tienes cuenta?</p>
      <Link to="/crear-usuario" className="btn btn-outline-success">
        Crear usuario
      </Link>
    </div>
  );
}

export default IniciarSesion;