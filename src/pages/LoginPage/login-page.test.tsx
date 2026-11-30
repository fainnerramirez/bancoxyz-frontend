import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChakraProvider } from '@chakra-ui/react';
import { AxiosError, AxiosResponse } from 'axios';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { toast } from 'sonner';
import { login } from 'features/auth/services/auth-service';
import { useAuthStore } from 'features/auth/store/auth-store';
import LoginPage from './login-page';

jest.mock('features/auth/services/auth-service');
jest.mock('sonner', () => ({ toast: { success: jest.fn(), error: jest.fn() } }));

const mockedLogin = login as jest.MockedFunction<typeof login>;

const session = {
    token: 'fake-jwt-token',
    user: { id: 1, name: 'Gabriel Topaz', email: 'gabriel@topaz.com' },
};

const credentials = { email: 'gabriel@topaz.com', password: '1111' };

const setup = async (skipWelcome = true) => {
    const result = render(
        <ChakraProvider>
            <MemoryRouter
                initialEntries={['/login']}
                future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
            >
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/" element={<p>Pantalla de inicio</p>} />
                </Routes>
            </MemoryRouter>
        </ChakraProvider>
    );
    if (skipWelcome) {
        await userEvent.click(screen.getByRole('button', { name: 'Omitir bienvenida' }));
        await screen.findByLabelText('Correo electrónico');
    }
    return result;
};

const submit = () => {
    return userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
}

const fillAndSubmit = async () => {
    await userEvent.type(screen.getByLabelText('Correo electrónico'), credentials.email);
    await userEvent.type(screen.getByLabelText('Contraseña'), credentials.password);
    await submit();
};

beforeEach(() => useAuthStore.setState({ session: null }));

test('muestra la bienvenida y luego permite acceder al login', async () => {
    await setup(false);

    expect(screen.getByRole('heading', { name: '¡Hola! Te damos la bienvenida' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'La mascota de Banco XYZ te saluda' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Omitir bienvenida' }));

    expect(await screen.findByLabelText('Correo electrónico')).toBeInTheDocument();
});

test('muestra el login automáticamente al terminar la bienvenida', async () => {
    await setup(false);

    expect(await screen.findByLabelText('Correo electrónico', {}, { timeout: 4000 })).toBeInTheDocument();
}, 6000);

test('valida los campos vacíos', async () => {
    await setup();
    await submit();

    expect(await screen.findByText('El correo electrónico es obligatorio')).toBeInTheDocument();
    expect(screen.getByText('La contraseña es obligatoria')).toBeInTheDocument();
    expect(mockedLogin).not.toHaveBeenCalled();
});

test('inicia sesión y redirige al inicio', async () => {
    mockedLogin.mockResolvedValue(session);
    await setup();
    await fillAndSubmit();

    expect(await screen.findByText('Pantalla de inicio')).toBeInTheDocument();
    expect(mockedLogin).toHaveBeenCalledWith(credentials);
    expect(useAuthStore.getState().session).toEqual(session);
    expect(toast.success).toHaveBeenCalled();
});

test('avisa si las credenciales son incorrectas', async () => {
    mockedLogin.mockRejectedValue(
        new AxiosError('Unauthorized', undefined, undefined, undefined, {
            status: 401,
        } as AxiosResponse)
    );
    await setup();
    await fillAndSubmit();

    await waitFor(() =>
        expect(toast.error).toHaveBeenCalledWith(
            'Correo o contraseña incorrectos.',
            expect.anything()
        )
    );
    expect(useAuthStore.getState().session).toBeNull();
});

test('avisa si ocurre otro error', async () => {
    mockedLogin.mockRejectedValue(new Error('Sin conexión'));
    await setup();
    await fillAndSubmit();

    await waitFor(() =>
        expect(toast.error).toHaveBeenCalledWith(
            'No pudimos iniciar sesión. Inténtalo de nuevo.',
            expect.anything()
        )
    );
});