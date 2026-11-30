import { Box } from '@chakra-ui/react';
import ErrorBoundary from 'components/ErrorBoundary/error-boundary';
import NavbarPage from 'components/navbar-page';
import { Outlet, useLocation } from 'react-router-dom';

export default function AppLayout() {

    const { pathname } = useLocation()

    return (
        <Box minH="100vh">
            <NavbarPage />
            <Box as="main" p={4}>
                <ErrorBoundary key={pathname}>
                    <Outlet />
                </ErrorBoundary>
            </Box>
        </Box>
    );
}