import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import IniciarSesion from '../paginas/IniciarSesion';
import { AuthProvider } from '../contexto/AuthContext';

describe('IniciarSesion', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('una contraseña incorrecta muestra el aviso y no guarda ninguna sesión', async () => {
    spyOn(window, 'fetch').and.returnValue(
      Promise.resolve({
        ok: false,
        status: 401,
        text: () => Promise.resolve(''),
      })
    );

    const espiaGuardar = spyOn(Storage.prototype, 'setItem');

    render(
      <MemoryRouter>
        <AuthProvider>
          <IniciarSesion />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText('Correo'), {
      target: { value: 'ana@duoc.cl' },
    });
    fireEvent.change(screen.getByLabelText('Contraseña'), {
      target: { value: 'clave-equivocada' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));

    expect(
      await screen.findByText('Correo o contraseña incorrectos.')
    ).toBeTruthy();
    expect(espiaGuardar).not.toHaveBeenCalled();
  });
});