import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { AuthProvider } from '../contexto/AuthContext';

function guardarSesionFalsa(rol) {
  localStorage.setItem(
    'sesion',
    JSON.stringify({
      id: 1,
      nombre: 'Ana',
      apellidos: 'Pérez',
      correo: 'ana@duoc.cl',
      rol,
      token: 'token-de-prueba',
      expiraEnMs: Date.now() + 15 * 60 * 1000,
    })
  );
}

function renderizarNavbar() {
  render(
    <MemoryRouter>
      <AuthProvider>
        <Navbar />
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('Navbar', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('sin sesión muestra Iniciar sesión y no muestra Cerrar sesión', () => {
    renderizarNavbar();

    expect(screen.getByText('Iniciar sesión')).toBeTruthy();
    expect(screen.queryByText('Cerrar sesión')).toBeNull();
  });

  it('con sesión muestra el saludo y al cerrar sesión vuelve a Iniciar sesión', () => {
    guardarSesionFalsa('CLIENTE');

    const espiaBorrar = spyOn(Storage.prototype, 'removeItem').and.callThrough();

    renderizarNavbar();

    expect(screen.getByText('Hola, Ana')).toBeTruthy();
    expect(screen.queryByText('Iniciar sesión')).toBeNull();

    fireEvent.click(screen.getByText('Cerrar sesión'));

    expect(espiaBorrar).toHaveBeenCalledWith('sesion');
    expect(screen.getByText('Iniciar sesión')).toBeTruthy();
    expect(screen.queryByText('Hola, Ana')).toBeNull();
    expect(screen.queryByText('Cerrar sesión')).toBeNull();
  });

  it('con rol ADMIN el saludo muestra (admin)', () => {
    guardarSesionFalsa('ADMIN');

    renderizarNavbar();

    expect(screen.getByText('Hola, Ana (admin)')).toBeTruthy();
  });
});