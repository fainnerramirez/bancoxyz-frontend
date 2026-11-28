import { Box } from '@chakra-ui/react';
import NavbarPage from 'components/navbar-page';
import { Outlet } from 'react-router-dom';

export default function AppLayout() {
    return (
        <Box minH="100vh">
            <NavbarPage />
            <Box as="main" p={4}>
                <Outlet />
            </Box>
        </Box>
    );
}