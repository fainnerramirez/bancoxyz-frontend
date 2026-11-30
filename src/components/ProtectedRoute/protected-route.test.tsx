import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { useAuthStore } from 'features/auth/store/auth-store';
import ProtectedRoute from './protected-route';

const renderRoute = () =>
    render(
        <MemoryRouter
            initialEntries={['/']}
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
            <Routes>
                <Route path="/login" element={<p>Pantalla de login</p>} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<p>Contenido privado</p>} />
                </Route>
            </Routes>
        </MemoryRouter>
    );

beforeEach(() => useAuthStore.setState({ session: null }));

test('redirige al login sin sesión', () => {
    renderRoute();
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument();
});

test('muestra el contenido con sesión', () => {
    useAuthStore.setState({
        session: { token: 'token', user: { id: 1, name: 'Ana', email: 'ana@test.com' } },
    });
    renderRoute();
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
});