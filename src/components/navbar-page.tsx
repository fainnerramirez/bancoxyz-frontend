import { Flex, IconButton } from '@chakra-ui/react';
import { SignOutIcon } from '@phosphor-icons/react';
import { useAuthStore } from 'features/auth/store/auth-store';
import ColorModeButton from './ColorModeButton/ColorModeButton';
import LogoApp from './logo';
import { Link } from 'react-router-dom';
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
      as="header"
      align="center"
      justify="space-between"
      px={{ base: 4, md: 8 }}
      py={3}
      borderBottomWidth="1px"
    >
      <Link to={"/"}>
        <LogoApp />
      </Link>

      <Flex align="center" gap={2}>
        <ColorModeButton />
        <IconButton
          variant="ghost"
          aria-label="Cerrar sesión"
          icon={<SignOutIcon size={20} />}
          onClick={logout}
        />
      </Flex>
    </Flex>
    </motion.header>
  );
};

export default Navbar;