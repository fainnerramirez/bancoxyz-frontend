import { Flex, IconButton, Link as ChakraLink } from '@chakra-ui/react';
import { SignOutIcon } from '@phosphor-icons/react';
import { useAuthStore } from 'features/auth/store/auth-store';
import ColorModeButton from './ColorModeButton/ColorModeButton';
import LogoApp from './logo';
import { Link as RouterLink } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const Navbar = () => {
  const logout = useAuthStore((state) => state.logout);
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: '100%' }}
    >
      <Flex
        align="center"
        justify="center"
        px={{ base: 4, md: 8 }}
        py={3}
        bg="app.surface"
        color="app.text"
        borderBottomWidth="1px"
        borderColor="app.border"
        boxShadow="sm"
      >
        <Flex
          as="nav"
          aria-label="Navegación principal"
          align="center"
          justify="space-between"
          w="full"
          maxW="7xl"
        >
          <ChakraLink
            as={RouterLink}
            to="/"
            aria-label="Banco XYZ, inicio"
            borderRadius="lg"
            _hover={{ textDecoration: 'none' }}
            _focusVisible={{ outline: '2px solid', outlineColor: 'blue.400', outlineOffset: 3 }}
          >
            <LogoApp />
          </ChakraLink>

          <Flex align="center" gap={{ base: 1, sm: 2 }}>
            <ColorModeButton />
            <IconButton
              variant="ghost"
              aria-label="Cerrar sesión"
              icon={<SignOutIcon size={20} />}
              onClick={logout}
              color="app.textMuted"
              borderRadius="lg"
              _hover={{ bg: 'app.surfaceSunken', color: 'app.text' }}
              _active={{ bg: 'app.surfaceSunken' }}
            />
          </Flex>
        </Flex>
      </Flex>
    </motion.header>
  );
};

export default Navbar;