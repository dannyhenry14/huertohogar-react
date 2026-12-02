import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Carrito from '../components/Carrito';
import { AuthProvider } from '../contexto/AuthContext';

function guardarSesionFalsa() {
  localStorage.setItem(
    'sesion',
    JSON.stringify({
      id: 1,
      nombre: 'Ana',
      apellidos: 'Pérez',
      correo: 'ana@duoc.cl',
      rol: 'CLIENTE',
      token: 'token-de-prueba',
      expiraEnMs: Date.now() + 15 * 60 * 1000,
    })
  );
}

function renderizarCarrito(props) {
  render(
    <MemoryRouter>
      <AuthProvider>
        <Carrito {...props} />
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('Carrito', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('muestra un mensaje cuando el carrito está vacío y esconde el botón Comprar', () => {
    renderizarCarrito({ carrito: [] });

    expect(screen.getByText('Tu carrito está vacío.')).toBeTruthy();
    expect(screen.queryByText('Comprar')).toBeNull();
  });

  it('calcula bien el total del carrito', () => {
    const carritoDePrueba = [
      { id: 1, nombre: 'Manzanas', precio: 1200, cantidad: 2 },
      { id: 2, nombre: 'Naranjas', precio: 1000, cantidad: 3 },
    ];

    renderizarCarrito({ carrito: carritoDePrueba });

    expect(screen.getByText('Total: $5.400')).toBeTruthy();
  });

  it('el botón + llama a onCambiarCantidad con el id y el cambio 1', () => {
    const alCambiarCantidad = jasmine.createSpy('alCambiarCantidad');
    const carritoDePrueba = [
      { id: 1, nombre: 'Manzanas', precio: 1200, cantidad: 2 },
    ];

    renderizarCarrito({
      carrito: carritoDePrueba,
      onCambiarCantidad: alCambiarCantidad,
    });

    fireEvent.click(screen.getByText('+'));

    expect(alCambiarCantidad).toHaveBeenCalledWith(1, 1);
  });

  it('el botón Eliminar llama a onEliminar con el id del producto', () => {
    const alEliminar = jasmine.createSpy('alEliminar');
    const carritoDePrueba = [
      { id: 7, nombre: 'Manzanas', precio: 1200, cantidad: 2 },
    ];

    renderizarCarrito({ carrito: carritoDePrueba, onEliminar: alEliminar });

    fireEvent.click(screen.getByText('Eliminar'));

    expect(alEliminar).toHaveBeenCalledWith(7);
  });

  it('Comprar con sesión iniciada vacía el carrito y muestra el aviso', () => {
    guardarSesionFalsa();

    const alVaciar = jasmine.createSpy('alVaciar');
    const carritoDePrueba = [
      { id: 1, nombre: 'Manzanas', precio: 1200, cantidad: 2 },
    ];

    renderizarCarrito({ carrito: carritoDePrueba, onVaciar: alVaciar });

    fireEvent.click(screen.getByText('Comprar'));

    expect(alVaciar).toHaveBeenCalled();
    expect(screen.getByText(/Compra realizada con éxito/)).toBeTruthy();
  });
});