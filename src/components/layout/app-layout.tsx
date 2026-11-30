import { Box } from '@chakra-ui/react';
import ErrorBoundary from 'components/ErrorBoundary/error-boundary';
import NavbarPage from 'components/navbar-page';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function AppLayout() {

    const { pathname } = useLocation()
    const reduceMotion = useReducedMotion();

    return (
        <Box minH="100vh">
            <NavbarPage />
            <Box as="main" p={4}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={pathname}
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ErrorBoundary key={pathname}>
                            <Outlet />
                        </ErrorBoundary>
                    </motion.div>
                </AnimatePresence>
            </Box>
        </Box>
    );
}